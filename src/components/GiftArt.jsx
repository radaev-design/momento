import { motion, useReducedMotion } from 'framer-motion'

function Sparkle({ x, y, s = 1, delay = 0, reduce }) {
  return (
    <motion.path
      d="M0 -14 C1 -4 4 -1 14 0 C4 1 1 4 0 14 C-1 4 -4 1 -14 0 C-4 -1 -1 -4 0 -14Z"
      fill="#E8CDAA"
      transform={`translate(${x} ${y}) scale(${s})`}
      initial={{ opacity: reduce ? 0.8 : 0.2 }}
      animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
      transition={{ duration: 3.2, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  )
}

export default function GiftArt() {
  const reduce = useReducedMotion()

  const lidAnim = reduce ? undefined : { y: [0, -34, -34, 0] }
  const glowAnim = reduce ? undefined : { opacity: [0, 0.95, 0.95, 0] }
  const loop = { duration: 5, times: [0, 0.35, 0.7, 1], repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }

  return (
    <motion.svg
      viewBox="0 0 520 560"
      role="img"
      aria-label="Иллюстрация подарочной коробки с алой лентой"
      initial={reduce ? false : { opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <defs>
        <linearGradient id="gBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DC3452" />
          <stop offset="0.55" stopColor="#C92743" />
          <stop offset="1" stopColor="#65152A" />
        </linearGradient>
        <linearGradient id="gLid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E23B58" />
          <stop offset="1" stopColor="#8F1D36" />
        </linearGradient>
        <linearGradient id="gRibbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D9B98E" />
          <stop offset="0.5" stopColor="#F4E2C6" />
          <stop offset="1" stopColor="#D9B98E" />
        </linearGradient>
        <radialGradient id="gGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF7EF" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#E8CDAA" stopOpacity="0.55" />
          <stop offset="1" stopColor="#E8CDAA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="260" cy="512" rx="170" ry="20" fill="#000" opacity="0.35" />
      <circle cx="260" cy="300" r="236" fill="none" stroke="#E8CDAA" strokeOpacity="0.12" />
      <circle cx="260" cy="300" r="190" fill="none" stroke="#E8CDAA" strokeOpacity="0.08" strokeDasharray="2 8" />

      <motion.ellipse
        cx="260" cy="196" rx="150" ry="110" fill="url(#gGlow)"
        initial={{ opacity: reduce ? 0.5 : 0 }} animate={glowAnim} transition={loop}
      />

      <g>
        <rect x="110" y="250" width="300" height="240" rx="22" fill="url(#gBody)" />
        <rect x="110" y="250" width="300" height="60" rx="22" fill="url(#gShade)" />
        <rect x="236" y="250" width="48" height="240" fill="url(#gRibbon)" />
        <rect x="236" y="250" width="6" height="240" fill="#000" opacity="0.08" />
      </g>

      <motion.g animate={lidAnim} transition={loop}>
        <rect x="88" y="196" width="344" height="76" rx="20" fill="url(#gLid)" />
        <rect x="236" y="196" width="48" height="76" fill="url(#gRibbon)" />
        <rect x="88" y="258" width="344" height="14" rx="7" fill="#000" opacity="0.16" />
        <path d="M260 196 C196 112 112 134 146 190 C168 224 238 214 260 196Z" fill="url(#gRibbon)" />
        <path d="M260 196 C324 112 408 134 374 190 C352 224 282 214 260 196Z" fill="url(#gRibbon)" />
        <path d="M260 196 C214 150 172 160 170 184 C196 200 238 204 260 196Z" fill="#000" opacity="0.1" />
        <path d="M260 196 C306 150 348 160 350 184 C324 200 282 204 260 196Z" fill="#000" opacity="0.1" />
        <ellipse cx="260" cy="196" rx="24" ry="20" fill="#F4E2C6" />
        <ellipse cx="260" cy="196" rx="24" ry="20" fill="none" stroke="#C9A877" strokeWidth="1.5" />
      </motion.g>

      <motion.g animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
        <g transform="translate(372 96) rotate(11)">
          <rect width="104" height="136" rx="14" fill="#FFF7EF" />
          <rect x="8" y="8" width="88" height="120" rx="9" fill="none" stroke="#E8CDAA" />
          <path d="M52 62 C34 44 42 24 52 34 C62 24 70 44 52 62Z" fill="#C92743" />
          <rect x="24" y="82" width="56" height="4" rx="2" fill="#65152A" opacity="0.8" />
          <rect x="32" y="94" width="40" height="3" rx="1.5" fill="#65152A" opacity="0.35" />
          <rect x="36" y="104" width="32" height="3" rx="1.5" fill="#65152A" opacity="0.35" />
        </g>
      </motion.g>

      <Sparkle x={70} y={150} s={1.1} delay={0} reduce={reduce} />
      <Sparkle x={448} y={330} s={0.8} delay={1.1} reduce={reduce} />
      <Sparkle x={92} y={420} s={0.7} delay={2} reduce={reduce} />
      <Sparkle x={300} y={64} s={0.6} delay={0.6} reduce={reduce} />
    </motion.svg>
  )
}
