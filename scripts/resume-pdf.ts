import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { LANGS, path, RESUME_PDF } from '../src/i18n'

const ROOT = join(import.meta.dir, '..')
const DIST = join(ROOT, 'dist')
const PUBLIC = join(ROOT, 'public')
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const EXPECTED_PAGES = 2

async function run(command: string[]) {
  const child = Bun.spawn(command, { cwd: ROOT, stdout: 'ignore', stderr: 'pipe' })
  const [code, errors] = await Promise.all([child.exited, new Response(child.stderr).text()])
  if (code !== 0) throw new Error(`${command[0]} exited with code ${code}\n${errors}`)
}

function serveDist() {
  return Bun.serve({
    hostname: '127.0.0.1',
    port: 0,
    async fetch(request) {
      const { pathname } = new URL(request.url)
      const file = Bun.file(join(DIST, decodeURIComponent(pathname), pathname.endsWith('/') ? 'index.html' : ''))
      return (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 })
    },
  })
}

function countPages(pdf: Uint8Array) {
  return new TextDecoder('latin1').decode(pdf).match(/\/Type\s*\/Page(?!s)/g)?.length ?? 0
}

if (!(await Bun.file(CHROME).exists())) throw new Error(`Chrome not found at ${CHROME}. Set CHROME_PATH to its binary.`)

console.log('Building the site')
await run(['bun', 'run', 'build'])

const server = serveDist()
const temp = await mkdtemp(join(tmpdir(), 'resume-pdf-'))

try {
  for (const lang of LANGS) {
    const name = RESUME_PDF[lang]
    const target = join(temp, name)
    const url = `${server.url.origin}${path(lang, 'resume')}?lang=${lang}`
    await run([
      CHROME,
      '--headless',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--user-data-dir=${join(temp, lang)}`,
      '--virtual-time-budget=4000',
      `--print-to-pdf=${target}`,
      url,
    ])
    const pages = countPages(await Bun.file(target).bytes())
    if (pages !== EXPECTED_PAGES) throw new Error(`${name} has ${pages} pages instead of ${EXPECTED_PAGES}. Nothing was written to public/.`)
    console.log(`${name}: ${pages} pages`)
  }

  for (const lang of LANGS) await Bun.write(join(PUBLIC, RESUME_PDF[lang]), Bun.file(join(temp, RESUME_PDF[lang])))
  console.log('Both files written to public/')
} finally {
  await server.stop(true)
  await rm(temp, { recursive: true, force: true })
}
