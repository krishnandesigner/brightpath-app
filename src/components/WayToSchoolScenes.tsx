import React, { useState } from 'react';

/**
 * 3D Pixar-style animated storybook scenes for Class 4 English Term 1 Ch 2
 * ("The Way to School").
 * Uses custom 3D rendered artwork paired with gentle cinematic camera motion
 * (Ken Burns zoom/pan), floating sunlit sparkles, and an interactive route
 * tracer on the miniature village map.
 */

const WTS_3D_STYLES = `
  @keyframes wts3d-kb-a {
    0%   { transform: scale(1.02) translate(0%, 0%); }
    50%  { transform: scale(1.08) translate(-1.6%, -0.8%); }
    100% { transform: scale(1.02) translate(0%, 0%); }
  }
  @keyframes wts3d-kb-b {
    0%   { transform: scale(1.03) translate(-1%, 0%); }
    50%  { transform: scale(1.09) translate(1.2%, -1%); }
    100% { transform: scale(1.03) translate(-1%, 0%); }
  }
  @keyframes wts3d-kb-c {
    0%   { transform: scale(1.02) translate(0.8%, 0.4%); }
    50%  { transform: scale(1.075) translate(-1.4%, -0.6%); }
    100% { transform: scale(1.02) translate(0.8%, 0.4%); }
  }
  @keyframes wts3d-mote {
    0%   { transform: translateY(0px) scale(0.7); opacity: 0; }
    25%  { opacity: 0.85; }
    75%  { opacity: 0.7; }
    100% { transform: translateY(-28px) scale(1.15); opacity: 0; }
  }
  @keyframes wts3d-dash {
    to { stroke-dashoffset: -12; }
  }
  @keyframes wts3d-pin {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.18); }
  }
  .wts3d-kb-a { animation: wts3d-kb-a 16s ease-in-out infinite; will-change: transform; }
  .wts3d-kb-b { animation: wts3d-kb-b 18s ease-in-out infinite; will-change: transform; }
  .wts3d-kb-c { animation: wts3d-kb-c 15s ease-in-out infinite; will-change: transform; }
  .wts3d-mote { animation: wts3d-mote 4.6s ease-in-out infinite; }
  .wts3d-route { animation: wts3d-dash 1.1s linear infinite; }
  .wts3d-pin { transform-box: fill-box; transform-origin: center; animation: wts3d-pin 1.6s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .wts3d-kb-a, .wts3d-kb-b, .wts3d-kb-c, .wts3d-mote, .wts3d-route, .wts3d-pin {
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

function SunlitMotes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {[
        { left: '14%', top: '34%', size: 6, delay: '0s' },
        { left: '38%', top: '26%', size: 5, delay: '1.1s' },
        { left: '64%', top: '38%', size: 7, delay: '2.2s' },
        { left: '82%', top: '28%', size: 5, delay: '0.6s' },
        { left: '52%', top: '62%', size: 5, delay: '1.8s' },
      ].map((m, i) => (
        <span
          key={i}
          className="wts3d-mote absolute rounded-full bg-[#FFF7C2] shadow-[0_0_10px_rgba(255,232,120,0.95)]"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            animationDelay: m.delay,
          }}
        />
      ))}
    </div>
  );
}

function Interactive3DMap({ alt }: { alt: string }) {
  const [route, setRoute] = useState<'none' | 'well-temple' | 'stable-market'>('well-temple');

  // Paths traced along the exact sandy footpaths & red-and-white bridges of wts-3d-map.jpg
  const wellToTemple = 'M 17 29 C 22 36, 31 37, 38 40 C 43 43, 45 43, 49 42 C 55 42, 58 49, 61 57';
  const stableToMarket = 'M 83 45 C 86 55, 82 65, 72 75 C 62 85, 50 92, 34 84 C 27 80, 23 74, 20 67';

  return (
    <div className="overflow-clip rounded-2xl bg-[#FAF8E6] shadow-md ring-1 ring-[#E4DEC0]">
      <style>{WTS_3D_STYLES}</style>
      <div className="relative aspect-square w-full overflow-clip">
        <img
          src="/images/wts-3d-map.jpg"
          alt={alt}
          className="block h-full w-full object-cover"
        />

        {/* Crisp glowing animated route overlay */}
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {route === 'well-temple' && (
            <>
              <path
                d={wellToTemple}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.85"
              />
              <path
                d={wellToTemple}
                fill="none"
                stroke="#7C3AED"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="3 3"
                className="wts3d-route"
              />
              <circle className="wts3d-pin" cx="17" cy="28" r="2.2" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="0.9" />
              <circle className="wts3d-pin" cx="62" cy="58" r="2.2" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="0.9" style={{ animationDelay: '0.4s' }} />
            </>
          )}

          {route === 'stable-market' && (
            <>
              <path
                d={stableToMarket}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.85"
              />
              <path
                d={stableToMarket}
                fill="none"
                stroke="#E11D48"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="3 3"
                className="wts3d-route"
              />
              <circle className="wts3d-pin" cx="83" cy="45" r="2.2" fill="#E11D48" stroke="#FFFFFF" strokeWidth="0.9" />
              <circle className="wts3d-pin" cx="18" cy="66" r="2.2" fill="#E11D48" stroke="#FFFFFF" strokeWidth="0.9" style={{ animationDelay: '0.4s' }} />
            </>
          )}
        </svg>

        <SunlitMotes />
      </div>

      {/* Interactive Get Set, Go! route buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[#E4DEC0] bg-[#FFFDF4] px-3 py-2.5">
        <button
          type="button"
          onClick={() => setRoute(route === 'well-temple' ? 'none' : 'well-temple')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition active:scale-95 ${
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
          className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition active:scale-95 ${
            route === 'stable-market'
              ? 'bg-[#E11D48] text-white shadow-sm'
              : 'bg-[#FFE4E6] text-[#BE123C] hover:bg-[#FECDD3]'
          }`}
        >
          📍 Stable → Market
        </button>
        {route !== 'none' && (
          <button
            type="button"
            onClick={() => setRoute('none')}
            className="rounded-full bg-[#F1F5F9] px-3 py-1.5 text-xs font-bold text-[#475569] hover:bg-[#E2E8F0]"
          >
            Hide Path
          </button>
        )}
      </div>
    </div>
  );
}

