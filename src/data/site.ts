import { z } from 'astro/zod'
import profile from '../content/site/profile.json'
import resume from '../content/site/resume.json'
import ui from '../content/site/ui.json'

const localized = z.strictObject({ en: z.string(), fr: z.string() })
const localizedList = z.strictObject({ en: z.array(z.string()), fr: z.array(z.string()) })
const text = z.union([z.string(), localized])

const job = z.strictObject({
  role: text,
  company: text,
  period: text,
  location: z.string(),
  summary: localized.optional(),
  details: localizedList.optional(),
})

const schema = z.strictObject({
  profile: z.strictObject({
    firstname: z.string(),
    lastname: z.string(),
    email: z.string(),
    location: z.string(),
    domain: z.string(),
    shortRole: z.string(),
    tagline: z.strictObject({ lead: localized, work: localized, resume: localized, rest: localized }),
    status: localized,
  }),
  career: z.strictObject({ text: localized, origin: localized }),
  bio: localized,
  skills: z.strictObject({
    product: localizedList,
    ai: localizedList,
    tech: z.array(z.string()),
    languages: z.array(z.strictObject({ name: z.string(), level: localized })),
  }),
  method: z.array(localized),
  resume: z.strictObject({
    experience: z.array(job),
    education: z.array(z.strictObject({ degree: z.string(), school: localized, period: z.string() })),
    teaching: z.array(z.strictObject({ role: localized, school: localized, period: z.string() })),
  }),
  ui: z.strictObject({
    sections: z.strictObject({ method: localized, career: localized, projects: localized }),
    work: z.record(z.enum(['idea', 'iterations', 'stake', 'read', 'all', 'next']), localized),
    resume: z.record(z.enum(['about', 'experience', 'skills', 'teaching', 'education', 'languages']), localized),
    skillLabels: z.strictObject({ product: localized, ai: localized, tech: z.string() }),
    nav: z.record(z.enum(['back', 'download', 'resume', 'fullResume']), localized),
    viewer: z.record(z.enum(['close', 'previous', 'next']), localized),
    notFound: z.strictObject({ title: localized, text: localized }),
    meta: z.strictObject({
      home: z.strictObject({ title: z.string(), description: localized }),
      resume: z.strictObject({ title: localized, description: localized }),
    }),
  }),
})

export const site = schema.parse({ ...profile, ...resume, ui })
