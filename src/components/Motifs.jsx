/* Large line-art motifs — one per celebration. Rendered with currentColor so
   each theme can tint them from CSS. */

export function EventMotif({ name, className = '' }) {
  const props = {
    className: `event-motif event-motif-${name} ${className}`.trim(),
    viewBox: '0 0 400 400',
    fill: 'none',
    'aria-hidden': true,
  }

  if (name === 'haldi') {
    return (
      <svg {...props}>
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <circle cx="200" cy="200" r="58" />
          <circle cx="200" cy="200" r="46" opacity="0.55" />
          <circle cx="200" cy="200" r="28" opacity="0.4" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180
            const inner = i % 2 ? 86 : 74
            const outer = i % 2 ? 138 : 172
            return (
              <path
                key={`ray-${i}`}
                d={`M${200 + Math.cos(angle) * inner} ${200 + Math.sin(angle) * inner} L${
                  200 + Math.cos(angle) * outer
                } ${200 + Math.sin(angle) * outer}`}
                opacity={i % 2 ? 0.35 : 0.6}
              />
            )
          })}
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 22.5 * Math.PI) / 180
            const radius = i % 2 ? 104 : 122
            return (
              <circle
                key={`dot-${i}`}
                cx={200 + Math.cos(angle) * radius}
                cy={200 + Math.sin(angle) * radius}
                r={i % 2 ? 3 : 4.5}
                fill="currentColor"
                stroke="none"
                opacity="0.5"
              />
            )
          })}
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={`petal-${i}`} transform={`rotate(${i * 45} 200 200)`}>
              <path d="M200 142c10 12 10 26 0 40-10-14-10-28 0-40Z" opacity="0.65" />
            </g>
          ))}
          <path d="M186 208c8-12 20-12 28 0" strokeWidth="1.4" />
        </g>
      </svg>
    )
  }

  if (name === 'mehndi') {
    return (
      <svg {...props}>
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M232 76c42 26 58 82 34 128-25 49-84 68-132 43-41-21-55-73-29-110 22-31 65-34 90-9 21 21 17 57-8 70-21 11-48 0-54-23-5-19 7-37 25-42"
            opacity="0.85"
          />
          <path
            d="M232 76c-14 22-18 50-12 78 5 25 19 45 40 57"
            opacity="0.4"
          />
          <path
            d="M117 132c-7-20-4-39 10-53 12-12 28-15 43-10"
            opacity="0.5"
          />
          <path d="M108 213c-3-18 1-36 12-51" opacity="0.45" />
          {Array.from({ length: 10 }).map((_, i) => {
            const t = i / 9
            const angle = Math.PI * (0.55 + t * 1.5)
            const x = 200 + Math.cos(angle) * (118 + i * 1.4)
            const y = 196 + Math.sin(angle) * (120 + i * 1.4)
            return (
              <g key={`bead-${i}`}>
                <circle cx={x} cy={y} r={i % 2 ? 2.4 : 3.8} fill="currentColor" stroke="none" opacity="0.55" />
                {i % 2 ? null : <circle cx={x} cy={y} r={7} opacity="0.2" />}
              </g>
            )
          })}
          <path d="M200 306c-12-16-12-34 0-50 12 16 12 34 0 50Z" opacity="0.6" />
          <path d="M166 330c-16-8-24-22-20-36 18 2 30 14 30 30" opacity="0.5" />
          <path d="M234 330c16-8 24-22 20-36-18 2-30 14-30 30" opacity="0.5" />
          <path d="M176 356h48" opacity="0.4" />
          <circle cx="200" cy="356" r="3.5" fill="currentColor" stroke="none" opacity="0.6" />
        </g>
      </svg>
    )
  }

  if (name === 'sangeet') {
    return (
      <svg {...props}>
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 352c-9-78-9-156 0-244" opacity="0.8" />
          <ellipse cx="200" cy="156" rx="44" ry="62" opacity="0.9" />
          <ellipse cx="200" cy="156" rx="29" ry="44" opacity="0.6" />
          <circle cx="200" cy="156" r="16" opacity="0.8" />
          <circle cx="200" cy="156" r="7" fill="currentColor" stroke="none" opacity="0.65" />
          {Array.from({ length: 14 }).map((_, i) => {
            const angle = (i / 14) * Math.PI * 2
            return (
              <circle
                key={`eye-${i}`}
                cx={200 + Math.cos(angle) * 22}
                cy={156 + Math.sin(angle) * 32}
                r="1.8"
                fill="currentColor"
                stroke="none"
                opacity="0.5"
              />
            )
          })}
          {Array.from({ length: 11 }).map((_, i) => {
            const y = 176 + i * 15
            const spread = 58 + i * 8
            return (
              <g key={`barb-${i}`} opacity={0.62 - i * 0.03}>
                <path
                  d={`M200 ${y} C${200 - spread * 0.35} ${y + 12} ${200 - spread * 0.8} ${
                    y + 30
                  } ${200 - spread} ${y + 52}`}
                />
                <path
                  d={`M200 ${y} C${200 + spread * 0.35} ${y + 12} ${200 + spread * 0.8} ${
                    y + 30
                  } ${200 + spread} ${y + 52}`}
                />
              </g>
            )
          })}
          <path d="M196 116c4-8 4-16 0-24M204 116c-4-8-4-16 0-24" opacity="0.5" />
        </g>
        <g fill="currentColor" opacity="0.55">
          <circle cx="92" cy="96" r="3" />
          <circle cx="312" cy="120" r="2.4" />
          <circle cx="76" cy="236" r="2" />
          <circle cx="330" cy="262" r="2.8" />
          <path d="M296 70l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" opacity="0.6" />
          <path d="M104 310l2.4 7 7 2.4-7 2.4-2.4 7-2.4-7-7-2.4 7-2.4Z" opacity="0.45" />
        </g>
      </svg>
    )
  }

  return (
    <svg {...props}>
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M74 344V204c0-70 56-126 126-126s126 56 126 126v140" opacity="0.75" />
        <path d="M92 344V208c0-60 48-108 108-108s108 48 108 108v136" opacity="0.4" />
        <path d="M156 96c0-26 19-46 44-46s44 20 44 46Z" opacity="0.7" />
        <path d="M156 96c0-26 19-46 44-46s44 20 44 46" />
        <path d="M200 50V32" opacity="0.8" />
        <circle cx="200" cy="25" r="6" fill="currentColor" stroke="none" opacity="0.6" />
        <path d="M208 38l20 7-20 7Z" fill="currentColor" stroke="none" opacity="0.5" />
        <path d="M148 98h104" />
        <path d="M74 236V344M326 236V344" opacity="0.5" />
        <path d="M112 236v108M288 236v108" opacity="0.35" />
        <path d="M104 236h16M280 236h16" opacity="0.5" />
        <path d="M112 160v48M288 160v48" opacity="0.3" />
        <path d="M84 186q58 44 116 0" opacity="0.65" />
        <path d="M200 186q58 44 116 0" opacity="0.65" />
        {Array.from({ length: 7 }).map((_, i) => {
          const t = i / 6
          const x1 = 84 + t * 116
          const y1 = 186 + Math.sin(Math.PI * t) * 30
          const x2 = 200 + t * 116
          const y2 = 186 + Math.sin(Math.PI * t) * 30
          return (
            <g key={`swag-${i}`} fill="currentColor" stroke="none" opacity="0.55">
              <circle cx={x1} cy={y1} r="4" />
              <circle cx={x2} cy={y2} r="4" />
            </g>
          )
        })}
        <circle cx="152" cy="294" r="22" opacity="0.7" />
        <circle cx="248" cy="294" r="22" opacity="0.7" />
        <circle cx="152" cy="294" r="14" opacity="0.35" />
        <circle cx="248" cy="294" r="14" opacity="0.35" />
        <path d="M168 286c8-8 18-8 26 0" opacity="0.5" />
        <path d="M200 356c-12-14-12-28 0-42 12 14 12 28 0 42Z" opacity="0.6" />
        <path d="M178 358c-12-4-18-13-16-23 12 1 21 9 22 19" opacity="0.4" />
        <path d="M222 358c12-4 18-13 16-23-12 1-21 9-22 19" opacity="0.4" />
      </g>
    </svg>
  )
}
