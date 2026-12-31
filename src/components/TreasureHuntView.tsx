import { ArrowLeft, Compass, Sparkles } from 'lucide-react';

interface TreasureHuntViewProps {
  onBack: () => void;
}

export function TreasureHuntView({ onBack }: TreasureHuntViewProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-4 pb-32 sm:px-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-[#1F2242] shadow-sm ring-1 ring-[#EAE4FF] transition hover:bg-[#F4F0FF]"
        >
          <ArrowLeft className="h-4 w-4 text-[#7C5CFC]" />
          Home
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDFA] px-3.5 py-1.5 text-xs font-extrabold text-[#0F766E] shadow-xs ring-1 ring-[#99F6E4]">
          <Sparkles className="h-3.5 w-3.5 text-[#14B8A6]" />
          Coming Soon
        </span>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#14B8A6] via-[#0D9488] to-[#2DD4BF] p-6 text-white shadow-[0_12px_28px_rgba(15,118,110,0.28)]">
        <span className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/15" />
        <div className="relative flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide">
              <Compass className="h-3 w-3 text-[#FFE45E]" />
              Adventure Game
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              Treasure Hunt
            </h2>
            <p className="mt-1 text-[13px] font-semibold text-white/90">
              Get ready to follow clues, solve challenges, and unlock hidden treasure!
            </p>
          </div>
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[24px] bg-white/95 p-1.5 shadow-md">
            <img
              src="/images/tile3d-treasure-hunt.jpg"
              alt="Treasure Hunt chest icon"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Placeholder Info Card */}
      <div className="mt-5 rounded-[28px] border-2 border-dashed border-[#99F6E4] bg-white p-8 text-center shadow-sm">
        <p className="text-4xl" aria-hidden="true">
          🗺️
        </p>
        <h3 className="mt-3 font-display text-lg font-extrabold text-[#0A3B38]">
          Game details coming soon!
        </h3>
        <p className="mx-auto mt-1.5 max-w-md text-xs font-semibold leading-relaxed text-[#475569]">
          This new Treasure Hunt adventure card is ready on your dashboard. Share the game rules and clues whenever you are ready to build it!
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0F766E] active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>
      </div>
    </div>
  );
}
