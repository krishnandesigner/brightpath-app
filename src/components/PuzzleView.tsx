import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Delete,
  Grid3x3,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { ClassLevel } from '../config/appConfig';

interface PuzzleViewProps {
  studentClassLevel: ClassLevel;
  onBack: () => void;
}

type PuzzleGame = 'menu' | 'scramble' | 'memory' | 'wordsearch';

/* ─── Game 1: Word Scramble ──────────────────────────────────────── */
interface ScrambleItem {
  word: string;
  hint: string;
  emoji: string;
  category: string;
}

const SCRAMBLE_BANK: ScrambleItem[] = [
  { word: 'ARCHIE', hint: 'The very first search engine in the world', emoji: '🔎', category: 'Internet' },
  { word: 'WEBSITE', hint: 'A collection of linked web pages', emoji: '🌐', category: 'Internet' },
  { word: 'HYPERLINK', hint: 'Highlighted word you click to jump to another page', emoji: '🔗', category: 'Internet' },
  { word: 'MODEM', hint: 'Short form of Modulator-Demodulator', emoji: '📡', category: 'Hardware' },
  { word: 'FOLDER', hint: 'Container for storing files or other folders', emoji: '📁', category: 'Files' },
  { word: 'SLIDE', hint: 'A single page inside PowerPoint', emoji: '📊', category: 'PowerPoint' },
  { word: 'ALGORITHM', hint: 'Step-by-step instructions to solve a problem', emoji: '🪜', category: 'Thinking' },
  { word: 'TASKBAR', hint: 'Long bar at the bottom of Windows desktop', emoji: '🖥️', category: 'Windows' },
  { word: 'THESAURUS', hint: 'Gives synonyms and antonyms in MS Word', emoji: '📘', category: 'MS Word' },
  { word: 'ICON', hint: 'Small picture on the desktop for a file or app', emoji: '✨', category: 'Windows' },
  { word: 'BACKUP', hint: 'Saving an extra copy so you never lose data', emoji: '💾', category: 'Storage' },
  { word: 'CURSOR', hint: 'Blinking line showing where you type', emoji: '⌨️', category: 'MS Word' },
];

function shuffleLetters(word: string): { id: number; ch: string }[] {
  const arr = word.split('').map((ch, idx) => ({ id: idx, ch }));
  for (let attempt = 0; attempt < 6; attempt += 1) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.map((x) => x.ch).join('') !== word) break;
  }
  return arr;
}

