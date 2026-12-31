import { useMemo, useState } from 'react';
import { ChevronRight, Search, Sparkles, Trophy, X } from 'lucide-react';
import { DASHBOARD_TILES, LESSON_CHAPTERS, QUIZ_QUESTIONS } from '../data/syllabusData';
import type { ModuleKey, StudentState } from '../types/domain';

interface DashboardHomeProps {
  student: StudentState;
  onOpenModule: (module: ModuleKey, searchChapterId?: string) => void;
}

export function DashboardHome({
  student,
  onOpenModule,
}: DashboardHomeProps) {
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const firstName = student.name?.trim().split(' ')[0] || 'Friend';

  const filteredTiles = useMemo(() => {
    if (!normalizedQuery) return DASHBOARD_TILES;
    return DASHBOARD_TILES.filter(
      (tile) =>
        tile.title.toLowerCase().includes(normalizedQuery) ||
        tile.description.toLowerCase().includes(normalizedQuery) ||
        tile.shortTag.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchingChapters = useMemo(() => {
    if (!normalizedQuery) return [];
    return LESSON_CHAPTERS.filter(
      (ch) =>
        Number(ch.classLevel) === Number(student.classLevel) &&
        (ch.title.toLowerCase().includes(normalizedQuery) ||
          ch.subtitle.toLowerCase().includes(normalizedQuery) ||
          ch.subjectId.toLowerCase().includes(normalizedQuery))
    ).slice(0, 4);
  }, [normalizedQuery, student.classLevel]);

  const matchingQuizzes = useMemo(() => {
    if (!normalizedQuery || Number(student.classLevel) !== 4) return [];
    return QUIZ_QUESTIONS.filter(
      (q) =>
        q.prompt.toLowerCase().includes(normalizedQuery) ||
        q.chapterTitle.toLowerCase().includes(normalizedQuery)
    ).slice(0, 2);
  }, [normalizedQuery, student.classLevel]);

  return (
    <div className="mx-auto w-full max-w-4xl pb-32">
      {/* Vibrant Purple Hero Welcome Banner (inspired by Image 2) */}
      <div className="bp-hero-gradient relative overflow-hidden rounded-b-[34px] px-5 pt-3 pb-7 text-white shadow-[0_14px_34px_rgba(103,75,232,0.24)] sm:px-6 md:mx-6 md:mt-4 md:rounded-[34px]">
        {/* Decorative floating bubbles */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 -right-6 h-32 w-32 rounded-full bg-white/10"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-10 h-16 w-16 rounded-full bg-white/10"
        />

        <div className="relative flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide text-white backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-[#FFE45E]" />
              Class {student.classLevel} ICSE
            </span>
            <h2 className="mt-1.5 font-display text-[25px] font-extrabold leading-tight tracking-tight sm:text-[28px]">
              Hi, {firstName}! 👋
            </h2>
            <p className="mt-0.5 text-[13px] font-semibold text-white/90 sm:text-sm">
              Ready to learn and have fun?
            </p>
          </div>

          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[26px] shadow-[0_10px_22px_rgba(52,32,140,0.3)] ring-2 ring-white/25 sm:h-28 sm:w-28 animate-float-gentle">
            <img
              src="/images/mascot-star-reader.jpg"
              alt="Star mascot reading a book"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Playful White Search Pill inside hero */}
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#7C5CFC]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons, chapters, quizzes..."
            aria-label="Search lessons, chapters, or quizzes"
            className="h-12 w-full rounded-full bg-white pr-10 pl-11 text-sm font-semibold text-[#1F2242] placeholder:text-[#9CA0B8] shadow-[0_8px_20px_rgba(52,32,140,0.18)] transition focus:outline-none focus:ring-4 focus:ring-white/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#8E92AE] hover:bg-[#F2EEFF] hover:text-[#5D3FE0]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Explore Section */}
      <section aria-label="Learning hub modules" className="px-5 pt-6 sm:px-6">
        <div className="mb-3.5 flex items-center justify-between">
          <h3 className="font-display text-[17px] font-extrabold text-[#1F2242]">
            Explore Learning
          </h3>
          <span className="rounded-full bg-[#EDE6FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6341D4]">
            {filteredTiles.length} zones
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {filteredTiles.map((tile, index) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onOpenModule(tile.id)}
              style={{
                backgroundColor: tile.bgColor,
                borderColor: tile.borderColor,
                animationDelay: `${index * 45}ms`,
              }}
              aria-label={tile.title}
              className="group relative flex aspect-square flex-col items-center justify-center gap-2 overflow-hidden rounded-[30px] border-2 p-4 text-center shadow-[0_8px_20px_rgba(31,34,66,0.06)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_14px_28px_rgba(92,66,214,0.14)] active:scale-[0.96] focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/25 sm:rounded-[32px] sm:p-5 animate-fade-up"
            >
              {/* Soft white glow circle behind artwork */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[66%] w-[66%] -translate-x-1/2 -translate-y-[58%] rounded-full bg-white/55 blur-[1px]"
              />

              {/* Centered storybook artwork */}
              <div className="relative flex h-[56%] w-[56%] items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-2">
                <img
                  src={tile.artwork}
                  alt=""
                  className="h-full w-full object-contain tile-artwork select-none"
                />
              </div>

              {/* Bold colorful label + mini tag */}
              <div className="relative">
                <h2
                  style={{ color: tile.accentColor }}
                  className="font-display text-[16px] font-extrabold leading-tight sm:text-[17px]"
                >
                  {tile.title}
                </h2>
                <p className="mt-0.5 text-[10.5px] font-bold text-[#1F2242]/55">
                  {tile.shortTag}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Vibrant Daily Challenge Banner (inspired by Image 2) */}
        {!normalizedQuery && (
          <button
            type="button"
            onClick={() => onOpenModule('challenge')}
            className="group bp-hero-gradient relative mt-6 flex w-full items-center justify-between gap-4 overflow-hidden rounded-[28px] p-5 text-left text-white shadow-[0_12px_28px_rgba(103,75,232,0.28)] transition hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-full bg-white/15"
            />
            <div className="relative min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE45E] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#5B3E00]">
                <Trophy className="h-3 w-3" />
                Daily Challenge
              </span>
              <h3 className="mt-1.5 font-display text-lg font-extrabold leading-tight">
                Win Extra Stars Today!
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-white/85">
                Jump into a quick fun duel and boost your streak.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#5D3FE0] shadow-sm transition group-hover:scale-105">
                Start Challenge
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[22px] shadow-[0_8px_18px_rgba(31,34,66,0.25)] ring-2 ring-white/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <img
                src="/images/mascot-trophy-stars.jpg"
                alt="Golden trophy with stars"
                className="h-full w-full object-cover"
              />
            </div>
          </button>
        )}

        {/* Instant Search Results for Chapters & Quizzes */}
        {normalizedQuery && (
          <div className="mt-6 space-y-3 animate-fade-up">
            {matchingChapters.length > 0 && (
              <div>
                <h3 className="mb-2 px-1 text-xs font-extrabold tracking-wider text-[#6E7391] uppercase">
                  Matching Chapters
                </h3>
                <div className="space-y-2">
                  {matchingChapters.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onOpenModule('learn', ch.id)}
                      className="flex w-full items-center gap-3 rounded-2xl border border-[#EAE4FF] bg-white p-3.5 text-left shadow-[0_4px_14px_rgba(92,66,214,0.06)] transition hover:border-[#7C5CFC]/40 hover:bg-[#FAF8FF]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F8EE] text-xl">
                        {ch.illustrationEmoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-extrabold text-[#1F2242]">
                          {ch.title}
                        </p>
                        <p className="truncate text-xs text-[#6E7391]">{ch.subtitle}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#7C5CFC]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {matchingQuizzes.length > 0 && (
              <div>
                <h3 className="mb-2 px-1 text-xs font-extrabold tracking-wider text-[#6E7391] uppercase">
                  Matching Quizzes
                </h3>
                <div className="space-y-2">
                  {matchingQuizzes.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => onOpenModule('practice')}
                      className="flex w-full items-center gap-3 rounded-2xl border border-[#FFE1C7] bg-white p-3.5 text-left shadow-[0_4px_14px_rgba(249,122,43,0.08)] transition hover:border-[#F97A2B]/50 hover:bg-[#FFF9F4]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
                        {q.visualEmoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-extrabold text-[#1F2242]">
                          {q.chapterTitle}
                        </p>
                        <p className="truncate text-xs text-[#6E7391]">{q.prompt}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#F97A2B]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredTiles.length === 0 &&
              matchingChapters.length === 0 &&
              matchingQuizzes.length === 0 && (
                <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
                  <p className="font-display text-sm font-extrabold text-[#1F2242]">
                    No matches for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#6E7391]">
                    Try searching &ldquo;Demon&rdquo;, &ldquo;Adventure&rdquo;, &ldquo;Lake&rdquo;, or &ldquo;AI tutor&rdquo;.
                  </p>
                </div>
              )}
          </div>
        )}
      </section>
    </div>
  );
}
