// Оригинальные SVG-иллюстрации для каждой услуги. Единая палитра MOMENTO.
const C = {
  burg: '#380D19',
  cherry: '#65152A',
  red: '#C92743',
  cream: '#FFF7EF',
  champ: '#E8CDAA',
  dark: '#211519',
}

function Spark({ x, y, s = 1, fill = C.champ, cls = 'twinkle', d = 0 }) {
  return (
    <path
      className={cls}
      style={{ animationDelay: `${d}s` }}
      d="M0 -12 C1 -4 4 -1 12 0 C4 1 1 4 0 12 C-1 4 -4 1 -12 0 C-4 -1 -1 -4 0 -12Z"
      fill={fill}
      transform={`translate(${x} ${y}) scale(${s})`}
    />
  )
}

/* 1. Подарочная коробка */
function Box() {
  return (
    <>
      <ellipse cx="200" cy="372" rx="130" ry="14" fill="#000" opacity="0.3" />
      <circle cx="200" cy="215" r="170" fill="none" stroke={C.champ} strokeOpacity="0.16" />
      <circle cx="200" cy="215" r="132" fill="none" stroke={C.champ} strokeOpacity="0.1" strokeDasharray="2 8" />
      <g className="float-a">
        <rect x="82" y="196" width="236" height="168" rx="18" fill={C.cream} />
        <rect x="82" y="196" width="236" height="40" rx="18" fill="#000" opacity="0.07" />
        <rect x="176" y="196" width="48" height="168" fill={C.champ} />
        <rect x="64" y="160" width="272" height="56" rx="16" fill="#F6E7D3" />
        <rect x="176" y="160" width="48" height="56" fill={C.champ} />
        <rect x="64" y="204" width="272" height="12" rx="6" fill="#000" opacity="0.1" />
        {/* бант */}
        <path d="M200 160 C150 92 90 108 112 152 C128 178 182 170 200 160Z" fill={C.red} />
        <path d="M200 160 C250 92 310 108 288 152 C272 178 218 170 200 160Z" fill={C.red} />
        <path d="M200 160 C166 126 134 132 130 150 C150 164 184 168 200 160Z" fill="#000" opacity="0.14" />
        <path d="M200 160 C234 126 266 132 270 150 C250 164 216 168 200 160Z" fill="#000" opacity="0.14" />
        <ellipse cx="200" cy="158" rx="19" ry="16" fill="#E23B58" />
        {/* бирка */}
        <g transform="translate(270 238) rotate(10)">
          <rect width="46" height="60" rx="8" fill={C.cream} stroke={C.champ} />
          <path d="M23 34 C12 24 16 14 23 20 C30 14 34 24 23 34Z" fill={C.red} />
          <rect x="11" y="42" width="24" height="3" rx="1.5" fill={C.cherry} opacity="0.5" />
        </g>
      </g>
      <g className="float-b">
        <circle cx="76" cy="120" r="14" fill={C.champ} />
        <path d="M68 114 C72 110 78 110 82 114" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="72" y="102" width="8" height="6" rx="2" fill={C.cherry} />
      </g>
      <Spark x={330} y={92} s={1.2} />
      <Spark x={60} y={250} s={0.8} d={1} />
      <Spark x={344} y={250} s={0.7} d={2} />
      <Spark x={150} y={56} s={0.6} d={0.6} />
    </>
  )
}