/* ─── Game 2: Memory Match ──────────────────────────────────────── */
interface MemoryCard {
  uid: number;
  pairId: string;
  emoji: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

const MEMORY_PAIRS = [
  { id: 'pc', emoji: '🖥️', label: 'Desktop' },
  { id: 'folder', emoji: '📁', label: 'Folder' },
  { id: 'globe', emoji: '🌐', label: 'Internet' },
  { id: 'bin', emoji: '🗑️', label: 'Recycle Bin' },
  { id: 'keys', emoji: '⌨️', label: 'Keyboard' },
  { id: 'mouse', emoji: '🖱️', label: 'Mouse' },
  { id: 'slide', emoji: '📊', label: 'Slide' },
  { id: 'print', emoji: '🖨️', label: 'Printer' },
];

function buildMemoryDeck(pairCount: number): MemoryCard[] {
  const subset = MEMORY_PAIRS.slice(0, pairCount);
  const deck: MemoryCard[] = [];
  let uid = 0;
  for (const p of subset) {
    deck.push({ uid: uid++, pairId: p.id, emoji: p.emoji, label: p.label, flipped: false, matched: false });
    deck.push({ uid: uid++, pairId: p.id, emoji: p.emoji, label: p.label, flipped: false, matched: false });
  }
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

/* ─── Game 3: Word Search Maze (exact Worksheet 3 12×12 grid!) ───── */
const MAZE_GRID = [
  'POWERPOINTMN',
  'REASONINGBON',
  'SXQTDJNPMIMA',
  'OBTTKKYOTMLM',
  'LXKYDWRALGGB',
  'UJBLYGTTOMLD',
  'TBDTANFRQBMM',
  'IZLNEYIORTRP',
  'ODISPTMBLTDL',
  'NZEMHLNGLDBJ',
  'ERGMZQBJTXER',
  'PYLJJXZTQXLR',
];

const MAZE_WORDS = [
  { word: 'POWERPOINT', color: '#2563EB', bg: '#DBEAFE' },
  { word: 'REASONING', color: '#7C3AED', bg: '#EDE9FE' },
  { word: 'PRESENTATION', color: '#059669', bg: '#D1FAE5' },
  { word: 'ALGORITHM', color: '#D97706', bg: '#FEF3C7' },
  { word: 'FOLDER', color: '#DC2626', bg: '#FEE2E2' },
  { word: 'ORGANIZE', color: '#0D9488', bg: '#CCFBF1' },
  { word: 'SOLUTION', color: '#DB2777', bg: '#FCE7F3' },
];

const MAZE_DIRS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

function computeWordCells(): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  const R = MAZE_GRID.length;
  const C = MAZE_GRID[0].length;
  for (const { word } of MAZE_WORDS) {
    for (let r = 0; r < R; r += 1) {
      for (let c = 0; c < C; c += 1) {
        for (const [dr, dc] of MAZE_DIRS) {
          const cells: string[] = [];
          let ok = true;
          for (let i = 0; i < word.length; i += 1) {
            const nr = r + dr * i;
            const nc = c + dc * i;
            if (nr < 0 || nr >= R || nc < 0 || nc >= C || MAZE_GRID[nr][nc] !== word[i]) {
              ok = false;
              break;
            }
            cells.push(`${nr}-${nc}`);
          }
          if (ok) map[word] = cells;
        }
      }
    }
  }
  return map;
}

const MAZE_SOLUTIONS = computeWordCells();

function lineCellsBetween(a: [number, number], b: [number, number]): string[] | null {
  const dr = b[0] - a[0];
  const dc = b[1] - a[1];
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) return [`${a[0]}-${a[1]}`];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
  const sr = Math.sign(dr);
  const sc = Math.sign(dc);
  const cells: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    cells.push(`${a[0] + sr * i}-${a[1] + sc * i}`);
  }
  return cells;
}

