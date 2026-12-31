import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  Type,
} from 'lucide-react';
import {
  IMAGE_PUZZLES,
  LETTER_PUZZLES,
  type ImagePuzzleItem,
  type LetterPuzzleItem,
} from '../data/puzzleData';
import type { ClassLevel } from '../config/appConfig';

interface PuzzleViewProps {
  studentClassLevel: ClassLevel;
  onBack: () => void;
}

type ActivePuzzle =
  | { type: 'menu' }
  | { type: 'image'; item: ImagePuzzleItem }
  | { type: 'letter'; item: LetterPuzzleItem };

/* ─── Image Puzzle helpers ───────────────────────────────────────── */
function makeShuffledOrder(count: number): number[] {
  const arr = Array.from({ length: count }, (_, i) => i);
  for (let tries = 0; tries < 8; tries += 1) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const misplaced = arr.filter((v, i) => v !== i).length;
    if (misplaced >= Math.max(4, count - 2)) break;
  }
  return arr;
}

/* ─── Letter Puzzle helpers ──────────────────────────────────────── */
const DIRS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

interface WordSpan {
  word: string;
  r1: number;
  c1: number;
  r2: number;
  c2: number;
  color: string;
}

function solveGridWords(item: LetterPuzzleItem): Record<string, WordSpan> {
  const out: Record<string, WordSpan> = {};
  const R = item.grid.length;
  const C = item.grid[0].length;
  for (const wObj of item.words) {
    const word = wObj.word;
    for (let r = 0; r < R; r += 1) {
      for (let c = 0; c < C; c += 1) {
        for (const [dr, dc] of DIRS) {
          let ok = true;
          for (let i = 0; i < word.length; i += 1) {
            const nr = r + dr * i;
            const nc = c + dc * i;
            if (nr < 0 || nr >= R || nc < 0 || nc >= C || item.grid[nr][nc] !== word[i]) {
              ok = false;
              break;
            }
          }
          if (ok) {
            out[word] = {
              word,
              r1: r,
              c1: c,
              r2: r + dr * (word.length - 1),
              c2: c + dc * (word.length - 1),
              color: wObj.color,
            };
          }
        }
      }
    }
  }
  return out;
}

function lineCellsBetween(a: [number, number], b: [number, number]): [number, number][] | null {
  const dr = b[0] - a[0];
  const dc = b[1] - a[1];
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) return [a];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
  const sr = Math.sign(dr);
  const sc = Math.sign(dc);
  const cells: [number, number][] = [];
  for (let i = 0; i <= steps; i += 1) {
    cells.push([a[0] + sr * i, a[1] + sc * i]);
  }
  return cells;
}

