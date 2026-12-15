import { useId, useRef } from 'react'

// ─────────────────────────────────────────────────────────────
// LogoBall: logo RaisingAmsterdam (modrá kulička „R A'dam“, stejná jako
// ikonka appky), čisté SVG bez knihoven, takže se ukáže hned.
// Animace (Zdeny 15. 12. 2026, varianta 1 „Propíše se“):
//   kulička vyskočí → R se napíše tah po tahu → naskočí A'dam → přejede odlesk.
// Ťuknutím se přehraje znovu. Kdo má vypnuté animace, vidí rovnou hotové logo.
// Styly: .ra-logo v index.css. Nahrazuje Logo3D (3D glóbus, ~600 kB z CDN).
// ─────────────────────────────────────────────────────────────

export default function LogoBall({ size = 84 }) {
  const uid = useId().replace(/:/g, '')
  const ref = useRef(null)

  const replay = () => {
    const el = ref.current
    if (!el) return
    el.classList.remove('ra-logo--play')
    void el.getBoundingClientRect() // restart CSS animace
    el.classList.add('ra-logo--play')
  }

  return (
    <svg
      ref={ref}
      className="ra-logo ra-logo--play"
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="RaisingAmsterdam"
      onClick={replay}
    >
      <defs>
        <radialGradient id={`rb-${uid}`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#8fd0fb" />
          <stop offset=".35" stopColor="#4a9bea" />
          <stop offset=".7" stopColor="#2b72cf" />
          <stop offset="1" stopColor="#16408a" />
        </radialGradient>
        <linearGradient id={`rs-${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`rc-${uid}`}>
          <circle cx="100" cy="100" r="88" />
        </clipPath>
      </defs>
      <g className="ra-logo__ball">
        <circle cx="100" cy="100" r="88" fill={`url(#rb-${uid})`} />
        <g clipPath={`url(#rc-${uid})`}>
          <rect className="ra-logo__shine" x="70" y="0" width="34" height="200" fill={`url(#rs-${uid})`} />
        </g>
        <path className="ra-logo__r ra-logo__r1" pathLength="1" d="M86 50 V104" />
        <path className="ra-logo__r ra-logo__r2" pathLength="1" d="M86 56.25 H101 a14 14 0 0 1 0 28 H86" />
        <path className="ra-logo__r ra-logo__r3" pathLength="1" d="M99 84 L118 104" />
        <text className="ra-logo__adam" x="100" y="140" textAnchor="middle">
          <tspan>A</tspan>
          <tspan>'</tspan>
          <tspan>d</tspan>
          <tspan>a</tspan>
          <tspan>m</tspan>
        </text>
      </g>
    </svg>
  )
}
