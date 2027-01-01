import React from 'react';

/**
 * Animated vector recreation of the Class 4 English Term 1 Ch 1
 * "Get Set, Go!" school playground scene.
 * Pure SVG + CSS keyframes so it stays razor-sharp, lightweight, and works offline.
 */
export const SchoolPlaygroundScene: React.FC = () => {
  return (
    <div className="relative overflow-clip rounded-2xl bg-[#FFFDF7] shadow-sm ring-1 ring-[#F3E7C2]">
      <style>{`
        @keyframes sp-sun-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes sp-cloud-a {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(26px); }
        }
        @keyframes sp-cloud-b {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(-22px); }
        }
        @keyframes sp-tree-sway {
          0%, 100% { transform: rotate(-1.4deg); }
          50% { transform: rotate(1.6deg); }
        }
        @keyframes sp-leaf-fall-1 {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          15% { opacity: 0.9; }
          85% { opacity: 0.85; }
          100% { transform: translate(42px, 180px) rotate(220deg); opacity: 0; }
        }
        @keyframes sp-leaf-fall-2 {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          20% { opacity: 0.85; }
          85% { opacity: 0.75; }
          100% { transform: translate(-28px, 165px) rotate(-180deg); opacity: 0; }
        }
        @keyframes sp-ball-arc {
          0%   { transform: translate(0px, 0px) scale(1); }
          20%  { transform: translate(42px, -38px) scale(1.03); }
          40%  { transform: translate(84px, -2px) scale(0.98); }
          50%  { transform: translate(96px, 4px) scale(1.05, 0.9); }
          62%  { transform: translate(72px, -44px) scale(1.02); }
          82%  { transform: translate(22px, -18px) scale(1); }
          92%  { transform: translate(0px, 4px) scale(1.04, 0.92); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes sp-ball-shadow {
          0%   { transform: translateX(0px) scaleX(1); opacity: 0.25; }
          20%  { transform: translateX(42px) scaleX(0.65); opacity: 0.14; }
          40%  { transform: translateX(84px) scaleX(0.96); opacity: 0.24; }
          50%  { transform: translateX(96px) scaleX(1.1); opacity: 0.28; }
          62%  { transform: translateX(72px) scaleX(0.62); opacity: 0.13; }
          82%  { transform: translateX(22px) scaleX(0.8); opacity: 0.18; }
          92%  { transform: translateX(0px) scaleX(1.08); opacity: 0.27; }
          100% { transform: translateX(0px) scaleX(1); opacity: 0.25; }
        }
        @keyframes sp-jump-girl {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(-3deg); }
        }
        @keyframes sp-kick-leg {
          0%, 100% { transform: rotate(0deg); }
          18% { transform: rotate(-28deg); }
          32% { transform: rotate(10deg); }
          50% { transform: rotate(0deg); }
        }
        @keyframes sp-read-nod {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes sp-book-flutter {
          0%, 100% { transform: scaleX(1); }
          50% { transform: scaleX(0.92); }
        }
        @keyframes sp-chess-piece {
          0%, 35% { transform: translate(0px, 0px); }
          48% { transform: translate(0px, -11px); }
          62% { transform: translate(11px, -11px); }
          75%, 100% { transform: translate(11px, 0px); }
        }
        @keyframes sp-bird-fly {
          0% { transform: translate(0px, 0px); }
          50% { transform: translate(65px, -14px); }
          100% { transform: translate(130px, 4px); }
        }
        @keyframes sp-wing-flap {
          0%, 100% { d: path("M -8 0 Q -4 -6 0 0 Q 4 -6 8 0"); }
          50% { d: path("M -8 2 Q -4 5 0 0 Q 4 5 8 2"); }
        }
        @keyframes sp-wave-arm {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(18deg); }
        }
        .sp-sun-rays { transform-origin: 332px 118px; animation: sp-sun-spin 28s linear infinite; }
        .sp-cloud-a { animation: sp-cloud-a 12s ease-in-out infinite; }
        .sp-cloud-b { animation: sp-cloud-b 15s ease-in-out infinite; }
        .sp-tree-canopy { transform-origin: 180px 215px; animation: sp-tree-sway 5.5s ease-in-out infinite; }
        .sp-leaf-1 { animation: sp-leaf-fall-1 6.5s ease-in-out infinite; }
        .sp-leaf-2 { animation: sp-leaf-fall-2 7.5s ease-in-out 2.2s infinite; }
        .sp-ball { transform-origin: 356px 282px; animation: sp-ball-arc 2.8s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
        .sp-ball-sh { transform-origin: 356px 322px; animation: sp-ball-shadow 2.8s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
        .sp-jump { transform-origin: 572px 218px; animation: sp-jump-girl 1.6s ease-in-out infinite; }
        .sp-kick { transform-origin: 300px 268px; animation: sp-kick-leg 2.8s ease-in-out infinite; }
        .sp-nod-a { transform-origin: 158px 306px; animation: sp-read-nod 3.4s ease-in-out infinite; }
        .sp-nod-b { transform-origin: 245px 304px; animation: sp-read-nod 3.8s ease-in-out 0.8s infinite; }
        .sp-book { transform-origin: center; animation: sp-book-flutter 2.8s ease-in-out infinite; }
        .sp-chess-mv { animation: sp-chess-piece 3.6s ease-in-out infinite; }
        .sp-bird { animation: sp-bird-fly 14s linear infinite; }
        .sp-wave-l { transform-origin: 392px 208px; animation: sp-wave-arm 1.4s ease-in-out infinite; }
        .sp-wave-r { transform-origin: 424px 208px; animation: sp-wave-arm 1.4s ease-in-out 0.5s infinite; }

        @media (prefers-reduced-motion: reduce) {
          .sp-sun-rays, .sp-cloud-a, .sp-cloud-b, .sp-tree-canopy, .sp-leaf-1, .sp-leaf-2,
          .sp-ball, .sp-ball-sh, .sp-jump, .sp-kick, .sp-nod-a, .sp-nod-b, .sp-book,
          .sp-chess-mv, .sp-bird, .sp-wave-l, .sp-wave-r {
            animation: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 800 470"
        className="block h-auto w-full select-none"
        role="img"
        aria-label="Animated school playground with children reading books on a bench, playing with a purple ball, and playing chess"
      >
        <defs>
          <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="60%" stopColor="#F5F9FF" />
            <stop offset="100%" stopColor="#FFF7DC" />
          </linearGradient>
          <radialGradient id="sp-sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE45E" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#FACC15" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sp-grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6E681" />
            <stop offset="55%" stopColor="#C1D563" />
            <stop offset="100%" stopColor="#A9C149" />
          </linearGradient>
          <linearGradient id="sp-school" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CDB4D4" />
            <stop offset="100%" stopColor="#B89BC2" />
          </linearGradient>
          <linearGradient id="sp-bench" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#77A1D3" />
            <stop offset="100%" stopColor="#4F79B1" />
          </linearGradient>
          <radialGradient id="sp-ball-grad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#5B21B6" />
          </radialGradient>
        </defs>

        {/* Sky */}
        <rect width="800" height="470" fill="url(#sp-sky)" />

        {/* Clouds */}
        <g className="sp-cloud-a" opacity="0.88">
          <ellipse cx="64" cy="54" rx="38" ry="15" fill="#FFFFFF" />
          <ellipse cx="86" cy="44" rx="24" ry="16" fill="#FFFFFF" />
          <ellipse cx="46" cy="50" rx="18" ry="11" fill="#FFFFFF" />
        </g>
        <g className="sp-cloud-b" opacity="0.82">
          <ellipse cx="660" cy="52" rx="48" ry="17" fill="#FFFFFF" />
          <ellipse cx="688" cy="40" rx="26" ry="18" fill="#FFFFFF" />
          <ellipse cx="635" cy="46" rx="20" ry="13" fill="#FFFFFF" />
        </g>

        {/* Birds */}
        <g className="sp-bird" stroke="#64748B" strokeWidth="2.2" fill="none" strokeLinecap="round">
          <path d="M 430 62 Q 436 55 442 62 Q 448 55 454 62" />
          <path d="M 462 78 Q 467 72 472 78 Q 477 72 482 78" strokeWidth="1.8" />
        </g>

        {/* Sun & spinning rays */}
        <circle cx="332" cy="118" r="88" fill="url(#sp-sun-glow)" />
        <g className="sp-sun-rays" stroke="#F5B400" strokeWidth="3" strokeLinecap="round" opacity="0.55">
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            const x1 = 332 + Math.cos(a) * 38;
            const y1 = 118 + Math.sin(a) * 38;
            const x2 = 332 + Math.cos(a) * 58;
            const y2 = 118 + Math.sin(a) * 58;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </g>
        <circle cx="332" cy="118" r="28" fill="#FACC15" stroke="#EAB308" strokeWidth="2" />
        <circle cx="323" cy="111" r="6" fill="#FEF08A" opacity="0.8" />

        {/* School Building (background right) */}
        <g>
          {/* Main block */}
          <path
            d="M 420 96 L 758 96 L 758 310 L 385 310 L 385 162 L 420 162 Z"
            fill="url(#sp-school)"
            stroke="#9B7CA6"
            strokeWidth="2"
          />
          {/* Roof trim */}
          <rect x="415" y="88" width="348" height="12" rx="4" fill="#AE8DB9" />
          {/* Upper windows */}
          {[446, 502, 558, 614, 670, 718].map((wx) => (
            <rect key={wx} x={wx} y={118} width="28" height="34" rx="4" fill="#8B6E96" opacity="0.78" />
          ))}
          {/* Lower veranda arches */}
          {[430, 526, 622, 704].map((ax, idx) => (
            <path
              key={ax}
              d={`M ${ax} 302 L ${ax} 228 Q ${ax + (idx === 3 ? 22 : 34)} 192 ${ax + (idx === 3 ? 44 : 68)} 228 L ${ax + (idx === 3 ? 44 : 68)} 302 Z`}
              fill="#9779A2"
              opacity="0.6"
            />
          ))}
          {/* Subtle building edge highlight */}
          <line x1="422" y1="164" x2="754" y2="164" stroke="#E8D8EE" strokeWidth="2" opacity="0.6" />
        </g>

        {/* Left Tree */}
        <g>
          {/* Trunk */}
          <path
            d="M 164 295 Q 170 245 168 190 L 194 190 Q 194 245 204 295 Z"
            fill="#8C6D3F"
            stroke="#6F532C"
            strokeWidth="2"
          />
          <path d="M 176 225 L 152 182" stroke="#6F532C" strokeWidth="6" strokeLinecap="round" />
          <path d="M 186 220 L 214 176" stroke="#6F532C" strokeWidth="6" strokeLinecap="round" />
          {/* Gently swaying canopy */}
          <g className="sp-tree-canopy">
            <circle cx="122" cy="148" r="46" fill="#C48F2D" />
            <circle cx="242" cy="150" r="48" fill="#BA8525" />
            <circle cx="152" cy="96" r="48" fill="#CE9B35" />
            <circle cx="212" cy="92" r="50" fill="#C6922B" />
            <circle cx="182" cy="138" r="58" fill="#D5A33E" />
            <circle cx="144" cy="142" r="36" fill="#DFB04C" opacity="0.7" />
            {/* Berry/leaf dot highlights */}
            <circle cx="150" cy="108" r="6" fill="#FDE047" opacity="0.8" />
            <circle cx="164" cy="116" r="5" fill="#FDE047" opacity="0.75" />
            <circle cx="140" cy="122" r="5" fill="#FDE047" opacity="0.75" />
            <circle cx="222" cy="120" r="6" fill="#FDE047" opacity="0.8" />
            <circle cx="236" cy="132" r="5" fill="#FDE047" opacity="0.75" />
            <circle cx="210" cy="134" r="4.5" fill="#FDE047" opacity="0.7" />
          </g>
          {/* Drifting autumn leaves */}
          <ellipse className="sp-leaf-1" cx="155" cy="175" rx="6" ry="3.5" fill="#EAB308" />
          <ellipse className="sp-leaf-2" cx="220" cy="165" rx="5.5" ry="3" fill="#F59E0B" />
        </g>

        {/* Left & Right Bushes */}
        <g>
          <ellipse cx="92" cy="278" rx="48" ry="26" fill="#7FA99B" />
          <ellipse cx="146" cy="272" rx="44" ry="24" fill="#6D9B8D" />
          <ellipse cx="228" cy="274" rx="42" ry="22" fill="#78A596" />
          {[78, 108, 138, 168, 206, 240].map((fx, i) => (
            <circle key={fx} cx={fx} cy={270 + (i % 2) * 8} r="3.5" fill="#FDE68A" />
          ))}
        </g>
        <g>
          <ellipse cx="645" cy="276" rx="52" ry="28" fill="#90AA4B" />
          <ellipse cx="705" cy="284" rx="48" ry="26" fill="#7F993B" />
          <ellipse cx="754" cy="296" rx="40" ry="22" fill="#90AA4B" />
          {[636, 668, 696, 728, 750].map((fx, i) => (
            <circle key={fx} cx={fx} cy={276 + (i % 2) * 9} r="3.2" fill="#FEF08A" />
          ))}
        </g>

        {/* Rolling Playground Grass */}
        <path d="M 0 286 Q 220 246 420 264 Q 630 282 800 308 L 800 470 L 0 470 Z" fill="url(#sp-grass)" />
        {/* Soft grass highlights */}
        <ellipse cx="215" cy="398" rx="145" ry="18" fill="#9AB041" opacity="0.32" />
        <ellipse cx="595" cy="394" rx="135" ry="17" fill="#9AB041" opacity="0.32" />
        <ellipse cx="430" cy="340" rx="165" ry="20" fill="#9AB041" opacity="0.22" />

        {/* ─── RIGHT BENCH + CHESS KIDS ─── */}
        <g>
          {/* Backrest */}
          <rect x="492" y="302" width="218" height="44" rx="6" fill="url(#sp-bench)" stroke="#3B5B8A" strokeWidth="2" />
          <line x1="496" y1="316" x2="706" y2="316" stroke="#3B5B8A" strokeWidth="1.5" opacity="0.6" />
          <line x1="496" y1="331" x2="706" y2="331" stroke="#3B5B8A" strokeWidth="1.5" opacity="0.6" />
          {/* Seat */}
          <polygon points="484,352 708,352 694,368 498,368" fill="#5D87BD" stroke="#3B5B8A" strokeWidth="2" />
          {/* Legs */}
          <line x1="510" y1="368" x2="500" y2="412" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <line x1="684" y1="368" x2="696" y2="412" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <line x1="538" y1="368" x2="544" y2="404" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          <line x1="654" y1="368" x2="648" y2="404" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />

          {/* Chessboard on bench */}
          <g transform="translate(556, 336)">
            <rect x="-4" y="-3" width="76" height="32" rx="3" fill="#475569" stroke="#1E293B" strokeWidth="1.5" transform="skewX(-16)" />
            <g transform="skewX(-16)">
              {Array.from({ length: 4 }, (_, r) =>
                Array.from({ length: 8 }, (_, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 8.5}
                    y={r * 6.5}
                    width={8.5}
                    height={6.5}
                    fill={(r + c) % 2 === 0 ? '#FFFBEB' : '#1E293B'}
                  />
                ))
              )}
              {/* Static chess pieces */}
              <circle cx="12" cy="8" r="2.8" fill="#FFFFFF" stroke="#334155" strokeWidth="0.9" />
              <circle cx="29" cy="14" r="2.8" fill="#FFFFFF" stroke="#334155" strokeWidth="0.9" />
              <circle cx="54" cy="10" r="2.8" fill="#334155" stroke="#0F172A" strokeWidth="0.9" />
              <circle cx="46" cy="20" r="2.8" fill="#334155" stroke="#0F172A" strokeWidth="0.9" />
              {/* Animated moving chess piece */}
              <g className="sp-chess-mv">
                <rect x="20" y="1" width="5" height="9" rx="2" fill="#FDE047" stroke="#A16207" strokeWidth="1" />
                <circle cx="22.5" cy="0" r="2.6" fill="#FDE047" stroke="#A16207" strokeWidth="1" />
              </g>
            </g>
          </g>

          {/* Boy with glasses (left of chessboard) */}
          <g>
            {/* Legs & shoes */}
            <path d="M 526 358 L 522 384" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
            <path d="M 544 358 L 548 378" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="520" cy="390" rx="8" ry="5" fill="#1E293B" />
            <ellipse cx="550" cy="382" rx="8" ry="5" fill="#1E293B" />
            {/* Shorts */}
            <rect x="518" y="344" width="32" height="20" rx="6" fill="#C93B2B" />
            {/* Shirt & tie */}
            <path d="M 518 310 Q 534 304 548 312 L 550 346 L 516 346 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <polygon points="534,312 530,334 535,342 540,334" fill="#C93B2B" />
            {/* Reaching arm */}
            <path d="M 546 320 L 566 336" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
            {/* Head */}
            <circle cx="534" cy="288" r="22" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" />
            <path d="M 512 286 Q 516 260 540 264 Q 558 268 554 288 Q 544 274 522 280 Z" fill="#1F2937" />
            {/* Cute round glasses */}
            <circle cx="532" cy="289" r="6" fill="none" stroke="#334155" strokeWidth="1.6" />
            <circle cx="546" cy="289" r="6" fill="none" stroke="#334155" strokeWidth="1.6" />
            <line x1="538" y1="289" x2="540" y2="289" stroke="#334155" strokeWidth="1.5" />
            <circle cx="533" cy="289" r="1.8" fill="#1F2937" />
            <circle cx="547" cy="289" r="1.8" fill="#1F2937" />
            <path d="M 535 299 Q 540 303 545 298" fill="none" stroke="#7C2D12" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Girl playing chess (right side) */}
          <g>
            {/* Legs & shoes */}
            <path d="M 642 362 L 622 396" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
            <path d="M 656 362 L 642 398" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="620" cy="400" rx="8" ry="5" fill="#1E293B" />
            <ellipse cx="640" cy="402" rx="8" ry="5" fill="#1E293B" />
            {/* Skirt */}
            <path d="M 634 342 L 668 342 L 672 364 L 628 364 Z" fill="#C93B2B" />
            {/* Shirt & tie */}
            <path d="M 636 308 Q 652 304 666 310 L 668 344 L 634 344 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <polygon points="642,312 636,334 640,340 644,334" fill="#C93B2B" />
            {/* Head */}
            <circle cx="642" cy="286" r="21" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" />
            <path d="M 622 284 Q 624 259 652 262 Q 670 266 668 302 L 656 298 Q 656 276 636 276 Z" fill="#1F2937" />
            {/* Red headband */}
            <path d="M 630 272 Q 642 264 655 270" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="634" cy="288" r="2" fill="#1F2937" />
            <path d="M 630 296 Q 635 300 640 296" fill="none" stroke="#7C2D12" strokeWidth="1.6" strokeLinecap="round" />
            {/* Arm resting towards board */}
            <path d="M 642 320 L 620 338" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
          </g>
        </g>

        {/* ─── CENTER: 4 KIDS PLAYING WITH PURPLE BALL ─── */}
        {/* Boy kicking (left-center) */}
        <g>
          {/* Standing leg */}
          <path d="M 284 268 L 278 304" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="276" cy="306" rx="8" ry="5" fill="#1E293B" />
          {/* Animated kicking leg */}
          <g className="sp-kick">
            <path d="M 300 268 L 320 298" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="323" cy="300" rx="8" ry="5" fill="#1E293B" />
          </g>
          {/* Shorts */}
          <rect x="276" y="254" width="32" height="20" rx="6" fill="#C93B2B" />
          {/* Shirt */}
          <path d="M 278 218 L 310 220 L 308 256 L 278 256 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <polygon points="300,222 298,242 302,248 306,242" fill="#C93B2B" />
          {/* Arms */}
          <path d="M 280 228 L 252 246" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
          <path d="M 308 228 L 330 242" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
          {/* Head */}
          <circle cx="298" cy="198" r="22" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" />
          <path d="M 276 196 Q 274 172 296 172 Q 318 172 320 190 Q 302 182 288 188 Z" fill="#1F2937" />
          <circle cx="305" cy="198" r="2" fill="#1F2937" />
          <path d="M 302 206 Q 308 212 314 206" fill="none" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Girl with pigtails waving (back-center) */}
        <g>
          <path d="M 400 242 L 396 278" stroke="#9D6B53" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M 416 242 L 420 278" stroke="#9D6B53" strokeWidth="7.5" strokeLinecap="round" />
          <ellipse cx="395" cy="280" rx="7.5" ry="4.5" fill="#1E293B" />
          <ellipse cx="422" cy="280" rx="7.5" ry="4.5" fill="#1E293B" />
          <path d="M 390 228 L 426 228 L 432 254 L 384 254 Z" fill="#C93B2B" />
          <path d="M 392 198 L 424 198 L 424 230 L 392 230 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <polygon points="408,200 404,218 408,226 412,218" fill="#C93B2B" />
          <path className="sp-wave-l" d="M 392 208 L 368 202" stroke="#9D6B53" strokeWidth="7" strokeLinecap="round" />
          <path className="sp-wave-r" d="M 424 208 L 448 200" stroke="#9D6B53" strokeWidth="7" strokeLinecap="round" />
          {/* Head & pigtails */}
          <circle cx="382" cy="176" r="7" fill="#1F2937" />
          <circle cx="434" cy="176" r="7" fill="#1F2937" />
          <circle cx="387" cy="176" r="3" fill="#EF4444" />
          <circle cx="429" cy="176" r="3" fill="#EF4444" />
          <circle cx="408" cy="178" r="20" fill="#9D6B53" stroke="#7E513B" strokeWidth="1.5" />
          <path d="M 388 176 Q 392 154 408 156 Q 424 154 428 176 Q 416 164 408 168 Q 400 164 388 176 Z" fill="#1F2937" />
          <circle cx="401" cy="178" r="2" fill="#1F2937" />
          <circle cx="415" cy="178" r="2" fill="#1F2937" />
          <path d="M 402 186 Q 408 192 414 186" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Joyful jumping girl (right-center, clear above chess boy) */}
        <g transform="translate(34, -32)">
          <g className="sp-jump">
            <path d="M 548 242 L 538 274" stroke="#E8B896" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M 564 240 L 584 260" stroke="#E8B896" strokeWidth="7.5" strokeLinecap="round" />
            <ellipse cx="536" cy="276" rx="7.5" ry="4.5" fill="#1E293B" />
            <ellipse cx="586" cy="260" rx="7.5" ry="4.5" fill="#1E293B" />
            <path d="M 538 228 L 574 222 L 584 248 L 532 256 Z" fill="#C93B2B" />
            <path d="M 538 198 L 568 194 L 572 228 L 538 232 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <polygon points="554,198 552,216 556,224 560,216" fill="#C93B2B" />
            <path d="M 540 206 L 516 218" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
            <path d="M 568 202 L 594 196" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
            <circle cx="525" cy="176" r="8" fill="#1F2937" />
            <circle cx="576" cy="172" r="8" fill="#1F2937" />
            <circle cx="532" cy="176" r="3" fill="#EF4444" />
            <circle cx="569" cy="172" r="3" fill="#EF4444" />
            <circle cx="550" cy="176" r="20" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" />
            <path d="M 530 176 Q 534 152 552 154 Q 568 154 570 176 Q 558 164 548 168 Z" fill="#1F2937" />
            <circle cx="540" cy="182" r="3" fill="#F472B6" opacity="0.4" />
            <circle cx="560" cy="182" r="3" fill="#F472B6" opacity="0.4" />
            <circle cx="543" cy="176" r="2" fill="#1F2937" />
            <circle cx="556" cy="176" r="2" fill="#1F2937" />
            <path d="M 543 185 Q 550 191 557 184" fill="none" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>

        {/* Animated Purple Ball + Shadow */}
        <ellipse className="sp-ball-sh" cx="356" cy="322" rx="22" ry="6" fill="#4C1D95" />
        <g className="sp-ball">
          <circle cx="356" cy="282" r="24" fill="url(#sp-ball-grad)" stroke="#4C1D95" strokeWidth="1.5" />
          <ellipse cx="348" cy="272" rx="7" ry="4.5" fill="#DDD6FE" opacity="0.6" transform="rotate(-25 348 272)" />
        </g>

        {/* Boy facing back (foreground center-right) */}
        <g>
          <path d="M 442 292 L 434 332" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
          <path d="M 462 292 L 466 332" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="430" cy="336" rx="9" ry="5" fill="#1E293B" />
          <ellipse cx="468" cy="336" rx="9" ry="5" fill="#1E293B" />
          <rect x="434" y="276" width="38" height="24" rx="5" fill="#C93B2B" />
          <path d="M 434 240 L 472 240 L 472 278 L 434 278 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M 436 250 L 414 272" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
          <path d="M 472 248 L 496 258" stroke="#E8B896" strokeWidth="7" strokeLinecap="round" />
          {/* Neck & ears so back of head reads clearly */}
          <rect x="447" y="233" width="12" height="10" rx="4" fill="#E8B896" />
          <circle cx="431" cy="224" r="4.5" fill="#E8B896" />
          <circle cx="473" cy="224" r="4.5" fill="#E8B896" />
          <circle cx="452" cy="222" r="22" fill="#1F2937" />
          <path d="M 442 240 Q 452 234 462 240" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* ─── LEFT BENCH + 2 READING KIDS ─── */}
        <g>
          {/* Backrest */}
          <rect x="92" y="314" width="232" height="50" rx="6" fill="url(#sp-bench)" stroke="#3B5B8A" strokeWidth="2" />
          <line x1="96" y1="330" x2="320" y2="330" stroke="#3B5B8A" strokeWidth="1.5" opacity="0.6" />
          <line x1="96" y1="348" x2="320" y2="348" stroke="#3B5B8A" strokeWidth="1.5" opacity="0.6" />
          {/* Seat */}
          <polygon points="90,372 332,372 318,390 104,390" fill="#5D87BD" stroke="#3B5B8A" strokeWidth="2" />
          {/* Legs */}
          <line x1="118" y1="390" x2="108" y2="430" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <line x1="304" y1="390" x2="314" y2="430" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <line x1="146" y1="390" x2="152" y2="422" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          <line x1="276" y1="390" x2="270" y2="422" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />

          {/* Girl reading pink book */}
          <g>
            <path d="M 152 384 L 166 422" stroke="#D19C76" strokeWidth="8.5" strokeLinecap="round" />
            <path d="M 174 382 L 186 418" stroke="#D19C76" strokeWidth="8.5" strokeLinecap="round" />
            <ellipse cx="168" cy="426" rx="9" ry="5" fill="#1E293B" />
            <ellipse cx="190" cy="422" rx="9" ry="5" fill="#1E293B" />
            {/* Skirt */}
            <path d="M 136 364 L 188 364 L 194 390 L 130 390 Z" fill="#C93B2B" />
            {/* Shirt */}
            <path d="M 140 326 L 178 326 L 184 366 L 136 366 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* Pink open book */}
            <g className="sp-book">
              <path d="M 138 330 Q 156 336 168 326 L 176 356 Q 158 364 142 358 Z" fill="#F472B6" stroke="#BE185D" strokeWidth="1.6" />
              <path d="M 168 326 Q 180 322 194 322 L 198 352 Q 182 354 176 356 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="1.6" />
              <line x1="168" y1="326" x2="176" y2="356" stroke="#9D174D" strokeWidth="1.5" />
            </g>
            {/* Head */}
            <g className="sp-nod-a">
              <circle cx="158" cy="298" r="24" fill="#D19C76" stroke="#B07A54" strokeWidth="1.5" />
              <path d="M 131 304 Q 132 268 159 270 Q 186 270 186 306 L 175 304 Q 174 282 158 282 Q 144 282 142 304 Z" fill="#1F2937" />
              <circle cx="144" cy="278" r="4" fill="#EF4444" />
              <circle cx="148" cy="304" r="3.2" fill="#F472B6" opacity="0.38" />
              <circle cx="170" cy="304" r="3.2" fill="#F472B6" opacity="0.38" />
              <circle cx="153" cy="299" r="2" fill="#1F2937" />
              <circle cx="167" cy="299" r="2" fill="#1F2937" />
              <path d="M 155 309 Q 160 314 166 308" fill="none" stroke="#7C2D12" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </g>

          {/* Boy reading yellow book */}
          <g>
            <path d="M 244 382 L 266 410" stroke="#E8B896" strokeWidth="8.5" strokeLinecap="round" />
            <path d="M 262 380 L 284 406" stroke="#E8B896" strokeWidth="8.5" strokeLinecap="round" />
            <ellipse cx="268" cy="414" rx="9" ry="5" fill="#1E293B" />
            <ellipse cx="288" cy="410" rx="9" ry="5" fill="#1E293B" />
            {/* Shorts */}
            <rect x="228" y="362" width="44" height="22" rx="6" fill="#C93B2B" />
            {/* Shirt & tie */}
            <path d="M 232 322 L 266 322 L 270 364 L 228 364 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <polygon points="246,324 242,344 246,352 250,344" fill="#C93B2B" />
            {/* Yellow open book */}
            <g className="sp-book" style={{ animationDelay: '0.6s' }}>
              <path d="M 250 322 L 278 314 L 286 346 L 258 354 Z" fill="#FACC15" stroke="#A16207" strokeWidth="1.6" />
              <line x1="264" y1="318" x2="272" y2="350" stroke="#CA8A04" strokeWidth="1.5" />
            </g>
            {/* Head */}
            <g className="sp-nod-b">
              <circle cx="245" cy="296" r="23" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" />
              <path d="M 222 294 Q 222 266 246 268 Q 270 270 268 292 Q 252 278 232 284 Z" fill="#1F2937" />
              <circle cx="244" cy="296" r="2" fill="#1F2937" />
              <circle cx="258" cy="296" r="2" fill="#1F2937" />
              <path d="M 246 306 Q 252 311 258 305" fill="none" stroke="#7C2D12" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {/* Foreground tiny flowers */}
        {[
          [56, 424, '#FEF08A'],
          [388, 434, '#FFFFFF'],
          [424, 418, '#FDE047'],
          [736, 432, '#FFFFFF'],
          [758, 416, '#FEF08A'],
        ].map(([x, y, c], i) => (
          <g key={i}>
            <circle cx={Number(x)} cy={Number(y)} r="4" fill={String(c)} />
            <circle cx={Number(x)} cy={Number(y)} r="1.6" fill="#F59E0B" />
          </g>
        ))}
      </svg>
    </div>
  );
};
