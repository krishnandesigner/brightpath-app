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
          {/* Slanted wooden desks */}
          <polygon points="0,334 388,220 422,258 0,340" fill={C.desk} stroke={C.ink} strokeWidth="2.2" />
          <polygon points="348,340 700,208 700,340" fill={C.desk} stroke={C.ink} strokeWidth="2.2" />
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
            <circle cx="372" cy="92" r="2.5" fill={C.ink} />
            <circle cx="394" cy="92" r="2.5" fill={C.ink} />
            <path d="M 374 108 Q 386 116 396 106" fill="none" stroke={C.ink} strokeWidth="2" />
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

    /* 5. Close-up: Worried Raghu left, full smiling Teacher in green kurta + pink dupatta patting shoulder right */
    case '/images/t1-ch1-p3-2.jpg':
      return (
        <Frame label={alt} h={330}>
          <defs>
            <linearGradient id="p32-skin" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#F2BC92" />
              <stop offset="100%" stopColor="#DCA073" />
            </linearGradient>
            <linearGradient id="p32-green" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#7DBE2F" />
              <stop offset="100%" stopColor="#58931B" />
            </linearGradient>
            <linearGradient id="p32-dupatta" x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#EC82B3" />
              <stop offset="100%" stopColor="#C95289" />
            </linearGradient>
          </defs>

          <rect width="700" height="330" fill="url(#es-wall-grad)" />

          {/* ── WORRIED RAGHU (LEFT) ── */}
          <g className="es-shake">
            <path d="M 48 250 L 290 246 L 318 330 L 24 330 Z" fill={C.shirtBlue} stroke={C.ink} strokeWidth="2.6" strokeLinejoin="round" />
            <polygon points="154,244 198,266 168,288" fill="#5B70AB" stroke={C.ink} strokeWidth="2" />
            <polygon points="242,244 198,266 226,288" fill="#5B70AB" stroke={C.ink} strokeWidth="2" />
            <StripedTie x={200} y={264} w={34} h={66} />
            <rect x="176" y="218" width="46" height="36" rx="10" fill="url(#p32-skin)" stroke={C.ink} strokeWidth="2.2" />
            <circle cx="112" cy="158" r="14" fill="url(#p32-skin)" stroke={C.ink} strokeWidth="2.2" />
            <path d="M 109 152 Q 116 158 110 164" fill="none" stroke="#B6764E" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="196" cy="152" rx="82" ry="86" fill="url(#p32-skin)" stroke={C.ink} strokeWidth="2.6" />
            <path
              d="M 114 152 Q 100 58 194 48 Q 278 44 282 126 Q 262 96 234 94 Q 214 78 192 98 Q 168 78 144 104 Q 124 122 114 152 Z"
              fill={C.hair}
              stroke={C.ink}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <ellipse cx="198" cy="176" rx="18" ry="13" fill={C.cheek} opacity="0.58" />
            <path d="M 206 118 Q 222 106 236 112" fill="none" stroke={C.ink} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 248 110 Q 262 108 272 118" fill="none" stroke={C.ink} strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="224" cy="134" rx="4.5" ry="5.2" fill={C.ink} />
            <circle cx="225.5" cy="132" r="1.4" fill="#FFFFFF" />
            <ellipse cx="260" cy="132" rx="4.5" ry="5.2" fill={C.ink} />
            <circle cx="261.5" cy="130" r="1.4" fill="#FFFFFF" />
            <path d="M 248 144 Q 260 154 248 164" fill="none" stroke="#9B623C" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 224 196 Q 244 176 260 198 Z" fill="#C45646" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
            <SweatDrop x={90} y={118} rot={-55} />
            <SweatDrop x={82} y={172} rot={-75} delay="0.5s" />
            <SweatDrop x={294} y={142} rot={42} delay="0.9s" />
          </g>

          {/* ── TEACHER (RIGHT — FULL HEAD, KIND SMILE, GREEN KURTA, PINK DUPATTA, CONNECTED HAND!) ── */}
          <g className="es-bob-sm">
            <path
              d="M 454 164 Q 442 66 518 28 Q 598 16 632 104 Q 652 178 634 224 L 462 218 Z"
              fill={C.hair}
              stroke={C.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 468 184 L 664 184 L 682 330 L 456 330 Z" fill="url(#p32-green)" stroke={C.ink} strokeWidth="2.6" strokeLinejoin="round" />
            <path
              d="M 456 184 Q 546 254 670 184 L 678 232 Q 550 296 446 226 Z"
              fill="url(#p32-dupatta)"
              stroke={C.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="514" cy="222" r="10" fill="none" stroke="#9D3767" strokeWidth="2" opacity="0.7" />
            <circle cx="586" cy="230" r="12" fill="none" stroke="#9D3767" strokeWidth="2" opacity="0.7" />
            <circle cx="636" cy="212" r="8" fill="none" stroke="#9D3767" strokeWidth="2" opacity="0.7" />

            <g className="es-pat">
              <path d="M 498 228 Q 422 252 336 228" fill="none" stroke={C.ink} strokeWidth="26" strokeLinecap="round" />
              <path d="M 498 228 Q 422 252 336 228" fill="none" stroke="url(#p32-skin)" strokeWidth="21" strokeLinecap="round" />
              <rect x="378" y="220" width="9" height="24" rx="3" fill="#475569" stroke={C.ink} strokeWidth="1.5" transform="rotate(8 382 232)" />
              <g transform="translate(342, 228) rotate(172)">
                <ellipse cx="10" cy="0" rx="15" ry="10" fill="url(#p32-skin)" stroke={C.ink} strokeWidth="2" />
                <line x1="20" y1="-6" x2="36" y2="-10" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
                <line x1="20" y1="-6" x2="36" y2="-10" stroke="url(#p32-skin)" strokeWidth="4.6" strokeLinecap="round" />
                <line x1="22" y1="-1" x2="40" y2="-2" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
                <line x1="22" y1="-1" x2="40" y2="-2" stroke="url(#p32-skin)" strokeWidth="4.6" strokeLinecap="round" />
                <line x1="21" y1="4" x2="38" y2="7" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
                <line x1="21" y1="4" x2="38" y2="7" stroke="url(#p32-skin)" strokeWidth="4.6" strokeLinecap="round" />
                <line x1="12" y1="-8" x2="22" y2="-18" stroke={C.ink} strokeWidth="6.8" strokeLinecap="round" />
                <line x1="12" y1="-8" x2="22" y2="-18" stroke="url(#p32-skin)" strokeWidth="4.4" strokeLinecap="round" />
              </g>
            </g>

            <path d="M 464 190 L 526 202 L 504 256 L 456 244 Z" fill="url(#p32-green)" stroke={C.ink} strokeWidth="2.3" strokeLinejoin="round" />

            <rect x="526" y="160" width="38" height="36" rx="10" fill="url(#p32-skin)" stroke={C.ink} strokeWidth="2.2" />
            <ellipse cx="536" cy="108" rx="60" ry="68" fill="url(#p32-skin)" stroke={C.ink} strokeWidth="2.5" />
            <path
              d="M 476 106 Q 480 42 544 40 Q 598 40 598 104 Q 576 62 536 66 Q 502 68 476 106 Z"
              fill={C.hair}
              stroke={C.ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="594" cy="112" r="11" fill="url(#p32-skin)" stroke={C.ink} strokeWidth="2" />
            <circle cx="594" cy="126" r="4.5" fill="#FACC15" stroke={C.ink} strokeWidth="1.4" />
            <path d="M 498 88 Q 512 81 524 86" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 542 86 Q 554 81 566 88" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="512" cy="102" rx="4" ry="4.5" fill={C.ink} />
            <circle cx="513" cy="100.5" r="1.3" fill="#FFFFFF" />
            <ellipse cx="552" cy="102" rx="4" ry="4.5" fill={C.ink} />
            <circle cx="553" cy="100.5" r="1.3" fill="#FFFFFF" />
            <path d="M 526 112 Q 518 122 528 128" fill="none" stroke="#9B623C" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="500" cy="128" rx="12" ry="8.5" fill={C.cheek} opacity="0.45" />
            <ellipse cx="564" cy="128" rx="12" ry="8.5" fill={C.cheek} opacity="0.45" />
            <path d="M 514 142 Q 532 158 552 140" fill="none" stroke="#9D3B32" strokeWidth="2.8" strokeLinecap="round" />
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
          {/* Teacher profile RIGHT */}
          <g className="es-bob-sm" style={{ animationDelay: '0.4s' }}>
            <path d="M 484 228 L 700 228 L 700 280 L 474 280 Z" fill={C.teacherGreen} stroke={C.ink} strokeWidth="2.4" />
            <path d="M 484 228 Q 572 278 696 228 L 700 264 Q 560 280 472 252 Z" fill={C.teacherDupatta} stroke={C.ink} strokeWidth="2.2" />
            <ellipse cx="536" cy="134" rx="92" ry="102" fill={C.skinWarm} stroke={C.ink} strokeWidth="2.6" />
            <path d="M 468 148 Q 418 14 548 0 Q 674 0 684 156 Q 684 226 626 232 Q 618 146 574 114 Q 518 82 468 148 Z" fill={C.hair} stroke={C.ink} strokeWidth="2.2" />
            <circle cx="486" cy="118" r="4.8" fill={C.ink} />
            <path d="M 472 178 Q 492 166 508 182" fill="#C2513A" stroke={C.ink} strokeWidth="2.4" />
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

    /* 9. Raghu tossing in bed — rich storybook recreation matching original book panel */
    case '/images/t1-ch1-p4-1.jpg':
      return (
        <Frame label={alt} h={360}>
          <defs>
            <linearGradient id="p41-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCD5E8" />
              <stop offset="100%" stopColor="#ECE7F4" />
            </linearGradient>
            <linearGradient id="p41-wood" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#BC7F4F" />
              <stop offset="100%" stopColor="#8E5931" />
            </linearGradient>
            <linearGradient id="p41-sheet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4CE3B" />
              <stop offset="45%" stopColor="#FADE56" />
              <stop offset="100%" stopColor="#EAC02F" />
            </linearGradient>
            <linearGradient id="p41-pillow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE28A" />
              <stop offset="65%" stopColor="#F5BD4E" />
              <stop offset="100%" stopColor="#DD9235" />
            </linearGradient>
            <linearGradient id="p41-blanket" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#E17EB0" />
              <stop offset="45%" stopColor="#CC5E95" />
              <stop offset="100%" stopColor="#A63F73" />
            </linearGradient>
            <radialGradient id="p41-lampglow" cx="50%" cy="15%" r="85%">
              <stop offset="0%" stopColor="#FFF5B8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFF5B8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="p41-skin" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#F2BC92" />
              <stop offset="100%" stopColor="#DCA073" />
            </linearGradient>
          </defs>

          {/* Soft lavender bedroom wall */}
          <rect width="700" height="360" fill="url(#p41-wall)" />
          {/* Subtle warm lamp glow on wall */}
          <polygon points="318,22 396,22 442,160 282,160" fill="url(#p41-lampglow)" />

          {/* Wooden panelled headboard */}
          <g>
            <polygon points="0,0 198,0 198,128 0,192" fill="url(#p41-wood)" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
            <line x1="92" y1="0" x2="92" y2="162" stroke="#6E4120" strokeWidth="2.4" />
            <line x1="0" y1="88" x2="198" y2="34" stroke="#6E4120" strokeWidth="2" opacity="0.65" />
            {/* Soft wood highlight along top bevel */}
            <line x1="2" y1="184" x2="194" y2="124" stroke="#D9A372" strokeWidth="2" opacity="0.45" />
          </g>

          {/* Bedside table with drawer & shadows */}
          <g>
            <polygon points="318,92 430,90 462,118 338,144" fill="#B87A4B" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
            <polygon points="338,144 462,118 462,166 338,176" fill="#8C5630" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
            {/* Small note paper on table */}
            <polygon points="384,110 426,102 440,114 398,124" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.4" />
            <line x1="396" y1="114" x2="424" y2="108" stroke="#94A3B8" strokeWidth="1.4" />
          </g>

          {/* Bedside Lamp */}
          <g>
            <ellipse cx="352" cy="96" rx="14" ry="4.5" fill="#4E423E" stroke={C.ink} strokeWidth="1.4" />
            <rect x="348" y="28" width="8" height="68" fill="#6B5A53" stroke={C.ink} strokeWidth="1.6" />
            <path d="M 322 30 L 334 0 L 370 0 L 382 30 Q 352 38 322 30 Z" fill="#E37C75" stroke={C.ink} strokeWidth="2" />
            <path d="M 332 4 L 326 27" stroke="#F6B2AC" strokeWidth="2.5" opacity="0.65" strokeLinecap="round" />
          </g>

          {/* Cute Twin-Bell Red Alarm Clock */}
          <g className="es-clock">
            {/* Feet */}
            <line x1="382" y1="90" x2="376" y2="99" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            <line x1="410" y1="90" x2="416" y2="99" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
            {/* Bells & hammer */}
            <path d="M 374 58 A 10 10 0 0 1 390 48 Z" fill="#D94B43" stroke={C.ink} strokeWidth="1.8" />
            <path d="M 402 48 A 10 10 0 0 1 418 58 Z" fill="#D94B43" stroke={C.ink} strokeWidth="1.8" />
            <line x1="396" y1="44" x2="396" y2="52" stroke={C.ink} strokeWidth="2.5" />
            {/* Teal side casing */}
            <ellipse cx="404" cy="72" rx="18" ry="20" fill="#4B9B8E" stroke={C.ink} strokeWidth="1.8" />
            {/* Main red rim & white face */}
            <circle cx="396" cy="72" r="21" fill="#FFFFFF" stroke="#D94B43" strokeWidth="5.5" />
            <circle cx="396" cy="72" r="23.5" fill="none" stroke={C.ink} strokeWidth="1.8" />
            <circle cx="396" cy="72" r="15.5" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="1.5 6.6" />
            <line x1="396" y1="72" x2="396" y2="59" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
            <line x1="396" y1="72" x2="406" y2="75" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
            <circle cx="396" cy="72" r="2.2" fill="#D94B43" />
          </g>

          {/* Sunny Bedroom Window with organic tree branch */}
          <g>
            <rect x="498" y="0" width="202" height="148" fill="url(#es-sky-win)" stroke={C.pinFrame} strokeWidth="6" />
            {/* Soft warm morning horizon glow */}
            <rect x="501" y="96" width="196" height="49" fill="#FEF3C7" opacity="0.55" />
            <ellipse cx="564" cy="90" rx="34" ry="13" fill="#FFFFFF" opacity="0.86" />
            <ellipse cx="642" cy="58" rx="28" ry="12" fill="#FFFFFF" opacity="0.82" />
            {/* Organic tapering tree branch */}
            <g className="es-branch">
              <path d="M 702 18 Q 642 42 574 96 Q 544 120 512 132" fill="none" stroke="#785130" strokeWidth="9" strokeLinecap="round" />
              <path d="M 702 18 Q 642 42 574 96" fill="none" stroke="#9D7249" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" />
              <path d="M 624 58 Q 608 38 592 28" fill="none" stroke="#785130" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M 578 92 Q 558 68 544 58" fill="none" stroke="#785130" strokeWidth="3.5" strokeLinecap="round" />
              {[
                [592, 26, -32, 14, 7, '#7BB043'],
                [610, 34, 18, 13, 6.5, '#669B33'],
                [622, 46, 48, 12, 6, '#89BC4F'],
                [544, 56, -42, 13, 6.5, '#7BB043'],
                [560, 68, 14, 12, 6, '#669B33'],
                [654, 48, 30, 14, 6.5, '#7BB043'],
              ].map(([lx, ly, rot, rx, ry, col], i) => (
                <g key={i} transform={`translate(${lx}, ${ly}) rotate(${rot})`}>
                  <ellipse rx={Number(rx)} ry={Number(ry)} fill={String(col)} stroke={C.ink} strokeWidth="1.4" />
                  <line x1={-Number(rx) + 2} y1="0" x2={Number(rx) - 2} y2="0" stroke="#4D7A22" strokeWidth="1" opacity="0.6" />
                </g>
              ))}
            </g>
          </g>

          {/* Soft pleated red dotted curtain on rod */}
          <g>
            <line x1="448" y1="3" x2="546" y2="3" stroke="#5C4438" strokeWidth="5" />
            <g className="es-curtain">
              <path
                d="M 454 3 L 520 3 Q 512 72 508 144 Q 496 138 486 146 Q 474 139 462 146 Q 452 78 454 3 Z"
                fill={C.curtainRed}
                stroke={C.ink}
                strokeWidth="2"
              />
              {/* Soft folds */}
              <path d="M 476 4 Q 472 78 474 142" fill="none" stroke="#A13E4E" strokeWidth="2.5" opacity="0.55" />
              <path d="M 498 4 Q 494 78 492 142" fill="none" stroke="#A13E4E" strokeWidth="2.5" opacity="0.55" />
              <path d="M 466 8 Q 463 72 464 132" fill="none" stroke="#F0A1AB" strokeWidth="3" opacity="0.45" />
              {[
                [466, 26], [490, 22], [508, 34],
                [472, 62], [496, 66], [464, 96],
                [488, 102], [504, 118], [474, 128],
              ].map(([dx, dy], i) => (
                <circle key={i} cx={dx} cy={dy} r="6" fill="none" stroke="#8C3141" strokeWidth="1.5" opacity="0.72" />
              ))}
            </g>
          </g>

          {/* Yellow floral bedsheet */}
          <polygon points="0,186 456,130 700,152 700,360 0,360" fill="url(#p41-sheet)" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Soft fabric crease lines across bedsheet */}
          <path d="M 60 226 Q 150 218 220 238" fill="none" stroke="#D19D1E" strokeWidth="2" opacity="0.45" />
          <path d="M 150 326 Q 210 302 276 312" fill="none" stroke="#D19D1E" strokeWidth="2" opacity="0.45" />
          <path d="M 526 296 Q 608 282 688 300" fill="none" stroke="#D19D1E" strokeWidth="2" opacity="0.4" />
          {/* Maroon floral bedsheet prints */}
          <BedFlower x={198} y={248} s={1.15} />
          <BedFlower x={144} y={328} s={1.08} />
          <BedFlower x={36} y={292} s={0.95} />
          <BedFlower x={274} y={310} s={0.85} />
          <BedFlower x={650} y={288} s={0.9} />

          {/* Stacked soft fluffy pillows */}
          <g>
            {/* Leftmost small pillow */}
            <path d="M 0 156 Q 36 124 88 122 Q 108 148 102 184 Q 46 198 0 198 Z" fill="url(#p41-pillow)" stroke={C.ink} strokeWidth="2" />
            <path d="M 10 176 Q 48 172 90 176" fill="none" stroke="#B67628" strokeWidth="1.5" opacity="0.5" />
            {/* Back center pillow */}
            <path d="M 92 108 Q 140 82 198 86 Q 216 116 206 154 Q 148 168 96 164 Z" fill="url(#p41-pillow)" stroke={C.ink} strokeWidth="2" />
            <path d="M 108 112 Q 152 106 190 116" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.4" />
            {/* Front tilted pillow Raghu rests on */}
            <path d="M 118 148 Q 178 106 254 102 Q 268 142 252 178 Q 186 194 128 184 Z" fill="url(#p41-pillow)" stroke={C.ink} strokeWidth="2.2" />
            {/* Striped seam along pillow edge */}
            <path d="M 134 152 L 164 176 M 156 140 L 186 166" stroke="#8C4F28" strokeWidth="2" opacity="0.4" />
            {/* Soft contact shadow under Raghu's head */}
            <ellipse cx="238" cy="144" rx="44" ry="18" fill="#A86522" opacity="0.28" />
          </g>

          {/* Open textbook Raghu is reaching for (bottom-left) */}
          <g transform="translate(22, 232) rotate(-18)">
            {/* Blue book cover edge */}
            <polygon points="-4,26 52,0 110,22 54,54" fill="#4E6CA8" stroke={C.ink} strokeWidth="2" />
            {/* Left curved page */}
            <path d="M 0 24 Q 26 4 52 2 L 54 48 Q 26 44 2 50 Z" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
            {/* Right curved page */}
            <path d="M 52 2 Q 78 6 104 20 L 106 46 Q 80 42 54 48 Z" fill="#F8F9FC" stroke={C.ink} strokeWidth="1.8" />
            {/* Fine text lines */}
            {[16, 24, 32].map((ly) => (
              <g key={ly}>
                <line x1="12" y1={ly + 4} x2="44" y2={ly - 4} stroke="#64748B" strokeWidth="1.5" opacity="0.7" />
                <line x1="62" y1={ly - 2} x2="94" y2={ly + 4} stroke="#64748B" strokeWidth="1.5" opacity="0.7" />
              </g>
            ))}
          </g>

          {/* ── RAGHU TOSSING IN BED ── */}
          {/* Outstretched right arm reaching to open book (with ink outline + sleeve + 5-finger hand!) */}
          <g>
            <path d="M 224 146 L 178 190 Q 140 222 108 244" fill="none" stroke={C.ink} strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 224 146 L 178 190 Q 140 222 108 244" fill="none" stroke="url(#p41-skin)" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
            {/* Outstretched palm & fingers resting on book */}
            <g transform="translate(102, 244) rotate(148)">
              <ellipse cx="4" cy="0" rx="10.5" ry="8" fill="url(#p41-skin)" stroke={C.ink} strokeWidth="1.9" />
              <line x1="11" y1="-5" x2="21" y2="-9" stroke={C.ink} strokeWidth="6.8" strokeLinecap="round" />
              <line x1="11" y1="-5" x2="21" y2="-9" stroke="url(#p41-skin)" strokeWidth="4.2" strokeLinecap="round" />
              <line x1="12" y1="-1" x2="24" y2="-2" stroke={C.ink} strokeWidth="6.8" strokeLinecap="round" />
              <line x1="12" y1="-1" x2="24" y2="-2" stroke="url(#p41-skin)" strokeWidth="4.2" strokeLinecap="round" />
              <line x1="12" y1="3" x2="23" y2="5" stroke={C.ink} strokeWidth="6.8" strokeLinecap="round" />
              <line x1="12" y1="3" x2="23" y2="5" stroke="url(#p41-skin)" strokeWidth="4.2" strokeLinecap="round" />
              <line x1="10" y1="6" x2="18" y2="10" stroke={C.ink} strokeWidth="6.2" strokeLinecap="round" />
              <line x1="10" y1="6" x2="18" y2="10" stroke="url(#p41-skin)" strokeWidth="3.8" strokeLinecap="round" />
              <line x1="2" y1="-7" x2="8" y2="-14" stroke={C.ink} strokeWidth="6.6" strokeLinecap="round" />
              <line x1="2" y1="-7" x2="8" y2="-14" stroke="url(#p41-skin)" strokeWidth="4.2" strokeLinecap="round" />
            </g>
            {/* Short blue plaid sleeve */}
            <path d="M 230 116 L 266 138 L 222 178 L 196 154 Z" fill="url(#es-plaid)" stroke={C.ink} strokeWidth="2.1" strokeLinejoin="round" />
          </g>

          {/* Torso in blue plaid pyjama shirt */}
          <g>
            <path
              d="M 250 114 Q 312 88 378 122 Q 408 140 416 178 L 328 228 L 240 184 Z"
              fill="url(#es-plaid)"
              stroke={C.ink}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Shirt collar & button line */}
            <path d="M 272 108 Q 290 124 304 106" fill="none" stroke={C.ink} strokeWidth="2" />
            <line x1="292" y1="120" x2="326" y2="196" stroke="#2D3A68" strokeWidth="1.8" opacity="0.6" />
            <circle cx="300" cy="138" r="2.2" fill="#FFFFFF" opacity="0.7" />
            <circle cx="309" cy="158" r="2.2" fill="#FFFFFF" opacity="0.7" />
            {/* Second arm bent across chest/tummy */}
            <path d="M 326 128 Q 306 164 294 186" fill="none" stroke={C.ink} strokeWidth="19" strokeLinecap="round" />
            <path d="M 326 128 Q 306 164 294 186" fill="none" stroke="url(#p41-skin)" strokeWidth="15" strokeLinecap="round" />
            {/* Relaxed left hand fingers */}
            <g transform="translate(290, 188) rotate(118)">
              <ellipse cx="4" cy="0" rx="9" ry="7" fill="url(#p41-skin)" stroke={C.ink} strokeWidth="1.6" />
              <line x1="10" y1="-4" x2="18" y2="-7" stroke="url(#p41-skin)" strokeWidth="3.6" strokeLinecap="round" />
              <line x1="11" y1="0" x2="20" y2="0" stroke="url(#p41-skin)" strokeWidth="3.6" strokeLinecap="round" />
              <line x1="10" y1="4" x2="17" y2="6" stroke="url(#p41-skin)" strokeWidth="3.4" strokeLinecap="round" />
            </g>
            {/* Short left sleeve */}
            <path d="M 304 106 L 352 122 L 336 156 L 298 140 Z" fill="url(#es-plaid)" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
          </g>

          {/* Expressive Head tossing/muttering */}
          <g className="es-head-shake">
            {/* Neck */}
            <rect x="260" y="96" width="24" height="24" rx="8" fill="url(#p41-skin)" stroke={C.ink} strokeWidth="1.8" transform="rotate(-24 272 108)" />
            {/* Ear */}
            <circle cx="298" cy="64" r="9.5" fill="url(#p41-skin)" stroke={C.ink} strokeWidth="1.9" />
            <path d="M 296 60 Q 302 64 297 69" fill="none" stroke="#B6764E" strokeWidth="1.6" strokeLinecap="round" />
            {/* Face contour slightly tilted */}
            <ellipse cx="256" cy="88" rx="43" ry="47" fill="url(#p41-skin)" stroke={C.ink} strokeWidth="2.3" transform="rotate(-24 256 88)" />
            {/* Natural tousled dark hair with soft tufts */}
            <path
              d="M 218 112 Q 202 88 214 58 Q 222 36 244 36 Q 248 24 260 32 Q 272 22 280 34 Q 298 32 302 58 Q 286 50 278 60 Q 268 48 256 58 Q 244 48 232 68 Q 222 80 220 96 Z"
              fill={C.hair}
              stroke={C.ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Soft rosy blush cheek */}
            <ellipse cx="272" cy="96" rx="10" ry="7.5" fill={C.cheek} opacity="0.58" transform="rotate(-18 272 96)" />
            {/* Worried knitted eyebrows */}
            <path d="M 232 80 Q 240 73 248 76" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 258 68 Q 266 64 274 68" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
            {/* Pinched closed sleepy eyes */}
            <path d="M 235 89 Q 242 93 248 87" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 260 79 Q 267 82 273 76" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
            {/* Little cute curved nose */}
            <path d="M 254 89 Q 262 94 256 99" fill="none" stroke="#9B623C" strokeWidth="2" strokeLinecap="round" />
            {/* Muttering slightly open mouth */}
            <path d="M 250 112 Q 260 104 270 108 Q 264 118 250 112 Z" fill="#C45646" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
          </g>

          {/* Subtle floating mutter Z / whisper lines near mouth */}
          <g className="es-sweat" opacity="0.7" fill="#6D4C9E" fontFamily="Nunito, system-ui, sans-serif" fontWeight="900">
            <text x="196" y="102" fontSize="13">mutter...</text>
          </g>

          {/* Natural bent blue pyjama legs + contoured bare foot */}
          <g>
            {/* Bottom straight leg */}
            <path d="M 480 226 L 626 232 L 626 258 L 478 254 Z" fill={C.pyjamaBlue} stroke={C.ink} strokeWidth="2.1" strokeLinejoin="round" />
            {/* Cuff seam & ankle/foot peaking off right edge */}
            <line x1="616" y1="232" x2="616" y2="258" stroke="#315E87" strokeWidth="2" />
            <path d="M 626 236 L 696 244 Q 700 256 692 260 L 626 254 Z" fill="url(#p41-skin)" stroke={C.ink} strokeWidth="1.9" />

            {/* Top bent kicking leg + detailed bare foot */}
            <g className="es-kick">
              <path
                d="M 468 184 L 548 134 Q 560 128 570 140 L 606 184 L 584 202 L 550 164 L 484 206 Z"
                fill={C.pyjamaBlue}
                stroke={C.ink}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Darker inner knee crease */}
              <path d="M 552 152 Q 560 158 556 168" fill="none" stroke="#2F5A82" strokeWidth="2" />
              {/* Cuff line */}
              <line x1="578" y1="194" x2="600" y2="178" stroke="#315E82" strokeWidth="2.2" />
              {/* Realistic contoured bare foot with heel, arch & toes */}
              <path
                d="M 588 198 Q 584 218 598 224 Q 618 226 644 212 Q 664 202 666 188 Q 664 176 654 176 Q 644 178 634 188 Q 616 196 602 186 Z"
                fill="url(#p41-skin)"
                stroke={C.ink}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Little toe creases */}
              <path d="M 654 179 Q 652 186 656 190 M 646 183 Q 645 190 649 194" fill="none" stroke="#B6764E" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          </g>

          {/* Soft draped pink blanket with natural folds & broad rounded edge */}
          <g>
            <path d="M 192 360 Q 248 258 372 222 Q 484 188 548 164 L 548 206 Q 502 280 436 360 Z" fill="#8C5914" opacity="0.2" />
            <path
              d="M 196 360 Q 222 292 272 250 Q 332 198 416 176 Q 488 156 544 150 Q 560 154 556 184 Q 542 232 496 286 Q 464 322 438 360 Z"
              fill="url(#p41-blanket)"
              stroke={C.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 280 358 Q 334 278 442 218" fill="none" stroke="#9A3668" strokeWidth="3.5" opacity="0.5" strokeLinecap="round" />
            <path d="M 348 358 Q 402 288 504 202" fill="none" stroke="#9A3668" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
            <path d="M 268 264 Q 350 202 456 178" fill="none" stroke="#F4B2D2" strokeWidth="4" opacity="0.52" strokeLinecap="round" />
            <path d="M 268 258 Q 320 202 406 180" fill="none" stroke={C.ink} strokeWidth="1.6" opacity="0.42" />
          </g>
        </Frame>
      );

    /* 10. Mother waking startled Raghu — rich storybook recreation matching original book panel */
    case '/images/t1-ch1-p4-2.jpg':
      return (
        <Frame label={alt} h={360}>
          <defs>
            <linearGradient id="p42-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7D0E4" />
              <stop offset="100%" stopColor="#ECE7F5" />
            </linearGradient>
            <linearGradient id="p42-mom" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9455A6" />
              <stop offset="100%" stopColor="#6B347A" />
            </linearGradient>
            <linearGradient id="p42-blanket" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#E17EB0" />
              <stop offset="50%" stopColor="#CC5E95" />
              <stop offset="100%" stopColor="#A63F73" />
            </linearGradient>
            <linearGradient id="p42-skin" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#F2BC92" />
              <stop offset="100%" stopColor="#DCA073" />
            </linearGradient>
            <linearGradient id="p42-wood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BC7E4A" />
              <stop offset="100%" stopColor="#8F572C" />
            </linearGradient>
          </defs>

          <rect width="700" height="360" fill="url(#p42-wall)" />

          {/* Wooden bookshelf packed with colourful leaning/stacked books & pink pot */}
          <g transform="translate(148, 0)">
            <rect x="6" y="0" width="286" height="178" fill="#6D637C" opacity="0.22" />
            <rect width="284" height="174" fill="url(#p42-wood)" stroke={C.ink} strokeWidth="2.4" rx="2" />
            <rect x="9" y="9" width="266" height="72" fill="#463123" />
            <rect x="9" y="90" width="266" height="74" fill="#463123" />
            <line x1="9" y1="86" x2="275" y2="86" stroke="#D79F6E" strokeWidth="2" opacity="0.55" />

            {/* Top shelf books (upright & leaning yellow book like original!) */}
            <rect x="96" y="18" width="16" height="63" rx="1" fill="#FACC15" stroke={C.ink} strokeWidth="1.6" />
            <line x1="100" y1="26" x2="108" y2="26" stroke="#92400E" strokeWidth="1.5" />
            <rect x="114" y="22" width="13" height="59" rx="1" fill="#EF4444" stroke={C.ink} strokeWidth="1.6" />
            <rect x="129" y="16" width="18" height="65" rx="1" fill="#4F46E5" stroke={C.ink} strokeWidth="1.6" />
            <line x1="133" y1="26" x2="143" y2="26" stroke="#C7D2FE" strokeWidth="1.6" />
            <rect x="150" y="12" width="16" height="72" rx="1" fill="#FDE047" stroke={C.ink} strokeWidth="1.6" transform="rotate(26 158 76)" />
            <rect x="206" y="16" width="16" height="65" rx="1" fill="#6366F1" stroke={C.ink} strokeWidth="1.6" />
            <rect x="224" y="14" width="18" height="67" rx="1" fill="#F59E0B" stroke={C.ink} strokeWidth="1.6" />
            <rect x="244" y="20" width="14" height="61" rx="1" fill="#22C55E" stroke={C.ink} strokeWidth="1.6" />
            <rect x="260" y="24" width="13" height="57" rx="1" fill="#DC2626" stroke={C.ink} strokeWidth="1.6" />

            {/* Bottom shelf: horizontal stacked books left */}
            <rect x="14" y="148" width="54" height="14" rx="2" fill="#F59E0B" stroke={C.ink} strokeWidth="1.5" />
            <rect x="18" y="134" width="52" height="14" rx="2" fill="#EF4444" stroke={C.ink} strokeWidth="1.5" />
            <rect x="14" y="120" width="48" height="14" rx="2" fill="#22C55E" stroke={C.ink} strokeWidth="1.5" />

            {/* Cute round pink decorative pot / piggy */}
            <g transform="translate(116, 134)">
              <ellipse cx="0" cy="28" rx="22" ry="5" fill="#2B1C12" opacity="0.5" />
              <path d="M -22 10 Q -24 -16 0 -22 Q 24 -16 22 10 Q 20 28 0 28 Q -20 28 -22 10 Z" fill="#E390A6" stroke={C.ink} strokeWidth="2" />
              <path d="M -10 -22 Q 0 -16 10 -22" fill="none" stroke="#9D465E" strokeWidth="2" />
              <ellipse cx="-8" cy="-4" rx="2.5" ry="3.5" fill="#63263A" />
              <ellipse cx="8" cy="-4" rx="2.5" ry="3.5" fill="#63263A" />
              <polygon points="-6,4 6,4 8,18 -8,18" fill="#A94965" stroke={C.ink} strokeWidth="1.4" />
              <path d="M -14 -8 Q -6 -16 4 -15" fill="none" stroke="#FCE7F3" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" />
            </g>

            {/* Bottom shelf upright books right */}
            <rect x="166" y="102" width="14" height="62" rx="1" fill="#16A34A" stroke={C.ink} strokeWidth="1.5" />
            <rect x="182" y="96" width="16" height="68" rx="1" fill="#DC2626" stroke={C.ink} strokeWidth="1.5" />
            <rect x="202" y="104" width="14" height="60" rx="1" fill="#3B82F6" stroke={C.ink} strokeWidth="1.5" transform="rotate(14 209 164)" />
          </g>

          {/* Yellow pillow peeking behind Raghu at right */}
          <path d="M 604 202 Q 664 176 700 184 L 700 326 L 614 316 Z" fill="#F6C84C" stroke={C.ink} strokeWidth="2.2" />

          {/* Mother's lower torso / pink blanket draped over lap */}
          <g>
            <path d="M 0 248 L 106 248 L 106 360 L 0 360 Z" fill="#467CA8" stroke={C.ink} strokeWidth="2.2" />
            <path
              d="M 48 360 Q 48 256 126 242 Q 248 220 356 268 Q 348 318 326 360 Z"
              fill="url(#p42-blanket)"
              stroke={C.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 104 358 Q 168 296 292 272" fill="none" stroke="#9B3869" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
            <path d="M 74 268 Q 190 232 326 268" fill="none" stroke="#F4B2D2" strokeWidth="3.5" opacity="0.5" strokeLinecap="round" />
          </g>

          {/* ── MOTHER (LEFT, LEANING FORWARD CARINGLY) ── */}
          <g className="es-bob-sm">
            <path d="M 0 76 Q 76 62 128 84 Q 150 120 170 250 L 0 254 Z" fill="url(#p42-mom)" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M 78 72 Q 112 96 124 84" fill="none" stroke={C.ink} strokeWidth="2" />
            <path d="M 28 158 Q 74 176 116 154" fill="none" stroke="#4D2258" strokeWidth="2.2" opacity="0.5" />

            {/* Lower gentle waking arm */}
            <g className="es-pat">
              <path d="M 110 156 Q 168 216 254 224" fill="none" stroke={C.ink} strokeWidth="24" strokeLinecap="round" />
              <path d="M 110 156 Q 168 216 254 224" fill="none" stroke="url(#p42-skin)" strokeWidth="20" strokeLinecap="round" />
              <ellipse cx="222" cy="218" rx="7" ry="12" fill="none" stroke="#2D9682" strokeWidth="4.2" transform="rotate(-12 222 218)" />
              <ellipse cx="231" cy="220" rx="7" ry="12" fill="none" stroke="#48B59E" strokeWidth="3" transform="rotate(-12 231 220)" />
              <g transform="translate(254, 224) rotate(-8)">
                <ellipse cx="10" cy="0" rx="14" ry="8" fill="url(#p42-skin)" stroke={C.ink} strokeWidth="1.8" />
                <line x1="20" y1="-5" x2="36" y2="-8" stroke={C.ink} strokeWidth="6.8" strokeLinecap="round" />
                <line x1="20" y1="-5" x2="36" y2="-8" stroke="url(#p42-skin)" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="22" y1="-1" x2="40" y2="-2" stroke={C.ink} strokeWidth="6.8" strokeLinecap="round" />
                <line x1="22" y1="-1" x2="40" y2="-2" stroke="url(#p42-skin)" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="21" y1="3" x2="38" y2="5" stroke={C.ink} strokeWidth="6.8" strokeLinecap="round" />
                <line x1="21" y1="3" x2="38" y2="5" stroke="url(#p42-skin)" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="16" y1="7" x2="30" y2="12" stroke={C.ink} strokeWidth="6.2" strokeLinecap="round" />
                <line x1="16" y1="7" x2="30" y2="12" stroke="url(#p42-skin)" strokeWidth="4" strokeLinecap="round" />
              </g>
            </g>

            {/* Upper reassuring arm & hand */}
            <g className="es-pat" style={{ animationDelay: '0.25s' }}>
              <path d="M 116 142 Q 178 188 262 178" fill="none" stroke={C.ink} strokeWidth="23" strokeLinecap="round" />
              <path d="M 116 142 Q 178 188 262 178" fill="none" stroke="url(#p42-skin)" strokeWidth="19" strokeLinecap="round" />
              <ellipse cx="236" cy="182" rx="7" ry="11.5" fill="none" stroke="#2D9682" strokeWidth="4.2" transform="rotate(-18 236 182)" />
              <g transform="translate(262, 178) rotate(-18)">
                <ellipse cx="10" cy="0" rx="13" ry="7.5" fill="url(#p42-skin)" stroke={C.ink} strokeWidth="1.8" />
                <line x1="19" y1="-5" x2="34" y2="-10" stroke={C.ink} strokeWidth="6.6" strokeLinecap="round" />
                <line x1="19" y1="-5" x2="34" y2="-10" stroke="url(#p42-skin)" strokeWidth="4.2" strokeLinecap="round" />
                <line x1="21" y1="-1" x2="38" y2="-3" stroke={C.ink} strokeWidth="6.6" strokeLinecap="round" />
                <line x1="21" y1="-1" x2="38" y2="-3" stroke="url(#p42-skin)" strokeWidth="4.2" strokeLinecap="round" />
                <line x1="20" y1="4" x2="34" y2="6" stroke={C.ink} strokeWidth="6.6" strokeLinecap="round" />
                <line x1="20" y1="4" x2="34" y2="6" stroke="url(#p42-skin)" strokeWidth="4.2" strokeLinecap="round" />
              </g>
            </g>

            {/* Purple short flared sleeve overlapping shoulder */}
            <path d="M 48 92 Q 94 78 134 108 L 116 168 Q 74 166 40 144 Z" fill="url(#p42-mom)" stroke={C.ink} strokeWidth="2.3" strokeLinejoin="round" />

            {/* Mother neck & warm side-profile face */}
            <path d="M 88 64 L 128 84 L 112 110 L 68 88 Z" fill="url(#p42-skin)" stroke={C.ink} strokeWidth="2" />
            <path
              d="M 102 22 Q 162 2 204 28 Q 214 54 220 74 Q 216 98 206 116 Q 186 132 152 126 Q 112 118 96 76 Z"
              fill="url(#p42-skin)"
              stroke={C.ink}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M 212 52 Q 222 68 214 78" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
            <circle cx="90" cy="40" r="24" fill={C.hair} stroke={C.ink} strokeWidth="2" />
            <path
              d="M 74 72 Q 66 24 104 4 Q 166 -8 212 22 Q 204 38 190 46 Q 170 28 144 38 Q 124 44 114 68 Z"
              fill={C.hair}
              stroke={C.ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="116" cy="58" r="9.5" fill="url(#p42-skin)" stroke={C.ink} strokeWidth="1.9" />
            <circle cx="112" cy="70" r="8.5" fill="none" stroke="#EAB308" strokeWidth="2.8" />
            <path d="M 184 44 Q 196 40 206 46" fill="none" stroke={C.ink} strokeWidth="2.3" strokeLinecap="round" />
            <ellipse cx="196" cy="56" rx="3.4" ry="4" fill={C.ink} />
            <circle cx="186" cy="78" r="10" fill={C.cheek} opacity="0.4" />
            <path d="M 192 94 Q 202 88 210 92" fill="none" stroke="#9D3B32" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* ── RAGHU (RIGHT, WAKING UP STARTLED IN PLAID SHIRT) ── */}
          <g className="es-shake">
            <path
              d="M 332 288 Q 418 228 536 206 Q 608 194 646 218 L 690 360 L 320 360 Z"
              fill="url(#es-plaid)"
              stroke={C.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M 526 204 L 566 232 L 584 202" fill="#4E6CA8" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
            <line x1="564" y1="232" x2="544" y2="358" stroke="#2D3A68" strokeWidth="2" opacity="0.6" />
            {/* Raghu's resting foreground arm connected seamlessly to his hand */}
            <path d="M 624 236 L 664 316 Q 642 332 502 316" fill="none" stroke={C.ink} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 624 236 L 664 316 Q 642 332 502 316" fill="none" stroke="url(#p42-skin)" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 594 214 Q 638 206 664 256 L 622 284 L 588 238 Z" fill="url(#es-plaid)" stroke={C.ink} strokeWidth="2.1" strokeLinejoin="round" />
            <g transform="translate(502, 316) rotate(178)">
              <ellipse cx="10" cy="0" rx="14" ry="9" fill="url(#p42-skin)" stroke={C.ink} strokeWidth="1.9" />
              <line x1="20" y1="-5" x2="36" y2="-9" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
              <line x1="20" y1="-5" x2="36" y2="-9" stroke="url(#p42-skin)" strokeWidth="4.6" strokeLinecap="round" />
              <line x1="22" y1="-1" x2="40" y2="-2" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
              <line x1="22" y1="-1" x2="40" y2="-2" stroke="url(#p42-skin)" strokeWidth="4.6" strokeLinecap="round" />
              <line x1="21" y1="4" x2="38" y2="7" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
              <line x1="21" y1="4" x2="38" y2="7" stroke="url(#p42-skin)" strokeWidth="4.6" strokeLinecap="round" />
              <line x1="12" y1="-8" x2="22" y2="-16" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
              <line x1="12" y1="-8" x2="22" y2="-16" stroke="url(#p42-skin)" strokeWidth="4.6" strokeLinecap="round" />
            </g>

            <rect x="528" y="182" width="38" height="34" rx="10" fill="url(#p42-skin)" stroke={C.ink} strokeWidth="2" />

            <path
              d="M 484 134 Q 492 78 564 74 Q 634 72 642 142 Q 642 200 582 214 Q 516 220 492 184 Q 486 170 484 158 Q 478 152 482 142 Q 484 138 484 134 Z"
              fill="url(#p42-skin)"
              stroke={C.ink}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="606" cy="148" r="12" fill="url(#p42-skin)" stroke={C.ink} strokeWidth="2" />
            <path d="M 604 142 Q 612 148 605 154" fill="none" stroke="#B6764E" strokeWidth="1.8" strokeLinecap="round" />
            <path
              d="M 486 116 Q 478 96 498 88 Q 492 66 522 64 Q 554 44 596 58 Q 642 66 654 114 Q 662 152 640 198 Q 624 202 612 192 Q 620 154 602 128 Q 574 112 552 126 Q 542 104 518 118 Q 502 108 486 116 Z"
              fill={C.hair}
              stroke={C.ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M 526 116 Q 538 106 548 112" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="526" cy="134" rx="4.2" ry="5" fill={C.ink} />
            <circle cx="527" cy="132" r="1.4" fill="#FFFFFF" />
            <ellipse cx="556" cy="162" rx="14" ry="10.5" fill={C.cheek} opacity="0.58" />
            <path d="M 498 176 Q 514 162 528 178 Q 512 192 498 176 Z" fill="#C45646" stroke={C.ink} strokeWidth="2.2" strokeLinejoin="round" />
            <SweatDrop x={464} y={96} rot={-32} />
            <SweatDrop x={442} y={128} rot={-58} delay="0.5s" />
          </g>
        </Frame>
      );

    /* 11. Happy Raghu & smiling Mother talking by the sunny sky window */
    case '/images/t1-ch1-p4-3.jpg':
      return (
        <Frame label={alt} h={340}>
          <rect width="700" height="340" fill="url(#es-lav-grad)" />
          <WindowBranch x={0} y={0} w={700} h={218} />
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
            {/* Mother's long loving arm hugging Raghu with green bangle */}
            <path d="M 652 246 L 348 312" stroke={C.skin} strokeWidth="28" strokeLinecap="round" />
            <ellipse cx="384" cy="304" rx="14" ry="20" fill="none" stroke="#3FA592" strokeWidth="6" />
          </g>
          {/* Floating rosy hearts */}
          <path className="es-heart" d="M 492 56 C 482 42 468 50 474 64 L 492 80 L 510 64 C 516 50 502 42 492 56 Z" fill="#F43F5E" />
          <path className="es-heart" style={{ animationDelay: '0.9s' }} d="M 388 86 C 380 74 368 80 374 92 L 388 106 L 402 92 C 408 80 396 74 388 86 Z" fill="#EC4899" />
        </Frame>
      );
  }
};

