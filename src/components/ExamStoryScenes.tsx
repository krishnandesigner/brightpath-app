import React from 'react';

/**
 * Animated vector recreations of all 12 comic panels from Class 4 English Term 1 Ch 1
 * ("The English Exam", original illustrations by Vandana Bist).
 * Matches original uniforms (periwinkle blue + purple striped tie), teacher (green kurta + pink dupatta),
 * mother (plum purple kurta + green bangles), classroom (warm yellow wall + green pinboard + red petals),
 * and bedroom (yellow floral bedsheet, pink blanket, plaid pyjamas, red dotted curtain, bookshelf).
 */

const EXAM_SCENE_STYLES = `
  @keyframes es-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  @keyframes es-bob-sm { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
  @keyframes es-sweat { 0% { transform: translateY(0) scale(0.85); opacity: 0; } 22% { opacity: 1; } 100% { transform: translateY(14px) scale(1); opacity: 0; } }
  @keyframes es-highfive { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
  @keyframes es-highfive-r { 0%, 100% { transform: rotate(4deg); } 50% { transform: rotate(-4deg); } }
  @keyframes es-paper-shake { 0%, 100% { transform: rotate(0deg) translateY(0); } 25% { transform: rotate(-1.5deg) translateY(-1px); } 75% { transform: rotate(1.5deg) translateY(1px); } }
  @keyframes es-paper-pass { 0%, 100% { transform: translate(0, 0) rotate(-3deg); } 50% { transform: translate(12px, 6px) rotate(3deg); } }
  @keyframes es-dupatta { 0%, 100% { transform: skewX(0deg) rotate(0deg); } 50% { transform: skewX(-4deg) rotate(2deg); } }
  @keyframes es-pat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  @keyframes es-head-shake { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-2.5deg); } 75% { transform: rotate(2.5deg); } }
  @keyframes es-kick { 0%, 100% { transform: rotate(0deg); } 45% { transform: rotate(-10deg) translateY(-5px); } 75% { transform: rotate(4deg); } }
  @keyframes es-clock-ring { 0%, 82%, 100% { transform: rotate(0deg); } 86% { transform: rotate(-8deg); } 90% { transform: rotate(8deg); } 94% { transform: rotate(-6deg); } }
  @keyframes es-curtain { 0%, 100% { transform: skewX(0deg); } 50% { transform: skewX(4deg); } }
  @keyframes es-branch { 0%, 100% { transform: rotate(-1.5deg); } 50% { transform: rotate(2deg); } }
  @keyframes es-heart { 0% { transform: translateY(0) scale(0.7); opacity: 0; } 25% { opacity: 0.95; } 100% { transform: translateY(-34px) scale(1.15); opacity: 0; } }
  @keyframes es-write { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(6px, -2px); } }

  .es-bob { transform-box: fill-box; transform-origin: center bottom; animation: es-bob 2.8s ease-in-out infinite; }
  .es-bob-sm { transform-box: fill-box; transform-origin: center bottom; animation: es-bob-sm 2.4s ease-in-out infinite; }
  .es-sweat { transform-box: fill-box; transform-origin: center; animation: es-sweat 1.9s ease-in infinite; }
  .es-hf-l { transform-box: fill-box; transform-origin: 0% 100%; animation: es-highfive 1.8s ease-in-out infinite; }
  .es-hf-r { transform-box: fill-box; transform-origin: 100% 100%; animation: es-highfive-r 1.8s ease-in-out infinite; }
  .es-shake { transform-box: fill-box; transform-origin: center; animation: es-paper-shake 1.4s ease-in-out infinite; }
  .es-pass { transform-box: fill-box; transform-origin: center; animation: es-paper-pass 2.6s ease-in-out infinite; }
  .es-dupatta { transform-box: fill-box; transform-origin: top center; animation: es-dupatta 3.2s ease-in-out infinite; }
  .es-pat { animation: es-pat 1.8s ease-in-out infinite; }
  .es-head-shake { transform-box: fill-box; transform-origin: center bottom; animation: es-head-shake 2.1s ease-in-out infinite; }
  .es-kick { transform-box: fill-box; transform-origin: 10% 30%; animation: es-kick 1.8s ease-in-out infinite; }
  .es-clock { transform-box: fill-box; transform-origin: center; animation: es-clock-ring 3.2s ease-in-out infinite; }
  .es-curtain { transform-box: fill-box; transform-origin: top center; animation: es-curtain 4.2s ease-in-out infinite; }
  .es-branch { transform-box: fill-box; transform-origin: bottom right; animation: es-branch 4s ease-in-out infinite; }
  .es-heart { transform-box: fill-box; transform-origin: center; animation: es-heart 2.8s ease-out infinite; }
  .es-write { animation: es-write 1.3s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .es-bob, .es-bob-sm, .es-sweat, .es-hf-l, .es-hf-r, .es-shake, .es-pass,
    .es-dupatta, .es-pat, .es-head-shake, .es-kick, .es-clock, .es-curtain,
    .es-branch, .es-heart, .es-write { animation: none !important; }
  }
`;

export const EXAM_STORY_SCENE_URLS = new Set([
  '/images/t1-ch1-p2-1.jpg',
  '/images/t1-ch1-p2-2.jpg',
  '/images/t1-ch1-p2-3.jpg',
  '/images/t1-ch1-p3-1.jpg',
  '/images/t1-ch1-p3-2.jpg',
  '/images/t1-ch1-p3-3.jpg',
  '/images/t1-ch1-p3-4.jpg',
  '/images/t1-ch1-p3-5.jpg',
  '/images/t1-ch1-p4-1.jpg',
  '/images/t1-ch1-p4-2.jpg',
  '/images/t1-ch1-p4-3.jpg',
  '/images/t1-ch1-p5.jpg',
]);

/* Shared colour palette matched to original textbook art */
const C = {
  ink: '#2A1F1D',
  wallYellow: '#EFE59E',
  wallYellowLight: '#F7F0BD',
  pinGreen: '#3C7532',
  pinFrame: '#8E5A31',
  desk: '#AE6F3F',
  deskDark: '#86522C',
  shirtBlue: '#697EB8',
  shirtDark: '#50649E',
  tiePurple: '#4A3F8E',
  skin: '#E9AD80',
  skinShade: '#D39266',
  skinWarm: '#DFA072',
  cheek: '#DF7A82',
  hair: '#221E20',
  teacherGreen: '#68A524',
  teacherDupatta: '#DF6DA0',
  teacherDupattaDark: '#BC4C80',
  momPurple: '#7E438C',
  momPurpleDark: '#5F2E6B',
  bedYellow: '#F6D645',
  flowerBrown: '#8C3F44',
  blanketPink: '#CC5E95',
  pyjamaBlue: '#4C86B8',
  plaidLight: '#6F88C7',
  plaidDark: '#3A4E85',
  curtainRed: '#DA6D7A',
  skyBlue: '#76BAE0',
  leafGreen: '#7CA844',
  wallLav: '#E1DCE8',
};

function SharedDefs() {
  return (
    <defs>
      <linearGradient id="es-wall-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={C.wallYellow} />
        <stop offset="100%" stopColor={C.wallYellowLight} />
      </linearGradient>
      <linearGradient id="es-lav-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D7D1E0" />
        <stop offset="100%" stopColor="#ECE8F2" />
      </linearGradient>
      <pattern id="es-plaid" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill={C.plaidLight} />
        <rect x="0" y="0" width="14" height="4" fill={C.plaidDark} opacity="0.45" />
        <rect x="0" y="0" width="4" height="14" fill={C.plaidDark} opacity="0.45" />
        <line x1="7" y1="0" x2="7" y2="14" stroke="#FFFFFF" strokeWidth="1" opacity="0.4" />
        <line x1="0" y1="7" x2="14" y2="7" stroke="#FFFFFF" strokeWidth="1" opacity="0.4" />
      </pattern>
      <linearGradient id="es-sky-win" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5AA6D6" />
        <stop offset="100%" stopColor="#B8E1F6" />
      </linearGradient>
    </defs>
  );
}