/* 2. Видео */
function Video() {
  return (
    <>
      <g transform="translate(200 210) rotate(-8)" opacity="0.9">
        <rect x="-170" y="-60" width="340" height="120" rx="14" fill="#000" opacity="0.25" />
        {Array.from({ length: 7 }).map((_, i) => (
          <g key={i}>
            <rect x={-158 + i * 46} y="-48" width="36" height="96" rx="6" fill={i % 2 ? C.cherry : C.red} opacity="0.55" />
            <rect x={-158 + i * 46 + 12} y="-58" width="12" height="6" rx="2" fill={C.champ} opacity="0.5" />
            <rect x={-158 + i * 46 + 12} y="52" width="12" height="6" rx="2" fill={C.champ} opacity="0.5" />
          </g>
        ))}
      </g>
      <g className="float-a">
        <rect x="124" y="46" width="152" height="308" rx="26" fill={C.dark} />
        <rect x="132" y="54" width="136" height="292" rx="20" fill={C.cherry} />
        <circle cx="200" cy="140" r="70" fill={C.red} opacity="0.55" />
        <circle cx="200" cy="140" r="44" fill={C.cream} />
        <path d="M190 122 L222 140 L190 158Z" fill={C.red} />
        <rect x="150" y="250" width="100" height="8" rx="4" fill={C.cream} opacity="0.25" />
        <rect x="150" y="250" width="58" height="8" rx="4" fill={C.champ} />
        <circle cx="208" cy="254" r="7" fill={C.cream} />
        <rect x="150" y="280" width="64" height="6" rx="3" fill={C.cream} opacity="0.5" />
        <rect x="150" y="294" width="44" height="6" rx="3" fill={C.cream} opacity="0.3" />
        <rect x="172" y="50" width="56" height="12" rx="6" fill={C.dark} />
      </g>
      <g className="float-b">
        <path d="M312 96 C296 78 304 58 312 68 C320 58 328 78 312 96Z" fill={C.red} />
        <path d="M86 262 C74 248 80 232 86 240 C92 232 98 248 86 262Z" fill={C.champ} />
      </g>
      <Spark x={92} y={96} s={1} />
      <Spark x={330} y={300} s={0.8} d={1.4} />
    </>
  )
}

/* 3. Худи */
function Hoodie() {
  return (
    <>
      <ellipse cx="200" cy="360" rx="120" ry="12" fill={C.burg} opacity="0.22" />
      <g className="float-a">
        {/* рукава */}
        <path d="M122 140 L66 196 L52 322 L102 330 L116 240 L130 206Z" fill={C.burg} />
        <path d="M278 140 L334 196 L348 322 L298 330 L284 240 L270 206Z" fill={C.burg} />
        <rect x="50" y="314" width="54" height="22" rx="8" fill={C.cherry} transform="rotate(7 77 325)" />
        <rect x="296" y="314" width="54" height="22" rx="8" fill={C.cherry} transform="rotate(-7 323 325)" />
        {/* корпус */}
        <rect x="116" y="130" width="168" height="214" rx="20" fill={C.burg} />
        <rect x="116" y="326" width="168" height="26" rx="10" fill={C.cherry} />
        {/* капюшон */}
        <path d="M146 138 C142 84 168 52 200 52 C232 52 258 84 254 138 C236 160 164 160 146 138Z" fill="#4a1121" />
        <ellipse cx="200" cy="112" rx="36" ry="44" fill="#2a0a13" />
        <ellipse cx="200" cy="120" rx="26" ry="32" fill="#1b060d" />
        <path d="M168 150 C180 164 220 164 232 150" stroke={C.cherry} strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* шнурки */}
        <path d="M186 160 L182 214" stroke={C.champ} strokeWidth="4" strokeLinecap="round" />
        <path d="M214 160 L218 214" stroke={C.champ} strokeWidth="4" strokeLinecap="round" />
        <circle cx="182" cy="217" r="5" fill={C.champ} />
        <circle cx="218" cy="217" r="5" fill={C.champ} />
        {/* карман */}
        <path d="M146 282 H254 L264 326 H136Z" fill="#4a1121" />
        {/* вышивка */}
        <text x="200" y="262" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic" fontWeight="600" fontSize="30" fill={C.champ} letterSpacing="1">
          Анна
        </text>
        <path d="M156 272 H244" stroke={C.champ} strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
      </g>
      {/* игла с ниткой */}
      <g className="float-b">
        <path d="M252 274 C300 258 320 230 332 200" stroke={C.red} strokeWidth="3" fill="none" strokeDasharray="3 5" strokeLinecap="round" />
        <g transform="translate(338 186) rotate(28)">
          <rect x="-2" y="-28" width="4" height="56" rx="2" fill={C.cherry} />
          <ellipse cx="0" cy="-22" rx="1.6" ry="5" fill={C.champ} />
        </g>
      </g>
      <Spark x={86} y={80} s={1} fill={C.red} />
      <Spark x={330} y={96} s={0.7} fill={C.red} d={1} />
    </>
  )
}

