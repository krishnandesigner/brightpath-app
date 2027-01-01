import React from 'react';

const EXAM_SCENE_STYLES = `
  @keyframes ex-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes ex-bob-sm { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3.5px); } }
  @keyframes ex-sparkle { 0%, 100% { transform: scale(0.85) rotate(0deg); opacity: 0.55; } 50% { transform: scale(1.2) rotate(18deg); opacity: 1; } }
  @keyframes ex-float-paper { 0%, 100% { transform: translate(0, 0) rotate(-6deg); } 50% { transform: translate(18px, 14px) rotate(6deg); } }
  @keyframes ex-shock { 0%, 100% { transform: scale(1) rotate(0deg); } 25% { transform: scale(1.06) rotate(-3deg); } 75% { transform: scale(1.06) rotate(3deg); } }
  @keyframes ex-sweat { 0% { transform: translateY(0); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateY(20px); opacity: 0; } }
  @keyframes ex-tear { 0% { transform: translateY(0) scale(0.9); opacity: 0; } 20% { opacity: 0.95; } 100% { transform: translateY(28px) scale(0.7); opacity: 0; } }
  @keyframes ex-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes ex-spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes ex-sway { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
  @keyframes ex-toss { 0%, 100% { transform: translateX(0) rotate(0deg); } 30% { transform: translateX(-5px) rotate(-2deg); } 70% { transform: translateX(5px) rotate(2deg); } }
  @keyframes ex-curtain { 0%, 100% { transform: skewX(0deg); } 50% { transform: skewX(5deg); } }
  @keyframes ex-heart { 0% { transform: translateY(0) scale(0.75); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateY(-44px) scale(1.18); opacity: 0; } }
  @keyframes ex-hand-wave { 0%, 100% { transform: rotate(-10deg); } 50% { transform: rotate(16deg); } }
  @keyframes ex-clock-hand { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes ex-blink-pulse { 0%, 100% { opacity: 0.7; transform: scale(1); } 50% { opacity: 1; transform: scale(1.08); } }
  @keyframes ex-kick-bump { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-8px); } 65% { transform: translateY(-2px); } }

  .ex-bob { animation: ex-bob 2.4s ease-in-out infinite; }
  .ex-bob-sm { animation: ex-bob-sm 2.2s ease-in-out infinite; }
  .ex-sparkle { transform-box: fill-box; transform-origin: center; animation: ex-sparkle 2s ease-in-out infinite; }
  .ex-float-paper { animation: ex-float-paper 2.6s ease-in-out infinite; }
  .ex-shock { transform-box: fill-box; transform-origin: center; animation: ex-shock 1.1s ease-in-out infinite; }
  .ex-sweat { animation: ex-sweat 1.8s ease-in infinite; }
  .ex-tear { animation: ex-tear 1.6s ease-in infinite; }
  .ex-spin { transform-box: fill-box; transform-origin: center; animation: ex-spin 4s linear infinite; }
  .ex-spin-slow { transform-box: fill-box; transform-origin: center; animation: ex-spin-slow 18s linear infinite; }
  .ex-sway { transform-box: fill-box; transform-origin: bottom center; animation: ex-sway 2.8s ease-in-out infinite; }
  .ex-toss { transform-box: fill-box; transform-origin: center; animation: ex-toss 1.8s ease-in-out infinite; }
  .ex-curtain { transform-box: fill-box; transform-origin: top center; animation: ex-curtain 4s ease-in-out infinite; }
  .ex-heart { transform-box: fill-box; transform-origin: center; animation: ex-heart 2.6s ease-out infinite; }
  .ex-wave { transform-box: fill-box; transform-origin: 0% 80%; animation: ex-hand-wave 1.5s ease-in-out infinite; }
  .ex-clock { transform-box: fill-box; transform-origin: bottom center; animation: ex-clock-hand 12s linear infinite; }
  .ex-pulse { transform-box: fill-box; transform-origin: center; animation: ex-blink-pulse 2s ease-in-out infinite; }
  .ex-kick-bump { animation: ex-kick-bump 1.4s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .ex-bob, .ex-bob-sm, .ex-sparkle, .ex-float-paper, .ex-shock, .ex-sweat,
    .ex-tear, .ex-spin, .ex-spin-slow, .ex-sway, .ex-toss, .ex-curtain,
    .ex-heart, .ex-wave, .ex-clock, .ex-pulse, .ex-kick-bump {
      animation: none !important;
    }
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

/* ── Shared reusable storybook building blocks ──────────────────────── */

function ClassroomBg({ showClock = true, boardText = 'EXAM DAY' }: { showClock?: boolean; boardText?: string }) {
  return (
    <g>
      <rect width="720" height="390" fill="#FDF8EE" />
      <rect y="290" width="720" height="100" fill="#EFE2C6" />
      <line x1="0" y1="290" x2="720" y2="290" stroke="#D9C5A0" strokeWidth="3" />
      {/* Sunlit window */}
      <g transform="translate(52, 46)">
        <rect width="120" height="142" rx="10" fill="#BAE6FD" stroke="#94A3B8" strokeWidth="5" />
        <line x1="60" y1="0" x2="60" y2="142" stroke="#FFFFFF" strokeWidth="5" />
        <line x1="0" y1="71" x2="120" y2="71" stroke="#FFFFFF" strokeWidth="5" />
        <polygon points="0,0 50,0 0,78" fill="#FFFFFF" opacity="0.3" />
        <rect x="-8" y="138" width="136" height="12" rx="4" fill="#B5895C" />
      </g>
      {/* Chalkboard */}
      <g transform="translate(226, 48)">
        <rect width="330" height="142" rx="10" fill="#2F6F55" stroke="#9B6B3F" strokeWidth="9" />
        <text
          x="165"
          y="78"
          textAnchor="middle"
          fontSize="26"
          fontWeight="800"
          fill="#F8FAFC"
          opacity="0.92"
          fontFamily="Nunito, system-ui, sans-serif"
          letterSpacing="2"
        >
          {boardText}
        </text>
        <line x1="70" y1="100" x2="260" y2="100" stroke="#A7F3D0" strokeWidth="2.5" opacity="0.55" strokeLinecap="round" />
        {/* Chalk tray */}
        <rect x="28" y="136" width="274" height="10" rx="3" fill="#B5895C" />
        <rect x="190" y="130" width="24" height="6" rx="2" fill="#FFFFFF" />
      </g>
      {/* Wall Clock */}
      {showClock && (
        <g transform="translate(632, 92)">
          <circle r="32" fill="#FFFFFF" stroke="#64748B" strokeWidth="4" />
          <circle r="27" fill="none" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="2 12" />
          <line x1="0" y1="0" x2="0" y2="-16" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <line className="ex-clock" x1="0" y1="0" x2="0" y2="-22" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
          <circle r="3.5" fill="#1E293B" />
        </g>
      )}
    </g>
  );
}

function BedroomBg({ mode = 'night' }: { mode?: 'night' | 'morning' | 'holiday' }) {
  const wall = mode === 'night' ? '#EDE7F6' : mode === 'morning' ? '#FFF6E8' : '#FFFBEB';
  const sky = mode === 'night' ? '#312E81' : '#7DD3FC';
  const curtain = mode === 'holiday' ? '#FDBA74' : mode === 'morning' ? '#93C5FD' : '#A78BFA';
  return (
    <g>
      <rect width="720" height="390" fill={wall} />
      <rect y="294" width="720" height="96" fill="#E8D5BC" />
      <line x1="0" y1="294" x2="720" y2="294" stroke="#C9AE8A" strokeWidth="3" />
      {/* Window */}
      <g transform="translate(476, 40)">
        <rect width="164" height="162" rx="12" fill={sky} stroke="#9B6B3F" strokeWidth="7" />
        {mode === 'night' ? (
          <>
            <circle cx="118" cy="46" r="20" fill="#FEF08A" />
            <circle cx="126" cy="40" r="17" fill="#312E81" />
            <circle className="ex-sparkle" cx="42" cy="36" r="3" fill="#FEF9C3" />
            <circle className="ex-sparkle" cx="68" cy="78" r="2.5" fill="#FEF9C3" style={{ animationDelay: '0.6s' }} />
          </>
        ) : (
          <>
            <circle cx="116" cy="52" r="24" fill="#FDE047" />
            <g className="ex-spin-slow" transform="translate(116, 52)" stroke="#FACC15" strokeWidth="3" strokeLinecap="round">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line key={deg} x1="30" y1="0" x2="40" y2="0" transform={`rotate(${deg})`} />
              ))}
            </g>
            <ellipse cx="46" cy="44" rx="22" ry="11" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="62" cy="38" rx="14" ry="11" fill="#FFFFFF" opacity="0.9" />
          </>
        )}
        <line x1="82" y1="0" x2="82" y2="162" stroke="#FFFFFF" strokeWidth="5" />
        <line x1="0" y1="84" x2="164" y2="84" stroke="#FFFFFF" strokeWidth="5" />
        {/* Fluttering curtains */}
        <path className="ex-curtain" d="M -6 -2 L 38 -2 Q 26 84 18 168 L -10 168 Z" fill={curtain} opacity="0.92" />
        <path className="ex-curtain" d="M 170 -2 L 126 -2 Q 138 84 146 168 L 174 168 Z" fill={curtain} opacity="0.92" style={{ animationDelay: '0.5s' }} />
        <rect x="-12" y="158" width="188" height="12" rx="4" fill="#B5895C" />
      </g>
      {/* Cute framed wall picture */}
      <g transform="translate(70, 66)">
        <rect width="84" height="66" rx="8" fill="#FFFFFF" stroke="#C08457" strokeWidth="5" />
        <rect x="8" y="8" width="68" height="50" rx="3" fill="#DCFCE7" />
        <circle cx="56" cy="22" r="8" fill="#FACC15" />
        <path d="M 8 58 L 28 36 L 44 48 L 58 34 L 76 58 Z" fill="#4ADE80" />
      </g>
    </g>
  );
}

function RaghuFace({
  mood = 'happy',
  cx = 0,
  cy = 0,
  scale = 1,
}: {
  mood?: 'happy' | 'shock' | 'worried' | 'cry' | 'confused' | 'sleep';
  cx?: number;
  cy?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <circle cx="-32" cy="4" r="7" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" />
      <circle cx="32" cy="4" r="7" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" />
      <circle cx="0" cy="0" r="32" fill="#E8B896" stroke="#C99776" strokeWidth="2" />
      {/* Raghu's signature spiky friendly hair */}
      <path
        d="M -32 -4 Q -36 -38 0 -38 Q 36 -38 33 -4 Q 20 -20 6 -16 Q -6 -26 -18 -14 Q -28 -18 -32 -4 Z"
        fill="#1F2937"
      />
      {/* Cheeks */}
      {(mood === 'happy' || mood === 'cry') && (
        <>
          <circle cx="-16" cy="10" r="4.5" fill="#F472B6" opacity="0.35" />
          <circle cx="16" cy="10" r="4.5" fill="#F472B6" opacity="0.35" />
        </>
      )}
      {/* Eyes */}
      {mood === 'sleep' ? (
        <>
          <path d="M -16 2 Q -10 8 -4 2" fill="none" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
          <path d="M 4 2 Q 10 8 16 2" fill="none" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : mood === 'shock' ? (
        <>
          <circle cx="-11" cy="0" r="6" fill="#FFFFFF" stroke="#1F2937" strokeWidth="2" />
          <circle cx="11" cy="0" r="6" fill="#FFFFFF" stroke="#1F2937" strokeWidth="2" />
          <circle cx="-11" cy="0" r="2.5" fill="#1F2937" />
          <circle cx="11" cy="0" r="2.5" fill="#1F2937" />
          <path d="M -18 -12 L -5 -9" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 5 -9 L 18 -12" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : mood === 'cry' ? (
        <>
          <path d="M -16 -2 L -6 3" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
          <path d="M 6 3 L 16 -2" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
          <path className="ex-tear" d="M -12 8 Q -16 14 -12 18 Q -8 14 -12 8 Z" fill="#38BDF8" />
          <path className="ex-tear" d="M 12 8 Q 8 14 12 18 Q 16 14 12 8 Z" fill="#38BDF8" style={{ animationDelay: '0.6s' }} />
        </>
      ) : (
        <>
          <circle cx="-11" cy="0" r="3.4" fill="#1F2937" />
          <circle cx="11" cy="0" r="3.4" fill="#1F2937" />
          <circle cx="-10" cy="-1.5" r="1.2" fill="#FFFFFF" />
          <circle cx="12" cy="-1.5" r="1.2" fill="#FFFFFF" />
          {(mood === 'worried' || mood === 'confused') && (
            <>
              <path d="M -18 -9 L -5 -12" stroke="#1F2937" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 5 -12 L 18 -9" stroke="#1F2937" strokeWidth="2.2" strokeLinecap="round" />
            </>
          )}
        </>
      )}
      {/* Mouth */}
      {mood === 'happy' && (
        <path d="M -12 12 Q 0 24 12 12" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
      )}
      {mood === 'shock' && <ellipse cx="0" cy="17" rx="7" ry="9" fill="#991B1B" stroke="#7C2D12" strokeWidth="2" />}
      {mood === 'worried' && (
        <path d="M -10 18 Q 0 11 10 18" fill="none" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
      )}
      {mood === 'cry' && (
        <path d="M -11 20 Q 0 10 11 20" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
      )}
      {mood === 'confused' && (
        <path d="M -10 16 Q -4 12 0 16 Q 4 20 10 15" fill="none" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === 'sleep' && <ellipse cx="0" cy="15" rx="5" ry="4" fill="#991B1B" opacity="0.7" />}
    </g>
  );
}

function TeacherFigure({ x, y, scale = 1, kind = true }: { x: number; y: number; scale?: number; kind?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Saree body */}
      <path d="M -36 104 L -26 24 L 26 24 L 38 104 Z" fill="#0F766E" stroke="#115E59" strokeWidth="2" />
      <path d="M -26 24 L 24 24 L 36 104 L -4 104 Z" fill="#14B8A6" />
      <path d="M -24 24 Q 6 66 36 86" fill="none" stroke="#FDE68A" strokeWidth="5" opacity="0.8" />
      {/* Neck */}
      <rect x="-8" y="8" width="16" height="18" rx="6" fill="#D9A37E" />
      {/* Hair bun */}
      <circle cx="0" cy="-26" r="14" fill="#1F2937" />
      {/* Head */}
      <circle cx="0" cy="-16" r="28" fill="#D9A37E" stroke="#B9825E" strokeWidth="1.8" />
      <path d="M -28 -18 Q -28 -46 0 -46 Q 28 -46 28 -18 Q 16 -32 0 -28 Q -16 -32 -28 -18 Z" fill="#1F2937" />
      {/* Bindi */}
      <circle cx="0" cy="-25" r="2.2" fill="#DC2626" />
      {/* Glasses */}
      <circle cx="-10" cy="-15" r="7" fill="#FFFFFF" fillOpacity="0.3" stroke="#334155" strokeWidth="2" />
      <circle cx="10" cy="-15" r="7" fill="#FFFFFF" fillOpacity="0.3" stroke="#334155" strokeWidth="2" />
      <line x1="-3" y1="-15" x2="3" y2="-15" stroke="#334155" strokeWidth="2" />
      <circle cx="-10" cy="-15" r="2.2" fill="#1F2937" />
      <circle cx="10" cy="-15" r="2.2" fill="#1F2937" />
      {/* Smile */}
      <path
        d={kind ? 'M -9 -2 Q 0 6 9 -2' : 'M -8 0 Q 0 -4 8 0'}
        fill="none"
        stroke="#7C2D12"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  );
}

function MotherFigure({ x, y, scale = 1, hug = false }: { x: number; y: number; scale?: number; hug?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M -38 118 L -28 24 L 28 24 L 40 118 Z" fill="#E11D48" stroke="#9F1239" strokeWidth="2" />
      <path d="M -26 24 L 24 24 L 36 118 L -6 118 Z" fill="#FB7185" />
      <path d="M -24 26 L 28 84" stroke="#FEF08A" strokeWidth="5" opacity="0.7" />
      <rect x="-8" y="8" width="16" height="18" rx="6" fill="#E0AB86" />
      <circle cx="18" cy="-22" r="14" fill="#1F2937" />
      <circle cx="0" cy="-16" r="28" fill="#E0AB86" stroke="#C08862" strokeWidth="1.8" />
      <path d="M -28 -16 Q -28 -48 2 -46 Q 28 -46 28 -18 Q 10 -34 -6 -28 Q -18 -26 -28 -16 Z" fill="#1F2937" />
      <circle cx="0" cy="-25" r="2.4" fill="#BE123C" />
      <circle cx="-10" cy="-16" r="2.6" fill="#1F2937" />
      <circle cx="10" cy="-16" r="2.6" fill="#1F2937" />
      <path d={hug ? 'M -11 -4 Q 0 8 11 -4' : 'M -9 -3 Q 0 5 9 -3'} fill="none" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-16" cy="-8" r="4" fill="#F43F5E" opacity="0.28" />
      <circle cx="16" cy="-8" r="4" fill="#F43F5E" opacity="0.28" />
    </g>
  );
}

function SchoolDesk({ x, y, w = 220 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height="16" rx="5" fill="#C28E5C" stroke="#8C5F34" strokeWidth="2" />
      <rect x="14" y="16" width={w - 28} height="86" fill="#A67446" stroke="#8C5F34" strokeWidth="2" />
      <rect x="26" y="30" width={w - 52} height="22" rx="4" fill="#8C5F34" opacity="0.4" />
    </g>
  );
}

function StarSparkle({ x, y, size = 12, color = '#FACC15', delay = '0s' }: { x: number; y: number; size?: number; color?: string; delay?: string }) {
  return (
    <path
      className="ex-sparkle"
      style={{ animationDelay: delay }}
      d={`M ${x} ${y - size} L ${x + size * 0.28} ${y - size * 0.28} L ${x + size} ${y} L ${x + size * 0.28} ${y + size * 0.28} L ${x} ${y + size} L ${x - size * 0.28} ${y + size * 0.28} L ${x - size} ${y} L ${x - size * 0.28} ${y - size * 0.28} Z`}
      fill={color}
    />
  );
}

function SceneFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative overflow-clip rounded-2xl bg-[#FFFDF7] shadow-sm ring-1 ring-[#EFE6CE]">
      <style>{EXAM_SCENE_STYLES}</style>
      <svg
        viewBox="0 0 720 390"
        className="block h-auto w-full select-none"
        role="img"
        aria-label={label}
      >
        {children}
      </svg>
    </div>
  );
}

/* ── Individual 12 Animated Scenes ───────────────────────────────────── */

export const ExamStoryScene: React.FC<{ imageUrl: string; alt: string }> = ({ imageUrl, alt }) => {
  switch (imageUrl) {
    /* 1. Raghu smiling happily before his English exam */
    case '/images/t1-ch1-p2-1.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="ENGLISH" showClock={false} />
          {/* Raghu excited */}
          <g className="ex-bob-sm">
            <path d="M 314 252 L 406 252 L 414 330 L 306 330 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="360,254 348,298 360,316 372,298" fill="#DC2626" />
            <RaghuFace mood="happy" cx={360} cy={222} scale={1.15} />
          </g>
          {/* Desk & pencil */}
          <SchoolDesk x={225} y={304} w={270} />
          <rect x="290" y="294" width="64" height="10" rx="3" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
          <path d="M 354 294 L 368 299 L 354 304 Z" fill="#FDE68A" />
          {/* Thought bubble: clear of board & edge */}
          <g className="ex-bob">
            <circle cx="446" cy="186" r="7" fill="#FFFFFF" stroke="#7C5CFC" strokeWidth="2" />
            <circle cx="476" cy="164" r="10" fill="#FFFFFF" stroke="#7C5CFC" strokeWidth="2" />
            <ellipse cx="604" cy="116" rx="84" ry="48" fill="#FFFFFF" stroke="#7C5CFC" strokeWidth="3" />
            <text x="604" y="109" textAnchor="middle" fontSize="20" fontWeight="900" fill="#5B21B6" fontFamily="Nunito, system-ui, sans-serif">
              ABC
            </text>
            <text x="604" y="133" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#059669" fontFamily="Nunito, system-ui, sans-serif">
              My Favourite!
            </text>
          </g>
          <StarSparkle x={268} y={168} size={14} color="#FACC15" />
          <StarSparkle x={442} y={248} size={11} color="#A78BFA" delay="0.6s" />
          <StarSparkle x={244} y={246} size={10} color="#34D399" delay="1.1s" />
        </SceneFrame>
      );

    /* 2. Teacher distributing question papers */
    case '/images/t1-ch1-p2-2.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="BEST OF LUCK!" />
          {/* Teacher walking with stack of papers */}
          <g className="ex-bob-sm">
            <TeacherFigure x={228} y={208} scale={1.12} kind />
            {/* Stack of question papers */}
            <g transform="translate(262, 240)">
              <rect x="0" y="0" width="54" height="36" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
              <line x1="8" y1="10" x2="44" y2="10" stroke="#64748B" strokeWidth="2" />
              <line x1="8" y1="18" x2="40" y2="18" stroke="#94A3B8" strokeWidth="2" />
              <line x1="8" y1="26" x2="34" y2="26" stroke="#94A3B8" strokeWidth="2" />
            </g>
          </g>
          {/* Floating paper gliding toward Raghu's desk */}
          <g className="ex-float-paper">
            <rect x="356" y="216" width="50" height="34" rx="4" fill="#FFFFFF" stroke="#7C5CFC" strokeWidth="2.5" />
            <line x1="364" y1="226" x2="396" y2="226" stroke="#7C5CFC" strokeWidth="2" />
            <line x1="364" y1="234" x2="392" y2="234" stroke="#CBD5E1" strokeWidth="2" />
          </g>
          {/* Raghu eagerly waiting */}
          <g>
            <path d="M 476 264 L 552 264 L 558 332 L 470 332 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="514,266 504,302 514,316 524,302" fill="#DC2626" />
            <RaghuFace mood="happy" cx={514} cy={236} scale={1.02} />
          </g>
          <SchoolDesk x={424} y={306} w={180} />
          <StarSparkle x={410} y={180} size={11} color="#FACC15" />
        </SceneFrame>
      );

    /* 3. Raghu shocked holding the Maths question paper */
    case '/images/t1-ch1-p2-3.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="4 + 6 = ?" />
          {/* Shock bursts around head */}
          <g className="ex-shock" stroke="#EF4444" strokeWidth="4" strokeLinecap="round">
            <line x1="252" y1="138" x2="274" y2="156" />
            <line x1="238" y1="184" x2="262" y2="188" />
            <line x1="468" y1="138" x2="446" y2="156" />
            <line x1="482" y1="184" x2="458" y2="188" />
          </g>
          {/* Raghu shocked */}
          <g className="ex-shock">
            <path d="M 314 252 L 406 252 L 414 330 L 306 330 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="360,254 348,298 360,316 372,298" fill="#DC2626" />
            <RaghuFace mood="shock" cx={360} cy={214} scale={1.2} />
            <path className="ex-sweat" d="M 404 186 Q 412 198 404 206 Q 396 198 404 186 Z" fill="#38BDF8" />
          </g>
          {/* Big Maths Paper held up */}
          <g transform="translate(290, 276) rotate(-4)">
            <rect width="140" height="92" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
            <text x="70" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill="#DC2626" fontFamily="Nunito, system-ui, sans-serif">
              MATHS PAPER
            </text>
            <text x="70" y="54" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B" fontFamily="Nunito, system-ui, sans-serif">
              4 spoons + 6 plates
            </text>
            <text x="70" y="76" textAnchor="middle" fontSize="16" fontWeight="900" fill="#2563EB" fontFamily="Nunito, system-ui, sans-serif">
              = HOW MANY ?
            </text>
          </g>
          {/* Big floating ! */}
          <text className="ex-pulse" x="524" y="182" fontSize="68" fontWeight="900" fill="#EF4444" fontFamily="Nunito, system-ui, sans-serif">
            !
          </text>
        </SceneFrame>
      );

    /* 4. Whole class looking at Raghu as Teacher speaks */
    case '/images/t1-ch1-p3-1.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="MATHS EXAM" />
          <g className="ex-bob-sm">
            <TeacherFigure x={198} y={208} scale={1.1} kind />
          </g>
          {/* Raised arm speaking gently */}
          <path className="ex-wave" d="M 226 244 L 272 222" stroke="#D9A37E" strokeWidth="10" strokeLinecap="round" />
          {/* Surprised classmates with ? */}
          {[
            [408, 240, '#9D6B53'],
            [594, 240, '#E8B896'],
          ].map(([cx, cy, skin], idx) => (
            <g key={idx}>
              <path d={`M ${Number(cx) - 26} 274 L ${Number(cx) + 26} 274 L ${Number(cx) + 32} 330 L ${Number(cx) - 32} 330 Z`} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <circle cx={Number(cx)} cy={Number(cy)} r="24" fill={String(skin)} stroke="#94A3B8" strokeWidth="1.5" />
              <path d={`M ${Number(cx) - 24} ${Number(cy) - 4} Q ${Number(cx)} ${Number(cy) - 34} ${Number(cx) + 24} ${Number(cy) - 4} Z`} fill="#1F2937" />
              <circle cx={Number(cx) - 8} cy={Number(cy) + 2} r="2.5" fill="#1F2937" />
              <circle cx={Number(cx) + 8} cy={Number(cy) + 2} r="2.5" fill="#1F2937" />
              <text
                className="ex-bob"
                style={{ animationDelay: `${idx * 0.4}s` }}
                x={Number(cx)}
                y={Number(cy) - 38}
                textAnchor="middle"
                fontSize="26"
                fontWeight="900"
                fill="#7C5CFC"
                fontFamily="Nunito, system-ui, sans-serif"
              >
                ?
              </text>
            </g>
          ))}
          {/* Raghu standing holding paper */}
          <g>
            <path d="M 468 258 L 538 258 L 542 332 L 462 332 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="503,260 494,296 503,310 512,296" fill="#DC2626" />
            <RaghuFace mood="worried" cx={503} cy={224} scale={1.06} />
          </g>
          <SchoolDesk x={360} y={310} w={290} />
        </SceneFrame>
      );

    /* 5. Teacher speaking kindly to worried Raghu */
    case '/images/t1-ch1-p3-2.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="" />
          <g className="ex-bob-sm">
            <TeacherFigure x={232} y={208} scale={1.15} kind />
          </g>
          {/* Speech bubble from Teacher — centered cleanly inside chalkboard */}
          <g className="ex-pulse">
            <rect x="284" y="88" width="214" height="62" rx="28" fill="#ECFDF5" stroke="#10B981" strokeWidth="3.5" />
            <text x="391" y="126" textAnchor="middle" fontSize="19" fontWeight="900" fill="#065F46" fontFamily="Nunito, system-ui, sans-serif">
              Today is Maths!
            </text>
          </g>
          {/* Raghu denying */}
          <g className="ex-toss">
            <path d="M 474 258 L 552 258 L 558 332 L 468 332 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="513,260 503,298 513,312 523,298" fill="#DC2626" />
            <RaghuFace mood="shock" cx={513} cy={224} scale={1.1} />
          </g>
          <SchoolDesk x={410} y={310} w={210} />
          <text className="ex-bob" x="608" y="204" fontSize="24" fontWeight="900" fill="#DC2626" fontFamily="Nunito, system-ui, sans-serif">
            No!
          </text>
        </SceneFrame>
      );

    /* 6. Raghu talking about checking the datesheet */
    case '/images/t1-ch1-p3-3.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="" />
          {/* Animated Calendar / Datesheet card (outer translate, inner bob!) */}
          <g transform="translate(298, 66)">
            <g className="ex-bob">
              <rect width="186" height="114" rx="14" fill="#FFFFFF" stroke="#7C5CFC" strokeWidth="4" />
              <rect width="186" height="32" rx="10" fill="#7C5CFC" />
              <text x="93" y="22" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF" fontFamily="Nunito, system-ui, sans-serif">
                DATESHEET
              </text>
              <text x="93" y="62" textAnchor="middle" fontSize="16" fontWeight="900" fill="#DC2626" fontFamily="Nunito, system-ui, sans-serif">
                Today: MATHS
              </text>
              <text x="93" y="90" textAnchor="middle" fontSize="15" fontWeight="800" fill="#059669" fontFamily="Nunito, system-ui, sans-serif">
                Tomorrow: ENGLISH
              </text>
            </g>
          </g>
          <g>
            <TeacherFigure x={166} y={222} scale={1.0} kind />
          </g>
          <g>
            <path d="M 498 258 L 570 258 L 576 332 L 492 332 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="534,260 524,296 534,310 544,296" fill="#DC2626" />
            <RaghuFace mood="worried" cx={534} cy={224} scale={1.08} />
          </g>
          <SchoolDesk x={436} y={310} w={200} />
        </SceneFrame>
      );

    /* 7. Raghu in tears while teacher & classmates care */
    case '/images/t1-ch1-p3-4.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="DON’T WORRY" />
          {/* Raghu crying softly */}
          <g>
            <path d="M 314 256 L 406 256 L 414 330 L 306 330 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="360,258 348,298 360,316 372,298" fill="#DC2626" />
            <RaghuFace mood="cry" cx={360} cy={220} scale={1.18} />
          </g>
          <SchoolDesk x={218} y={306} w={284} />
          {/* Gentle teacher on left */}
          <TeacherFigure x={144} y={224} scale={0.98} kind />
          {/* Caring classmate offering comfort */}
          <g transform="translate(572, 248)">
            <path d="M -28 30 L 28 30 L 34 92 L -34 92 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
            <polygon points="0,32 -8,64 0,76 8,64" fill="#DC2626" />
            <circle cx="0" cy="0" r="26" fill="#9D6B53" stroke="#7E513B" strokeWidth="1.6" />
            <path d="M -26 -2 Q -22 -30 0 -30 Q 22 -30 26 -2 Q 14 -16 0 -12 Q -14 -16 -26 -2 Z" fill="#1F2937" />
            <circle cx="-9" cy="2" r="2.4" fill="#1F2937" />
            <circle cx="9" cy="2" r="2.4" fill="#1F2937" />
            <path d="M -7 12 Q 0 17 7 12" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Floating gentle heart */}
          <path className="ex-heart" d="M 480 202 C 470 186 452 194 460 212 L 480 232 L 500 212 C 508 194 490 186 480 202 Z" fill="#F43F5E" />
        </SceneFrame>
      );

    /* 8. Raghu totally confused with swirling thoughts */
    case '/images/t1-ch1-p3-5.jpg':
      return (
        <SceneFrame label={alt}>
          <ClassroomBg boardText="" />
          {/* Spinning confusion swirl (outer translate, inner spin!) */}
          <g transform="translate(390, 108)">
            <g className="ex-spin" fill="none" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round">
              <path d="M 0 0 m -26 0 a 26 26 0 1 1 52 0 a 18 18 0 1 1 -36 0 a 10 10 0 1 1 20 0" />
            </g>
          </g>
          <g className="ex-bob">
            <rect x="242" y="132" width="102" height="32" rx="16" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2.5" />
            <text x="293" y="154" textAnchor="middle" fontSize="15" fontWeight="900" fill="#B91C1C" fontFamily="Nunito, system-ui, sans-serif">
              Maths?!
            </text>
          </g>
          <g className="ex-bob" style={{ animationDelay: '0.5s' }}>
            <rect x="434" y="132" width="110" height="32" rx="16" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2.5" />
            <text x="489" y="154" textAnchor="middle" fontSize="15" fontWeight="900" fill="#1D4ED8" fontFamily="Nunito, system-ui, sans-serif">
              English?!
            </text>
          </g>
          <g className="ex-toss">
            <path d="M 314 256 L 406 256 L 414 330 L 306 330 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="360,258 348,298 360,316 372,298" fill="#DC2626" />
            <RaghuFace mood="confused" cx={360} cy={222} scale={1.18} />
            {/* Hands holding head */}
            <ellipse cx="316" cy="222" rx="11" ry="16" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" transform="rotate(-18 316 222)" />
            <ellipse cx="404" cy="222" rx="11" ry="16" fill="#E8B896" stroke="#C99776" strokeWidth="1.5" transform="rotate(18 404 222)" />
          </g>
          <SchoolDesk x={225} y={306} w={270} />
        </SceneFrame>
      );

    /* 9. Raghu tossing & muttering in bed while dreaming */
    case '/images/t1-ch1-p4-1.jpg':
      return (
        <SceneFrame label={alt}>
          <BedroomBg mode="night" />
          {/* Dream Cloud */}
          <g className="ex-bob">
            <ellipse cx="318" cy="108" rx="124" ry="50" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="3.5" strokeDasharray="8 6" />
            <text x="318" y="102" textAnchor="middle" fontSize="18" fontWeight="900" fill="#6D28D9" fontFamily="Nunito, system-ui, sans-serif">
              ENGLISH . . . MATHS !
            </text>
            <text x="318" y="128" textAnchor="middle" fontSize="14" fontWeight="800" fill="#64748B" fontFamily="Nunito, system-ui, sans-serif">
              Oh no, what a dream!
            </text>
          </g>
          {/* Wooden Bed */}
          <g transform="translate(88, 224)">
            <rect x="0" y="-26" width="26" height="148" rx="8" fill="#8C5F34" />
            <rect x="448" y="28" width="22" height="94" rx="6" fill="#8C5F34" />
            <rect x="20" y="72" width="430" height="36" rx="8" fill="#A67446" />
            {/* Pillow */}
            <rect x="34" y="20" width="96" height="44" rx="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Raghu sleeping / tossing */}
            <g className="ex-toss">
              <RaghuFace mood="sleep" cx={96} cy={34} scale={0.96} />
            </g>
            {/* Patchwork kicking blanket */}
            <g className="ex-kick-bump">
              <path d="M 122 50 Q 260 12 436 58 L 436 86 L 122 86 Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5" />
              <path d="M 196 36 L 196 86 M 278 30 L 278 86 M 360 40 L 360 86" stroke="#93C5FD" strokeWidth="3" />
            </g>
          </g>
        </SceneFrame>
      );

    /* 10. Mother waking Raghu up from the bad dream */
    case '/images/t1-ch1-p4-2.jpg':
      return (
        <SceneFrame label={alt}>
          <BedroomBg mode="morning" />
          {/* Bed */}
          <g transform="translate(150, 232)">
            <rect x="0" y="-26" width="24" height="140" rx="8" fill="#8C5F34" />
            <rect x="430" y="28" width="20" height="86" rx="6" fill="#8C5F34" />
            <rect x="20" y="70" width="412" height="34" rx="8" fill="#A67446" />
            <rect x="32" y="18" width="92" height="42" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            <RaghuFace mood="shock" cx={96} cy={32} scale={0.94} />
            <path d="M 126 48 Q 250 18 418 56 L 418 82 L 126 82 Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5" />
          </g>
          {/* Mother gently waking him */}
          <g className="ex-bob-sm">
            <MotherFigure x={122} y={206} scale={1.08} />
            <path className="ex-wave" d="M 152 246 L 210 258" stroke="#E0AB86" strokeWidth="10" strokeLinecap="round" />
          </g>
          <g className="ex-pulse">
            <rect x="234" y="88" width="212" height="58" rx="26" fill="#FFFFFF" stroke="#FB7185" strokeWidth="3" />
            <text x="340" y="124" textAnchor="middle" fontSize="18" fontWeight="900" fill="#BE123C" fontFamily="Nunito, system-ui, sans-serif">
              Raghu, wake up!
            </text>
          </g>
          <StarSparkle x={464} y={136} size={11} color="#FACC15" />
        </SceneFrame>
      );

    /* 11. Raghu sitting up in bed smiling with Mother */
    case '/images/t1-ch1-p4-3.jpg':
      return (
        <SceneFrame label={alt}>
          <BedroomBg mode="morning" />
          {/* Bed */}
          <g transform="translate(152, 232)">
            <rect x="0" y="-26" width="24" height="140" rx="8" fill="#8C5F34" />
            <rect x="430" y="28" width="20" height="86" rx="6" fill="#8C5F34" />
            <rect x="20" y="70" width="412" height="34" rx="8" fill="#A67446" />
            <rect x="30" y="14" width="90" height="52" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Raghu sitting up relieved */}
            <g className="ex-bob-sm">
              <rect x="96" y="4" width="76" height="56" rx="18" fill="#93C5FD" stroke="#3B82F6" strokeWidth="2" />
              <RaghuFace mood="happy" cx={134} cy={-24} scale={0.98} />
            </g>
            <path d="M 118 52 Q 260 36 418 58 L 418 82 L 118 82 Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5" />
          </g>
          <MotherFigure x={128} y={208} scale={1.08} />
          <StarSparkle x={346} y={128} size={14} color="#FACC15" />
          <StarSparkle x={410} y={96} size={10} color="#38BDF8" delay="0.5s" />
          <text className="ex-bob" x="342" y="168" textAnchor="middle" fontSize="18" fontWeight="900" fill="#059669" fontFamily="Nunito, system-ui, sans-serif">
            Phew! Just a dream!
          </text>
        </SceneFrame>
      );

    /* 12. Happy Finale: Raghu hugging smiling Mother — First Day of Holidays! */
    case '/images/t1-ch1-p5.jpg':
    default:
      return (
        <SceneFrame label={alt}>
          <BedroomBg mode="holiday" />
          {/* Joyful banner (outer translate, inner bob!) */}
          <g transform="translate(178, 42)">
            <g className="ex-bob">
              <rect width="272" height="54" rx="27" fill="#FEF08A" stroke="#F59E0B" strokeWidth="3.5" />
              <text x="136" y="34" textAnchor="middle" fontSize="20" fontWeight="900" fill="#B45309" fontFamily="Nunito, system-ui, sans-serif">
                HAPPY HOLIDAYS! 🎉
              </text>
            </g>
          </g>
          {/* Warm hug! */}
          <g className="ex-bob-sm">
            <MotherFigure x={294} y={216} scale={1.2} hug />
            <g transform="translate(362, 246)">
              <rect x="-32" y="16" width="64" height="68" rx="18" fill="#93C5FD" stroke="#3B82F6" strokeWidth="2" />
              <RaghuFace mood="happy" cx={0} cy={-8} scale={1.02} />
            </g>
            {/* Hugging arms */}
            <path d="M 316 254 Q 348 268 358 272" stroke="#E0AB86" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M 336 270 Q 316 258 308 250" stroke="#E8B896" strokeWidth="10" strokeLinecap="round" fill="none" />
          </g>
          {/* Floating joyful hearts & sparkles */}
          <path className="ex-heart" d="M 326 156 C 316 140 298 148 306 166 L 326 186 L 346 166 C 354 148 336 140 326 156 Z" fill="#F43F5E" />
          <path className="ex-heart" style={{ animationDelay: '0.9s' }} d="M 244 176 C 236 164 222 170 228 184 L 244 198 L 260 184 C 266 170 252 164 244 176 Z" fill="#EC4899" />
          <StarSparkle x={164} y={178} size={14} color="#FACC15" />
          <StarSparkle x={442} y={142} size={13} color="#34D399" delay="0.4s" />
          <StarSparkle x={456} y={248} size={12} color="#8B5CF6" delay="0.8s" />
        </SceneFrame>
      );
  }
};