/* ─── Image Puzzle Board ─────────────────────────────────────────── */
function ImagePuzzleBoard({
  item,
  onWin,
}: {
  item: ImagePuzzleItem;
  onWin: () => void;
}) {
  const [size, setSize] = useState<3 | 4>(item.defaultSize);
  const [tiles, setTiles] = useState<number[]>(() => makeShuffledOrder(item.defaultSize ** 2));
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [won, setWon] = useState(false);

  const resetBoard = (nextSize: 3 | 4 = size) => {
    setSize(nextSize);
    setTiles(makeShuffledOrder(nextSize ** 2));
    setSelectedIdx(null);
    setMoves(0);
    setWon(false);
  };

  const handleTileTap = (slotIdx: number) => {
    if (won) return;
    if (selectedIdx === null) {
      setSelectedIdx(slotIdx);
      return;
    }
    if (selectedIdx === slotIdx) {
      setSelectedIdx(null);
      return;
    }
    const next = [...tiles];
    [next[selectedIdx], next[slotIdx]] = [next[slotIdx], next[selectedIdx]];
    setTiles(next);
    setSelectedIdx(null);
    setMoves((m) => m + 1);

    const solved = next.every((val, i) => val === i);
    if (solved) {
      setWon(true);
      onWin();
    }
  };

  const correctCount = tiles.filter((val, i) => val === i).length;

  return (
    <div className="mt-5 rounded-[28px] border-2 border-[#BFDBFE] bg-white p-4 shadow-sm sm:p-5">
      {/* Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {([3, 4] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => resetBoard(n)}
              className={`rounded-full px-3 py-1 text-xs font-extrabold transition ${
                size === n
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-[#EFF6FF] text-[#1E40AF] hover:bg-[#DBEAFE]'
              }`}
            >
              {n}×{n} ({n === 3 ? 'Easy' : 'Pro'})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-extrabold">
          <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[#334155]">
            Moves: {moves}
          </span>
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="inline-flex items-center gap-1 rounded-full bg-[#FEF9C3] px-3 py-1 text-[#854D0E] transition hover:bg-[#FEF08A]"
          >
            {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showPreview ? 'Hide' : 'Peek'}
          </button>
          <button
            type="button"
            onClick={() => resetBoard(size)}
            className="inline-flex items-center gap-1 rounded-full bg-[#EDE6FF] px-3 py-1 text-[#5D3FE0] transition hover:bg-[#DDD4FF]"
          >
            <Shuffle className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Progress */}
      <p className="mb-3 rounded-xl bg-[#EFF6FF] px-3 py-2 text-center text-xs font-bold text-[#1E40AF]">
        {won
          ? '🎉 You completed the picture!'
          : `Tap two pieces to swap them · ${correctCount}/${size * size} pieces in the right spot`}
      </p>

      {/* Optional Reference Peek */}
      {showPreview && (
        <div className="mx-auto mb-3 max-w-[220px] overflow-hidden rounded-2xl border-2 border-[#FACC15] shadow-sm">
          <img src={item.imageUrl} alt={item.title} className="h-auto w-full object-cover" />
        </div>
      )}

      {/* Puzzle Grid */}
      <div
        className={`mx-auto grid aspect-square w-full max-w-[400px] overflow-hidden rounded-2xl border-[3px] border-[#93C5FD] bg-[#E2E8F0] shadow-md ${
          won ? 'gap-0 border-[#22C55E]' : 'gap-1 p-1'
        }`}
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      >
        {tiles.map((pieceId, slotIdx) => {
          const srcRow = Math.floor(pieceId / size);
          const srcCol = pieceId % size;
          const posX = size > 1 ? (srcCol / (size - 1)) * 100 : 0;
          const posY = size > 1 ? (srcRow / (size - 1)) * 100 : 0;
          const isSelected = selectedIdx === slotIdx;
          const isRightSpot = pieceId === slotIdx;

          return (
            <button
              key={slotIdx}
              type="button"
              onClick={() => handleTileTap(slotIdx)}
              aria-label={`Puzzle slot ${slotIdx + 1}`}
              style={{
                backgroundImage: `url(${item.imageUrl})`,
                backgroundSize: `${size * 100}% ${size * 100}%`,
                backgroundPosition: `${posX}% ${posY}%`,
              }}
              className={`relative aspect-square w-full transition-transform duration-150 ${
                won ? 'rounded-none' : 'rounded-lg'
              } ${
                isSelected
                  ? 'z-10 scale-95 ring-4 ring-[#7C5CFC] shadow-lg'
                  : isRightSpot && !won
                    ? 'ring-2 ring-[#22C55E]/80'
                    : 'hover:brightness-105'
              }`}
            >
              {isRightSpot && !won && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#22C55E] text-[9px] font-black text-white shadow-xs">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      {won && (
        <div className="mt-4 flex flex-col items-center gap-2 rounded-2xl bg-[#ECFDF5] p-4 text-center ring-2 ring-[#86EFAC]">
          <p className="inline-flex items-center gap-1.5 font-display text-base font-extrabold text-[#166534]">
            <CheckCircle2 className="h-5 w-5" /> Brilliant! Solved in {moves} moves! (+20 ★)
          </p>
          <button
            type="button"
            onClick={() => resetBoard(size)}
            className="rounded-full bg-[#16A34A] px-5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#15803D]"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── Letter Puzzle Board (Colorful Pill-Bar Word Search!) ───────── */
function LetterPuzzleBoard({
  item,
  onFindWord,
}: {
  item: LetterPuzzleItem;
  onFindWord: () => void;
}) {
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [startCell, setStartCell] = useState<[number, number] | null>(null);
  const [activeHint, setActiveHint] = useState<string | null>(null);
  const [message, setMessage] = useState('Tap the FIRST and LAST letter of any hidden word!');

  const solutions = useMemo(() => solveGridWords(item), [item]);
  const rows = item.grid.length;
  const cols = item.grid[0].length;
  const cellSize = 100; // SVG viewBox unit per cell

  const handleCellTap = (r: number, c: number) => {
    if (!startCell) {
      setStartCell([r, c]);
      setMessage(`Start letter "${item.grid[r][c]}" selected — now tap the LAST letter!`);
      return;
    }
    if (startCell[0] === r && startCell[1] === c) {
      setStartCell(null);
      setMessage('Selection cleared. Tap the FIRST letter of a hidden word!');
      return;
    }
    const line = lineCellsBetween(startCell, [r, c]);
    if (!line) {
      setStartCell([r, c]);
      setMessage(`Pick a straight or diagonal line from "${item.grid[r][c]}"!`);
      return;
    }
    const fwd = line.map(([rr, cc]) => item.grid[rr][cc]).join('');
    const rev = fwd.split('').reverse().join('');
    const hit = item.words.find(
      (w) => !foundWords.includes(w.word) && (w.word === fwd || w.word === rev)
    );
    if (hit) {
      setFoundWords((prev) => [...prev, hit.word]);
      setActiveHint(null);
      setMessage(`🎉 You found ${hit.word}! (+10 ★)`);
      onFindWord();
    } else {
      setMessage(`"${fwd}" isn't on the list — try again!`);
    }
    setStartCell(null);
  };

  const revealWord = (word: string) => {
    if (foundWords.includes(word)) return;
    setFoundWords((prev) => [...prev, word]);
    setMessage(`💡 Hint revealed: ${word}!`);
  };

  const allFound = foundWords.length === item.words.length;

  return (
    <div className="mt-5 rounded-[28px] border-2 border-[#A7F3D0] bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-extrabold text-[#065F46]">
          Found {foundWords.length} / {item.words.length} words
        </span>
        <button
          type="button"
          onClick={() => {
            setFoundWords([]);
            setStartCell(null);
            setActiveHint(null);
            setMessage('Tap the FIRST and LAST letter of any hidden word!');
          }}
          className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-extrabold text-[#334155]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <p className="mb-3 rounded-xl bg-[#ECFDF5] px-3 py-2 text-center text-xs font-bold text-[#065F46]">
        {message}
      </p>

      {/* Grid with Colorful Rounded Pill Highlights Overlay (matching screenshot!) */}
      <div className="mx-auto w-full max-w-[420px]">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl border-2 border-[#E2E8F0] bg-white p-2 shadow-sm">
          {/* Colorful pill highlight SVG layer */}
          <svg
            viewBox={`0 0 ${cols * cellSize} ${rows * cellSize}`}
            className="pointer-events-none absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)]"
            aria-hidden="true"
          >
            {foundWords.map((w) => {
              const span = solutions[w];
              if (!span) return null;
              return (
                <line
                  key={w}
                  x1={(span.c1 + 0.5) * cellSize}
                  y1={(span.r1 + 0.5) * cellSize}
                  x2={(span.c2 + 0.5) * cellSize}
                  y2={(span.r2 + 0.5) * cellSize}
                  stroke={span.color}
                  strokeWidth={76}
                  strokeLinecap="round"
                  opacity={0.78}
                />
              );
            })}
            {startCell && (
              <circle
                cx={(startCell[1] + 0.5) * cellSize}
                cy={(startCell[0] + 0.5) * cellSize}
                r={38}
                fill="#7C5CFC"
                opacity={0.35}
              />
            )}
          </svg>

          {/* Clickable letters layer */}
          <div
            className="relative grid h-full w-full"
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            }}
          >
            {item.grid.flatMap((row, r) =>
              row.split('').map((ch, c) => {
                const isStart = startCell && startCell[0] === r && startCell[1] === c;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => handleCellTap(r, c)}
                    className={`flex items-center justify-center rounded-full font-display text-[15px] font-black tracking-tight transition active:scale-90 sm:text-[18px] ${
                      isStart
                        ? 'text-[#4C1D95] ring-2 ring-[#7C5CFC]'
                        : 'text-[#0F172A] hover:bg-[#F1F5F9]/70'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Word pills + Activity clues */}
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {item.words.map((wObj) => {
          const done = foundWords.includes(wObj.word);
          const showClue = activeHint === wObj.word;
          return (
            <div
              key={wObj.word}
              style={
                done
                  ? { backgroundColor: `${wObj.color}33`, borderColor: wObj.color }
                  : undefined
              }
              className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2 transition ${
                done ? '' : 'border-[#E2E8F0] bg-[#F8FAFC]'
              }`}
            >
              <div className="min-w-0 flex-1">
                <p
                  className={`font-display text-sm font-extrabold ${
                    done ? 'line-through text-[#0F172A]' : 'text-[#1E293B]'
                  }`}
                >
                  {done ? '✓ ' : ''}
                  {wObj.word}
                </p>
                <p className="text-[11px] font-semibold text-[#475569]">
                  {showClue || done ? wObj.clue : 'Tap 💡 for clue or find it!'}
                </p>
              </div>
              {!done && (
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveHint(showClue ? null : wObj.word)}
                    aria-label={`Show clue for ${wObj.word}`}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#854D0E] hover:bg-[#FEF08A]"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => revealWord(wObj.word)}
                    className="rounded-xl bg-white px-2 py-1 text-[10px] font-extrabold text-[#475569] ring-1 ring-[#CBD5E1] hover:bg-[#F1F5F9]"
                  >
                    Show
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {allFound && (
        <div className="mt-4 rounded-2xl bg-[#ECFDF5] p-4 text-center font-display text-base font-extrabold text-[#166534] ring-2 ring-[#86EFAC]">
          🏆 Woohoo! You found all {item.words.length} words from {item.chapterLabel}!
        </div>
      )}
    </div>
  );
}

/* ─── Main Puzzle View ───────────────────────────────────────────── */
export function PuzzleView({ studentClassLevel: _studentClassLevel, onBack }: PuzzleViewProps) {
  const [active, setActive] = useState<ActivePuzzle>({ type: 'menu' });
  const [stars, setStars] = useState(0);

  return (
    <div className="mx-auto w-full max-w-4xl px-5 pt-4 pb-32 sm:px-6">
      {/* Top Bar */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => (active.type === 'menu' ? onBack() : setActive({ type: 'menu' }))}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-[#1F2242] shadow-sm ring-1 ring-[#EAE4FF] transition hover:bg-[#F4F0FF]"
        >
          <ArrowLeft className="h-4 w-4 text-[#7C5CFC]" />
          {active.type === 'menu' ? 'Home' : 'All Puzzles'}
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-3.5 py-1.5 text-xs font-extrabold text-[#92400E] shadow-xs ring-1 ring-[#FDE68A]">
          <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
          {stars} Puzzle Stars
        </span>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#FF9F5A] via-[#FF8845] to-[#FFB46E] p-5 text-white shadow-[0_12px_28px_rgba(217,98,24,0.28)]">
        <span className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/15" />
        <div className="relative flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide">
              <Trophy className="h-3 w-3 text-[#FFE45E]" />
              {active.type === 'menu'
                ? 'Brain Game Arcade'
                : active.type === 'image'
                  ? `Image Puzzle · ${active.item.subjectLabel}`
                  : `Letter Puzzle · ${active.item.chapterLabel}`}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold leading-tight">
              {active.type === 'menu' ? 'Puzzle Zone' : active.item.title}
            </h2>
            <p className="mt-0.5 text-[13px] font-semibold text-white/90">
              {active.type === 'menu'
                ? 'Choose Image Puzzle or Chapter Letter Puzzle!'
                : active.item.subtitle}
            </p>
          </div>
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[22px] bg-white/90 p-1.5 shadow-md">
            <img
              src="/images/tile3d-puzzle.jpg"
              alt="Puzzle game icon"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* MENU: Two Puzzle Types */}
      {active.type === 'menu' && (
        <div className="mt-6 space-y-6">
          {/* 1. Image Puzzles */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#1D4ED8]">
                <ImageIcon className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-extrabold text-[#1F2242]">
                Image Puzzles
              </h3>
              <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1D4ED8]">
                {IMAGE_PUZZLES.length} sample
              </span>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {IMAGE_PUZZLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive({ type: 'image', item })}
                  style={{ backgroundColor: item.bgColor }}
                  className="group flex items-center gap-4 rounded-[26px] border-2 border-[#BFDBFE] p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white shadow-xs ring-2 ring-white">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0F6EA8]">
                      {item.subjectLabel}
                    </span>
                    <h4 className="mt-1 font-display text-base font-extrabold text-[#0A2F4A]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[#334155]">
                      {item.subtitle}
                    </p>
                    <span className="mt-2 inline-block text-xs font-extrabold text-[#1D4ED8]">
                      Play 3×3 / 4×4 →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 2. Letter Puzzles (Chapter-Based) */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#047857]">
                <Type className="h-4 w-4" />
              </span>
              <h3 className="font-display text-lg font-extrabold text-[#1F2242]">
                Letter Puzzles
              </h3>
              <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-extrabold text-[#047857]">
                Chapter-based
              </span>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {LETTER_PUZZLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive({ type: 'letter', item })}
                  style={{ backgroundColor: item.bgColor }}
                  className="group flex items-center gap-4 rounded-[26px] border-2 border-[#6EE7B7] p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]"
                >
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-xs ring-2 ring-white transition-transform duration-300 group-hover:scale-105">
                    🔤
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#047857]">
                      {item.subjectLabel} · {item.chapterLabel}
                    </span>
                    <h4 className="mt-1 font-display text-base font-extrabold text-[#064E3B]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[#334155]">
                      {item.subtitle}
                    </p>
                    <span className="mt-2 inline-block text-xs font-extrabold text-[#059669]">
                      Find {item.words.length} words →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {active.type === 'image' && (
        <ImagePuzzleBoard item={active.item} onWin={() => setStars((s) => s + 20)} />
      )}

      {active.type === 'letter' && (
        <LetterPuzzleBoard item={active.item} onFindWord={() => setStars((s) => s + 10)} />
      )}
    </div>
  );
}