/* 4. Иллюстрация */
function Illustration() {
  return (
    <>
      <path d="M70 120 C40 210 70 330 190 350 C310 364 372 270 344 170 C320 90 210 40 130 70 C100 82 80 96 70 120Z" fill={C.champ} opacity="0.5" />
      <path d="M96 150 C80 230 120 300 200 310 C280 318 330 250 316 190" stroke={C.red} strokeOpacity="0.25" strokeWidth="14" fill="none" strokeLinecap="round" />
      <g className="float-a">
        <g transform="rotate(-4 200 200)">
          <rect x="102" y="60" width="196" height="256" rx="10" fill={C.burg} />
          <rect x="114" y="72" width="172" height="232" rx="4" fill={C.cream} />
          {/* портрет */}
          <rect x="114" y="72" width="172" height="232" rx="4" fill={C.champ} opacity="0.55" />
          <path d="M114 304 C124 250 164 232 200 232 C236 232 276 250 286 304Z" fill={C.cherry} />
          <rect x="186" y="204" width="28" height="36" rx="10" fill="#F0C9A6" />
          <ellipse cx="200" cy="176" rx="38" ry="44" fill="#F5D3B3" />
          <path d="M160 176 C150 120 190 106 214 112 C246 120 256 150 240 190 C238 160 220 140 190 142 C176 146 166 160 160 176Z" fill={C.burg} />
          <circle cx="186" cy="182" r="3" fill={C.dark} />
          <circle cx="214" cy="182" r="3" fill={C.dark} />
          <path d="M190 200 C196 207 204 207 210 200" stroke={C.red} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="178" cy="194" r="6" fill={C.red} opacity="0.25" />
          <circle cx="222" cy="194" r="6" fill={C.red} opacity="0.25" />
          <Spark x={140} y={100} s={0.7} fill={C.red} />
          <Spark x={262} y={96} s={0.9} fill={C.cherry} d={1} />
        </g>
      </g>
      {/* кисть */}
      <g className="float-b">
        <g transform="translate(318 238) rotate(32)">
          <rect x="-5" y="-4" width="10" height="110" rx="5" fill={C.cherry} />
          <rect x="-6" y="-14" width="12" height="14" fill={C.champ} />
          <path d="M-6 -14 C-6 -46 0 -60 0 -60 C0 -60 6 -46 6 -14Z" fill={C.red} />
        </g>
        <circle cx="84" cy="318" r="16" fill={C.red} />
        <circle cx="116" cy="340" r="11" fill={C.champ} />
        <circle cx="62" cy="288" r="8" fill={C.cherry} />
      </g>
    </>
  )
}

/* 5. Сайт-история */
function Site() {
  return (
    <>
      <circle cx="200" cy="200" r="168" fill="none" stroke={C.champ} strokeOpacity="0.14" />
      <g className="float-a">
        <rect x="54" y="86" width="292" height="232" rx="18" fill={C.cream} />
        <path d="M54 104 a18 18 0 0 1 18 -18 H328 a18 18 0 0 1 18 18 V120 H54Z" fill={C.champ} />
        <circle cx="74" cy="103" r="5" fill={C.red} />
        <circle cx="90" cy="103" r="5" fill={C.cherry} />
        <circle cx="106" cy="103" r="5" fill="#fff" />
        <rect x="132" y="96" width="150" height="14" rx="7" fill="#fff" opacity="0.8" />
        {/* hero внутри */}
        <rect x="70" y="134" width="130" height="86" rx="10" fill={C.cherry} />
        <path d="M135 196 C108 174 116 148 135 160 C154 148 162 174 135 196Z" fill={C.champ} />
        <rect x="70" y="232" width="86" height="8" rx="4" fill={C.cherry} opacity="0.8" />
        <rect x="70" y="248" width="120" height="6" rx="3" fill={C.cherry} opacity="0.3" />
        <rect x="70" y="260" width="100" height="6" rx="3" fill={C.cherry} opacity="0.3" />
        {/* таймлайн */}
        <path d="M232 138 V282" stroke={C.champ} strokeWidth="3" />
        <circle cx="232" cy="146" r="7" fill={C.red} />
        <circle cx="232" cy="206" r="7" fill={C.red} />
        <circle cx="232" cy="266" r="7" fill={C.red} />
        {[146, 206, 266].map((y) => (
          <g key={y}>
            <rect x="248" y={y - 8} width="70" height="7" rx="3.5" fill={C.cherry} opacity="0.75" />
            <rect x="248" y={y + 4} width="48" height="5" rx="2.5" fill={C.cherry} opacity="0.3" />
          </g>
        ))}
        {/* плеер */}
        <rect x="70" y="284" width="130" height="22" rx="11" fill={C.burg} />
        <path d="M84 289 L84 301 L94 295Z" fill={C.cream} />
        <rect x="104" y="293" width="84" height="4" rx="2" fill={C.cream} opacity="0.3" />
        <rect x="104" y="293" width="40" height="4" rx="2" fill={C.champ} />
      </g>
      {/* QR */}
      <g className="float-b" transform="translate(284 258)">
        <rect width="78" height="78" rx="12" fill={C.champ} />
        <rect x="8" y="8" width="62" height="62" rx="6" fill={C.cream} />
        {[
          [14, 14, 16], [48, 14, 16], [14, 48, 16],
        ].map(([x, y, s], i) => (
          <g key={i}>
            <rect x={x} y={y} width={s} height={s} rx="3" fill={C.burg} />
            <rect x={x + 4} y={y + 4} width={s - 8} height={s - 8} rx="1" fill={C.cream} />
          </g>
        ))}
        {[[36, 16], [36, 28], [48, 38], [60, 38], [36, 48], [48, 52], [60, 60], [38, 60], [22, 38]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="8" height="8" rx="2" fill={C.burg} />
        ))}
      </g>
      <Spark x={56} y={62} s={1} />
      <Spark x={356} y={70} s={0.8} d={1.2} />
    </>
  )
}