function PinBoard({ x, y, w = 360, h = 115, variant = 1 }: { x: number; y: number; w?: number; h?: number; variant?: 1 | 2 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={w} height={h} fill={C.pinGreen} stroke={C.pinFrame} strokeWidth="7" rx="3" />
      {/* Pinned white notice 1 */}
      <g transform="translate(26, 16) rotate(-3)">
        <rect width="58" height="72" fill="#F8F8F4" stroke={C.ink} strokeWidth="1.8" />
        <line x1="10" y1="18" x2="46" y2="18" stroke="#9B70A6" strokeWidth="2.5" />
        <line x1="10" y1="30" x2="42" y2="30" stroke="#7A7680" strokeWidth="2" />
        <line x1="10" y1="42" x2="46" y2="42" stroke="#7A7680" strokeWidth="2" />
        <line x1="10" y1="54" x2="36" y2="54" stroke="#D17B84" strokeWidth="2" />
        <circle cx="28" cy="7" r="3" fill="#CBD5E1" stroke={C.ink} strokeWidth="1.2" />
      </g>
      {/* 3 cute pink-red petals/leaves */}
      <g transform={`translate(${variant === 1 ? 112 : 128}, ${variant === 1 ? 26 : 44})`}>
        {[0, 22, 46].map((dx, i) => (
          <g key={dx} transform={`translate(${dx}, ${i === 1 ? -10 : 4}) rotate(${i === 0 ? -18 : i === 1 ? 8 : 26})`}>
            <ellipse cx="10" cy="24" rx="9" ry="22" fill="#DE6379" stroke={C.ink} strokeWidth="1.6" />
            <circle cx="10" cy="18" r="2" fill="#2A1F1D" />
          </g>
        ))}
      </g>
      {/* Pinned notice 2 */}
      <g transform={`translate(${w - 148}, ${variant === 1 ? 10 : -8}) rotate(2)`}>
        <rect width="58" height="68" fill="#F8F8F4" stroke={C.ink} strokeWidth="1.8" />
        <line x1="8" y1="18" x2="48" y2="18" stroke={C.ink} strokeWidth="2" opacity="0.6" />
        <line x1="8" y1="30" x2="42" y2="30" stroke={C.ink} strokeWidth="1.8" opacity="0.5" />
        <line x1="8" y1="42" x2="48" y2="42" stroke="#DE6379" strokeWidth="2" />
        <circle cx="29" cy="7" r="3" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.2" />
      </g>
      {variant === 1 && (
        <circle cx={w - 58} cy={46} r="30" fill="#DE764C" stroke={C.ink} strokeWidth="1.5" opacity="0.92" />
      )}
    </g>
  );
}

function StripedTie({ x, y, w = 22, h = 88, tilt = 0 }: { x: number; y: number; w?: number; h?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt})`}>
      <polygon points={`${-w * 0.45},0 ${w * 0.45},0 ${w * 0.3},${h * 0.18} ${-w * 0.3},${h * 0.18}`} fill={C.tiePurple} stroke={C.ink} strokeWidth="1.6" />
      <polygon points={`${-w * 0.28},${h * 0.18} ${w * 0.28},${h * 0.18} ${w * 0.5},${h * 0.85} 0,${h} ${-w * 0.5},${h * 0.85}`} fill={C.tiePurple} stroke={C.ink} strokeWidth="1.6" />
      <line x1={-w * 0.3} y1={h * 0.36} x2={w * 0.32} y2={h * 0.24} stroke="#FFFFFF" strokeWidth="2.8" />
      <line x1={-w * 0.4} y1={h * 0.62} x2={w * 0.42} y2={h * 0.46} stroke="#FFFFFF" strokeWidth="2.8" />
      <line x1={-w * 0.36} y1={h * 0.84} x2={w * 0.4} y2={h * 0.72} stroke="#FFFFFF" strokeWidth="2.8" />
    </g>
  );
}

function SweatDrop({ x, y, rot = 0, delay = '0s', fill = '#EEF6FB' }: { x: number; y: number; rot?: number; delay?: string; fill?: string }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`}>
      <path
        className="es-sweat"
        style={{ animationDelay: delay }}
        d="M 0 -10 Q 7 2 0 10 Q -7 2 0 -10 Z"
        fill={fill}
        stroke={C.ink}
        strokeWidth="1.6"
      />
    </g>
  );
}

function BedFlower({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} fill={C.flowerBrown} opacity="0.88">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-12" rx="6" ry="12" transform={`rotate(${a})`} />
      ))}
      <circle r="4.5" fill="#D48B44" />
    </g>
  );
}

function RedDottedCurtain({ x, y, w = 130, h = 155 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className="es-curtain">
        <path
          d={`M 0 0 L ${w} 0 Q ${w - 8} ${h * 0.55} ${w - 14} ${h} Q ${w * 0.75} ${h - 10} ${w * 0.5} ${h} Q ${w * 0.25} ${h - 10} 8 ${h} Q 0 ${h * 0.5} 0 0 Z`}
          fill={C.curtainRed}
          stroke={C.ink}
          strokeWidth="2.2"
        />
        {[
          [22, 24], [64, 18], [102, 28],
          [34, 62], [78, 56], [108, 72],
          [20, 102], [58, 96], [94, 108],
          [40, 132], [80, 134],
        ].map(([dx, dy], i) => (
          dx < w - 10 && dy < h - 10 && (
            <circle key={i} cx={dx} cy={dy} r="7.5" fill="none" stroke="#8E3645" strokeWidth="1.8" opacity="0.7" />
          )
        ))}
        {/* Pleats */}
        <line x1={w * 0.34} y1="0" x2={w * 0.3} y2={h - 6} stroke="#8E3645" strokeWidth="1.8" opacity="0.55" />
        <line x1={w * 0.68} y1="0" x2={w * 0.64} y2={h - 6} stroke="#8E3645" strokeWidth="1.8" opacity="0.55" />
      </g>
    </g>
  );
}

function WindowBranch({ x, y, w = 220, h = 155 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={w} height={h} fill="url(#es-sky-win)" stroke={C.pinFrame} strokeWidth="6" />
      {/* Soft clouds */}
      <ellipse cx={w * 0.28} cy={h * 0.62} rx="32" ry="14" fill="#FFFFFF" opacity="0.85" />
      <ellipse cx={w * 0.7} cy={h * 0.38} rx="28" ry="13" fill="#FFFFFF" opacity="0.8" />
      {/* Tree branch peeking in */}
      <g className="es-branch">
        <path d={`M ${w - 8} 0 Q ${w * 0.56} ${h * 0.38} ${w * 0.16} ${h * 0.74}`} fill="none" stroke="#7E5632" strokeWidth="11" strokeLinecap="round" />
        <path d={`M ${w * 0.62} ${h * 0.32} L ${w * 0.44} ${h * 0.2}`} fill="none" stroke="#7E5632" strokeWidth="6" strokeLinecap="round" />
        {[
          [w * 0.38, h * 0.18, -30],
          [w * 0.48, h * 0.28, 25],
          [w * 0.32, h * 0.36, -55],
          [w * 0.6, h * 0.16, 40],
        ].map(([lx, ly, rot], i) => (
          <ellipse key={i} cx={lx} cy={ly} rx="14" ry="7" fill={C.leafGreen} stroke={C.ink} strokeWidth="1.5" transform={`rotate(${rot} ${lx} ${ly})`} />
        ))}
      </g>
    </g>
  );
}

function Frame({ label, h = 360, children }: { label: string; h?: number; children: React.ReactNode }) {
  return (
    <div className="relative overflow-clip rounded-2xl bg-[#FAF4DC] shadow-sm ring-1 ring-[#E6DAC0]">
      <style>{EXAM_SCENE_STYLES}</style>
      <svg viewBox={`0 0 700 ${h}`} className="block h-auto w-full select-none" role="img" aria-label={label}>
        <SharedDefs />
        {children}
      </svg>
    </div>
  );
}

/* ── All 12 Faithful Comic Panels ───────────────────────────────────── */

