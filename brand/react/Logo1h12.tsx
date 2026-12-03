import { useId } from "react"

/**
 * Mark 1h12 : tuile arrondie, aiguilles figées à 1 h 12 (36° / 72°).
 * La tuile prend `currentColor`, les aiguilles sont découpées (transparentes),
 * donc le mark fonctionne sur n'importe quel fond — clair, sombre ou coloré.
 *
 * Règle d'usage : toujours la tuile, jamais les aiguilles seules.
 */
export function Logo1h12({
  size = 24,
  withWordmark = false,
  className,
}: {
  size?: number | string
  withWordmark?: boolean
  className?: string
}) {
  const maskId = useId()

  const mark = (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden={withWordmark ? true : undefined}
      role={withWordmark ? undefined : "img"}
      aria-label={withWordmark ? undefined : "1h12"}
      className={withWordmark ? undefined : className}
    >
      <defs>
        <mask id={maskId}>
          <rect width="100" height="100" fill="#fff" />
          <line x1="50" y1="53" x2="61.8" y2="36.8" stroke="#000" strokeWidth="10" strokeLinecap="round" />
          <line x1="50" y1="53" x2="78.5" y2="43.7" stroke="#000" strokeWidth="10" strokeLinecap="round" />
          <circle cx="50" cy="53" r="6" fill="#000" />
        </mask>
      </defs>
      <rect width="100" height="100" rx="22" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  )

  if (!withWordmark) return mark

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5em",
        fontFamily: "var(--brand-font-wordmark, 'Space Grotesk', system-ui, sans-serif)",
        fontWeight: 700,
        letterSpacing: "var(--brand-wordmark-tracking, -0.03em)",
      }}
    >
      {mark}
      1h12
    </span>
  )
}