/* 6. Цифровая открытка */
function Card() {
  return (
    <>
      <g transform="translate(200 90)">
        {[-84, -66, -48, -30, -12, 6, 24, 42, 60, 78].map((x, i) => {
          const h = [18, 34, 52, 26, 66, 40, 22, 48, 30, 16][i]
          return (
            <rect
              key={x}
              className="bar"
              style={{ animationDelay: `${i * 0.12}s` }}
              x={x}
              y={-h / 2}
              width="9"
              height={h}
              rx="4.5"
              fill={i % 3 === 0 ? C.red : C.champ}
            />
          )
        })}
      </g>
      <g className="float-a">
        {/* письмо */}
        <rect x="64" y="176" width="272" height="176" rx="16" fill={C.champ} />
        {/* открытка выглядывает */}
        <g transform="rotate(-4 200 200)">
          <rect x="94" y="136" width="212" height="170" rx="10" fill={C.cream} />
          <rect x="104" y="146" width="192" height="150" rx="6" fill="none" stroke={C.champ} />
          <path d="M200 206 C176 182 184 158 200 170 C216 158 224 182 200 206Z" fill={C.red} />
          <rect x="150" y="226" width="100" height="6" rx="3" fill={C.cherry} opacity="0.7" />
          <rect x="166" y="240" width="68" height="5" rx="2.5" fill={C.cherry} opacity="0.3" />
        </g>
        <path d="M64 192 C64 184 70 176 80 176 H320 C330 176 336 184 336 192 L214 282 C206 288 194 288 186 282Z" fill="#F2DDBE" />
        <path d="M64 352 L172 262 M336 352 L228 262" stroke="#C9A877" strokeWidth="2" opacity="0.6" />
        <path d="M64 192 L186 282 C194 288 206 288 214 282 L336 192" fill="none" stroke="#C9A877" strokeWidth="2" opacity="0.6" />
        <circle cx="200" cy="262" r="13" fill={C.red} />
        <path d="M200 270 C192 264 194 257 200 260 C206 257 208 264 200 270Z" fill={C.cream} />
      </g>
      <Spark x={64} y={120} s={1.1} />
      <Spark x={340} y={140} s={0.8} d={1} />
      <Spark x={344} y={330} s={0.7} d={2} />
    </>
  )
}

const ARTS = { box: Box, video: Video, hoodie: Hoodie, illustration: Illustration, site: Site, card: Card }

export default function ServiceArt({ id, className, title }) {
  const Art = ARTS[id]
  if (!Art) return null
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid meet"
    >
      <Art />
    </svg>
  )
}
