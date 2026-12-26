// Hand-drawn SVG ornaments. No icon pack.

/** Small gold crest that sits on top of each mirror, like the studio's own mirrors. */
export function Crest({ className = 'mirror__crest' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 62" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} d="M60 56 C52 44 50 28 60 13 C70 28 68 44 60 56 Z" />
        <path pathLength={1} d="M60 56 C47 50 37 38 40 26 C43 17 53 19 52 27 C51 32 46 32 45 29" />
        <path pathLength={1} d="M60 56 C73 50 83 38 80 26 C77 17 67 19 68 27 C69 32 74 32 75 29" />
        <path pathLength={1} d="M60 56 C40 58 21 54 13 44 C8 37 15 30 21 35 C24 38 21 42 18 41" />
        <path pathLength={1} d="M60 56 C80 58 99 54 107 44 C112 37 105 30 99 35 C96 38 99 42 102 41" />
        <path pathLength={1} d="M48 58 Q60 62 72 58" />
      </g>
      <circle cx="60" cy="7.5" r="3.6" fill="currentColor" />
    </svg>
  )
}

/** Thin clay bow for the invitation card. */
export function Bow({ className = 'card__bow' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 46" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 18 C41 5 20 4 21 16 C22 27 40 26 50 18 Z" />
        <path d="M50 18 C59 5 80 4 79 16 C78 27 60 26 50 18 Z" />
        <path d="M48 20 C44 28 38 36 31 43" />
        <path d="M52 20 C56 28 62 36 69 43" />
        <ellipse cx="50" cy="18.5" rx="3.6" ry="4.2" />
      </g>
    </svg>
  )
}

function scallopPath(w: number, h: number, r: number) {
  const s = r * 2
  const nx = Math.round((w - s) / s)
  const ny = Math.round((h - s) / s)
  const sx = (w - s) / nx
  const sy = (h - s) / ny
  const rx = sx / 2
  const ry = sy / 2
  let d = `M${r} ${r}`
  for (let i = 1; i <= nx; i++) d += ` A${rx} ${r} 0 0 1 ${r + i * sx} ${r}`
  for (let i = 1; i <= ny; i++) d += ` A${r} ${ry} 0 0 1 ${w - r} ${r + i * sy}`
  for (let i = 1; i <= nx; i++) d += ` A${rx} ${r} 0 0 1 ${w - r - i * sx} ${h - r}`
  for (let i = 1; i <= ny; i++) d += ` A${r} ${ry} 0 0 1 ${r} ${h - r - i * sy}`
  const holes: [number, number][] = []
  for (let i = 0; i < nx; i++) {
    holes.push([r + i * sx + rx, r - r * 0.42])
    holes.push([r + i * sx + rx, h - r + r * 0.42])
  }
  for (let i = 0; i < ny; i++) {
    holes.push([r - r * 0.42, r + i * sy + ry])
    holes.push([w - r + r * 0.42, r + i * sy + ry])
  }
  return { d: d + ' Z', holes }
}

const LACE = scallopPath(840, 1120, 20)

