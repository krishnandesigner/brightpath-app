import { useMemo, useState } from 'react';
import { ChevronRight, Search, X } from 'lucide-react';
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
    <div className="mx-auto w-full max-w-4xl px-5 pt-4 pb-28 sm:px-6 md:pt-6">
      {/* Search Pill — faithful to 1529_frame */}
      <div className="relative mb-5">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#9AA5B4]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search lessons, chapters, quizzes..."
          aria-label="Search lessons, chapters, or quizzes"
          className="h-12 w-full rounded-2xl border border-[#EEF1F5] bg-[#F6F7F9] pr-10 pl-11 text-sm font-medium text-[#1F2937] placeholder:text-[#A0ABB9] transition focus:border-[#3B7FA6]/40 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3B7FA6]/10"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#94A3B8] hover:bg-[#E8EDF3] hover:text-[#334155]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Main 1529_frame 2-column borderless Pastel Tile Grid (3 columns on wider desktop) */}
      <section aria-label="Learning hub modules">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 md:gap-5">
          {filteredTiles.map((tile, index) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onOpenModule(tile.id)}
              style={{
                backgroundColor: tile.bgColor,
                animationDelay: `${index * 45}ms`,
              }}
              aria-label={tile.title}
              className="group relative flex aspect-square flex-col items-center justify-center gap-2 rounded-[30px] p-5 text-center transition-all duration-200 hover:-translate-y-1 active:scale-[0.97] focus:outline-none focus:ring-4 focus:ring-[#3B7FA6]/20 sm:gap-2.5 sm:rounded-[32px] sm:p-6 animate-fade-up"
            >
              {/* Centered storybook artwork */}
              <div className="flex h-[58%] w-[58%] items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <img
                  src={tile.artwork}
                  alt=""
                  className="h-full w-full object-contain tile-artwork select-none"
                />
              </div>

              {/* Clean centered label — no border, no number badge, no description */}
              <h2
                style={{ color: tile.accentColor }}
                className="font-display text-[15px] font-bold leading-tight sm:text-[16px]"
              >
                {tile.title}
              </h2>
            </button>
          ))}
        </div>

        {/* Instant Search Results for Chapters & Quizzes */}
        {normalizedQuery && (
          <div className="mt-6 space-y-3 animate-fade-up">
            {matchingChapters.length > 0 && (
              <div>
                <h3 className="mb-2 px-1 text-xs font-bold tracking-wider text-[#8B98A9] uppercase">
                  Matching Chapters
                </h3>
                <div className="space-y-2">
                  {matchingChapters.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onOpenModule('learn', ch.id)}
                      className="flex w-full items-center gap-3 rounded-2xl border border-[#EEF2F6] bg-white p-3.5 text-left shadow-[0_2px_10px_rgba(31,41,55,0.03)] transition hover:border-[#3B7FA6]/30 hover:bg-[#F9FCFF]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF5EC] text-xl">
                        {ch.illustrationEmoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-bold text-[#1F2937]">
                          {ch.title}
                        </p>
                        <p className="truncate text-xs text-[#6B7280]">{ch.subtitle}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#94A3B8]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {matchingQuizzes.length > 0 && (
              <div>
                <h3 className="mb-2 px-1 text-xs font-bold tracking-wider text-[#8B98A9] uppercase">
                  Matching Quizzes
                </h3>
                <div className="space-y-2">
                  {matchingQuizzes.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => onOpenModule('practice')}
                      className="flex w-full items-center gap-3 rounded-2xl border border-[#EEF2F6] bg-white p-3.5 text-left shadow-[0_2px_10px_rgba(31,41,55,0.03)] transition hover:border-[#E88B5A]/40 hover:bg-[#FFFAF6]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF1E8] text-xl">
                        {q.visualEmoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-bold text-[#1F2937]">
                          {q.chapterTitle}
                        </p>
                        <p className="truncate text-xs text-[#6B7280]">{q.prompt}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#94A3B8]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredTiles.length === 0 &&
              matchingChapters.length === 0 &&
              matchingQuizzes.length === 0 && (
                <div className="rounded-2xl bg-[#F6F7F9] p-8 text-center">
                  <p className="font-display text-sm font-bold text-[#374151]">
                    No matches for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">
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