function Cinematic3DPanel({
  src,
  alt,
  aspectClass,
  motionClass,
}: {
  src: string;
  alt: string;
  aspectClass: string;
  motionClass: string;
}) {
  return (
    <div className={`relative overflow-clip rounded-2xl bg-[#1F2242]/5 shadow-md ring-1 ring-black/5 ${aspectClass}`}>
      <style>{WTS_3D_STYLES}</style>
      <img
        src={src}
        alt={alt}
        className={`block h-full w-full object-cover ${motionClass}`}
      />
      {/* Subtle warm golden edge glow matching cinematic animated film feel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-[#FFF8D6]/10"
      />
      <SunlitMotes />
    </div>
  );
}

export const WayToSchoolScene: React.FC<{ imageUrl: string; alt: string }> = ({ imageUrl, alt }) => {
  switch (imageUrl) {
    case '/images/t1-ch2-p1-map.jpg':
      return <Interactive3DMap alt={alt} />;

    case '/images/t1-ch2-p2-bye.jpg':
      return (
        <Cinematic3DPanel
          src="/images/wts-3d-bye.jpg"
          alt={alt}
          aspectClass="aspect-[16/9]"
          motionClass="wts3d-kb-a"
        />
      );

    case '/images/t1-ch2-p3-top.jpg':
      return (
        <Cinematic3DPanel
          src="/images/wts-3d-comfort.jpg"
          alt={alt}
          aspectClass="aspect-[4/3]"
          motionClass="wts3d-kb-b"
        />
      );

    case '/images/t1-ch2-p3-car.jpg':
    default:
      return (
        <Cinematic3DPanel
          src="/images/wts-3d-car.jpg"
          alt={alt}
          aspectClass="aspect-[16/9]"
          motionClass="wts3d-kb-c"
        />
      );
  }
};
