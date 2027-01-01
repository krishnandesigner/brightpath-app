import React, { useState } from 'react';

/**
 * Animated vector recreations of all 4 illustrations in Class 4 English Term 1 Ch 2
 * ("The Way to School"). Matches the original textbook colours, uniforms, characters,
 * landmarks, and red car faithfully — with smooth CSS animations and an interactive
 * route-tracing map on Page 1.
 */

const WTS_STYLES = `
  @keyframes wts-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3.5px); } }
  @keyframes wts-wave-hi { 0%, 100% { transform: rotate(-10deg); } 50% { transform: rotate(18deg); } }
  @keyframes wts-wave-lo { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(12deg); } }
  @keyframes wts-car-idle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
  @keyframes wts-wheel { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes wts-exhaust { 0% { transform: translate(0, 0) scale(0.5); opacity: 0.7; } 100% { transform: translate(34px, -16px) scale(1.3); opacity: 0; } }
  @keyframes wts-duck { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(10px); } }
  @keyframes wts-flag { 0%, 100% { transform: skewY(0deg); } 50% { transform: skewY(-10deg); } }
  @keyframes wts-bird { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(12px, -8px); } }
  @keyframes wts-sway { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
  @keyframes wts-hop { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes wts-dash { to { stroke-dashoffset: -40; } }
  @keyframes wts-sweat { 0% { transform: translateY(0); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateY(12px); opacity: 0; } }

  .wts-bob { transform-box: fill-box; transform-origin: center bottom; animation: wts-bob 2.6s ease-in-out infinite; }
  .wts-wave-hi { transform-box: fill-box; transform-origin: 90% 90%; animation: wts-wave-hi 1.3s ease-in-out infinite; }
  .wts-wave-lo { transform-box: fill-box; transform-origin: 10% 90%; animation: wts-wave-lo 1.6s ease-in-out infinite; }
  .wts-car { animation: wts-car-idle 0.9s ease-in-out infinite; }
  .wts-wheel { transform-box: fill-box; transform-origin: center; animation: wts-wheel 4s linear infinite; }
  .wts-exhaust { transform-box: fill-box; transform-origin: center; animation: wts-exhaust 1.8s ease-out infinite; }
  .wts-duck { animation: wts-duck 3.4s ease-in-out infinite; }
  .wts-flag { transform-box: fill-box; transform-origin: left center; animation: wts-flag 1.5s ease-in-out infinite; }
  .wts-bird { animation: wts-bird 2.8s ease-in-out infinite; }
  .wts-sway { transform-box: fill-box; transform-origin: bottom center; animation: wts-sway 4.4s ease-in-out infinite; }
  .wts-hop { animation: wts-hop 1.4s ease-in-out infinite; }
  .wts-route-line { animation: wts-dash 1.2s linear infinite; }
  .wts-sweat { transform-box: fill-box; transform-origin: center; animation: wts-sweat 2s ease-in infinite; }

  @media (prefers-reduced-motion: reduce) {
    .wts-bob, .wts-wave-hi, .wts-wave-lo, .wts-car, .wts-wheel, .wts-exhaust,
    .wts-duck, .wts-flag, .wts-bird, .wts-sway, .wts-hop, .wts-route-line, .wts-sweat {
      animation: none !important;
    }
  }
`;

export const WAY_TO_SCHOOL_SCENE_URLS = new Set([
  '/images/t1-ch2-p1-map.jpg',
  '/images/t1-ch2-p2-bye.jpg',
  '/images/t1-ch2-p3-top.jpg',
  '/images/t1-ch2-p3-car.jpg',
]);

const K = {
  ink: '#2A1F1D',
  skin: '#F0BC94',
  skinShade: '#D79B6E',
  cheek: '#E28188',
  hair: '#221E20',
  uniformWhite: '#FAFBFD',
  uniformBlue: '#566FA8',
  tieBlue: '#3F5291',
  skirtBlue: '#4C649E',
  bagPink: '#E57C8A',
  bagYellow: '#F2B830',
  strapBlue: '#4E94C4',
  uncleShirt: '#F7F5DF',
  uncleStripe: '#C8B938',
  unclePants: '#434A78',
  wallPink: '#DDB4C2',
  doorWood: '#A85B32',
};