export const ExamStoryScene: React.FC<{ imageUrl: string; alt: string }> = ({ imageUrl, alt }) => {
  switch (imageUrl) {
    /* 1. Raghu smiling happily at desk + Sikh boy & curly boy high-fiving behind */
    case '/images/t1-ch1-p2-1.jpg':
      return (
        <Frame label={alt} h={370}>
          <rect width="700" height="370" fill="url(#es-wall-grad)" />
          <PinBoard x={345} y={-6} w={360} h={124} variant={1} />
          {/* Left thought bubble dots peeking in */}
          <g className="es-bob-sm">
            <ellipse cx="4" cy="68" rx="22" ry="44" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" />
            <circle cx="24" cy="112" r="9" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
            <circle cx="42" cy="128" r="7" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
            <circle cx="62" cy="138" r="5" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
          </g>
          {/* Left desk edge & pink wastebasket */}
          <rect x="0" y="198" width="90" height="106" fill={C.desk} stroke={C.ink} strokeWidth="2" />
          <g transform="translate(274, 212)">
            <polygon points="0,0 44,0 38,52 6,52" fill="#E68195" stroke={C.ink} strokeWidth="2" />
            <line x1="8" y1="6" x2="34" y2="48" stroke="#9B3D52" strokeWidth="2" />
            <line x1="36" y1="6" x2="10" y2="48" stroke="#9B3D52" strokeWidth="2" />
            <polygon points="10,-6 22,-14 34,-4 22,2" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.5" />
          </g>
          {/* Background bench + high-fiving kids */}
          <g>
            {/* Sikh boy with purple turban/patka */}
            <g className="es-bob-sm">
              <path d="M 380 232 L 448 232 L 456 300 L 372 300 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
              <StripedTie x={426} y={236} w={15} h={52} tilt={-8} />
              <circle cx="412" cy="202" r="30" fill={C.skin} stroke={C.ink} strokeWidth="2" />
              {/* Purple turban */}
              <path d="M 382 198 Q 382 162 414 162 Q 444 162 444 196 Q 424 182 382 198 Z" fill="#63519E" stroke={C.ink} strokeWidth="2" />
              <circle cx="414" cy="161" r="10" fill="#63519E" stroke={C.ink} strokeWidth="2" />
              <circle cx="399" cy="204" r="6" fill={C.cheek} opacity="0.55" />
              <circle cx="429" cy="204" r="6" fill={C.cheek} opacity="0.55" />
              <path d="M 402 198 Q 405 193 408 198" fill="none" stroke={C.ink} strokeWidth="2" />
              <path d="M 420 198 Q 423 193 426 198" fill="none" stroke={C.ink} strokeWidth="2" />
              <path d="M 406 210 Q 414 218 424 210" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
              {/* Raised high-five arm */}
              <g className="es-hf-l">
                <path d="M 442 252 L 484 194" stroke={C.skin} strokeWidth="14" strokeLinecap="round" />
                <circle cx="486" cy="190" r="9" fill={C.skin} stroke={C.ink} strokeWidth="1.8" />
              </g>
            </g>
            {/* Curly-haired boy */}
            <g className="es-bob-sm" style={{ animationDelay: '0.3s' }}>
              <path d="M 592 224 L 664 224 L 672 296 L 584 296 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
              <StripedTie x={604} y={230} w={15} h={52} tilt={14} />
              <circle cx="604" cy="186" r="30" fill={C.skin} stroke={C.ink} strokeWidth="2" />
              <path d="M 588 156 Q 608 144 632 162 Q 646 184 628 202 Q 616 176 598 166 Z" fill={C.hair} stroke={C.ink} strokeWidth="1.8" />
              <circle cx="598" cy="194" r="6" fill={C.cheek} opacity="0.55" />
              <path d="M 590 184 Q 594 179 598 184" fill="none" stroke={C.ink} strokeWidth="2" />
              <path d="M 586 196 Q 592 204 600 198" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
              <g className="es-hf-r">
                <path d="M 588 242 L 502 194" stroke={C.skin} strokeWidth="14" strokeLinecap="round" />
                <circle cx="500" cy="190" r="9" fill={C.skin} stroke={C.ink} strokeWidth="1.8" />
              </g>
            </g>
            {/* Their shared desk */}
            <polygon points="340,296 700,268 700,348 340,370" fill={C.desk} stroke={C.ink} strokeWidth="2.2" />
            <rect x="466" y="274" width="90" height="22" rx="3" fill="#8C7DA0" stroke={C.ink} strokeWidth="1.8" transform="rotate(-4 510 284)" />
          </g>
          {/* Hero Raghu foreground LEFT */}
          <g className="es-bob">
            <path d="M 78 242 Q 140 226 228 242 L 246 346 L 62 346 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.4" />
            <StripedTie x={144} y={248} w={28} h={94} tilt={12} />
            {/* Collar */}
            <polygon points="116,236 144,252 126,274" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <polygon points="178,236 146,252 164,274" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            {/* Raghu big friendly round head */}
            <circle cx="166" cy="158" r="68" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            {/* Side-parted dark hair */}
            <path d="M 96 150 Q 94 78 168 74 Q 238 72 240 132 Q 240 170 220 184 Q 214 140 198 118 Q 160 138 116 122 Q 106 138 96 150 Z" fill={C.hair} stroke={C.ink} strokeWidth="2" />
            <circle cx="122" cy="172" r="14" fill={C.cheek} opacity="0.58" />
            <circle cx="204" cy="168" r="14" fill={C.cheek} opacity="0.58" />
            <circle cx="136" cy="144" r="4.2" fill={C.ink} />
            <circle cx="188" cy="142" r="4.2" fill={C.ink} />
            <path d="M 158 156 Q 168 158 162 168" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 122 178 Q 162 208 202 174" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            {/* Arms resting happily */}
            <path d="M 88 292 L 74 344" stroke={C.skin} strokeWidth="20" strokeLinecap="round" />
            <path d="M 218 286 L 266 332" stroke={C.skin} strokeWidth="20" strokeLinecap="round" />
          </g>
          {/* Raghu foreground desk & red pens */}
          <rect x="0" y="330" width="430" height="42" fill={C.desk} stroke={C.ink} strokeWidth="2.4" />
          <line x1="278" y1="348" x2="366" y2="342" stroke="#D94B43" strokeWidth="6" strokeLinecap="round" />
          <line x1="292" y1="358" x2="380" y2="352" stroke="#4D7EB8" strokeWidth="5" strokeLinecap="round" />
        </Frame>
      );

    /* 2. Teacher in green kurta & pink dupatta handing out papers */
    case '/images/t1-ch1-p2-2.jpg':
      return (
        <Frame label={alt} h={340}>
          <rect width="700" height="340" fill="url(#es-wall-grad)" />
          <PinBoard x={418} y={-8} w={292} h={142} variant={2} />
          {/* Back row students */}
          <g className="es-bob-sm">
            {/* Back-left boy holding paper */}
            <circle cx="132" cy="84" r="30" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 102 80 Q 104 42 132 42 Q 162 42 162 80 Q 140 60 102 80 Z" fill={C.hair} />
            <circle cx="118" cy="88" r="5" fill={C.cheek} opacity="0.5" />
            <circle cx="146" cy="88" r="5" fill={C.cheek} opacity="0.5" />
            <path d="M 122 98 Q 132 104 142 98" fill="none" stroke={C.ink} strokeWidth="2" />
            <rect x="92" y="114" width="76" height="68" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" transform="rotate(-8 130 148)" />
          </g>
          {/* Mid-left girl with bow */}
          <g className="es-bob-sm" style={{ animationDelay: '0.4s' }}>
            <circle cx="218" cy="146" r="32" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 186 146 Q 186 108 218 108 Q 250 108 250 146 Q 230 124 186 146 Z" fill={C.hair} />
            <circle cx="238" cy="116" r="8" fill="#5D6CC0" stroke={C.ink} strokeWidth="1.5" />
            <circle cx="204" cy="152" r="5.5" fill={C.cheek} opacity="0.5" />
            <circle cx="232" cy="152" r="5.5" fill={C.cheek} opacity="0.5" />
            <rect x="186" y="176" width="84" height="72" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" transform="rotate(-12 228 212)" />
          </g>
          {/* Foreground-left girl reading */}
          <g className="es-bob-sm" style={{ animationDelay: '0.8s' }}>
            <circle cx="72" cy="198" r="34" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 38 198 Q 38 160 72 160 Q 106 160 106 198 Q 84 176 38 198 Z" fill={C.hair} />
            <circle cx="56" cy="206" r="6" fill={C.cheek} opacity="0.55" />
            <circle cx="88" cy="206" r="6" fill={C.cheek} opacity="0.55" />
            <path d="M 28 242 L 122 242 L 128 320 L 22 320 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <rect x="52" y="218" width="86" height="94" rx="3" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" transform="rotate(-6 95 265)" />
            <line x1="64" y1="242" x2="124" y2="236" stroke="#94A3B8" strokeWidth="2" />
            <line x1="64" y1="258" x2="122" y2="252" stroke="#94A3B8" strokeWidth="2" />
            <line x1="66" y1="274" x2="118" y2="268" stroke="#94A3B8" strokeWidth="2" />
          </g>
          {/* Center TEACHER in bright green kurta & flowing pink dupatta */}
          <g className="es-bob">
            {/* Flowing pink dupatta tail */}
            <path className="es-dupatta" d="M 378 134 Q 444 174 472 222 Q 436 250 404 238 Z" fill={C.teacherDupatta} stroke={C.ink} strokeWidth="2" />
            {/* Green kurta body */}
            <path d="M 318 132 L 408 132 L 424 316 L 310 316 Z" fill={C.teacherGreen} stroke={C.ink} strokeWidth="2.2" />
            {/* Pink dupatta around shoulders */}
            <path d="M 312 132 Q 354 186 418 132 L 426 164 Q 354 210 304 162 Z" fill={C.teacherDupatta} stroke={C.ink} strokeWidth="2" />
            <circle cx="342" cy="166" r="6" fill="none" stroke={C.teacherDupattaDark} strokeWidth="1.5" />
            <circle cx="394" cy="156" r="6" fill="none" stroke={C.teacherDupattaDark} strokeWidth="1.5" />
            {/* Teacher long dark hair & head */}
            <path d="M 306 138 Q 294 64 344 38 Q 394 38 408 112 L 418 148 L 308 156 Z" fill={C.hair} stroke={C.ink} strokeWidth="2" />
            <ellipse cx="344" cy="96" rx="34" ry="40" fill={C.skinWarm} stroke={C.ink} strokeWidth="2" />
            <path d="M 310 88 Q 332 50 358 58 Q 382 68 380 100 Q 362 66 310 88 Z" fill={C.hair} />
            <circle cx="352" cy="108" r="8" fill={C.cheek} opacity="0.55" />
            <circle cx="330" cy="94" r="2.8" fill={C.ink} />
            <circle cx="354" cy="94" r="2.8" fill={C.ink} />
            <path d="M 332 114 Q 346 122 356 112" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
            {/* Passing exam papers */}
            <g className="es-pass">
              <rect x="336" y="160" width="66" height="82" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" transform="rotate(-10 369 201)" />
              <line x1="348" y1="180" x2="390" y2="174" stroke="#94A3B8" strokeWidth="2" />
              <line x1="350" y1="196" x2="390" y2="190" stroke="#94A3B8" strokeWidth="2" />
            </g>
          </g>
          {/* Seated girl reaching for paper (center-left) */}
          <g>
            <circle cx="276" cy="212" r="30" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 248 214 Q 248 176 278 178 Q 302 180 296 204 Q 272 192 248 214 Z" fill={C.hair} />
            <circle cx="236" cy="236" r="14" fill={C.hair} stroke={C.ink} strokeWidth="1.8" />
            <path d="M 246 244 L 308 244 L 318 326 L 242 326 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={294} y={248} w={15} h={52} />
            <path d="M 294 274 L 336 226" stroke={C.skin} strokeWidth="12" strokeLinecap="round" />
          </g>
          {/* Two girls looking up on right */}
          <g>
            <circle cx="520" cy="196" r="34" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 498 164 Q 546 154 558 198 Q 558 232 532 232 Q 528 194 498 164 Z" fill={C.hair} />
            <path d="M 492 178 Q 508 162 524 166" fill="none" stroke="#535AB8" strokeWidth="6" />
            <circle cx="514" cy="206" r="6" fill={C.cheek} opacity="0.5" />
            <path d="M 490 232 L 566 232 L 574 334 L 478 334 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={510} y={236} w={16} h={64} />
          </g>
          <g>
            <circle cx="640" cy="152" r="32" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 616 122 Q 664 114 676 154 Q 674 184 652 182 Q 652 152 616 122 Z" fill={C.hair} />
            <circle cx="680" cy="154" r="14" fill={C.hair} />
            <path d="M 618 188 L 696 188 L 700 296 L 606 296 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={656} y={192} w={16} h={68} />
          </g>
          {/* Slanted wooden desks — leave clean aisle for teacher */}
          <polygon points="0,334 316,246 322,340 0,340" fill={C.desk} stroke={C.ink} strokeWidth="2.2" />
          <polygon points="374,340 700,208 700,340" fill={C.desk} stroke={C.ink} strokeWidth="2.2" />
          <rect x="424" y="250" width="58" height="36" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.6" transform="rotate(-14 453 268)" />
        </Frame>
      );

    /* 3. Big shocked Raghu on RIGHT holding Maths paper + class + teacher */
    case '/images/t1-ch1-p2-3.jpg':
      return (
        <Frame label={alt} h={350}>
          <rect width="700" height="350" fill="url(#es-wall-grad)" />
          {/* Left classroom window */}
          <rect x="0" y="0" width="318" height="106" fill="#F2F7FA" stroke={C.pinFrame} strokeWidth="6" />
          <line x1="158" y1="0" x2="158" y2="106" stroke={C.pinFrame} strokeWidth="5" />
          {/* Back-left writing boy */}
          <g>
            <path d="M 0 180 L 104 180 L 116 254 L 0 254 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={66} y={184} w={18} h={58} tilt={-10} />
            <circle cx="58" cy="144" r="32" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 24 134 Q 20 98 62 96 Q 98 96 92 134 Q 68 122 24 134 Z" fill={C.hair} />
            <circle cx="44" cy="154" r="6" fill={C.cheek} opacity="0.5" />
            <circle cx="72" cy="154" r="6" fill={C.cheek} opacity="0.5" />
            <g className="es-write">
              <line x1="12" y1="208" x2="42" y2="246" stroke="#EAB308" strokeWidth="6" strokeLinecap="round" />
            </g>
          </g>
          {/* Back-mid girl with two pigtails reading paper */}
          <g className="es-bob-sm">
            <circle cx="176" cy="112" r="14" fill={C.hair} />
            <circle cx="268" cy="108" r="14" fill={C.hair} />
            <circle cx="222" cy="108" r="34" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 188 106 Q 192 66 226 66 Q 260 66 256 106 Q 232 86 188 106 Z" fill={C.hair} />
            <circle cx="206" cy="116" r="6" fill={C.cheek} opacity="0.55" />
            <circle cx="238" cy="116" r="6" fill={C.cheek} opacity="0.55" />
            <rect x="196" y="138" width="90" height="72" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" transform="rotate(-12 241 174)" />
          </g>
            {/* Mid-center Teacher handing papers */}
          <g className="es-bob-sm">
            <path d="M 342 138 L 434 138 L 462 320 L 330 320 Z" fill={C.teacherGreen} stroke={C.ink} strokeWidth="2" />
            <path d="M 340 132 Q 390 176 446 132 L 468 232 Q 438 220 400 182 Z" fill={C.teacherDupatta} stroke={C.ink} strokeWidth="2" />
            <path d="M 340 120 Q 332 46 378 30 Q 426 30 434 114 Z" fill={C.hair} />
            <ellipse cx="384" cy="94" rx="30" ry="36" fill={C.skinWarm} stroke={C.ink} strokeWidth="2" />
            <path d="M 355 86 Q 372 56 396 62 Q 412 68 414 88 Q 390 68 355 86 Z" fill={C.hair} />
            <circle cx="372" cy="96" r="2.8" fill={C.ink} />
            <circle cx="394" cy="96" r="2.8" fill={C.ink} />
            <circle cx="368" cy="108" r="6" fill={C.cheek} opacity="0.45" />
            <circle cx="400" cy="108" r="6" fill={C.cheek} opacity="0.45" />
            <path d="M 374 112 Q 386 120 396 110" fill="none" stroke={C.ink} strokeWidth="2" />
            <rect x="318" y="172" width="70" height="78" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" transform="rotate(-10 353 211)" />
          </g>
          {/* Foreground left desks + 2 students */}
          <polygon points="0,248 260,210 260,350 0,350" fill={C.desk} stroke={C.ink} strokeWidth="2.2" />
          <rect x="2" y="250" width="78" height="42" fill="#FACC15" stroke={C.ink} strokeWidth="2" />
          <g>
            <circle cx="144" cy="216" r="34" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 112 204 Q 130 176 164 186 Q 178 212 162 246 Q 140 218 112 204 Z" fill={C.hair} />
            <path d="M 116 202 Q 136 184 156 188" fill="none" stroke="#535AB8" strokeWidth="6" />
            <path d="M 88 260 L 178 260 L 184 350 L 76 350 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={136} y={266} w={18} h={64} />
          </g>
          <g>
            <circle cx="294" cy="218" r="32" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 262 216 Q 262 178 298 180 Q 332 182 326 218 Q 302 198 262 216 Z" fill={C.hair} />
            <rect x="292" y="232" width="66" height="84" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" transform="rotate(-14 325 274)" />
          </g>
          {/* BIG SHOCKED RAGHU on RIGHT foreground */}
          <g className="es-shake">
            <path d="M 426 238 Q 560 210 698 242 L 700 350 L 420 350 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.6" />
            <StripedTie x={568} y={248} w={28} h={84} tilt={-8} />
            <circle cx="570" cy="148" r="76" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 494 146 Q 486 58 568 50 Q 656 46 658 134 Q 630 100 584 112 Q 550 86 520 118 Z" fill={C.hair} stroke={C.ink} strokeWidth="2.2" />
            <circle cx="526" cy="166" r="14" fill={C.cheek} opacity="0.62" />
            <circle cx="614" cy="164" r="14" fill={C.cheek} opacity="0.62" />
            {/* Worried eyebrows & eyes */}
            <path d="M 522 128 L 548 118" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            <path d="M 592 118 L 618 128" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            <circle cx="540" cy="144" r="4.5" fill={C.ink} />
            <circle cx="600" cy="142" r="4.5" fill={C.ink} />
            <path d="M 548 184 Q 570 166 592 184" fill="#B91C1C" stroke={C.ink} strokeWidth="2.4" />
            {/* Sweat drops flying off */}
            <SweatDrop x={484} y={120} rot={-55} />
            <SweatDrop x={476} y={162} rot={-75} delay="0.5s" />
            <SweatDrop x={662} y={142} rot={55} delay="0.9s" />
            {/* Maths paper held up */}
            <polygon points="484,254 676,246 694,350 470,350" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.6" />
            {[276, 294, 312, 330].map((ly) => (
              <line key={ly} x1="504" y1={ly} x2="660" y2={ly - 4} stroke={C.ink} strokeWidth="2.4" opacity="0.7" />
            ))}
          </g>
        </Frame>
      );

    /* 4. Whole class looking at Raghu as Teacher places comforting hand on his shoulder */
    case '/images/t1-ch1-p3-1.jpg':
      return (
        <Frame label={alt} h={280}>
          <rect width="700" height="280" fill="url(#es-wall-grad)" />
          {/* Left 2 curious girls */}
          <g className="es-bob-sm">
            <circle cx="72" cy="112" r="36" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 38 112 Q 38 64 82 64 Q 118 64 114 114 Q 88 86 38 112 Z" fill={C.hair} />
            <circle cx="28" cy="114" r="14" fill={C.hair} />
            <path d="M 28 156 L 116 156 L 124 280 L 20 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={72} y={162} w={18} h={84} />
          </g>
          <g className="es-bob-sm" style={{ animationDelay: '0.3s' }}>
            <circle cx="144" cy="156" r="38" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 106 154 Q 106 108 152 108 Q 186 112 184 156 Q 158 130 106 154 Z" fill={C.hair} />
            <path d="M 116 142 Q 138 116 164 122" fill="none" stroke="#535AB8" strokeWidth="7" />
            <path d="M 88 198 L 194 198 L 202 280 L 74 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={144} y={204} w={18} h={64} />
          </g>
          {/* Teacher center-left reaching out gently to Raghu's shoulder */}
          <g className="es-bob-sm">
            <path d="M 218 128 L 308 128 L 318 280 L 208 280 Z" fill={C.teacherGreen} stroke={C.ink} strokeWidth="2.2" />
            <path d="M 206 130 Q 254 176 312 128 L 320 156 Q 256 196 198 164 Z" fill={C.teacherDupatta} stroke={C.ink} strokeWidth="2" />
            <path d="M 232 96 Q 222 18 274 8 Q 320 8 326 98 Z" fill={C.hair} />
            <ellipse cx="282" cy="74" rx="34" ry="38" fill={C.skinWarm} stroke={C.ink} strokeWidth="2" />
            <circle cx="292" cy="70" r="2.8" fill={C.ink} />
            <circle cx="272" cy="70" r="2.8" fill={C.ink} />
            <circle cx="268" cy="86" r="7" fill={C.cheek} opacity="0.45" />
            {/* Comforting arm & hand */}
            <path className="es-pat" d="M 304 166 L 402 152" stroke={C.skinWarm} strokeWidth="14" strokeLinecap="round" />
            {/* Papers held by teacher */}
            <rect x="234" y="168" width="66" height="84" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" />
          </g>
          {/* Worried Raghu center-right */}
          <g className="es-shake">
            <path d="M 398 192 L 502 192 L 508 280 L 392 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.2" />
            <StripedTie x={436} y={196} w={18} h={72} tilt={8} />
            <circle cx="446" cy="142" r="44" fill={C.skin} stroke={C.ink} strokeWidth="2.2" />
            <path d="M 404 134 Q 408 86 452 88 Q 492 90 492 142 Q 466 112 404 134 Z" fill={C.hair} />
            <circle cx="430" cy="154" r="9" fill={C.cheek} opacity="0.55" />
            <circle cx="424" cy="134" r="3" fill={C.ink} />
            <circle cx="444" cy="134" r="3" fill={C.ink} />
            <path d="M 418 164 Q 428 158 438 164" fill="none" stroke={C.ink} strokeWidth="2.2" />
            <SweatDrop x={392} y={120} rot={-55} />
            <SweatDrop x={498} y={102} rot={40} delay="0.6s" />
            <polygon points="354,218 426,204 440,280 340,280" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" />
          </g>
          {/* Right 3 classmates (Sikh turban boy, ponytail girl, curly boy) */}
          <g>
            <circle cx="556" cy="126" r="36" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 526 118 Q 528 74 566 76 Q 598 78 594 128 Q 568 100 526 118 Z" fill="#63519E" stroke={C.ink} strokeWidth="2" />
            <path d="M 512 164 L 598 164 L 604 280 L 504 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={552} y={170} w={18} h={76} />
          </g>
          <g>
            <circle cx="654" cy="112" r="36" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 622 106 Q 622 58 662 60 Q 694 62 690 106 Z" fill={C.hair} />
            <path d="M 616 150 L 698 150 L 700 280 L 610 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
          </g>
          <g>
            <circle cx="614" cy="186" r="38" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <path d="M 578 182 Q 578 138 618 140 Q 652 142 652 182 Q 628 162 578 182 Z" fill={C.hair} />
            <circle cx="664" cy="186" r="14" fill={C.hair} />
            <path d="M 570 226 L 664 226 L 670 280 L 560 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2" />
            <StripedTie x={614} y={232} w={18} h={48} />
          </g>
        </Frame>
      );

    /* 5. Close-up: Worried Raghu left, Teacher green kurta + pink dupatta patting shoulder right */
    case '/images/t1-ch1-p3-2.jpg':
      return (
        <Frame label={alt} h={280}>
          <rect width="700" height="280" fill="url(#es-wall-grad)" />
          {/* Worried Raghu LEFT */}
          <g className="es-shake">
            <path d="M 62 214 L 284 214 L 310 280 L 42 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.8" />
            <StripedTie x={222} y={224} w={36} h={56} />
            <circle cx="196" cy="126" r="88" fill={C.skin} stroke={C.ink} strokeWidth="2.8" />
            <path d="M 102 128 Q 92 22 192 16 Q 282 14 286 98 Q 250 56 204 72 Q 168 48 134 86 Z" fill={C.hair} stroke={C.ink} strokeWidth="2.2" />
            <circle cx="204" cy="146" r="20" fill={C.cheek} opacity="0.62" />
            <circle cx="222" cy="108" r="5" fill={C.ink} />
            <circle cx="262" cy="104" r="5" fill={C.ink} />
            <path d="M 210 92 L 236 82" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 252 80 L 274 88" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 232 166 Q 250 144 264 166 Z" fill="#C2513A" stroke={C.ink} strokeWidth="2.6" />
            <SweatDrop x={82} y={108} rot={-62} />
            <SweatDrop x={84} y={158} rot={-78} delay="0.5s" />
            <SweatDrop x={302} y={138} rot={42} delay="0.9s" />
          </g>
          {/* Teacher RIGHT with green kurta + pink dupatta + comforting hand */}
          <g>
            <path d="M 498 84 L 700 84 L 700 280 L 490 280 Z" fill={C.teacherGreen} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 498 30 Q 598 118 700 32 L 700 94 Q 588 156 488 76 Z" fill={C.teacherDupatta} stroke={C.ink} strokeWidth="2.4" />
            <circle cx="576" cy="78" r="10" fill="none" stroke={C.teacherDupattaDark} strokeWidth="2" />
            <circle cx="642" cy="72" r="12" fill="none" stroke={C.teacherDupattaDark} strokeWidth="2" />
            {/* Comforting arm extending across to Raghu */}
            <path className="es-pat" d="M 556 146 Q 460 198 352 178" fill="none" stroke={C.skinWarm} strokeWidth="28" strokeLinecap="round" />
            <circle className="es-pat" cx="344" cy="180" r="20" fill={C.skinWarm} stroke={C.ink} strokeWidth="2.2" />
            {/* Corner of Teacher's hair & chin */}
            <path d="M 498 0 Q 492 52 548 56 Q 592 58 636 0 Z" fill={C.hair} />
          </g>
        </Frame>
      );

    /* 6. Close-up face-to-face: Raghu left looking right, Teacher right looking left */
    case '/images/t1-ch1-p3-3.jpg':
      return (
        <Frame label={alt} h={280}>
          <rect width="700" height="280" fill="url(#es-wall-grad)" />
          {/* Raghu profile LEFT */}
          <g className="es-bob-sm">
            <path d="M 88 238 L 238 238 L 260 280 L 62 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.6" />
            <circle cx="176" cy="144" r="88" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 86 154 Q 68 42 176 28 Q 262 28 264 78 Q 204 68 158 106 Q 134 156 108 178 Z" fill={C.hair} stroke={C.ink} strokeWidth="2.2" />
            <circle cx="204" cy="166" r="20" fill={C.cheek} opacity="0.6" />
            <circle cx="242" cy="126" r="4.8" fill={C.ink} />
            <path d="M 222 108 L 254 96" stroke={C.ink} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 238 178 Q 252 162 264 176" fill="#C2513A" stroke={C.ink} strokeWidth="2.4" />
            <SweatDrop x={288} y={102} rot={42} />
            <SweatDrop x={274} y={66} rot={28} delay="0.6s" />
          </g>
          {/* Teacher profile RIGHT — hair framed neatly behind face */}
          <g className="es-bob-sm" style={{ animationDelay: '0.4s' }}>
            <path d="M 484 228 L 700 228 L 700 280 L 474 280 Z" fill={C.teacherGreen} stroke={C.ink} strokeWidth="2.4" />
            <path d="M 484 228 Q 572 278 696 228 L 700 264 Q 560 280 472 252 Z" fill={C.teacherDupatta} stroke={C.ink} strokeWidth="2.2" />
            {/* Back hair mass */}
            <path d="M 516 14 Q 674 0 688 156 Q 688 228 628 232 L 548 214 Z" fill={C.hair} stroke={C.ink} strokeWidth="2.2" />
            {/* Face clearly visible */}
            <ellipse cx="536" cy="134" rx="88" ry="100" fill={C.skinWarm} stroke={C.ink} strokeWidth="2.6" />
            {/* Side hair framing temple & ear */}
            <path d="M 454 96 Q 478 24 556 26 Q 626 32 632 140 Q 618 188 594 176 Q 596 98 548 76 Q 504 60 454 96 Z" fill={C.hair} stroke={C.ink} strokeWidth="2" />
            <circle cx="496" cy="126" r="5" fill={C.ink} />
            <circle cx="516" cy="158" r="14" fill={C.cheek} opacity="0.45" />
            <path d="M 476 178 Q 496 168 510 182" fill="#C2513A" stroke={C.ink} strokeWidth="2.4" />
          </g>
        </Frame>
      );

    /* 7. Close-up trio: ponytail girl left, crying Raghu holding paper center, Sikh boy right */
    case '/images/t1-ch1-p3-4.jpg':
      return (
        <Frame label={alt} h={280}>
          <rect width="700" height="280" fill="url(#es-wall-grad)" />
          {/* Left worried girl with high ponytail */}
          <g className="es-bob-sm">
            <path d="M 0 226 L 178 226 L 196 280 L 0 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.4" />
            <circle cx="110" cy="144" r="82" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 28 144 Q 18 52 104 42 Q 192 42 192 126 Q 158 92 110 100 Q 66 96 28 144 Z" fill={C.hair} />
            <circle cx="48" cy="48" r="34" fill={C.hair} />
            <ellipse cx="78" cy="52" rx="14" ry="20" fill="#63519E" stroke={C.ink} strokeWidth="2" />
            <circle cx="76" cy="164" r="14" fill={C.cheek} opacity="0.58" />
            <circle cx="146" cy="160" r="14" fill={C.cheek} opacity="0.58" />
            <circle cx="94" cy="138" r="4" fill={C.ink} />
            <circle cx="136" cy="134" r="4" fill={C.ink} />
            <path d="M 106 184 Q 118 168 130 184 Z" fill="#C2513A" stroke={C.ink} strokeWidth="2.2" />
          </g>
          {/* Center Raghu squeezing eyes shut with sweat drops + paper */}
          <g className="es-shake">
            <circle cx="352" cy="144" r="88" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 262 138 Q 254 44 352 40 Q 446 40 442 136 Q 406 86 352 106 Q 312 86 262 138 Z" fill={C.hair} />
            <circle cx="294" cy="166" r="16" fill={C.cheek} opacity="0.62" />
            <circle cx="408" cy="166" r="16" fill={C.cheek} opacity="0.62" />
            <path d="M 304 142 Q 316 128 328 142" fill="none" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 374 142 Q 386 128 398 142" fill="none" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 298 118 L 326 106" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            <path d="M 378 106 L 406 118" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            <SweatDrop x={262} y={102} rot={-55} />
            <SweatDrop x={256} y={154} rot={-70} delay="0.5s" />
            <SweatDrop x={442} y={104} rot={50} delay="0.8s" />
            <polygon points="244,218 468,204 480,280 232,280" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.6" />
            <line x1="274" y1="242" x2="442" y2="232" stroke="#94A3B8" strokeWidth="3" />
          </g>
          {/* Right worried Sikh boy with purple turban */}
          <g className="es-bob-sm" style={{ animationDelay: '0.4s' }}>
            <path d="M 526 226 L 700 226 L 700 280 L 516 280 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.4" />
            <circle cx="596" cy="148" r="82" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 516 142 Q 512 46 604 46 Q 686 48 688 136 Q 638 102 516 142 Z" fill="#63519E" stroke={C.ink} strokeWidth="2.4" />
            <circle cx="628" cy="48" r="24" fill="#63519E" stroke={C.ink} strokeWidth="2.2" />
            <circle cx="556" cy="164" r="14" fill={C.cheek} opacity="0.55" />
            <circle cx="634" cy="164" r="14" fill={C.cheek} opacity="0.55" />
            <circle cx="574" cy="138" r="4" fill={C.ink} />
            <circle cx="614" cy="138" r="4" fill={C.ink} />
            <path d="M 584 186 Q 596 176 608 186" fill="none" stroke={C.ink} strokeWidth="2.4" />
          </g>
        </Frame>
      );

    /* 8. Raghu holding his head with both hands over his Maths paper */
    case '/images/t1-ch1-p3-5.jpg':
      return (
        <Frame label={alt} h={380}>
          <rect width="700" height="380" fill="url(#es-wall-grad)" />
          <g className="es-head-shake">
            {/* Blue uniform shirt & big striped tie */}
            <path d="M 226 244 L 494 244 L 516 350 L 204 350 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="3" />
            <StripedTie x={378} y={248} w={52} h={108} />
            {/* Arms holding head */}
            <path d="M 228 338 L 194 274 L 246 138" fill="none" stroke={C.skin} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 494 338 L 528 274 L 478 138" fill="none" stroke={C.skin} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
            {/* Raghu head */}
            <circle cx="360" cy="156" r="102" fill={C.skin} stroke={C.ink} strokeWidth="3" />
            <path d="M 254 148 Q 254 38 364 38 Q 472 38 470 144 Q 422 86 362 114 Q 312 86 254 148 Z" fill={C.hair} stroke={C.ink} strokeWidth="2.4" />
            <circle cx="298" cy="184" r="20" fill={C.cheek} opacity="0.62" />
            <circle cx="422" cy="184" r="20" fill={C.cheek} opacity="0.62" />
            {/* Closed sad eyes */}
            <path d="M 310 156 Q 324 168 338 156" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
            <path d="M 382 156 Q 396 168 410 156" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
            <path d="M 304 128 L 336 116" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 384 116 L 416 128" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 342 214 Q 360 198 378 214 Z" fill="#C2513A" stroke={C.ink} strokeWidth="2.8" />
          </g>
          {/* Purple sweat drops */}
          <SweatDrop x={198} y={64} rot={-36} fill="#BFB8E6" />
          <SweatDrop x={162} y={108} rot={-55} delay="0.4s" fill="#BFB8E6" />
          <SweatDrop x={148} y={162} rot={-72} delay="0.8s" fill="#BFB8E6" />
          {/* Desk & exam paper */}
          <rect x="0" y="340" width="700" height="40" fill={C.desk} stroke={C.ink} strokeWidth="2.6" />
          <polygon points="246,342 522,342 536,374 232,374" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.4" />
          <line x1="278" y1="358" x2="488" y2="358" stroke="#64748B" strokeWidth="3" />
        </Frame>
      );

    /* 9. Raghu tossing in bed on yellow floral sheet, pink blanket, plaid shirt, alarm clock, red curtain */
    case '/images/t1-ch1-p4-1.jpg':
      return (
        <Frame label={alt} h={340}>
          <rect width="700" height="340" fill="url(#es-lav-grad)" />
          {/* Wooden headboard */}
          <polygon points="0,0 184,0 184,116 0,180" fill={C.desk} stroke={C.ink} strokeWidth="2.4" />
          <line x1="88" y1="0" x2="88" y2="152" stroke={C.deskDark} strokeWidth="2" />
          {/* Bedside table + lamp + ringing red alarm clock */}
          <polygon points="320,94 426,94 456,120 342,148" fill={C.desk} stroke={C.ink} strokeWidth="2" />
          <rect x="338" y="24" width="10" height="68" fill="#5D514B" stroke={C.ink} strokeWidth="1.6" />
          <polygon points="318,0 368,0 378,30 308,30" fill="#DF7872" stroke={C.ink} strokeWidth="2" />
          <g className="es-clock">
            <circle cx="388" cy="72" r="22" fill="#FFFFFF" stroke="#D94B43" strokeWidth="5" />
            <line x1="388" y1="72" x2="388" y2="58" stroke={C.ink} strokeWidth="2.6" />
            <line x1="388" y1="72" x2="399" y2="76" stroke={C.ink} strokeWidth="2.2" />
          </g>
          {/* Red dotted curtain + sunny window branch */}
          <WindowBranch x={476} y={0} w={224} h={134} />
          <RedDottedCurtain x={442} y={0} w={74} h={150} />
          {/* Yellow floral bedsheet */}
          <polygon points="0,178 446,128 700,152 700,340 0,340" fill={C.bedYellow} stroke={C.ink} strokeWidth="2.4" />
          <BedFlower x={196} y={248} s={1.1} />
          <BedFlower x={88} y={306} s={1.0} />
          <BedFlower x={312} y={292} s={0.95} />
          {/* Pillows */}
          <rect x="108" y="88" width="106" height="82" rx="14" fill="#F6C84C" stroke={C.ink} strokeWidth="2" transform="rotate(-14 161 129)" />
          <rect x="4" y="138" width="96" height="72" rx="14" fill="#F6C84C" stroke={C.ink} strokeWidth="2" transform="rotate(-24 52 174)" />
          {/* Raghu tossing in plaid shirt & blue pyjamas */}
          <g>
            {/* Open book at bottom-left */}
            <polygon points="22,272 90,236 140,264 70,308" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.2" />
            <line x1="56" y1="254" x2="104" y2="286" stroke={C.ink} strokeWidth="1.8" />
            {/* Outstretched arm reaching for book */}
            <path d="M 218 142 L 106 254" stroke={C.skin} strokeWidth="18" strokeLinecap="round" />
            {/* Torso plaid shirt */}
            <path d="M 224 128 Q 318 82 394 128 L 412 198 L 246 218 Z" fill="url(#es-plaid)" stroke={C.ink} strokeWidth="2.4" />
            {/* Head tossing */}
            <g className="es-head-shake">
              <circle cx="256" cy="96" r="52" fill={C.skin} stroke={C.ink} strokeWidth="2.4" />
              <path d="M 204 102 Q 196 36 258 30 Q 308 32 308 82 Q 266 56 204 102 Z" fill={C.hair} />
              <circle cx="274" cy="108" r="10" fill={C.cheek} opacity="0.6" />
              <path d="M 232 94 L 248 92 M 260 88 L 274 86" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
              <path d="M 244 114 Q 258 106 268 118 Z" fill="#C2513A" stroke={C.ink} strokeWidth="2" />
            </g>
            {/* Kicking blue pyjama legs sticking out */}
            <g className="es-kick">
              <path d="M 480 182 L 566 130 L 606 168" fill="none" stroke={C.pyjamaBlue} strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx="622" cy="176" rx="26" ry="13" fill={C.skin} stroke={C.ink} strokeWidth="2" transform="rotate(-18 622 176)" />
            </g>
            <path d="M 480 228 L 626 238" stroke={C.pyjamaBlue} strokeWidth="26" strokeLinecap="round" />
            {/* Pink blanket draped across bed */}
            <path d="M 202 340 Q 258 214 398 182 Q 496 146 534 152 Q 528 248 424 340 Z" fill={C.blanketPink} stroke={C.ink} strokeWidth="2.6" />
          </g>
        </Frame>
      );

    /* 10. Mother (purple kurta + green bangles) waking shocked Raghu (plaid shirt) in front of bookshelf */
    case '/images/t1-ch1-p4-2.jpg':
      return (
        <Frame label={alt} h={350}>
          <rect width="700" height="350" fill="url(#es-lav-grad)" />
          {/* Bookshelf with colourful books + cute pink piggy pot */}
          <g transform="translate(154, 0)">
            <rect width="276" height="170" fill="#B67C46" stroke={C.ink} strokeWidth="2.4" />
            <rect x="8" y="8" width="260" height="72" fill="#4A3528" />
            <rect x="8" y="88" width="260" height="74" fill="#4A3528" />
            {[
              [14, 18, 16, 62, '#FACC15'],
              [34, 24, 14, 56, '#22C55E'],
              [52, 14, 18, 66, '#EF4444'],
              [136, 18, 16, 62, '#6366F1'],
              [158, 12, 18, 68, '#FACC15'],
              [184, 16, 16, 64, '#22C55E'],
              [208, 18, 18, 62, '#EF4444'],
              [232, 24, 16, 56, '#3B82F6'],
            ].map(([bx, by, bw, bh, bc], i) => (
              <rect key={i} x={Number(bx)} y={Number(by)} width={Number(bw)} height={Number(bh)} fill={String(bc)} stroke={C.ink} strokeWidth="1.5" />
            ))}
            {/* Cute pink round pot/piggy on bottom shelf */}
            <circle cx="116" cy="134" r="24" fill="#E38BA3" stroke={C.ink} strokeWidth="2" />
            <rect x="108" y="132" width="16" height="16" fill="#C46681" stroke={C.ink} strokeWidth="1.4" />
            <circle cx="106" cy="126" r="2.2" fill={C.ink} />
            <circle cx="126" cy="126" r="2.2" fill={C.ink} />
            <rect x="168" y="102" width="14" height="60" fill="#22C55E" stroke={C.ink} strokeWidth="1.5" />
            <rect x="188" y="96" width="16" height="66" fill="#EF4444" stroke={C.ink} strokeWidth="1.5" />
          </g>
          {/* Mother LEFT in purple kurta + green bangles + gold earring */}
          <g className="es-bob-sm">
            <path d="M 0 112 L 122 112 L 166 254 L 0 254 Z" fill={C.momPurple} stroke={C.ink} strokeWidth="2.6" />
            {/* Pink blanket lap */}
            <path d="M 38 252 Q 190 218 338 268 L 314 350 L 38 350 Z" fill={C.blanketPink} stroke={C.ink} strokeWidth="2.4" />
            {/* Mother arms reaching gently */}
            <g className="es-pat">
              <path d="M 102 186 L 214 236 L 272 220" fill="none" stroke={C.skin} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="276" cy="218" r="14" fill={C.skin} stroke={C.ink} strokeWidth="2" />
              <ellipse cx="222" cy="232" rx="14" ry="8" fill="none" stroke="#3FA592" strokeWidth="5" />
            </g>
            {/* Mother profile head */}
            <circle cx="152" cy="84" r="66" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 86 98 Q 62 0 156 0 Q 230 0 218 68 Q 162 46 122 86 Z" fill={C.hair} />
            <circle cx="122" cy="78" r="10" fill="none" stroke="#FDE047" strokeWidth="3" />
            <circle cx="188" cy="76" r="4" fill={C.ink} />
            <path d="M 186 112 Q 196 104 204 114" fill="none" stroke={C.ink} strokeWidth="2.4" />
          </g>
          {/* Shocked Raghu RIGHT waking up in plaid shirt */}
          <g className="es-shake">
            <path d="M 358 266 L 630 220 L 672 350 L 324 350 Z" fill="url(#es-plaid)" stroke={C.ink} strokeWidth="2.6" />
            <circle cx="546" cy="176" r="78" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 468 158 Q 486 84 574 88 Q 650 96 648 188 Q 616 218 588 228 Q 574 172 548 148 Q 508 134 468 158 Z" fill={C.hair} />
            <circle cx="520" cy="194" r="14" fill={C.cheek} opacity="0.58" />
            <circle cx="496" cy="166" r="4.5" fill={C.ink} />
            <path d="M 476 198 Q 492 184 504 202 Z" fill="#C2513A" stroke={C.ink} strokeWidth="2.4" />
            <SweatDrop x={474} y={118} rot={-30} />
            <SweatDrop x={442} y={142} rot={-55} delay="0.5s" />
          </g>
        </Frame>
      );

    /* 11. Happy Raghu & smiling Mother talking by the sunny sky window */
    case '/images/t1-ch1-p4-3.jpg':
      return (
        <Frame label={alt} h={340}>
          <rect width="700" height="340" fill="url(#es-lav-grad)" />
          {/* Blue sky window */}
          <rect x="0" y="0" width="700" height="218" fill="url(#es-sky-win)" stroke={C.pinFrame} strokeWidth="6" />
          <ellipse cx="212" cy="148" rx="46" ry="18" fill="#FFFFFF" opacity="0.82" />
          <ellipse cx="388" cy="164" rx="52" ry="18" fill="#FFFFFF" opacity="0.78" />
          {/* Tree branch hanging cleanly in upper middle sky, clear of Raghu's face */}
          <g className="es-branch">
            <path d="M 332 -4 Q 302 48 268 88" fill="none" stroke="#7E5632" strokeWidth="10" strokeLinecap="round" />
            <path d="M 306 42 L 348 56" fill="none" stroke="#7E5632" strokeWidth="5" strokeLinecap="round" />
            {[
              [262, 86, -40],
              [290, 74, 20],
              [344, 58, 35],
              [318, 28, -20],
            ].map(([lx, ly, rot], i) => (
              <ellipse key={i} cx={lx} cy={ly} rx="14" ry="7" fill={C.leafGreen} stroke={C.ink} strokeWidth="1.5" transform={`rotate(${rot} ${lx} ${ly})`} />
            ))}
          </g>
          {/* Window sill */}
          <rect x="0" y="212" width="700" height="18" fill={C.pinFrame} stroke={C.ink} strokeWidth="2" />
          {/* Happy Raghu LEFT gesturing excitedly */}
          <g className="es-bob-sm">
            <path d="M 0 184 L 116 184 L 138 340 L 0 340 Z" fill="url(#es-plaid)" stroke={C.ink} strokeWidth="2.6" />
            <path d="M 96 296 L 236 226" stroke={C.skin} strokeWidth="22" strokeLinecap="round" />
            <circle cx="246" cy="218" r="18" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <circle cx="116" cy="116" r="88" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 28 134 Q 10 26 114 14 Q 194 14 196 76 Q 134 52 94 94 Q 76 146 52 170 Z" fill={C.hair} />
            <circle cx="144" cy="146" r="18" fill={C.cheek} opacity="0.62" />
            <path d="M 164 102 Q 174 92 184 102" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            <path d="M 164 152 Q 186 172 198 148 Z" fill="#C2513A" stroke={C.ink} strokeWidth="2.4" />
          </g>
          {/* Smiling Mother RIGHT listening warmly */}
          <g className="es-bob-sm" style={{ animationDelay: '0.4s' }}>
            <path d="M 526 204 L 700 204 L 700 340 L 502 340 Z" fill={C.momPurple} stroke={C.ink} strokeWidth="2.6" />
            <circle cx="510" cy="126" r="86" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 426 84 Q 444 0 558 10 Q 652 24 654 142 Q 674 178 656 206 Q 608 206 592 162 Q 570 96 526 68 Q 472 52 426 84 Z" fill={C.hair} />
            <circle cx="578" cy="124" r="12" fill="none" stroke="#FDE047" strokeWidth="3" />
            <circle cx="468" cy="108" r="4.5" fill={C.ink} />
            <path d="M 446 156 Q 472 172 490 152" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </Frame>
      );

    /* 12. Happy Finale: Raghu kissing smiling Mother's cheek on yellow floral bed */
    case '/images/t1-ch1-p5.jpg':
    default:
      return (
        <Frame label={alt} h={390}>
          <rect width="700" height="390" fill="url(#es-lav-grad)" />
          <WindowBranch x={228} y={0} w={300} h={132} />
          <RedDottedCurtain x={0} y={0} w={254} h={148} />
          <line x1="0" y1="148" x2="700" y2="148" stroke={C.pinFrame} strokeWidth="6" />
          {/* Yellow floral bedsheet */}
          <rect x="0" y="218" width="700" height="172" fill={C.bedYellow} stroke={C.ink} strokeWidth="2.6" />
          <BedFlower x={182} y={266} s={1.15} />
          <BedFlower x={44} y={348} s={1.1} />
          <BedFlower x={312} y={338} s={0.95} />
          {/* Warm hugging finale */}
          <g className="es-bob-sm">
            {/* Mother RIGHT */}
            <path d="M 484 156 L 700 156 L 700 390 L 444 390 Z" fill={C.momPurple} stroke={C.ink} strokeWidth="2.6" />
            <circle cx="578" cy="84" r="66" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 514 82 Q 512 8 594 8 Q 674 10 668 104 Q 678 134 656 154 Q 638 112 628 74 Q 584 44 514 82 Z" fill={C.hair} />
            <circle cx="654" cy="108" r="6" fill="#E86544" stroke={C.ink} strokeWidth="1.5" />
            {/* Closed peaceful smiling eyes */}
            <path d="M 552 84 Q 560 92 568 84" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 588 86 Q 596 94 604 86" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 564 114 Q 580 126 598 112" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="546" cy="106" r="10" fill={C.cheek} opacity="0.55" />
            <circle cx="614" cy="106" r="10" fill={C.cheek} opacity="0.55" />
            {/* Raghu in blue plaid shirt kissing Mother's cheek */}
            <path d="M 218 386 Q 278 242 408 202 L 496 206 L 560 278 L 416 390 Z" fill="url(#es-plaid)" stroke={C.ink} strokeWidth="2.6" />
            <circle cx="446" cy="140" r="66" fill={C.skin} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 382 146 Q 368 58 456 54 Q 518 56 512 96 Q 464 82 438 122 Q 422 162 400 184 Z" fill={C.hair} />
            <circle cx="478" cy="158" r="13" fill={C.cheek} opacity="0.62" />
            <path d="M 468 124 Q 478 134 488 124" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            <path d="M 498 148 Q 514 146 512 160" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
            {/* Mother's long loving arm hugging Raghu with green bangle & hand */}
            <path d="M 652 246 L 366 308" stroke={C.skin} strokeWidth="28" strokeLinecap="round" />
            <circle cx="356" cy="310" r="17" fill={C.skin} stroke={C.ink} strokeWidth="2" />
            <ellipse cx="394" cy="302" rx="13" ry="18" fill="none" stroke="#3FA592" strokeWidth="6" />
          </g>
          {/* Floating rosy hearts */}
          <path className="es-heart" d="M 492 56 C 482 42 468 50 474 64 L 492 80 L 510 64 C 516 50 502 42 492 56 Z" fill="#F43F5E" />
          <path className="es-heart" style={{ animationDelay: '0.9s' }} d="M 388 86 C 380 74 368 80 374 92 L 388 106 L 402 92 C 408 80 396 74 388 86 Z" fill="#EC4899" />
        </Frame>
      );
  }
};
