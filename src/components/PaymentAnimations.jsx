import { useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Animations for the payment flow on /membership (motion.dev):
//  - <Hourglass />  sand runs down, then the glass flips over, forever
//                    (shown while we wait for the Stripe webhook)
//  - <Confetti />   one burst of confetti when membership has just unlocked
// Both are static / hidden when the visitor prefers reduced motion.

const GREEN = '#34d399'
const BLUE = '#60d0ff'
const PURPLE = '#a78bfa'
const SAND = '#fbbf24'

// One hourglass cycle: 0 → 0.75 sand runs, 0.75 → 1 the glass flips.
const CYCLE = 3.2
const loop = (times, ease = 'linear') => ({ duration: CYCLE, times, repeat: Infinity, ease })

// Glass outline (viewBox 0 0 60 80, neck at y = 40).
const GLASS = 'M15 8 C15 27 27 33 28 40 C27 47 15 53 15 72 L45 72 C45 53 33 47 32 40 C33 33 45 27 45 8 Z'

export function Hourglass({ size = 72 }) {
  const reduce = useReducedMotion()
  const sandStyle = { transformBox: 'fill-box', transformOrigin: '50% 100%' }

  return (
    <svg width={size} height={size * (80 / 60)} viewBox="0 0 60 80" aria-hidden="true" style={{ overflow: 'visible' }}>
      <defs>
        <clipPath id="ra-hourglass-glass">
          <path d={GLASS} />
        </clipPath>
        <linearGradient id="ra-hourglass-frame" x1="0" x2="1">
          <stop offset="0" stopColor={GREEN} />
          <stop offset="1" stopColor={BLUE} />
        </linearGradient>
      </defs>

      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: '30px 40px' }}
        animate={reduce ? undefined : { rotate: [0, 0, 180] }}
        transition={reduce ? undefined : loop([0, 0.75, 1], 'easeInOut')}
      >
        {/* glass */}
        <path d={GLASS} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" />

        <g clipPath="url(#ra-hourglass-glass)">
          {/* top sand: drains towards the neck */}
          <motion.rect
            x="10" y="17" width="40" height="23" fill={SAND}
            style={sandStyle}
            initial={false}
            animate={reduce ? { scaleY: 0.5 } : { scaleY: [1, 0, 0] }}
            transition={reduce ? undefined : loop([0, 0.75, 1])}
          />
          {/* falling stream through the neck */}
          {!reduce && (
            <motion.rect
              x="29.2" y="39" width="1.6" height="33" fill={SAND}
              animate={{ opacity: [0, 1, 1, 0, 0] }}
              transition={loop([0, 0.03, 0.72, 0.75, 1])}
            />
          )}
          {/* bottom sand: piles up */}
          <motion.rect
            x="10" y="55" width="40" height="17" fill={SAND}
            style={sandStyle}
            initial={false}
            animate={reduce ? { scaleY: 0.5 } : { scaleY: [0, 1, 1] }}
            transition={reduce ? undefined : loop([0, 0.75, 1])}
          />
        </g>

        {/* top and bottom caps */}
        <rect x="9" y="3" width="42" height="6" rx="3" fill="url(#ra-hourglass-frame)" />
        <rect x="9" y="71" width="42" height="6" rx="3" fill="url(#ra-hourglass-frame)" />
      </motion.g>
    </svg>
  )
}

const CONFETTI_COLORS = [GREEN, BLUE, PURPLE, SAND, '#ffffff']

// Small seeded random so every render of the same burst looks the same.
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function Confetti({ count = 44 }) {
  const reduce = useReducedMotion()
  const pieces = useMemo(() => {
    const r = rng(7)
    return Array.from({ length: count }, (_, i) => {
      const angle = -Math.PI / 2 + (r() - 0.5) * Math.PI * 0.95
      const power = 110 + r() * 150
      return {
        id: i,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: 6 + r() * 6,
        h: 4 + r() * 5,
        round: r() > 0.7,
        dx: Math.cos(angle) * power,
        up: Math.sin(angle) * power,
        fall: 220 + r() * 160,
        spin: (r() - 0.5) * 900,
        duration: 1.8 + r() * 0.9,
        delay: r() * 0.12,
      }
    })
  }, [count])

  if (reduce) return null

  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '50%', top: 70, width: 0, height: 0, pointerEvents: 'none', zIndex: 2 }}>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          style={{
            position: 'absolute',
            width: p.w,
            height: p.h,
            marginLeft: -p.w / 2,
            marginTop: -p.h / 2,
            background: p.color,
            borderRadius: p.round ? '50%' : 2,
          }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 0.4 }}
          animate={{
            x: [0, p.dx * 0.9, p.dx],
            y: [0, p.up, p.up + p.fall],
            rotate: p.spin,
            opacity: [1, 1, 0],
            scale: [0.4, 1, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            times: [0, 0.35, 1],
            ease: ['easeOut', 'easeIn'],
          }}
        />
      ))}
    </div>
  )
}