function UniformTie({ x, y, h = 48, tilt = 0 }: { x: number; y: number; h?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt})`}>
      <polygon points={`-7,0 7,0 5,10 -5,10`} fill={K.tieBlue} stroke={K.ink} strokeWidth="1.5" />
      <polygon points={`-5,10 5,10 8,${h - 10} 0,${h} -8,${h - 10}`} fill={K.tieBlue} stroke={K.ink} strokeWidth="1.5" />
      <line x1="-5" y1={h * 0.44} x2="5" y2={h * 0.34} stroke="#FFFFFF" strokeWidth="2.4" />
      <line x1="-6" y1={h * 0.66} x2="6" y2={h * 0.56} stroke="#FFFFFF" strokeWidth="2.4" />
    </g>
  );
}

/* ── 1. Interactive Illustrated Route Map (Page 1) ──────────────────── */

function InteractiveRouteMap({ alt }: { alt: string }) {
  const [route, setRoute] = useState<'none' | 'well-temple' | 'stable-market'>('well-temple');

  const wellToTemplePath = 'M 150 112 Q 256 114 352 152 Q 362 238 392 316 Q 460 302 508 272';
  const stableToMarketPath = 'M 544 176 Q 432 174 352 152 Q 280 182 214 234 Q 140 286 154 360 Q 170 434 156 474';

  return (
    <div className="overflow-clip rounded-2xl bg-[#FAF8E6] shadow-sm ring-1 ring-[#E4DEC0]">
      <style>{WTS_STYLES}</style>
      <svg viewBox="0 0 700 650" className="block h-auto w-full select-none" role="img" aria-label={alt}>
        <defs>
          <linearGradient id="wts-grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE8A8" />
            <stop offset="50%" stopColor="#CBD88B" />
            <stop offset="100%" stopColor="#B8C970" />
          </linearGradient>
          <linearGradient id="wts-river" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#72B8DF" />
            <stop offset="100%" stopColor="#9ED4F0" />
          </linearGradient>
          <linearGradient id="wts-mtn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6B2C3" />
            <stop offset="100%" stopColor="#C9879E" />
          </linearGradient>
        </defs>

        {/* Ground */}
        <rect width="700" height="650" fill="url(#wts-grass)" />

        {/* Tan winding footpaths */}
        <g fill="none" stroke="#E8D6BC" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 150 112 Q 250 110 350 148 Q 450 182 654 188" />
          <path d="M 352 148 Q 272 198 202 250 Q 124 300 156 364 Q 194 422 46 472" />
          <path d="M 366 156 Q 368 242 508 272" />
        </g>
        <g fill="none" stroke="#D1BC9B" strokeWidth="2.5" strokeDasharray="3 10" strokeLinecap="round" opacity="0.65">
          <path d="M 150 112 Q 250 110 350 148 Q 450 182 654 188" />
          <path d="M 352 148 Q 272 198 202 250 Q 124 300 156 364 Q 194 422 46 472" />
        </g>

        {/* Winding River */}
        <path
          d="M 12 206 Q 178 214 274 236 Q 418 258 438 292 Q 460 330 374 374 Q 320 404 302 460"
          fill="none"
          stroke="url(#wts-river)"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M 12 206 Q 178 214 274 236 Q 418 258 438 292 Q 460 330 374 374 Q 320 404 302 460"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeDasharray="10 18"
          opacity="0.65"
        />

        {/* Duck Pond */}
        <g>
          <ellipse cx="436" cy="184" rx="52" ry="22" fill="#8CCAE8" stroke="#64A3C4" strokeWidth="2" />
          <g className="wts-duck">
            <ellipse cx="418" cy="182" rx="9" ry="5.5" fill="#FACC15" stroke={K.ink} strokeWidth="1.2" />
            <circle cx="424" cy="176" r="4" fill="#FACC15" stroke={K.ink} strokeWidth="1.1" />
          </g>
          <g className="wts-duck" style={{ animationDelay: '1.1s' }}>
            <ellipse cx="458" cy="190" rx="9" ry="5.5" fill="#FFFFFF" stroke={K.ink} strokeWidth="1.2" />
            <circle cx="464" cy="184" r="4" fill="#FFFFFF" stroke={K.ink} strokeWidth="1.1" />
          </g>
        </g>

        {/* Small pond near left bridge */}
        <ellipse cx="290" cy="288" rx="46" ry="18" fill="#8CCAE8" stroke="#64A3C4" strokeWidth="1.5" />

        {/* Two Arched Striped Bridges */}
        <g transform="translate(196, 224) rotate(-14)">
          <path d="M -32 10 Q 0 -18 32 10 L 32 22 Q 0 -6 -32 22 Z" fill="#C9643B" stroke={K.ink} strokeWidth="1.8" />
          <path d="M -14 2 L -14 14 M 0 -2 L 0 10 M 14 2 L 14 14" stroke="#4D5F9C" strokeWidth="4" />
        </g>
        <g transform="translate(392, 316) rotate(-24)">
          <path d="M -52 14 Q 0 -24 52 14 L 52 28 Q 0 -10 -52 28 Z" fill="#D98B2B" stroke={K.ink} strokeWidth="2" />
          <path d="M -28 2 L -28 16 M 0 -4 L 0 10 M 28 2 L 28 16" stroke="#B9382C" strokeWidth="5" />
        </g>

        {/* Pink Mountains (left) */}
        <g>
          <polygon points="10,196 68,88 144,196" fill="url(#wts-mtn)" stroke="#A2667D" strokeWidth="1.8" />
          <polygon points="68,88 100,196 144,196" fill="#EBBCCF" opacity="0.65" />
          <polygon points="118,196 176,122 246,196" fill="url(#wts-mtn)" stroke="#A2667D" strokeWidth="1.8" />
          <polygon points="182,196 226,136 286,196" fill="#E5AAC0" stroke="#A2667D" strokeWidth="1.5" />
        </g>

        {/* WELL (top-left) */}
        <g transform="translate(150, 82)">
          <rect x="-34" y="-8" width="68" height="44" rx="12" fill="#B68B60" stroke={K.ink} strokeWidth="2" />
          <ellipse cx="0" cy="-8" rx="34" ry="11" fill="#D9B68E" stroke={K.ink} strokeWidth="2" />
          <ellipse cx="0" cy="-8" rx="24" ry="7" fill="#466F8A" />
          <rect x="-30" y="-56" width="6" height="50" fill="#784C28" stroke={K.ink} strokeWidth="1.4" />
          <rect x="24" y="-56" width="6" height="50" fill="#784C28" stroke={K.ink} strokeWidth="1.4" />
          <rect x="-24" y="-42" width="48" height="10" rx="4" fill="#9CA3AF" stroke={K.ink} strokeWidth="1.5" />
          <polygon points="-44,-48 0,-80 44,-48" fill="#CE5D4A" stroke={K.ink} strokeWidth="2" />
          <text x="0" y="18" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2A1F1D" fontFamily="Nunito, system-ui, sans-serif">WELL</text>
        </g>

        {/* PARK (top-center) */}
        <g transform="translate(332, 74)">
          {/* Trees inside park */}
          <circle cx="-72" cy="-26" r="22" fill="#749E48" />
          <circle cx="-40" cy="-34" r="26" fill="#DE882C" />
          <circle cx="0" cy="-24" r="22" fill="#7CA8C4" />
          <circle cx="42" cy="-30" r="26" fill="#7EA642" />
          <circle cx="76" cy="-22" r="22" fill="#E39D2E" />
          {/* Checkered pink-white wall */}
          <polygon points="-106,-16 -24,18 -24,42 -106,8" fill="#EAA4B6" stroke={K.ink} strokeWidth="1.8" />
          <polygon points="24,18 106,-10 106,14 24,42" fill="#EAA4B6" stroke={K.ink} strokeWidth="1.8" />
          {/* Yellow entrance arch */}
          <rect x="-24" y="12" width="48" height="32" fill="#94A3B8" stroke={K.ink} strokeWidth="1.8" />
          <path d="M -30 44 L -30 14 Q 0 -16 30 14 L 30 44" fill="none" stroke="#EAB308" strokeWidth="10" />
          <text x="0" y="8" textAnchor="middle" fontSize="13" fontWeight="900" fill="#2A1F1D" fontFamily="Nunito, system-ui, sans-serif">PARK</text>
        </g>

        {/* PALACE (top-right) */}
        <g transform="translate(524, 60)">
          <rect x="-66" y="-12" width="132" height="40" fill="#EFE4C4" stroke={K.ink} strokeWidth="1.8" />
          <rect x="-78" y="-36" width="22" height="64" fill="#F2C94C" stroke={K.ink} strokeWidth="1.8" />
          <polygon points="-84,-36 -67,-64 -50,-36" fill="#D95D84" stroke={K.ink} strokeWidth="1.8" />
          <rect x="56" y="-36" width="22" height="64" fill="#F2C94C" stroke={K.ink} strokeWidth="1.8" />
          <polygon points="50,-36 67,-64 84,-36" fill="#D95D84" stroke={K.ink} strokeWidth="1.8" />
          <path d="M -34 -12 Q 0 -58 34 -12 Z" fill="#D95D84" stroke={K.ink} strokeWidth="1.8" />
          <path d="M -12 28 L -12 8 Q 0 -4 12 8 L 12 28 Z" fill="#6E4A36" />
          <text x="0" y="46" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2A1F1D" fontFamily="Nunito, system-ui, sans-serif">PALACE</text>
        </g>

        {/* STABLE (mid-right) */}
        <g transform="translate(566, 152)">
          <rect x="-64" y="-6" width="128" height="40" fill="#A67442" stroke={K.ink} strokeWidth="1.8" />
          <rect x="-52" y="0" width="38" height="32" fill="#4A2E1B" />
          <rect x="10" y="0" width="38" height="32" fill="#4A2E1B" />
          {/* Two little brown horse heads */}
          <circle cx="-36" cy="10" r="8" fill="#8C5332" />
          <circle cx="28" cy="10" r="8" fill="#703E22" />
          <polygon points="-76,-6 0,-38 76,-6" fill="#4B5694" stroke={K.ink} strokeWidth="2" />
          <text x="26" y="54" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2A1F1D" fontFamily="Nunito, system-ui, sans-serif">STABLE</text>
        </g>

        {/* TEMPLE (right-center) */}
        <g transform="translate(534, 272)">
          <rect x="-66" y="-8" width="132" height="54" fill="#D96B6B" stroke={K.ink} strokeWidth="2" />
          <path d="M -78 -8 L -28 -52 L 22 -8 Z" fill="#C94E52" stroke={K.ink} strokeWidth="2" />
          <path d="M 10 -8 L 46 -40 L 78 -8 Z" fill="#C94E52" stroke={K.ink} strokeWidth="2" />
          <path d="M -42 46 L -42 12 Q -22 -4 -2 12 L -2 46 Z" fill="#3B1D1E" />
          <line x1="-28" y1="-52" x2="-28" y2="-76" stroke={K.ink} strokeWidth="2" />
          <polygon className="wts-flag" points="-28,-76 -2,-68 -28,-60" fill="#DC2626" stroke={K.ink} strokeWidth="1.2" />
          <text x="0" y="64" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2A1F1D" fontFamily="Nunito, system-ui, sans-serif">TEMPLE</text>
        </g>

        {/* MARKET (left-mid) */}
        <g transform="translate(142, 398)">
          {/* Back red-striped stall */}
          <rect x="-24" y="-36" width="84" height="40" fill="#F2E2BA" stroke={K.ink} strokeWidth="1.6" />
          <polygon points="-34,-36 18,-62 70,-36" fill="#D9534F" stroke={K.ink} strokeWidth="1.8" />
          {/* Front purple-striped stall */}
          <rect x="-66" y="-12" width="104" height="50" fill="#F2C864" stroke={K.ink} strokeWidth="2" />
          <polygon points="-78,-12 -14,-44 50,-12" fill="#7E4C9C" stroke={K.ink} strokeWidth="2" />
          {/* Little fruit vendor + colourful fruits */}
          <circle cx="-34" cy="2" r="9" fill={K.skin} stroke={K.ink} strokeWidth="1.4" />
          {[-46, -34, -22, -10, 4, 18].map((fx, i) => (
            <circle key={fx} cx={fx} cy="16" r="4.5" fill={['#EF4444', '#FACC15', '#22C55E', '#F97316', '#A855F7', '#EC4899'][i]} />
          ))}
          <text x="-14" y="54" textAnchor="middle" fontSize="14" fontWeight="900" fill="#2A1F1D" fontFamily="Nunito, system-ui, sans-serif">MARKET</text>
        </g>

        {/* Flying birds near forest */}
        <g className="wts-bird" transform="translate(422, 412)">
          <path d="M -8 0 Q -2 -8 6 0 Q 12 -6 16 0" fill="none" stroke="#E04A7A" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g className="wts-bird" style={{ animationDelay: '0.7s' }} transform="translate(460, 392)">
          <path d="M -6 0 Q 0 -6 6 0 Q 10 -5 14 0" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* FOREST (bottom-right) */}
        <g className="wts-sway">
          {[
            [316, 488, '#4F8A3A', 38],
            [386, 456, '#9DB832', 42],
            [456, 470, '#C97B2B', 40],
            [522, 444, '#5A9EA8', 38],
            [594, 464, '#E0CA2F', 42],
            [638, 526, '#7CA8A8', 46],
            [534, 534, '#8EB82B', 42],
            [442, 536, '#D16A2E', 40],
            [348, 540, '#629C32', 38],
            [274, 544, '#55872E', 34],
          ].map(([tx, ty, col, r], i) => (
            <g key={i}>
              <rect x={Number(tx) - 6} y={Number(ty)} width="12" height="58" fill="#8C5934" />
              <circle cx={Number(tx)} cy={Number(ty)} r={Number(r)} fill={String(col)} stroke="#3A5224" strokeWidth="1.2" opacity="0.95" />
            </g>
          ))}
        </g>
        {/* Two tiny hopping rabbits */}
        <g className="wts-hop" transform="translate(226, 566)">
          <circle cx="0" cy="0" r="6" fill="#FFFFFF" stroke={K.ink} strokeWidth="1.2" />
          <ellipse cx="-2" cy="-9" rx="2" ry="5" fill="#FFFFFF" stroke={K.ink} strokeWidth="1" />
        </g>
        <g className="wts-hop" style={{ animationDelay: '0.5s' }} transform="translate(248, 566)">
          <circle cx="0" cy="0" r="6" fill="#A65E3E" stroke={K.ink} strokeWidth="1.2" />
          <ellipse cx="2" cy="-9" rx="2" ry="5" fill="#A65E3E" stroke={K.ink} strokeWidth="1" />
        </g>
        {/* Forest floor label */}
        <rect x="276" y="576" width="380" height="44" rx="18" fill="#B58932" opacity="0.88" />
        <text x="530" y="604" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1F2242" fontFamily="Nunito, system-ui, sans-serif" letterSpacing="1">
          FOREST
        </text>

        {/* Animated Interactive Route Overlay */}
        {route !== 'none' && (
          <path
            d={route === 'well-temple' ? wellToTemplePath : stableToMarketPath}
            fill="none"
            stroke={route === 'well-temple' ? '#7C3AED' : '#E11D48'}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="12 12"
            className="wts-route-line"
            opacity="0.92"
          />
        )}
      </svg>

      {/* Interactive route tracer buttons matching Get Set, Go! prompts */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[#E4DEC0] bg-[#FFFDF4] px-3 py-2.5">
        <button
          type="button"
          onClick={() => setRoute(route === 'well-temple' ? 'none' : 'well-temple')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
            route === 'well-temple'
              ? 'bg-[#7C3AED] text-white shadow-sm'
              : 'bg-[#F3E8FF] text-[#6D28D9] hover:bg-[#E9D5FF]'
          }`}
        >
          📍 Well → Temple
        </button>
        <button
          type="button"
          onClick={() => setRoute(route === 'stable-market' ? 'none' : 'stable-market')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
            route === 'stable-market'
              ? 'bg-[#E11D48] text-white shadow-sm'
              : 'bg-[#FFE4E6] text-[#BE123C] hover:bg-[#FECDD3]'
          }`}
        >
          📍 Stable → Market
        </button>
      </div>
    </div>
  );
}

/* ── Main Export: All 4 Scenes of "The Way to School" ───────────────── */

export const WayToSchoolScene: React.FC<{ imageUrl: string; alt: string }> = ({ imageUrl, alt }) => {
  switch (imageUrl) {
    case '/images/t1-ch2-p1-map.jpg':
      return <InteractiveRouteMap alt={alt} />;

    /* 2. Uncle Anand waving goodbye to Mini & Vijay ("Yay!") */
    case '/images/t1-ch2-p2-bye.jpg':
      return (
        <div className="relative overflow-clip rounded-2xl bg-[#FAF4F7] shadow-sm ring-1 ring-[#E8D5DC]">
          <style>{WTS_STYLES}</style>
          <svg viewBox="0 0 700 410" className="block h-auto w-full select-none" role="img" aria-label={alt}>
            <defs>
              <linearGradient id="wts-wall-p" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DEB7C6" />
                <stop offset="100%" stopColor="#CCA0B2" />
              </linearGradient>
              <linearGradient id="wts-door" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B86639" />
                <stop offset="100%" stopColor="#8E4924" />
              </linearGradient>
            </defs>

            {/* Pink house wall */}
            <rect width="700" height="410" fill="url(#wts-wall-p)" />
            {/* Grass & white flowers bottom */}
            <path d="M 0 342 Q 180 318 420 356 L 700 346 L 700 410 L 0 410 Z" fill="#C4D47A" />
            {[28, 76, 134, 212].map((fx, i) => (
              <circle key={fx} cx={fx} cy={356 + (i % 2) * 14} r="4.5" fill="#FFFFFF" opacity="0.85" />
            ))}

            {/* Doorway frame & open wooden door */}
            <rect x="442" y="0" width="234" height="330" fill="#5D3A2A" stroke={K.ink} strokeWidth="2.4" />
            <polygon points="442,0 536,0 526,330 442,340" fill="url(#wts-door)" stroke={K.ink} strokeWidth="2.2" />
            <circle cx="516" cy="196" r="10" fill="#3B2A22" stroke={K.ink} strokeWidth="1.6" />
            {/* Grey stone porch step */}
            <polygon points="452,324 700,320 700,368 428,368" fill="#A6ADB5" stroke={K.ink} strokeWidth="2" />
            <line x1="436" y1="352" x2="700" y2="352" stroke="#7A828C" strokeWidth="2" />

            {/* ── UNCLE ANAND (RIGHT, waving from doorway) ── */}
            <g className="wts-bob">
              {/* Navy trousers & black shoes */}
              <path d="M 556 218 L 626 218 L 614 344 L 588 344 L 590 264 L 580 344 L 556 344 Z" fill={K.unclePants} stroke={K.ink} strokeWidth="2.2" strokeLinejoin="round" />
              <ellipse cx="556" cy="348" rx="18" ry="8" fill="#1E1B18" />
              <ellipse cx="608" cy="348" rx="18" ry="8" fill="#1E1B18" />
              {/* Waving right arm high */}
              <g className="wts-wave-hi">
                <path d="M 548 134 Q 512 96 496 36" fill="none" stroke={K.ink} strokeWidth="20" strokeLinecap="round" />
                <path d="M 548 134 Q 512 96 496 36" fill="none" stroke={K.skin} strokeWidth="16" strokeLinecap="round" />
                <g transform="translate(494, 30) rotate(-108)">
                  <ellipse cx="4" cy="0" rx="11" ry="8" fill={K.skin} stroke={K.ink} strokeWidth="1.8" />
                  <line x1="12" y1="-6" x2="24" y2="-10" stroke={K.ink} strokeWidth="5.8" strokeLinecap="round" />
                  <line x1="12" y1="-6" x2="24" y2="-10" stroke={K.skin} strokeWidth="3.6" strokeLinecap="round" />
                  <line x1="13" y1="-1" x2="26" y2="-2" stroke={K.ink} strokeWidth="5.8" strokeLinecap="round" />
                  <line x1="13" y1="-1" x2="26" y2="-2" stroke={K.skin} strokeWidth="3.6" strokeLinecap="round" />
                  <line x1="12" y1="4" x2="24" y2="6" stroke={K.ink} strokeWidth="5.8" strokeLinecap="round" />
                  <line x1="12" y1="4" x2="24" y2="6" stroke={K.skin} strokeWidth="3.6" strokeLinecap="round" />
                </g>
              </g>
              {/* Left arm tucked casually into pocket */}
              <path d="M 628 134 Q 652 178 626 232" fill="none" stroke={K.ink} strokeWidth="19" strokeLinecap="round" />
              <path d="M 628 134 Q 652 178 626 232" fill="none" stroke={K.skin} strokeWidth="15" strokeLinecap="round" />
              {/* Yellow striped shirt + short sleeves */}
              <path d="M 526 118 L 552 116 L 552 156 L 520 144 Z" fill={K.uncleShirt} stroke={K.ink} strokeWidth="2.1" strokeLinejoin="round" />
              <path d="M 626 116 L 652 122 L 648 158 L 626 150 Z" fill={K.uncleShirt} stroke={K.ink} strokeWidth="2.1" strokeLinejoin="round" />
              <path d="M 546 116 L 632 116 L 626 218 L 552 218 Z" fill={K.uncleShirt} stroke={K.ink} strokeWidth="2.2" />
              {[562, 578, 594, 610].map((sx) => (
                <line key={sx} x1={sx} y1="118" x2={sx} y2="216" stroke={K.uncleStripe} strokeWidth="5" opacity="0.7" />
              ))}
              {/* Neck & Head */}
              <rect x="576" y="96" width="26" height="24" rx="8" fill={K.skin} stroke={K.ink} strokeWidth="2" />
              <ellipse cx="588" cy="64" rx="34" ry="38" fill={K.skin} stroke={K.ink} strokeWidth="2.2" />
              <path d="M 552 60 Q 546 16 588 14 Q 630 14 626 56 Q 608 32 590 36 Q 568 32 552 60 Z" fill={K.hair} stroke={K.ink} strokeWidth="1.8" />
              <circle cx="574" cy="60" r="3" fill={K.ink} />
              <circle cx="598" cy="60" r="3" fill={K.ink} />
              {/* Friendly bushy moustache & smile */}
              <path d="M 566 78 Q 584 68 602 78 Q 584 82 566 78 Z" fill={K.hair} />
              <path d="M 574 84 Q 584 96 596 84" fill="#C2513A" stroke={K.ink} strokeWidth="1.8" />
            </g>

            {/* ── MINI (LEFT, braided pigtail, pink backpack, white shirt, blue tie) ── */}
            <g className="wts-bob" style={{ animationDelay: '0.2s' }}>
              {/* Pink backpack behind */}
              <rect x="192" y="210" width="54" height="94" rx="18" fill={K.bagPink} stroke={K.ink} strokeWidth="2.2" />
              {/* Waving right hand */}
              <g className="wts-wave-lo">
                <path d="M 118 268 L 58 310" fill="none" stroke={K.ink} strokeWidth="18" strokeLinecap="round" />
                <path d="M 118 268 L 58 310" fill="none" stroke={K.skin} strokeWidth="14" strokeLinecap="round" />
                <circle cx="54" cy="312" r="10" fill={K.skin} stroke={K.ink} strokeWidth="1.8" />
              </g>
              {/* Blue skirt */}
              <path d="M 122 328 L 214 328 L 236 410 L 96 410 Z" fill={K.skirtBlue} stroke={K.ink} strokeWidth="2.4" />
              {/* White shirt & straps */}
              <path d="M 124 224 L 212 224 L 216 330 L 120 330 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="2.4" />
              <path d="M 134 224 L 130 300 M 202 224 L 206 300" stroke={K.strapBlue} strokeWidth="8" strokeLinecap="round" />
              <UniformTie x={162} y={232} h={66} />
              {/* Mini braided pigtail */}
              <path d="M 114 218 Q 86 248 92 276 Q 108 268 122 246" fill={K.hair} stroke={K.ink} strokeWidth="2" />
              {/* Head */}
              <ellipse cx="164" cy="176" rx="52" ry="56" fill={K.skin} stroke={K.ink} strokeWidth="2.4" />
              <path d="M 112 182 Q 106 112 168 112 Q 222 114 220 184 Q 194 146 156 150 Q 126 156 112 182 Z" fill={K.hair} stroke={K.ink} strokeWidth="2" />
              <ellipse cx="136" cy="192" rx="10" ry="7.5" fill={K.cheek} opacity="0.5" />
              <ellipse cx="188" cy="192" rx="10" ry="7.5" fill={K.cheek} opacity="0.5" />
              <circle cx="146" cy="174" r="3.4" fill={K.ink} />
              <circle cx="176" cy="174" r="3.4" fill={K.ink} />
              <path d="M 152 198 Q 162 214 174 196 Z" fill="#C45646" stroke={K.ink} strokeWidth="2" />
            </g>

            {/* ── VIJAY (CENTER, yellow backpack, waving excitedly at Uncle!) ── */}
            <g className="wts-bob" style={{ animationDelay: '0.45s' }}>
              {/* Bright yellow backpack behind */}
              <rect x="372" y="200" width="60" height="106" rx="22" fill={K.bagYellow} stroke={K.ink} strokeWidth="2.2" />
              {/* Blue shorts */}
              <path d="M 284 328 L 388 328 L 396 410 L 266 410 Z" fill={K.skirtBlue} stroke={K.ink} strokeWidth="2.4" />
              {/* Waving right arm toward Uncle Anand */}
              <g className="wts-wave-lo">
                <path d="M 382 260 L 486 184" fill="none" stroke={K.ink} strokeWidth="20" strokeLinecap="round" />
                <path d="M 382 260 L 486 184" fill="none" stroke={K.skin} strokeWidth="16" strokeLinecap="round" />
                <g transform="translate(490, 180) rotate(-32)">
                  <ellipse cx="4" cy="0" rx="11" ry="8" fill={K.skin} stroke={K.ink} strokeWidth="1.8" />
                  <line x1="12" y1="-6" x2="24" y2="-10" stroke={K.ink} strokeWidth="5.8" strokeLinecap="round" />
                  <line x1="12" y1="-6" x2="24" y2="-10" stroke={K.skin} strokeWidth="3.6" strokeLinecap="round" />
                  <line x1="13" y1="-1" x2="26" y2="-2" stroke={K.ink} strokeWidth="5.8" strokeLinecap="round" />
                  <line x1="13" y1="-1" x2="26" y2="-2" stroke={K.skin} strokeWidth="3.6" strokeLinecap="round" />
                  <line x1="12" y1="4" x2="24" y2="6" stroke={K.ink} strokeWidth="5.8" strokeLinecap="round" />
                  <line x1="12" y1="4" x2="24" y2="6" stroke={K.skin} strokeWidth="3.6" strokeLinecap="round" />
                </g>
              </g>
              {/* Left arm reaching back slightly */}
              <path d="M 284 268 L 210 318" fill="none" stroke={K.ink} strokeWidth="18" strokeLinecap="round" />
              <path d="M 284 268 L 210 318" fill="none" stroke={K.skin} strokeWidth="14" strokeLinecap="round" />
              <circle cx="206" cy="322" r="10" fill={K.skin} stroke={K.ink} strokeWidth="1.8" />
              {/* White shirt & blue straps */}
              <path d="M 284 220 L 386 220 L 392 330 L 280 330 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="2.4" />
              <path d="M 298 220 L 296 300 M 372 220 L 376 296" stroke={K.strapBlue} strokeWidth="9" strokeLinecap="round" />
              <UniformTie x={346} y={226} h={74} tilt={-8} />
              {/* Head */}
              <ellipse cx="332" cy="166" rx="56" ry="58" fill={K.skin} stroke={K.ink} strokeWidth="2.4" />
              <path d="M 276 164 Q 266 96 332 92 Q 396 84 402 126 Q 368 118 334 140 Q 302 132 276 164 Z" fill={K.hair} stroke={K.ink} strokeWidth="2" />
              <ellipse cx="312" cy="184" rx="11" ry="8" fill={K.cheek} opacity="0.52" />
              <ellipse cx="364" cy="182" rx="11" ry="8" fill={K.cheek} opacity="0.52" />
              <circle cx="326" cy="162" r="3.6" fill={K.ink} />
              <circle cx="358" cy="160" r="3.6" fill={K.ink} />
              <path d="M 328 190 Q 344 210 360 186 Z" fill="#FFFFFF" stroke={K.ink} strokeWidth="2.2" />
            </g>

            {/* Speech bubble "Yay!" */}
            <g className="wts-bob">
              <rect x="148" y="34" width="92" height="44" rx="16" fill="#FFFFFF" stroke={K.ink} strokeWidth="2" />
              <polygon points="178,78 188,108 198,78" fill="#FFFFFF" stroke={K.ink} strokeWidth="2" />
              <text x="194" y="64" textAnchor="middle" fontSize="22" fontWeight="900" fill={K.ink} fontFamily="Nunito, system-ui, sans-serif">
                Yay!
              </text>
            </g>
          </svg>
        </div>
      );

    /* 3. Vijay comforting worried Mini after missing the bus */
    case '/images/t1-ch2-p3-top.jpg':
      return (
        <div className="relative overflow-clip rounded-2xl bg-[#FFFDF8] shadow-sm ring-1 ring-[#EFE6CE]">
          <style>{WTS_STYLES}</style>
          <svg viewBox="0 0 600 430" className="block h-auto w-full select-none" role="img" aria-label={alt}>
            <rect width="600" height="430" fill="#FCFBF6" />
            {/* Red car corner peeking bottom-right */}
            <rect x="488" y="330" width="112" height="100" rx="18" fill="#8C262B" stroke={K.ink} strokeWidth="2.4" />

            {/* ── MINI (LEFT, worried about missing bus) ── */}
            <g className="wts-bob">
              {/* Pink backpack */}
              <rect x="64" y="182" width="118" height="122" rx="28" fill={K.bagPink} stroke={K.ink} strokeWidth="2.6" />
              {/* Braid */}
              <path d="M 192 162 Q 238 182 268 158 Q 254 196 218 202 Z" fill={K.hair} stroke={K.ink} strokeWidth="2.2" />
              {/* Skirt */}
              <path d="M 60 326 L 236 326 L 274 430 L 34 430 Z" fill={K.skirtBlue} stroke={K.ink} strokeWidth="2.6" />
              {/* White shirt, short sleeves & tie */}
              <path d="M 70 198 L 220 198 L 234 328 L 60 328 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="2.6" />
              <path d="M 42 222 L 76 202 L 90 250 L 56 266 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M 218 202 L 248 228 L 232 270 L 204 248 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M 88 198 L 78 294 M 192 198 L 204 294" stroke={K.strapBlue} strokeWidth="11" strokeLinecap="round" />
              <UniformTie x={128} y={208} h={94} tilt={-8} />
              {/* Arm tucked worried */}
              <path d="M 218 258 L 246 310 L 146 302" fill="none" stroke={K.ink} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 218 258 L 246 310 L 146 302" fill="none" stroke={K.skin} strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="142" cy="300" r="14" fill={K.skin} stroke={K.ink} strokeWidth="2" />
              {/* Left arm down */}
              <path d="M 68 252 L 8 360" fill="none" stroke={K.ink} strokeWidth="24" strokeLinecap="round" />
              <path d="M 68 252 L 8 360" fill="none" stroke={K.skin} strokeWidth="19" strokeLinecap="round" />
              {/* Head */}
              <ellipse cx="122" cy="138" rx="80" ry="82" fill={K.skin} stroke={K.ink} strokeWidth="2.6" />
              <path d="M 42 152 Q 26 52 126 48 Q 214 52 214 144 Q 178 100 132 108 Q 92 94 42 152 Z" fill={K.hair} stroke={K.ink} strokeWidth="2.2" />
              <ellipse cx="78" cy="160" rx="15" ry="11" fill={K.cheek} opacity="0.52" />
              <ellipse cx="156" cy="158" rx="15" ry="11" fill={K.cheek} opacity="0.52" />
              <path d="M 78 122 L 100 112" stroke={K.ink} strokeWidth="3" strokeLinecap="round" />
              <path d="M 122 112 L 144 122" stroke={K.ink} strokeWidth="3" strokeLinecap="round" />
              <circle cx="94" cy="138" r="4.2" fill={K.ink} />
              <circle cx="132" cy="138" r="4.2" fill={K.ink} />
              <path d="M 96 178 Q 112 162 128 178 Z" fill="#C45646" stroke={K.ink} strokeWidth="2.2" />
              <path className="wts-sweat" d="M 164 116 Q 170 128 164 134 Q 158 128 164 116 Z" fill="#7DD3FC" stroke={K.ink} strokeWidth="1.4" />
            </g>

            {/* ── VIJAY (RIGHT, smiling reassuringly!) ── */}
            <g className="wts-bob" style={{ animationDelay: '0.35s' }}>
              {/* Yellow backpack behind */}
              <rect x="386" y="156" width="88" height="148" rx="28" fill={K.bagYellow} stroke={K.ink} strokeWidth="2.6" />
              {/* Blue shorts */}
              <path d="M 308 320 L 456 320 L 468 430 L 306 430 Z" fill={K.skirtBlue} stroke={K.ink} strokeWidth="2.6" />
              {/* White shirt & tie */}
              <path d="M 294 188 L 448 188 L 462 322 L 298 322 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="2.6" />
              <path d="M 318 188 L 314 294 M 426 188 L 434 294" stroke={K.strapBlue} strokeWidth="12" strokeLinecap="round" />
              <UniformTie x={346} y={200} h={98} tilt={8} />
              {/* Comforting left hand gesturing kindly */}
              <g className="wts-wave-lo">
                <path d="M 434 236 L 464 294 L 336 298" fill="none" stroke={K.ink} strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 434 236 L 464 294 L 336 298" fill="none" stroke={K.skin} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
                <g transform="translate(328, 298) rotate(172)">
                  <ellipse cx="10" cy="0" rx="14" ry="9" fill={K.skin} stroke={K.ink} strokeWidth="2" />
                  <line x1="20" y1="-5" x2="36" y2="-9" stroke={K.ink} strokeWidth="6.5" strokeLinecap="round" />
                  <line x1="20" y1="-5" x2="36" y2="-9" stroke={K.skin} strokeWidth="4.2" strokeLinecap="round" />
                  <line x1="22" y1="0" x2="38" y2="-1" stroke={K.ink} strokeWidth="6.5" strokeLinecap="round" />
                  <line x1="22" y1="0" x2="38" y2="-1" stroke={K.skin} strokeWidth="4.2" strokeLinecap="round" />
                  <line x1="20" y1="5" x2="34" y2="8" stroke={K.ink} strokeWidth="6.5" strokeLinecap="round" />
                  <line x1="20" y1="5" x2="34" y2="8" stroke={K.skin} strokeWidth="4.2" strokeLinecap="round" />
                </g>
              </g>
              {/* Head */}
              <ellipse cx="348" cy="112" rx="80" ry="82" fill={K.skin} stroke={K.ink} strokeWidth="2.6" />
              <path d="M 272 104 Q 254 16 346 14 Q 440 10 434 98 Q 408 148 394 128 Q 370 76 324 88 Q 294 74 272 104 Z" fill={K.hair} stroke={K.ink} strokeWidth="2.2" />
              <ellipse cx="324" cy="138" rx="14" ry="10" fill={K.cheek} opacity="0.48" />
              <circle cx="294" cy="108" r="4.2" fill={K.ink} />
              <circle cx="332" cy="110" r="4.2" fill={K.ink} />
              <path d="M 294 142 Q 318 164 336 138 Z" fill="#FFFFFF" stroke={K.ink} strokeWidth="2.4" />
            </g>
          </svg>
        </div>
      );

    /* 4. Uncle Anand driving red car outside the SCHOOL gate */
    case '/images/t1-ch2-p3-car.jpg':
    default:
      return (
        <div className="relative overflow-clip rounded-2xl bg-[#EEF2F5] shadow-sm ring-1 ring-[#D9E2EC]">
          <style>{WTS_STYLES}</style>
          <svg viewBox="0 0 740 370" className="block h-auto w-full select-none" role="img" aria-label={alt}>
            <defs>
              <linearGradient id="wts-car-red" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E63935" />
                <stop offset="55%" stopColor="#C82824" />
                <stop offset="100%" stopColor="#941916" />
              </linearGradient>
              <linearGradient id="wts-school-y" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EBD078" />
                <stop offset="100%" stopColor="#D7B44E" />
              </linearGradient>
              <linearGradient id="wts-road" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BFC4CA" />
                <stop offset="100%" stopColor="#8E969E" />
              </linearGradient>
            </defs>

            {/* Sky & Trees */}
            <rect width="740" height="370" fill="#F2F6FA" />
            <g className="wts-sway">
              <rect x="356" y="138" width="22" height="84" fill="#785130" />
              <circle cx="368" cy="112" r="46" fill="#79A82F" stroke="#537A1A" strokeWidth="1.5" />
            </g>
            <g className="wts-sway" style={{ animationDelay: '0.8s' }}>
              <rect x="444" y="128" width="24" height="94" fill="#785130" />
              <circle cx="458" cy="84" r="64" fill="#E0731E" stroke="#A64E0C" strokeWidth="1.5" />
            </g>

            {/* Golden-yellow School Building */}
            <rect x="0" y="0" width="144" height="232" fill="url(#wts-school-y)" stroke="#B59338" strokeWidth="2" />
            <rect x="144" y="48" width="188" height="184" fill="url(#wts-school-y)" stroke="#B59338" strokeWidth="2" />
            {[
              [42, 128], [88, 128],
              [162, 134], [204, 134], [248, 134], [286, 134],
            ].map(([wx, wy], i) => (
              <rect key={i} x={wx} y={wy} width="26" height="34" rx="2" fill="#C4E1F2" stroke="#9EC4D9" strokeWidth="2" />
            ))}
            {/* Pink compound wall */}
            <rect x="210" y="160" width="530" height="72" fill="#E6B2C3" stroke="#C2889D" strokeWidth="2" />

            {/* Grey Road */}
            <rect y="232" width="740" height="138" fill="url(#wts-road)" />

            {/* Blue SCHOOL Arch & Twin Pink Pillars */}
            <g>
              <path d="M 32 184 L 32 108 Q 124 10 218 108 L 218 184" fill="none" stroke="#368CCB" strokeWidth="36" strokeLinecap="round" />
              <text x="125" y="68" textAnchor="middle" fontSize="27" fontWeight="900" fill="#FFFFFF" fontFamily="Nunito, system-ui, sans-serif" letterSpacing="2">
                SCHOOL
              </text>
              {/* Dark doorway inside gate */}
              <path d="M 46 232 L 46 154 Q 76 130 108 154 L 108 232 Z" fill="#5D3A22" />
              {/* Left & right pink pillars */}
              <rect x="14" y="176" width="40" height="114" rx="8" fill="#CE7E98" stroke={K.ink} strokeWidth="2" />
              <rect x="200" y="176" width="38" height="114" rx="8" fill="#CE7E98" stroke={K.ink} strokeWidth="2" />
              <rect x="0" y="280" width="78" height="16" rx="6" fill="#E2E8F0" stroke={K.ink} strokeWidth="1.5" />
            </g>

            {/* Exhaust puff */}
            <circle className="wts-exhaust" cx="722" cy="296" r="10" fill="#E2E8F0" />
            <circle className="wts-exhaust" style={{ animationDelay: '0.8s' }} cx="726" cy="290" r="14" fill="#F1F5F9" />

            {/* ── GLOSSY RED CAR (RIGHT FOREGROUND) ── */}
            <g className="wts-car">
              {/* Car ground shadow */}
              <ellipse cx="476" cy="336" rx="236" ry="20" fill="#1F2937" opacity="0.28" />

              {/* Main red car body */}
              <path
                d="M 226 276 Q 222 222 288 194 L 342 126 Q 418 98 548 100 Q 642 100 682 132 L 716 204 Q 730 236 720 278 L 226 278 Z"
                fill="url(#wts-car-red)"
                stroke={K.ink}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Soft glossy roof highlight */}
              <path d="M 358 118 Q 484 102 644 114" fill="none" stroke="#FF8A80" strokeWidth="6" strokeLinecap="round" opacity="0.5" />

              {/* Front Windshield (Uncle Anand driving!) */}
              <path d="M 326 202 L 368 128 Q 424 118 462 124 L 456 208 Z" fill="#DDF0FA" stroke={K.ink} strokeWidth="2.6" strokeLinejoin="round" />
              {/* Uncle inside driving */}
              <g>
                <path d="M 412 208 L 432 170 L 458 172 L 454 208 Z" fill="#EAB308" stroke={K.ink} strokeWidth="1.6" />
                <circle cx="436" cy="154" r="18" fill={K.skin} stroke={K.ink} strokeWidth="1.8" />
                <path d="M 424 148 Q 436 130 454 140 Q 456 154 446 156 Q 438 140 424 148 Z" fill={K.hair} />
                <path d="M 424 160 Q 432 154 438 160 Z" fill={K.hair} />
                <path d="M 424 164 Q 430 170 436 164" fill="none" stroke={K.ink} strokeWidth="1.8" />
                {/* Steering wheel */}
                <ellipse cx="400" cy="198" rx="14" ry="16" fill="none" stroke="#334155" strokeWidth="4" transform="rotate(-24 400 198)" />
                <path d="M 430 184 L 402 198" stroke={K.skin} strokeWidth="8" strokeLinecap="round" />
              </g>

              {/* Middle Window (Vijay pointing eagerly!) */}
              <path d="M 480 206 L 490 120 Q 542 114 584 118 L 576 206 Z" fill="#DDF0FA" stroke={K.ink} strokeWidth="2.6" strokeLinejoin="round" />
              <g>
                <path d="M 526 206 L 542 174 L 568 174 L 564 206 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="1.5" />
                <circle cx="546" cy="158" r="17" fill={K.skin} stroke={K.ink} strokeWidth="1.8" />
                <path d="M 532 152 Q 536 132 562 138 Q 568 158 558 166 Q 552 146 532 152 Z" fill={K.hair} />
                <circle cx="536" cy="156" r="2.2" fill={K.ink} />
                <path d="M 538 186 L 498 168" stroke={K.skin} strokeWidth="7" strokeLinecap="round" />
              </g>

              {/* Rear Window (Mini smiling with braided pigtail!) */}
              <path d="M 594 204 L 602 120 Q 652 118 674 134 L 690 200 Z" fill="#DDF0FA" stroke={K.ink} strokeWidth="2.6" strokeLinejoin="round" />
              <g>
                <path d="M 652 170 Q 674 176 680 158" fill="none" stroke={K.hair} strokeWidth="8" strokeLinecap="round" />
                <path d="M 624 202 L 638 174 L 664 174 L 662 202 Z" fill={K.uniformWhite} stroke={K.ink} strokeWidth="1.5" />
                <circle cx="638" cy="158" r="17" fill={K.skin} stroke={K.ink} strokeWidth="1.8" />
                <path d="M 626 150 Q 642 134 656 154 Q 644 146 626 150 Z" fill={K.hair} />
                <circle cx="628" cy="156" r="2.2" fill={K.ink} />
              </g>

              {/* Front grille & headlights */}
              <rect x="268" y="246" width="84" height="32" rx="12" fill="#7A1815" stroke={K.ink} strokeWidth="2.2" />
              {[284, 300, 316, 332].map((gx) => (
                <line key={gx} x1={gx} y1="248" x2={gx} y2="276" stroke={K.ink} strokeWidth="3.5" />
              ))}
              <ellipse cx="248" cy="252" rx="14" ry="18" fill="#BAE6FD" stroke={K.ink} strokeWidth="2.4" />
              <ellipse cx="386" cy="256" rx="16" ry="20" fill="#BAE6FD" stroke={K.ink} strokeWidth="2.4" />
              <ellipse cx="248" cy="276" rx="8" ry="4" fill="#FACC15" stroke={K.ink} strokeWidth="1.5" />
              <ellipse cx="386" cy="280" rx="9" ry="4.5" fill="#FACC15" stroke={K.ink} strokeWidth="1.5" />
              {/* Grey curved front bumper */}
              <path d="M 222 276 Q 312 296 408 286 L 408 308 Q 312 318 222 296 Z" fill="#9CA3AF" stroke={K.ink} strokeWidth="2.4" />
              {/* Door handles */}
              <rect x="572" y="220" width="20" height="8" rx="4" fill="#CBD5E1" stroke={K.ink} strokeWidth="1.6" />
              <rect x="668" y="216" width="18" height="8" rx="4" fill="#CBD5E1" stroke={K.ink} strokeWidth="1.6" />

              {/* Front & rear wheels */}
              {[496, 654].map((wx) => (
                <g key={wx} transform={`translate(${wx}, 306)`}>
                  <g className="wts-wheel">
                    <circle r="38" fill="#2D3138" stroke={K.ink} strokeWidth="2.6" />
                    <circle r="18" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
                    <circle r="6" fill="#CBD5E1" />
                    <line x1="-14" y1="0" x2="14" y2="0" stroke="#94A3B8" strokeWidth="2" />
                    <line x1="0" y1="-14" x2="0" y2="14" stroke="#94A3B8" strokeWidth="2" />
                  </g>
                </g>
              ))}
            </g>
          </svg>
        </div>
      );
  }
};
