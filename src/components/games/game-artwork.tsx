import type { ReactNode } from 'react';
import type { ArtKey, GamePalette } from '@/data/games';

function Meeple({ x, y, scale = 1, color, ink }: { x: number; y: number; scale?: number; color: string; ink: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle cx="12" cy="5.5" r="4" fill={color} stroke={ink} strokeWidth="1.6" />
      <path
        d="M8 10h8l5 6-2.4 2-2.6-2.8v4l3.6 7.4h-3.5L12 21.8 8 26.6H4.4L8 19.2v-4l-2.6 2.8L3 16z"
        fill={color}
        stroke={ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </g>
  );
}

function cardShape(x: number, y: number, rotate: number, fill: string, ink: string, children: ReactNode) {
  return (
    <g transform={`rotate(${rotate} ${x + 40} ${y + 58})`}>
      <rect x={x} y={y} width="80" height="116" rx="11" fill={fill} stroke={ink} strokeWidth="4" />
      {children}
    </g>
  );
}

function motif(artKey: ArtKey, p: GamePalette): ReactNode {
  switch (artKey) {
    case 'cards-wild':
      return (
        <>
          {cardShape(68, 44, -16, p.soft, p.ink, <ellipse cx="108" cy="102" rx="20" ry="34" fill={p.accent} stroke={p.ink} strokeWidth="3" transform="rotate(18 108 102)" />)}
          {cardShape(172, 44, 16, p.soft, p.ink, <ellipse cx="212" cy="102" rx="20" ry="34" fill={p.ink} stroke={p.ink} strokeWidth="3" transform="rotate(-18 212 102)" opacity="0.85" />)}
          {cardShape(120, 30, 0, p.soft, p.ink, (
            <>
              <ellipse cx="160" cy="88" rx="25" ry="40" fill={p.accent} stroke={p.ink} strokeWidth="4" transform="rotate(20 160 88)" />
              <circle cx="138" cy="46" r="8" fill={p.ink} />
              <circle cx="182" cy="130" r="8" fill={p.ink} />
              <circle cx="132" cy="128" r="6" fill={p.accent} opacity="0.8" />
              <circle cx="188" cy="46" r="6" fill={p.accent} opacity="0.8" />
            </>
          ))}
          <circle cx="52" cy="36" r="7" fill={p.soft} opacity="0.85" />
          <circle cx="274" cy="160" r="9" fill={p.ink} opacity="0.35" />
        </>
      );

    case 'cards-reverse':
      return (
        <>
          {cardShape(76, 44, -12, p.soft, p.ink, (
            <>
              <path d="M108 78a26 26 0 0 1 44 12" fill="none" stroke={p.accent} strokeWidth="8" strokeLinecap="round" />
              <path d="M150 84l6 16-16-2z" fill={p.accent} />
              <path d="M132 126a26 26 0 0 1-44-12" fill="none" stroke={p.ink} strokeWidth="8" strokeLinecap="round" />
              <path d="M90 120l-6-16 16 2z" fill={p.ink} />
            </>
          ))}
          {cardShape(164, 44, 12, p.accent, p.ink, (
            <>
              <rect x="186" y="58" width="36" height="64" rx="7" fill={p.soft} stroke={p.ink} strokeWidth="3" transform="rotate(-10 204 90)" />
              <path d="M194 86l20 20m0-20l-20 20" stroke={p.ink} strokeWidth="5" strokeLinecap="round" />
            </>
          ))}
          <circle cx="54" cy="150" r="8" fill={p.accent} opacity="0.75" />
          <circle cx="270" cy="44" r="6" fill={p.soft} />
        </>
      );

    case 'meeples':
      return (
        <>
          <g transform="translate(42 36)">
            <rect x="0" y="0" width="112" height="64" rx="9" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M8 48c22-26 38-18 52-34 14 14 34 8 44 26v16H8z" fill={p.accent} opacity="0.8" />
            <path d="M8 44c20 2 34-8 48-22 8 12 26 14 48 8v26H8z" fill={p.ink} opacity="0.25" />
            <rect x="128" y="0" width="112" height="64" rx="9" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M140 14h58v22h-44v16h-14z" fill={p.accent} />
            <path d="M210 12c10 0 18 8 18 18s-8 18-18 18h-8V12z" fill={p.ink} opacity="0.24" />
          </g>
          <g transform="translate(42 108)">
            <rect x="0" y="0" width="240" height="58" rx="9" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M0 44c44-22 88 8 128-8s78 0 112 10v12H0z" fill={p.accent} opacity="0.65" />
            <path d="M30 44c20-20 40-12 56-28M132 44c16-18 36-20 52-8s30 12 44 4" stroke={p.ink} strokeWidth="4" fill="none" opacity="0.5" />
          </g>
          <Meeple x={104} y={84} scale={1.55} color={p.ink} ink={p.ink} />
          <Meeple x={146} y={80} scale={1.55} color={p.accent} ink={p.ink} />
          <circle cx="272" cy="166" r="8" fill={p.soft} />
          <circle cx="44" cy="182" r="6" fill={p.soft} opacity="0.8" />
        </>
      );

    case 'azulejos':
      return (
        <>
          {[
            [86, 100, p.soft, p.accent],
            [160, 100, p.accent, p.soft],
            [234, 100, p.soft, p.ink],
          ].map(([cx, cy, tile, inner], index) => (
            <g key={index} transform={`rotate(45 ${cx} ${cy})`}>
              <rect x={Number(cx) - 34} y={Number(cy) - 34} width="68" height="68" rx="8" fill={String(tile)} stroke={p.ink} strokeWidth="4" />
              <rect x={Number(cx) - 20} y={Number(cy) - 20} width="40" height="40" rx="4" fill="none" stroke={String(inner)} strokeWidth="4" />
              <rect x={Number(cx) - 9} y={Number(cy) - 9} width="18" height="18" rx="2" fill={String(inner)} />
            </g>
          ))}
          <circle cx="160" cy="28" r="6" fill={p.soft} />
          <circle cx="160" cy="172" r="6" fill={p.soft} />
          <circle cx="42" cy="44" r="5" fill={p.soft} opacity="0.8" />
          <circle cx="278" cy="156" r="5" fill={p.soft} opacity="0.8" />
          <path d="M28 168h36M256 32h36" stroke={p.soft} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        </>
      );

    case 'charades':
      return (
        <>
          <path d="M36 158c40 0 30-46 74-46s38 44 82 44 34-56 86-56" fill="none" stroke={p.ink} strokeWidth="5" strokeDasharray="2 13" strokeLinecap="round" opacity="0.55" />
          {[
            [36, 158, p.soft],
            [110, 112, p.accent],
            [192, 156, p.soft],
            [278, 100, p.accent],
          ].map(([cx, cy, fill], index) => (
            <circle key={index} cx={Number(cx)} cy={Number(cy)} r="13" fill={String(fill)} stroke={p.ink} strokeWidth="4" />
          ))}
          <g transform="rotate(-5 160 84)">
            <rect x="92" y="34" width="136" height="92" rx="12" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <rect x="104" y="46" width="34" height="34" rx="9" fill={p.accent} stroke={p.ink} strokeWidth="3" />
            <path d="M112 60h18v9h-9v7h-9z" fill={p.soft} />
            <circle cx="164" cy="63" r="16" fill="none" stroke={p.ink} strokeWidth="4" />
            <path d="M154 63l8 8 12-16" fill="none" stroke={p.ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="104" y="90" width="112" height="10" rx="5" fill={p.ink} opacity="0.25" />
            <rect x="104" y="106" width="74" height="10" rx="5" fill={p.ink} opacity="0.25" />
            <circle cx="200" cy="104" r="10" fill={p.accent} stroke={p.ink} strokeWidth="3" />
          </g>
          <g transform="translate(242 56) rotate(12)">
            <rect x="0" y="0" width="42" height="42" rx="8" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <path d="M12 30l6-18 12 18z" fill={p.soft} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
          </g>
        </>
      );

    case 'birds':
      return (
        <>
          <circle cx="250" cy="48" r="26" fill={p.soft} opacity="0.9" />
          <path d="M0 150c40-34 78-26 110-4 34-42 84-46 122-10 28-24 62-24 88-8v72H0z" fill={p.ink} opacity="0.28" />
          <path d="M0 170c46-24 88-14 124 2 38-28 92-30 132-4 22-10 44-10 64-2v34H0z" fill={p.accent} opacity="0.85" />
          <g fill="none" stroke={p.soft} strokeWidth="5" strokeLinecap="round">
            <path d="M66 78q14-16 28 0M94 78q14-16 28 0" />
            <path d="M142 46q10-12 20 0M162 46q10-12 20 0" />
            <path d="M196 96q12-14 24 0M220 96q12-14 24 0" />
          </g>
          <g transform="translate(46 148)">
            <ellipse cx="20" cy="20" rx="22" ry="15" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />
            <circle cx="40" cy="14" r="9" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />
            <path d="M48 14l10 4-10 4z" fill={p.accent} stroke={p.ink} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M8 22l-10-6v16z" fill={p.soft} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
            <circle cx="43" cy="12" r="1.8" fill={p.ink} />
            <path d="M16 34v8M26 34v8" stroke={p.ink} strokeWidth="3" strokeLinecap="round" />
          </g>
          <g transform="translate(238 152)">
            <ellipse cx="22" cy="18" rx="18" ry="12" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />
            <circle cx="38" cy="13" r="8" fill={p.soft} stroke={p.ink} strokeWidth="3.5" />
            <path d="M45 13l9 3-9 4z" fill={p.ink} />
            <ellipse cx="8" cy="34" rx="7" ry="9" fill={p.soft} stroke={p.ink} strokeWidth="3" />
            <ellipse cx="22" cy="36" rx="7" ry="9" fill={p.soft} stroke={p.ink} strokeWidth="3" />
            <ellipse cx="36" cy="34" rx="7" ry="9" fill={p.soft} stroke={p.ink} strokeWidth="3" />
          </g>
        </>
      );

    case 'fish':
      return (
        <>
          <g fill={p.soft} opacity="0.55">
            <circle cx="60" cy="46" r="8" />
            <circle cx="76" cy="30" r="5" />
            <circle cx="88" cy="48" r="4" />
            <circle cx="236" cy="34" r="6" />
            <circle cx="252" cy="24" r="4" />
          </g>
          <path d="M0 162c30-16 54 12 86 2 28-10 50 10 82 0 34-10 58 10 92 2 24-6 42 4 60 8v26H0z" fill={p.ink} opacity="0.3" />
          <g transform="translate(72 76)">
            <path d="M0 30c20-34 76-34 104 0-28 34-84 34-104 0z" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <path d="M0 30L-30 8v44z" fill={p.soft} stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
            <circle cx="78" cy="22" r="6" fill={p.soft} stroke={p.ink} strokeWidth="3" />
            <circle cx="79" cy="22" r="2" fill={p.ink} />
            <path d="M40 12c8 12 8 24 0 36M58 8c8 14 8 28 0 44" fill="none" stroke={p.ink} strokeWidth="3.5" opacity="0.55" />
          </g>
          <g transform="translate(206 128) scale(0.62)">
            <path d="M0 30c20-34 76-34 104 0-28 34-84 34-104 0z" fill={p.soft} stroke={p.ink} strokeWidth="5" />
            <path d="M0 30L-30 8v44z" fill={p.accent} stroke={p.ink} strokeWidth="5" strokeLinejoin="round" />
            <circle cx="78" cy="22" r="6" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <circle cx="79" cy="22" r="2.4" fill={p.ink} />
          </g>
          <path d="M270 186c-12-22 14-32 0-56s12-32 4-48M292 186c-10-18 10-28 0-48" fill="none" stroke={p.soft} strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        </>
      );

    case 'dragons':
      return (
        <>
          <path d="M22 182V94c0-42 42-66 92-66h96c50 0 88 26 88 66v88z" fill={p.soft} opacity="0.22" />
          <path d="M58 182V102c0-30 30-48 68-48h68c38 0 68 18 68 48v80z" fill={p.ink} opacity="0.38" />
          <g transform="translate(96 58)">
            <path d="M44 76c-16-34 2-62 32-62 24 0 40 16 48 34l30 18-26 6c-4 22-22 36-46 36-18 0-32-12-38-32z" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <path d="M64 38C48 12 74 2 96 22c12-20 34-10 24 24-14 6-38 4-56-8z" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M120 70l28 14-24 8z" fill={p.accent} stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
            <path d="M4 96c18-8 28-28 20-46 18 8 26 26 22 44" fill="none" stroke={p.soft} strokeWidth="7" strokeLinecap="round" />
            <circle cx="94" cy="54" r="4" fill={p.ink} />
            <path d="M124 78c12 2 20-4 24-12" fill="none" stroke={p.ink} strokeWidth="4" strokeLinecap="round" />
          </g>
          <path d="M246 128c8 12 8 22 0 34 12-4 18-12 18-22 8 10 8 20 0 30" fill="none" stroke={p.soft} strokeWidth="6" strokeLinecap="round" />
          <circle cx="80" cy="166" r="7" fill={p.soft} opacity="0.8" />
          <circle cx="242" cy="36" r="5" fill={p.soft} opacity="0.8" />
        </>
      );

    case 'deck':
      return (
        <>
          {[
            [-32, p.ink],
            [-16, p.soft],
            [0, p.soft],
            [16, p.soft],
            [32, p.ink],
          ].map(([angle, fill], index) => (
            <g key={index} transform={`rotate(${Number(angle)} 160 198)`}>
              <rect x="114" y="36" width="92" height="132" rx="12" fill={String(fill)} stroke={p.ink} strokeWidth="4" />
              {index === 2 ? (
                <>
                  <path d="M160 122c-22-18-36-30-36-46 0-12 9-20 20-20 7 0 12 3 16 9 4-6 9-9 16-9 11 0 20 8 20 20 0 16-14 28-36 46z" fill={p.accent} stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
                  <circle cx="132" cy="58" r="6" fill={p.accent} />
                  <circle cx="188" cy="58" r="6" fill={p.accent} />
                  <circle cx="132" cy="146" r="6" fill={p.accent} />
                  <circle cx="188" cy="146" r="6" fill={p.accent} />
                </>
              ) : (
                <circle cx="160" cy="102" r="18" fill="none" stroke={String(fill) === p.ink ? p.soft : p.accent} strokeWidth="4" opacity="0.8" />
              )}
            </g>
          ))}
          <circle cx="44" cy="44" r="9" fill={p.accent} />
          <circle cx="278" cy="164" r="11" fill={p.accent} opacity="0.75" />
        </>
      );

    case 'trains':
      return (
        <>
          <circle cx="256" cy="46" r="24" fill={p.soft} opacity="0.9" />
          <path d="M0 132l52-54 38 34 46-46 54 54 40-30 90 66v16H0z" fill={p.ink} opacity="0.28" />
          <path d="M0 162c54-10 92-54 160-54s106 44 160 54v38H0z" fill={p.accent} opacity="0.75" />
          <path d="M-10 170c70 4 104-44 170-44s100 48 170 44" fill="none" stroke={p.ink} strokeWidth="6" opacity="0.8" />
          <path d="M-10 182c70 4 104-44 170-44s100 48 170 44" fill="none" stroke={p.ink} strokeWidth="6" opacity="0.8" />
          {[30, 74, 118, 162, 206, 250, 292].map((x, index) => (
            <path key={x} d={`M${x} ${176 - Math.abs(3 - index) * 3}l8-18`} stroke={p.ink} strokeWidth="5" strokeLinecap="round" opacity="0.75" />
          ))}
          <g transform="translate(92 54)">
            <rect x="0" y="26" width="64" height="46" rx="8" fill={p.ink} />
            <rect x="8" y="34" width="24" height="18" rx="4" fill={p.soft} />
            <rect x="42" y="4" width="22" height="34" rx="6" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <rect x="68" y="34" width="64" height="38" rx="10" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <rect x="78" y="42" width="16" height="16" rx="3" fill={p.soft} />
            <rect x="100" y="42" width="16" height="16" rx="3" fill={p.soft} />
            <rect x="12" y="10" width="16" height="22" rx="4" fill={p.ink} />
            <circle cx="18" cy="4" r="9" fill={p.soft} opacity="0.9" />
            <circle cx="24" cy="74" r="11" fill={p.ink} />
            <circle cx="58" cy="74" r="11" fill={p.ink} />
            <circle cx="102" cy="74" r="11" fill={p.ink} />
            <circle cx="24" cy="74" r="4" fill={p.soft} />
            <circle cx="58" cy="74" r="4" fill={p.soft} />
            <circle cx="102" cy="74" r="4" fill={p.soft} />
          </g>
        </>
      );

    case 'music':
      return (
        <>
          <circle cx="104" cy="98" r="64" fill={p.ink} stroke={p.ink} strokeWidth="4" />
          <circle cx="104" cy="98" r="48" fill="none" stroke={p.soft} strokeWidth="3" opacity="0.35" />
          <circle cx="104" cy="98" r="36" fill="none" stroke={p.soft} strokeWidth="3" opacity="0.25" />
          <circle cx="104" cy="98" r="22" fill={p.accent} stroke={p.ink} strokeWidth="4" />
          <circle cx="104" cy="98" r="5" fill={p.soft} />
          <g transform="translate(186 26) rotate(5)">
            <rect x="0" y="0" width="100" height="68" rx="10" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <rect x="62" y="10" width="28" height="28" rx="3" fill={p.ink} />
            <rect x="66" y="14" width="8" height="8" fill={p.soft} />
            <rect x="78" y="14" width="8" height="8" fill={p.soft} />
            <rect x="66" y="26" width="8" height="8" fill={p.soft} />
            <rect x="78" y="26" width="8" height="8" fill={p.accent} />
            <rect x="12" y="14" width="42" height="8" rx="4" fill={p.ink} opacity="0.3" />
            <rect x="12" y="28" width="34" height="8" rx="4" fill={p.ink} opacity="0.2" />
            <rect x="12" y="48" width="76" height="8" rx="4" fill={p.accent} opacity="0.85" />
          </g>
          <g transform="translate(190 114) rotate(-4)">
            <rect x="0" y="0" width="100" height="58" rx="10" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M10 40h80" stroke={p.ink} strokeWidth="4" strokeLinecap="round" />
            <circle cx="22" cy="40" r="8" fill={p.accent} stroke={p.ink} strokeWidth="3" />
            <circle cx="52" cy="40" r="8" fill={p.ink} />
            <circle cx="82" cy="40" r="8" fill={p.accent} stroke={p.ink} strokeWidth="3" />
            <path d="M28 16v14M62 12v10" stroke={p.ink} strokeWidth="4" strokeLinecap="round" />
          </g>
          <g fill={p.soft}>
            <circle cx="172" cy="78" r="4" />
            <circle cx="48" cy="38" r="5" opacity="0.8" />
            <circle cx="36" cy="162" r="6" opacity="0.7" />
          </g>
          <path d="M168 64c8-2 14 2 16 8M46 146c-8 0-14 4-18 10M170 170c8 0 14-4 16-10" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        </>
      );

    case 'misery':
      return (
        <>
          <circle cx="58" cy="54" r="26" fill={p.soft} opacity="0.85" />
          <path d="M58 40l-11 20h10l-3 16 13-22H57z" fill={p.accent} stroke={p.ink} strokeWidth="2.5" strokeLinejoin="round" />
          <g transform="rotate(-5 170 96)">
            <rect x="94" y="30" width="152" height="120" rx="14" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <circle cx="132" cy="76" r="24" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <circle cx="124" cy="70" r="4" fill={p.ink} />
            <circle cx="140" cy="70" r="4" fill={p.ink} />
            <ellipse cx="132" cy="88" rx="8" ry="9" fill={p.ink} />
            <text x="170" y="66" fontFamily="var(--font-display), sans-serif" fontSize="24" fontWeight="800" fill={p.ink}>?</text>
            <rect x="110" y="112" width="120" height="14" rx="7" fill={p.ink} opacity="0.15" />
            <rect x="110" y="112" width="88" height="14" rx="7" fill={p.accent} />
            <circle cx="198" cy="119" r="11" fill={p.ink} />
            <text x="106" y="142" fontFamily="var(--font-display), sans-serif" fontSize="12" fontWeight="800" fill={p.ink}>1</text>
            <text x="226" y="142" fontFamily="var(--font-display), sans-serif" fontSize="12" fontWeight="800" fill={p.ink}>100</text>
          </g>
          <circle cx="272" cy="48" r="9" fill={p.soft} opacity="0.8" />
          <circle cx="46" cy="160" r="12" fill={p.ink} opacity="0.3" />
          <path d="M246 158c12-6 20-2 28 8" fill="none" stroke={p.soft} strokeWidth="6" strokeLinecap="round" opacity="0.8" />
        </>
      );

    case 'dwarves':
      return (
        <>
          <rect x="24" y="36" width="272" height="128" rx="16" fill={p.soft} opacity="0.18" />
          {[
            [42, 54],
            [96, 54],
            [150, 54],
            [42, 108],
            [96, 108],
            [150, 108],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="44" height="44" rx="6" fill={p.soft} opacity="0.75" stroke={p.ink} strokeWidth="3" />
          ))}
          <path d="M66 76h184v48H66z" fill={p.ink} opacity="0.32" />
          <path d="M196 182V72c0-24 14-38 32-38s32 14 32 38v110z" fill={p.ink} opacity="0.55" />
          <circle cx="230" cy="118" r="12" fill={p.accent} />
          <circle cx="230" cy="118" r="5" fill={p.soft} />
          <g transform="rotate(32 118 84)">
            <rect x="66" y="78" width="86" height="9" rx="4.5" fill={p.ink} />
            <path d="M46 68c20 0 28 8 28 15s-8 15-28 15c-6-8-6-22 0-30z" fill={p.accent} stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
          </g>
          <circle cx="58" cy="160" r="11" fill={p.accent} stroke={p.ink} strokeWidth="4" />
          <circle cx="82" cy="170" r="8" fill={p.accent} stroke={p.ink} strokeWidth="3.5" />
          <circle cx="104" cy="158" r="7" fill={p.accent} stroke={p.ink} strokeWidth="3.5" />
          <g transform="translate(262 34)">
            <rect x="0" y="0" width="26" height="32" rx="5" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <circle cx="13" cy="14" r="6" fill={p.accent} />
            <path d="M8 0c0-8 10-8 10 0" fill="none" stroke={p.ink} strokeWidth="4" />
          </g>
        </>
      );

    case 'kittens':
      return (
        <>
          <g transform="translate(84 34)">
            <path d="M24 58L8 12l44 24zM96 58l16-46-44 24z" fill={p.accent} stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
            <path d="M14 60c0-32 18-48 46-48s46 16 46 48c0 30-20 62-46 70-26-8-46-40-46-70z" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M38 66q12-12 24 0M78 66q12-12 24 0" fill="none" stroke={p.ink} strokeWidth="4.5" strokeLinecap="round" />
            <path d="M56 84l8 6 8-6" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M60 90v10M42 98l-28 4M42 106l-26 12M102 98l28 4M102 106l26 12" stroke={p.ink} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            <circle cx="128" cy="44" r="9" fill={p.accent} opacity="0.85" />
            <path d="M126 18l6 12-12-2zM160 70l-12 4 8 10zM96 128l12 4-6 10z" fill={p.accent} />
          </g>
          <circle cx="50" cy="154" r="9" fill={p.ink} opacity="0.3" />
          <circle cx="264" cy="48" r="7" fill={p.soft} opacity="0.8" />
        </>
      );

    case 'wonders':
      return (
        <>
          <circle cx="252" cy="52" r="26" fill={p.accent} opacity="0.9" />
          <path d="M38 164h244v20H38z" fill={p.ink} opacity="0.75" />
          <g stroke={p.ink} strokeWidth="4" strokeLinejoin="round">
            <path d="M106 164h108l-18-24h-72z" fill={p.soft} />
            <path d="M92 140h136l-22-28h-92z" fill={p.accent} />
            <path d="M116 112h88l-18-30h-52z" fill={p.soft} />
            <path d="M138 82h44l-12-26h-20z" fill={p.accent} />
          </g>
          <g stroke={p.ink} strokeWidth="3" opacity="0.55">
            <path d="M58 164v-44M72 164v-44M86 164v-44M58 138h28M58 152h28M234 164v-44M248 164v-44M262 164v-44M234 138h28M234 152h28" />
          </g>
          <path d="M30 118c20-10 34-10 48 0M242 102c16-8 28-8 42 0" fill="none" stroke={p.soft} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <circle cx="62" cy="42" r="5" fill={p.soft} />
          <circle cx="184" cy="34" r="4" fill={p.soft} opacity="0.8" />
        </>
      );

    case 'expedition':
      return (
        <>
          <path d="M0 170c46-32 78-20 112-46s76-34 120-14 60 38 88 34v56H0z" fill={p.ink} opacity="0.32" />
          <g stroke={p.ink} strokeWidth="4" strokeLinejoin="round">
            <path d="M88 168h144l-72-112z" fill={p.soft} />
            <path d="M188 168h72l-36-56z" fill={p.accent} opacity="0.9" />
            <path d="M136 116h48l-24-52z" fill={p.accent} />
          </g>
          <path d="M138 168v-34h28v34M210 168v-20h16v20" fill={p.ink} opacity="0.7" />
          <g transform="translate(224 26)">
            <circle cx="34" cy="34" r="26" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M34 12l8 22-8 22-8-22z" fill={p.accent} stroke={p.ink} strokeWidth="2.5" />
            <circle cx="34" cy="34" r="4" fill={p.ink} />
          </g>
          <path d="M34 60c18 10 28 26 24 46M26 120c22 4 38-4 46-24" fill="none" stroke={p.accent} strokeWidth="7" strokeLinecap="round" opacity="0.8" />
          <circle cx="58" cy="36" r="6" fill={p.soft} opacity="0.8" />
        </>
      );

    case 'virus':
      return (
        <>
          <g transform="translate(68 36)">
            <circle cx="64" cy="64" r="40" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <g stroke={p.ink} strokeWidth="5" strokeLinecap="round">
              <path d="M64 8v14M64 106v14M8 64h14M106 64h14M24 24l10 10M94 94l10 10M104 24L94 34M34 94L24 104" />
            </g>
            <circle cx="50" cy="54" r="7" fill={p.soft} opacity="0.9" />
            <circle cx="78" cy="68" r="5" fill={p.ink} opacity="0.55" />
            <circle cx="58" cy="82" r="4" fill={p.ink} opacity="0.4" />
          </g>
          <g transform="translate(190 96)">
            <circle cx="42" cy="42" r="26" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M42 26v32M26 42h32" stroke={p.accent} strokeWidth="8" strokeLinecap="round" />
          </g>
          <circle cx="270" cy="44" r="10" fill={p.soft} opacity="0.75" />
          <circle cx="44" cy="160" r="6" fill={p.soft} opacity="0.7" />
        </>
      );

    case 'unicorn':
      return (
        <>
          <path d="M62 180c0-56 34-102 84-122 24-10 52-10 74 2 18 10 28 30 24 50-4 20-20 32-40 34-6 40-42 60-98 62z" fill={p.soft} stroke={p.ink} strokeWidth="4" />
          <path d="M148 60L172 8l16 62z" fill={p.accent} stroke={p.ink} strokeWidth="4" strokeLinejoin="round" />
          <path d="M154 46l30 8M160 28l24 8M128 58c-20 10-32 28-38 52 18-10 32-12 46-10M146 96c-22 10-36 24-44 44 18-8 32-10 48-6M178 82c22 2 40 14 52 32-20 0-34 6-46 16" fill="none" stroke={p.accent} strokeWidth="7" strokeLinecap="round" opacity="0.85" />
          <path d="M214 112q12-10 24 0" fill="none" stroke={p.ink} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="226" cy="122" r="4" fill={p.ink} />
          <circle cx="262" cy="128" r="3" fill={p.ink} opacity="0.6" />
          <path d="M60 56l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill={p.accent} />
          <circle cx="44" cy="164" r="7" fill={p.soft} opacity="0.8" />
        </>
      );

    case 'masks':
      return (
        <>
          <circle cx="246" cy="48" r="24" fill={p.soft} opacity="0.8" />
          <path d="M246 30a18 18 0 1 0 12 30 22 22 0 1 1-12-30z" fill={p.bg} />
          <g transform="translate(48 46) rotate(-8)">
            <path d="M0 20c22-18 66-18 88 2-4 44-22 74-44 80C22 96 4 64 0 20z" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <path d="M18 42q12-8 24 0M46 42q12-8 24 0" fill="none" stroke={p.ink} strokeWidth="4" strokeLinecap="round" />
            <path d="M26 74q18 14 36 0" fill="none" stroke={p.ink} strokeWidth="4" strokeLinecap="round" />
          </g>
          <g transform="translate(174 52) rotate(8)">
            <path d="M0 20c22-18 66-18 88 2-4 44-22 74-44 80C22 96 4 64 0 20z" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M18 42q12 8 24 0M46 42q12 8 24 0" fill="none" stroke={p.ink} strokeWidth="4" strokeLinecap="round" />
            <path d="M26 78q18-14 36 0" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" />
          </g>
          <circle cx="52" cy="160" r="12" fill={p.accent} opacity="0.7" />
          <circle cx="276" cy="156" r="8" fill={p.soft} opacity="0.7" />
        </>
      );

    case 'poker':
      return (
        <>
          {[
            [92, 34, -16, p.soft, p.ink],
            [132, 34, 0, p.accent, p.ink],
            [172, 34, 16, p.soft, p.accent],
          ].map(([x, y, rotate, fill, suit], index) => (
            <g key={index} transform={`rotate(${rotate} ${Number(x) + 32} ${Number(y) + 46})`}>
              <rect x={Number(x)} y={Number(y)} width="64" height="92" rx="8" fill={String(fill)} stroke={p.ink} strokeWidth="4" />
              <path
                d={`M${Number(x) + 32} ${Number(y) + 70}c-20-14-30-24-30-36 0-9 7-14 15-14 6 0 11 3 15 8 4-5 9-8 15-8 8 0 15 5 15 14 0 12-10 22-30 36z`}
                fill={String(suit)}
                opacity={index === 1 ? 0.9 : 0.75}
              />
            </g>
          ))}
          <g transform="translate(224 112)">
            <ellipse cx="28" cy="18" rx="28" ry="12" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <path d="M0 18v18c0 7 12 12 28 12s28-5 28-12V18" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <path d="M0 28c0 7 12 12 28 12s28-5 28-12M0 38c0 7 12 12 28 12s28-5 28-12" fill="none" stroke={p.soft} strokeWidth="3" opacity="0.8" />
          </g>
          <g transform="translate(34 122)">
            <ellipse cx="28" cy="18" rx="28" ry="12" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M0 18v18c0 7 12 12 28 12s28-5 28-12V18" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <path d="M0 28c0 7 12 12 28 12s28-5 28-12" fill="none" stroke={p.accent} strokeWidth="4" />
          </g>
          <circle cx="42" cy="46" r="6" fill={p.soft} opacity="0.8" />
          <circle cx="284" cy="174" r="6" fill={p.accent} opacity="0.8" />
        </>
      );

    case 'board':
      return (
        <>
          <g transform="translate(54 28)">
            <rect x="0" y="0" width="184" height="136" rx="12" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <rect x="12" y="12" width="160" height="112" rx="6" fill="none" stroke={p.ink} strokeWidth="3" strokeDasharray="10 8" opacity="0.5" />
            <path d="M46 112l34-40 42 22 38-52" fill="none" stroke={p.accent} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="46" cy="112" r="10" fill={p.accent} stroke={p.ink} strokeWidth="3" />
            <circle cx="122" cy="94" r="9" fill={p.ink} />
            <path d="M148 68V30l30 4v30z" fill={p.accent} stroke={p.ink} strokeWidth="3" strokeLinejoin="round" />
            <path d="M142 38l42 6" stroke={p.ink} strokeWidth="5" strokeLinecap="round" />
            <path d="M74 64h26M74 76h16" stroke={p.ink} strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          </g>
          <g transform="translate(232 106) rotate(12)">
            <rect x="0" y="0" width="44" height="44" rx="8" fill={p.soft} stroke={p.ink} strokeWidth="4" />
            <circle cx="22" cy="22" r="5" fill={p.accent} />
          </g>
          <g transform="translate(232 42) rotate(-14)">
            <rect x="0" y="0" width="44" height="44" rx="8" fill={p.accent} stroke={p.ink} strokeWidth="4" />
            <circle cx="14" cy="14" r="4" fill={p.ink} />
            <circle cx="30" cy="14" r="4" fill={p.ink} />
            <circle cx="22" cy="30" r="4" fill={p.ink} />
          </g>
          <circle cx="34" cy="44" r="6" fill={p.soft} />
          <circle cx="286" cy="172" r="6" fill={p.soft} opacity="0.8" />
        </>
      );

    case 'gems':
    default:
      return (
        <>
          <path d="M20 182V98c0-36 34-58 76-58h68c42 0 76 22 76 58v84z" fill={p.ink} opacity="0.28" />
          <g stroke={p.ink} strokeWidth="4" strokeLinejoin="round">
            <polygon points="128,150 104,96 128,54 152,96" fill={p.accent} />
            <polygon points="128,54 152,96 128,150 116,96" fill={p.soft} opacity="0.35" />
            <polygon points="80,164 62,118 86,88 106,124 96,164" fill={p.soft} />
            <polygon points="86,88 106,124 96,164 78,128" fill={p.ink} opacity="0.18" />
            <polygon points="184,160 172,112 198,78 222,116 208,160" fill={p.accent} opacity="0.9" />
            <polygon points="198,78 222,116 208,160 190,118" fill={p.soft} opacity="0.4" />
            <polygon points="232,164 220,128 240,106 258,134 250,164" fill={p.ink} opacity="0.7" />
          </g>
          <g fill={p.soft}>
            <path d="M52 52l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" />
            <path d="M262 38l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" opacity="0.9" />
            <circle cx="160" cy="36" r="4" />
            <circle cx="44" cy="150" r="4" opacity="0.7" />
          </g>
        </>
      );
  }
}

export function GameArtwork({
  artKey,
  palette,
  label,
  className = '',
}: {
  artKey: ArtKey;
  palette: GamePalette;
  label?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <rect width="320" height="200" fill={palette.bg} />
      <circle cx="34" cy="28" r="54" fill={palette.accent} opacity="0.22" />
      <circle cx="292" cy="174" r="64" fill={palette.ink} opacity="0.14" />
      <path d="M0 24h320M0 176h320" stroke={palette.ink} strokeWidth="2" strokeDasharray="1 10" opacity="0.2" />
      {motif(artKey, palette)}
    </svg>
  );
}
