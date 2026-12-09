/**
 * Original abstract artwork for each project card.
 * These are illustrations, not screenshots. Real screenshots replace them once supplied.
 */
export function ProjectArt({ slug }: { slug: string }) {
  switch (slug) {
    case 'korea-unlocked':
      return <PatternMap />;
    case 'ecobin-tracker':
      return <BinRings />;
    case 'fresh-rotten-detection':
      return <TileScan />;
    case 'cert-registry':
      return <ChainBlocks />;
    default:
      return <PipelineBars />;
  }
}

function PatternMap() {
  const dots: { x: number; y: number; r: number; hot: boolean }[] = [];
  const hot = new Set(['3-2', '4-2', '4-3', '9-4', '10-4', '10-5', '14-1', '15-2']);
  for (let cx = 0; cx < 20; cx++) {
    for (let cy = 0; cy < 9; cy++) {
      // A loose, Korea-like landmass: trim the corners.
      if ((cx < 2 && cy < 3) || (cx > 16 && cy > 6) || (cx < 3 && cy > 6)) continue;
      const key = `${cx}-${cy}`;
      dots.push({ x: 40 + cx * 34, y: 40 + cy * 34, r: hot.has(key) ? 7 : 3, hot: hot.has(key) });
    }
  }
  return (
    <svg className="art" viewBox="0 0 720 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="ku-glow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="720" height="360" fill="url(#ku-glow)" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.hot ? 'var(--accent)' : 'var(--line-2)'} opacity={d.hot ? 0.95 : 0.8}>
          {d.hot && <animate attributeName="r" values="5;9;5" dur="3.2s" repeatCount="indefinite" begin={`${(i % 5) * 0.4}s`} />}
        </circle>
      ))}
      <path d="M142 142 Q320 60 380 176 T600 150" fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 6" />
    </svg>
  );
}

function BinRings() {
  return (
    <svg className="art" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g transform="translate(200 180)">
        {[150, 112, 76].map((r, i) => (
          <circle key={r} r={r} fill="none" stroke="var(--accent)" strokeOpacity={0.18 + i * 0.12} strokeWidth="1.5" strokeDasharray={i === 1 ? '3 9' : undefined} />
        ))}
        <rect x="-34" y="-30" width="68" height="78" rx="10" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
        <path d="M-44 -34h88M-14 -34v-12h28v12" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        <path d="M-14 -8v40M0 -8v40M14 -8v40" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        <circle r="150" fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="30 900">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="14s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
}

function TileScan() {
  const tones = ['#6fbf73', '#8fd18a', '#a8723a', '#7a4f2a', '#6fbf73', '#93c77f', '#8b5a2b', '#78b66f', '#a8723a', '#6fbf73', '#7a4f2a', '#8fd18a'];
  return (
    <svg className="art" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="480" height="300" fill="var(--surface)" />
      {tones.map((c, i) => (
        <rect key={i} x={36 + (i % 4) * 106} y={34 + Math.floor(i / 4) * 80} width="92" height="66" rx="10" fill={c} opacity="0.75" />
      ))}
      <rect x="0" y="0" width="480" height="4" fill="var(--accent)">
        <animate attributeName="y" values="0;296;0" dur="5s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

function ChainBlocks() {
  // Four linked blocks, each holding a hash-like grid. The last one is highlighted as the verified record.
  const blocks = [0, 1, 2, 3];
  return (
    <svg className="art" viewBox="0 0 640 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {blocks.map((b) => {
        const x = 30 + b * 152;
        const hot = b === 3;
        return (
          <g key={b}>
            {b < 3 && <line x1={x + 112} y1="120" x2={x + 152} y2="120" stroke="var(--dim)" strokeWidth="2" strokeDasharray="4 5" />}
            <rect x={x} y="70" width="112" height="100" rx="12" fill="var(--surface-2)" stroke={hot ? 'var(--accent)' : 'var(--line-2)'} strokeWidth={hot ? 2 : 1.5} />
            {Array.from({ length: 12 }, (_, i) => (
              <rect
                key={i}
                x={x + 14 + (i % 4) * 22}
                y={84 + Math.floor(i / 4) * 22}
                width="14"
                height="14"
                rx="3"
                fill={hot && i % 3 === 0 ? 'var(--accent)' : 'var(--line-2)'}
                opacity={hot ? 0.95 : 0.6}
              />
            ))}
          </g>
        );
      })}
      <text x="30" y="210" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="2" fill="var(--dim)">
        SHA-256 · RECORDED ON-CHAIN
      </text>
    </svg>
  );
}

function PipelineBars() {
  const cols = [
    [38, 12, 52, 20, 44, 16, 58],
    [30, 30, 44, 36, 48, 34, 50],
    [24, 36, 42, 48, 54, 60, 66],
    [20, 34, 48, 62, 76, 90, 104],
  ];
  return (
    <svg className="art" viewBox="0 0 640 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {cols.map((col, ci) =>
        col.map((h, i) => (
          <rect
            key={`${ci}-${i}`}
            x={34 + ci * 150 + i * 16}
            y={190 - h * 1.5}
            width="10"
            height={h * 1.5}
            rx="3"
            fill={ci === 3 ? 'var(--accent)' : 'var(--line-2)'}
            opacity={ci === 3 ? 0.95 : 0.7}
          />
        )),
      )}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${150 + i * 150} 120h28m-8 -8 8 8-8 8`} fill="none" stroke="var(--dim)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {['RAW', 'CLEAN', 'ANALYZE', 'INSIGHT'].map((t, i) => (
        <text key={t} x={34 + i * 150} y="222" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="2" fill={i === 3 ? 'var(--accent)' : 'var(--dim)'}>
          {t}
        </text>
      ))}
    </svg>
  );
}