export function PuzzleView({ studentClassLevel, onBack }: PuzzleViewProps) {
  const [game, setGame] = useState<PuzzleGame>('menu');
  const [stars, setStars] = useState(0);

  // Word Scramble state
  const [scrambleIdx, setScrambleIdx] = useState(0);
  const [pool, setPool] = useState<{ id: number; ch: string }[]>(() =>
    shuffleLetters(SCRAMBLE_BANK[0].word)
  );
  const [picked, setPicked] = useState<{ id: number; ch: string }[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [scrambleFeedback, setScrambleFeedback] = useState<'none' | 'win' | 'wrong'>('none');

  // Memory Match state
  const [pairCount, setPairCount] = useState(studentClassLevel <= 2 ? 4 : 6);
  const [deck, setDeck] = useState<MemoryCard[]>(() =>
    buildMemoryDeck(studentClassLevel <= 2 ? 4 : 6)
  );
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  // Word Search Maze state
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [startCell, setStartCell] = useState<[number, number] | null>(null);
  const [lastMazeMsg, setLastMazeMsg] = useState<string>('Tap the FIRST and LAST letter of any hidden word!');

  const currentScramble = SCRAMBLE_BANK[scrambleIdx];

  const loadScramble = (nextIdx: number) => {
    const idx = (nextIdx + SCRAMBLE_BANK.length) % SCRAMBLE_BANK.length;
    setScrambleIdx(idx);
    setPool(shuffleLetters(SCRAMBLE_BANK[idx].word));
    setPicked([]);
    setShowHint(false);
    setScrambleFeedback('none');
  };

  const handlePickLetter = (tile: { id: number; ch: string }) => {
    if (scrambleFeedback === 'win') return;
    if (picked.some((p) => p.id === tile.id)) return;
    const nextPicked = [...picked, tile];
    setPicked(nextPicked);
    setScrambleFeedback('none');

    if (nextPicked.length === currentScramble.word.length) {
      const attempt = nextPicked.map((p) => p.ch).join('');
      if (attempt === currentScramble.word) {
        setScrambleFeedback('win');
        setStars((s) => s + 10);
      } else {
        setScrambleFeedback('wrong');
      }
    }
  };

  const handleUndoLetter = () => {
    if (scrambleFeedback === 'win') return;
    setPicked((prev) => prev.slice(0, -1));
    setScrambleFeedback('none');
  };

  const resetMemory = (count = pairCount) => {
    setPairCount(count);
    setDeck(buildMemoryDeck(count));
    setFlippedIds([]);
    setMoves(0);
    setLocked(false);
  };

  const handleFlipCard = (uid: number) => {
    if (locked) return;
    const card = deck.find((c) => c.uid === uid);
    if (!card || card.flipped || card.matched) return;

    const nextDeck = deck.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    const nextFlipped = [...flippedIds, uid];
    setDeck(nextDeck);
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [idA, idB] = nextFlipped;
      const cardA = nextDeck.find((c) => c.uid === idA)!;
      const cardB = nextDeck.find((c) => c.uid === idB)!;

      if (cardA.pairId === cardB.pairId) {
        const matchedDeck = nextDeck.map((c) =>
          c.uid === idA || c.uid === idB ? { ...c, matched: true } : c
        );
        setDeck(matchedDeck);
        setFlippedIds([]);
        setStars((s) => s + 5);
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setDeck((prev) =>
            prev.map((c) => (c.uid === idA || c.uid === idB ? { ...c, flipped: false } : c))
          );
          setFlippedIds([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  const memoryWon = deck.length > 0 && deck.every((c) => c.matched);

  const cellColors = useMemo(() => {
    const map: Record<string, { bg: string; color: string }> = {};
    for (const w of foundWords) {
      const meta = MAZE_WORDS.find((x) => x.word === w);
      const cells = MAZE_SOLUTIONS[w] ?? [];
      if (meta) {
        for (const k of cells) map[k] = { bg: meta.bg, color: meta.color };
      }
    }
    return map;
  }, [foundWords]);

  const handleMazeCellClick = (r: number, c: number) => {
    if (!startCell) {
      setStartCell([r, c]);
      setLastMazeMsg(`Start: "${MAZE_GRID[r][c]}" — now tap the LAST letter of the word!`);
      return;
    }
    if (startCell[0] === r && startCell[1] === c) {
      setStartCell(null);
      setLastMazeMsg('Selection cleared. Tap the FIRST letter of a hidden word!');
      return;
    }
    const line = lineCellsBetween(startCell, [r, c]);
    if (!line) {
      setStartCell([r, c]);
      setLastMazeMsg(`New start: "${MAZE_GRID[r][c]}" — pick a straight or diagonal line!`);
      return;
    }
    const wordFwd = line
      .map((k) => {
        const [rr, cc] = k.split('-').map(Number);
        return MAZE_GRID[rr][cc];
      })
      .join('');
    const wordRev = wordFwd.split('').reverse().join('');
    const hit = MAZE_WORDS.find(
      (mw) => !foundWords.includes(mw.word) && (mw.word === wordFwd || mw.word === wordRev)
    );
    if (hit) {
      setFoundWords((prev) => [...prev, hit.word]);
      setStars((s) => s + 15);
      setLastMazeMsg(`🎉 Awesome! You found ${hit.word}! (+15 ★)`);
    } else {
      setLastMazeMsg(`"${wordFwd}" isn't on the list — try again!`);
    }
    setStartCell(null);
  };

  const revealMazeWord = (word: string) => {
    if (foundWords.includes(word)) return;
    setFoundWords((prev) => [...prev, word]);
    setLastMazeMsg(`Hint revealed: ${word}!`);
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-5 pt-4 pb-32 sm:px-6">
      {/* Top Bar */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => (game === 'menu' ? onBack() : setGame('menu'))}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-[#1F2242] shadow-sm ring-1 ring-[#EAE4FF] transition hover:bg-[#F4F0FF]"
        >
          <ArrowLeft className="h-4 w-4 text-[#7C5CFC]" />
          {game === 'menu' ? 'Home' : 'All Puzzles'}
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
              Brain Game Arcade
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold leading-tight">
              {game === 'menu'
                ? 'Puzzle Zone'
                : game === 'scramble'
                  ? 'Word Scramble'
                  : game === 'memory'
                    ? 'Memory Match'
                    : 'Word Search Maze'}
            </h2>
            <p className="mt-0.5 text-[13px] font-semibold text-white/90">
              {game === 'menu'
                ? 'Play fun games while revising your lessons!'
                : game === 'scramble'
                  ? 'Tap letters in the right order to build the word'
                  : game === 'memory'
                    ? 'Flip cards and match all identical pairs'
                    : 'Find all 7 words from Computer Worksheet 3!'}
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

      {/* MENU */}
      {game === 'menu' && (
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setGame('scramble')}
            className="group flex flex-col justify-between rounded-[26px] border-2 border-[#BFDBFE] bg-[#EFF6FF] p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md active:scale-[0.98]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] text-2xl text-white shadow-sm">
              🔤
            </div>
            <div className="mt-4">
              <h3 className="font-display text-lg font-extrabold text-[#1E3A8A]">Word Scramble</h3>
              <p className="mt-1 text-xs font-semibold text-[#334155]">
                Unscramble {SCRAMBLE_BANK.length} fun textbook words by tapping letters!
              </p>
            </div>
            <span className="mt-4 inline-flex w-fit rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#1D4ED8] shadow-xs">
              Play Now →
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              resetMemory(pairCount);
              setGame('memory');
            }}
            className="group flex flex-col justify-between rounded-[26px] border-2 border-[#C4B5FD] bg-[#F5F3FF] p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md active:scale-[0.98]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7C3AED] text-2xl text-white shadow-sm">
              🃏
            </div>
            <div className="mt-4">
              <h3 className="font-display text-lg font-extrabold text-[#4C1D95]">Memory Match</h3>
              <p className="mt-1 text-xs font-semibold text-[#334155]">
                Flip cards &amp; remember where every computer icon hides!
              </p>
            </div>
            <span className="mt-4 inline-flex w-fit rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#6D28D9] shadow-xs">
              Play Now →
            </span>
          </button>

          <button
            type="button"
            onClick={() => setGame('wordsearch')}
            className="group flex flex-col justify-between rounded-[26px] border-2 border-[#6EE7B7] bg-[#ECFDF5] p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md active:scale-[0.98]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#059669] text-white shadow-sm">
              <Grid3x3 className="h-6 w-6" />
            </div>
            <div className="mt-4">
              <h3 className="font-display text-lg font-extrabold text-[#065F46]">Word Search</h3>
              <p className="mt-1 text-xs font-semibold text-[#334155]">
                Interactive 12×12 maze from Worksheet 3!
              </p>
            </div>
            <span className="mt-4 inline-flex w-fit rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#047857] shadow-xs">
              Play Now →
            </span>
          </button>
        </div>
      )}

      {/* GAME 1: WORD SCRAMBLE */}
      {game === 'scramble' && (
        <div className="mt-5 rounded-[28px] border-2 border-[#EAE4FF] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#6E7391]">
            <span className="rounded-full bg-[#EDE6FF] px-3 py-1 text-[#5D3FE0]">
              {currentScramble.category} · {scrambleIdx + 1}/{SCRAMBLE_BANK.length}
            </span>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1 rounded-full bg-[#FEF9C3] px-3 py-1 text-[#854D0E] transition hover:bg-[#FEF08A]"
            >
              <Lightbulb className="h-3.5 w-3.5" /> {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          </div>

          <div className="mt-4 text-center">
            <span className="text-5xl">{currentScramble.emoji}</span>
            {showHint && (
              <p className="mx-auto mt-2 max-w-sm rounded-xl bg-[#FFFBEB] px-3 py-2 text-xs font-bold text-[#92400E] ring-1 ring-[#FDE68A]">
                💡 {currentScramble.hint}
              </p>
            )}
          </div>

          {/* Answer slots */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {currentScramble.word.split('').map((_, idx) => {
              const p = picked[idx];
              return (
                <span
                  key={idx}
                  className={`flex h-11 w-10 items-center justify-center rounded-xl border-2 font-display text-lg font-black transition sm:h-12 sm:w-11 ${
                    scrambleFeedback === 'win'
                      ? 'border-[#16A34A] bg-[#DCFCE7] text-[#14532D]'
                      : scrambleFeedback === 'wrong'
                        ? 'border-[#EF4444] bg-[#FEE2E2] text-[#991B1B]'
                        : p
                          ? 'border-[#7C5CFC] bg-[#F4F0FF] text-[#4C1D95]'
                          : 'border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-transparent'
                  }`}
                >
                  {p ? p.ch : '_'}
                </span>
              );
            })}
          </div>

          {/* Scrambled letter pool */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {pool.map((tile) => {
              const used = picked.some((p) => p.id === tile.id);
              return (
                <button
                  key={tile.id}
                  type="button"
                  disabled={used || scrambleFeedback === 'win'}
                  onClick={() => handlePickLetter(tile)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl font-display text-lg font-black shadow-xs transition active:scale-95 ${
                    used
                      ? 'bg-[#F1F5F9] text-[#CBD5E1] cursor-not-allowed'
                      : 'bg-gradient-to-b from-[#7C5CFC] to-[#5D3FE0] text-white shadow-[0_4px_0_#4325B3] hover:brightness-105'
                  }`}
                >
                  {tile.ch}
                </button>
              );
            })}
          </div>

          {scrambleFeedback === 'win' && (
            <div className="mt-5 flex flex-col items-center gap-2 rounded-2xl bg-[#ECFDF5] p-4 text-center ring-2 ring-[#86EFAC]">
              <p className="inline-flex items-center gap-1.5 font-display text-base font-extrabold text-[#166534]">
                <CheckCircle2 className="h-5 w-5" /> Yay! {currentScramble.word}! (+10 ★)
              </p>
              <button
                type="button"
                onClick={() => loadScramble(scrambleIdx + 1)}
                className="rounded-full bg-[#16A34A] px-5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#15803D]"
              >
                Next Word →
              </button>
            </div>
          )}

          {scrambleFeedback === 'wrong' && (
            <p className="mt-4 text-center text-xs font-extrabold text-[#DC2626]">
              Not quite! Tap Backspace or Clear to try again.
            </p>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={handleUndoLetter}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F9] px-4 py-2 text-xs font-extrabold text-[#334155] hover:bg-[#E2E8F0]"
            >
              <Delete className="h-3.5 w-3.5" /> Backspace
            </button>
            <button
              type="button"
              onClick={() => {
                setPicked([]);
                setScrambleFeedback('none');
                setPool(shuffleLetters(currentScramble.word));
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EDE6FF] px-4 py-2 text-xs font-extrabold text-[#5D3FE0] hover:bg-[#DDD4FF]"
            >
              <Shuffle className="h-3.5 w-3.5" /> Shuffle
            </button>
            <button
              type="button"
              onClick={() => loadScramble(scrambleIdx + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-4 py-2 text-xs font-extrabold text-[#C2410C] hover:bg-[#FFEDD5]"
            >
              Skip →
            </button>
          </div>
        </div>
      )}

      {/* GAME 2: MEMORY MATCH */}
      {game === 'memory' && (
        <div className="mt-5 rounded-[28px] border-2 border-[#EAE4FF] bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {[4, 6, 8].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => resetMemory(n)}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold transition ${
                    pairCount === n
                      ? 'bg-[#7C3AED] text-white'
                      : 'bg-[#F5F3FF] text-[#6D28D9] hover:bg-[#EDE9FE]'
                  }`}
                >
                  {n} Pairs
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#475569]">
              <span className="rounded-full bg-[#F1F5F9] px-3 py-1">Moves: {moves}</span>
              <button
                type="button"
                onClick={() => resetMemory(pairCount)}
                className="inline-flex items-center gap-1 rounded-full bg-[#EDE6FF] px-3 py-1 text-[#5D3FE0]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>
          </div>

          <div
            className={`grid gap-2.5 sm:gap-3 ${
              pairCount === 8 ? 'grid-cols-4' : 'grid-cols-4'
            }`}
          >
            {deck.map((card) => {
              const show = card.flipped || card.matched;
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleFlipCard(card.uid)}
                  className={`flex h-20 flex-col items-center justify-center rounded-2xl border-2 p-2 transition-all duration-200 active:scale-95 sm:h-24 ${
                    card.matched
                      ? 'border-[#22C55E] bg-[#DCFCE7] text-[#14532D]'
                      : show
                        ? 'border-[#7C3AED] bg-[#F5F3FF] text-[#4C1D95]'
                        : 'border-[#C4B5FD] bg-gradient-to-br from-[#7C5CFC] to-[#6341D4] text-white shadow-sm hover:brightness-105'
                  }`}
                >
                  {show ? (
                    <>
                      <span className="text-2xl sm:text-3xl">{card.emoji}</span>
                      <span className="mt-1 text-[10px] font-extrabold leading-none">
                        {card.label}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-black text-white/90">?</span>
                  )}
                </button>
              );
            })}
          </div>

          {memoryWon && (
            <div className="mt-5 flex flex-col items-center gap-2 rounded-2xl bg-[#ECFDF5] p-4 text-center ring-2 ring-[#86EFAC]">
              <p className="font-display text-lg font-extrabold text-[#166534]">
                🎉 You matched all {pairCount} pairs in {moves} moves!
              </p>
              <button
                type="button"
                onClick={() => resetMemory(pairCount)}
                className="rounded-full bg-[#16A34A] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#15803D]"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAME 3: WORD SEARCH MAZE */}
      {game === 'wordsearch' && (
        <div className="mt-5 rounded-[28px] border-2 border-[#A7F3D0] bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-extrabold text-[#065F46]">
              Found {foundWords.length} / {MAZE_WORDS.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setFoundWords([]);
                setStartCell(null);
                setLastMazeMsg('Tap the FIRST and LAST letter of any hidden word!');
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-extrabold text-[#334155]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <p className="mb-3 rounded-xl bg-[#EFF6FF] px-3 py-2 text-center text-xs font-bold text-[#1E40AF]">
            {lastMazeMsg}
          </p>

          <div className="flex justify-center overflow-x-auto pb-1">
            <div className="inline-grid grid-cols-12 gap-0.5 rounded-2xl bg-[#ECFDF5] p-2 ring-1 ring-[#A7F3D0]">
              {MAZE_GRID.flatMap((row, r) =>
                row.split('').map((ch, c) => {
                  const key = `${r}-${c}`;
                  const isStart = startCell && startCell[0] === r && startCell[1] === c;
                  const found = cellColors[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleMazeCellClick(r, c)}
                      style={
                        found
                          ? { backgroundColor: found.bg, color: found.color }
                          : undefined
                      }
                      className={`flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-black transition active:scale-90 sm:h-7 sm:w-7 sm:text-xs ${
                        isStart
                          ? 'bg-[#7C5CFC] text-white ring-2 ring-[#4C1D95]'
                          : found
                            ? 'ring-1 ring-black/10'
                            : 'bg-white text-[#1E293B] hover:bg-[#DBEAFE]'
                      }`}
                    >
                      {ch}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {MAZE_WORDS.map((mw) => {
              const done = foundWords.includes(mw.word);
              return (
                <button
                  key={mw.word}
                  type="button"
                  onClick={() => revealMazeWord(mw.word)}
                  style={
                    done
                      ? { backgroundColor: mw.bg, color: mw.color, borderColor: mw.color }
                      : undefined
                  }
                  className={`rounded-full border px-3 py-1 text-[11px] font-extrabold transition ${
                    done
                      ? 'line-through'
                      : 'border-[#CBD5E1] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {done ? '✓ ' : ''}
                  {mw.word}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-[10.5px] font-semibold text-[#64748B]">
            Tip: Tap any word pill below to reveal it as a hint!
          </p>

          {foundWords.length === MAZE_WORDS.length && (
            <div className="mt-4 rounded-2xl bg-[#ECFDF5] p-4 text-center font-display text-base font-extrabold text-[#166534] ring-2 ring-[#86EFAC]">
              🏆 Amazing! You found every word in Worksheet 3!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