/** Cream paper with a scalloped lace-style edge. Drawn, never an image. */
export function Lace() {
  const dots: [number, number][] = []
  const inset = 34
  for (let x = inset; x <= 840 - inset; x += 16) { dots.push([x, inset]); dots.push([x, 1120 - inset]) }
  for (let y = inset + 16; y <= 1120 - inset - 16; y += 16) { dots.push([inset, y]); dots.push([840 - inset, y]) }
  return (
    <svg className="card__lace" viewBox="0 0 840 1120" preserveAspectRatio="none" aria-hidden="true">
      <path d={LACE.d} fill="var(--color-cream)" stroke="var(--color-clay)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <g fill="var(--color-blush)">
        {LACE.holes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" />)}
      </g>
      <g fill="var(--color-clay)" opacity=".45">
        {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.1" />)}
      </g>
      <rect x="52" y="52" width="736" height="1016" fill="var(--color-paper)" stroke="var(--color-clay)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <rect x="62" y="62" width="716" height="996" fill="none" stroke="var(--color-clay)" strokeOpacity=".5" strokeWidth=".8" vectorEffect="non-scaling-stroke" />
      <g stroke="var(--color-clay)" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" opacity=".8">
        <path d="M62 112 Q62 62 112 62" />
        <path d="M728 62 Q778 62 778 112" />
        <path d="M778 1008 Q778 1058 728 1058" />
        <path d="M112 1058 Q62 1058 62 1008" />
      </g>
    </svg>
  )
}

/** Back panel of the envelope, with the darker inside visible once the flap lifts. */
export function EnvelopeBack() {
  return (
    <svg className="env__layer env__back" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
      <rect x="1" y="1" width="998" height="638" rx="14" fill="var(--color-envelope)" stroke="var(--color-clay)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
      <path d="M14 6 L500 360 L986 6 Z" fill="var(--color-seal)" opacity=".45" />
    </svg>
  )
}

/** Front pocket: covers everything except the top V, so the card hides behind it. */
export function EnvelopeFront() {
  return (
    <svg className="env__layer env__front" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="envFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-envelope)" />
          <stop offset="1" stopColor="var(--color-seal)" stopOpacity=".75" />
        </linearGradient>
      </defs>
      <path d="M1 14 L500 372 L999 14 L999 626 Q999 639 986 639 L14 639 Q1 639 1 626 Z" fill="var(--color-envelope)" />
      <path
        d="M1 14 L500 372 L999 14 L999 626 Q999 639 986 639 L14 639 Q1 639 1 626 Z"
        fill="url(#envFront)" stroke="var(--color-clay)" strokeWidth="1.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
      />
      <path d="M8 632 L470 352 M992 632 L530 352" stroke="var(--color-clay)" strokeOpacity=".55" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function FlapFront() {
  return (
    <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="flapFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-envelope)" />
          <stop offset="1" stopColor="var(--color-seal)" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <path d="M1 1 L999 1 L548 372 Q500 410 452 372 Z" fill="var(--color-envelope)" />
      <path d="M1 1 L999 1 L548 372 Q500 410 452 372 Z" fill="url(#flapFront)" stroke="var(--color-clay)" strokeWidth="1.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function FlapInner() {
  return (
    <svg className="flap-inner" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
      <path d="M1 1 L999 1 L548 372 Q500 410 452 372 Z" fill="var(--color-cream)" stroke="var(--color-clay)" strokeWidth="1.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d="M60 24 L940 24 L540 352 Q500 382 460 352 Z" fill="none" stroke="var(--color-clay)" strokeOpacity=".45" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function waxPath() {
  const pts: string[] = []
  const n = 22
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const r = 46 + Math.sin(i * 2.7) * 2.2 + Math.cos(i * 1.3) * 1.6
    pts.push(`${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`)
  }
  return `M${pts.join(' L')} Z`
}
const WAX = waxPath()

/** Wax seal with a simple scallop shell. */
export function Seal() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="waxShade" cx=".38" cy=".34" r=".75">
          <stop offset="0" stopColor="var(--color-seal)" />
          <stop offset=".7" stopColor="var(--color-seal)" />
          <stop offset="1" stopColor="var(--color-rose)" stopOpacity=".55" />
        </radialGradient>
      </defs>
      <path d={WAX} fill="var(--color-seal)" strokeLinejoin="round" />
      <path d={WAX} fill="url(#waxShade)" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="var(--color-rose)" strokeOpacity=".35" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="31" fill="var(--color-paper)" fillOpacity=".12" />
      <g fill="none" stroke="var(--color-rose)" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 66 L33 50 C33 39 40 32 50 31 C60 32 67 39 67 50 Z" fill="var(--color-paper)" fillOpacity=".18" />
        <path d="M50 66 L39 39 M50 66 L44.5 33 M50 66 L50 31.5 M50 66 L55.5 33 M50 66 L61 39" />
        <path d="M44 66 L41 70.5 L59 70.5 L56 66" />
      </g>
      <path d="M30 34 Q36 26 46 24" stroke="var(--color-paper)" strokeOpacity=".55" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}
