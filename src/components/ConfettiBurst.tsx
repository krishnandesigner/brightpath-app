import { useEffect, useMemo, useState } from 'react';

interface ConfettiBurstProps {
  /** Increment this number to fire a fresh confetti burst */
  trigger: number;
  /** Duration in milliseconds before auto-clearing (default 2400ms) */
  durationMs?: number;
}

const COLORS = [
  '#7C5CFC',
  '#FACC15',
  '#34D399',
  '#38BDF8',
  '#FB7185',
  '#FB923C',
  '#A78BFA',
  '#4ADE80',
];

function seeded(i: number, mult: number): number {
  const x = Math.sin(i * mult + 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Lightweight pure-CSS confetti celebration shower.
 * Non-blocking (pointer-events-none), auto-clears, respects prefers-reduced-motion.
 */
export function ConfettiBurst({ trigger, durationMs = 2400 }: ConfettiBurstProps) {
  const [visible, setVisible] = useState(false);

  const pieces = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => {
        const leftPct = 4 + seeded(i, 78.233) * 92;
        const delayMs = seeded(i, 19.19) * 380;
        const fallMs = 1350 + seeded(i, 41.7) * 900;
        const driftPx = (seeded(i, 11.3) - 0.5) * 140;
        const rotDeg = 220 + seeded(i, 31.1) * 520;
        const isCircle = i % 4 === 0;
        const isWide = i % 3 === 0;
        return {
          id: i,
          leftPct,
          delayMs,
          fallMs,
          driftPx,
          rotDeg,
          color: COLORS[i % COLORS.length],
          width: isCircle ? 9 : isWide ? 12 : 8,
          height: isCircle ? 9 : 6,
          radius: isCircle ? '9999px' : '2px',
        };
      }),
    []
  );

  useEffect(() => {
    if (trigger <= 0) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), durationMs);
    return () => window.clearTimeout(timer);
  }, [trigger, durationMs]);

  if (!visible || trigger <= 0) return null;

  return (
    <div
      key={trigger}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <style>{`
        @keyframes bpConfettiFall {
          0% {
            transform: translate3d(0, -18px, 0) rotate(0deg);
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translate3d(var(--bp-drift, 0px), 102vh, 0) rotate(var(--bp-rot, 420deg));
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .bp-confetti-piece { animation: none !important; display: none; }
        }
      `}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="bp-confetti-piece absolute top-0 block shadow-xs"
          style={
            {
              left: `${p.leftPct}%`,
              width: `${p.width}px`,
              height: `${p.height}px`,
              borderRadius: p.radius,
              backgroundColor: p.color,
              '--bp-drift': `${p.driftPx.toFixed(0)}px`,
              '--bp-rot': `${p.rotDeg.toFixed(0)}deg`,
              animation: `bpConfettiFall ${p.fallMs.toFixed(0)}ms cubic-bezier(0.22, 0.61, 0.36, 1) ${p.delayMs.toFixed(0)}ms forwards`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
