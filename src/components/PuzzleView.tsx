import { useId, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ConfettiBurst } from './ConfettiBurst';
import {
  isSfxMuted,
  playChime,
  playFanfare,
  playOops,
  playPop,
  playSwap,
  toggleSfxMuted,
} from '../utils/gameAudio';
import {
  type ImagePuzzleItem,
  type LetterPuzzleItem,
  type PuzzleChapter,
  type PuzzleSubject,
} from '../data/puzzleData';
import {
  getAllPuzzleChapters,
  getImagePuzzlesForChapter,
  getLetterPuzzlesForChapter,
  splitGraphemes,
} from '../data/puzzleGenerator';
import type { ClassLevel } from '../config/appConfig';

interface PuzzleViewProps {
  studentClassLevel: ClassLevel;
  onBack: () => void;
  onPuzzleComplete?: (chapterId: string, puzzleId: string) => void;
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

/**
 * Deterministic edge polarity map for interlocking jigsaw pieces.
 * - hEdges[r][c]: horizontal edge between row r and row r+1 (+1 = tab down, -1 = tab up)
 * - vEdges[r][c]: vertical edge between col c and col c+1 (+1 = tab right, -1 = tab left)
 */
function buildEdgePolarities(size: number, seedKey: string) {
  let seed = 0;
  for (let i = 0; i < seedKey.length; i += 1) {
    seed = (seed * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const hEdges: number[][] = Array.from({ length: Math.max(0, size - 1) }, () =>
    Array.from({ length: size }, () => (nextRand() > 0.5 ? 1 : -1)),
  );
  const vEdges: number[][] = Array.from({ length: size }, () =>
    Array.from({ length: Math.max(0, size - 1) }, () => (nextRand() > 0.5 ? 1 : -1)),
  );
  for (let r = 0; r < hEdges.length; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (c > 0 && r > 0 && hEdges[r][c] === hEdges[r][c - 1] && hEdges[r][c] === hEdges[r - 1][c]) {
        hEdges[r][c] *= -1;
      }
    }
  }
  return { hEdges, vEdges };
}

/**
 * Symmetric cubic Bézier jigsaw edge (4 C1-smooth segments mirrored around t=0.5).
 * Because it is symmetric, traversing B→A with -dir traces the exact same curve as A→B with +dir,
 * guaranteeing seamless zero-gap interlocking when pieces meet.
 */
function appendJigsawEdge(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  outDir: number,
): string {
  if (outDir === 0) {
    return ` L ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  }
  const dx = x2 - x1;
  const dy = y2 - y1;
  // Outward normal for clockwise traversal in SVG (+x right, +y down) is (dy, -dx)
  const nx = dy * outDir;
  const ny = -dx * outDir;
  const pt = (t: number, n: number) =>
    `${(x1 + dx * t + nx * n).toFixed(2)} ${(y1 + dy * t + ny * n).toFixed(2)}`;

  // Classic narrow-neck rounded knob silhouette
  return (
    ` C ${pt(0.22, 0)}, ${pt(0.46, -0.04)}, ${pt(0.4, 0.05)}` +
    ` C ${pt(0.34, 0.14)}, ${pt(0.37, 0.23)}, ${pt(0.5, 0.23)}` +
    ` C ${pt(0.63, 0.23)}, ${pt(0.66, 0.14)}, ${pt(0.6, 0.05)}` +
    ` C ${pt(0.54, -0.04)}, ${pt(0.78, 0)}, ${pt(1, 0)}`
  );
}

/** Builds a piece's SVG path in its original board coordinates [0..size*cell]. */
function buildJigsawPiecePath(
  row: number,
  col: number,
  size: number,
  cell: number,
  hEdges: number[][],
  vEdges: number[][],
): string {
  const x0 = col * cell;
  const y0 = row * cell;
  const x1 = x0 + cell;
  const y1 = y0 + cell;

  const topDir = row === 0 ? 0 : -hEdges[row - 1][col];
  const rightDir = col === size - 1 ? 0 : vEdges[row][col];
  const bottomDir = row === size - 1 ? 0 : hEdges[row][col];
  const leftDir = col === 0 ? 0 : -vEdges[row][col - 1];

  return (
    `M ${x0.toFixed(2)} ${y0.toFixed(2)}` +
    appendJigsawEdge(x0, y0, x1, y0, topDir) +
    appendJigsawEdge(x1, y0, x1, y1, rightDir) +
    appendJigsawEdge(x1, y1, x0, y1, bottomDir) +
    appendJigsawEdge(x0, y1, x0, y0, leftDir) +
    ' Z'
  );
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

function getGridMatrix(item: LetterPuzzleItem): string[][] {
  if (item.gridCells && item.gridCells.length > 0) return item.gridCells;
  return item.grid.map((row) => splitGraphemes(row));
}

function solveGridWords(item: LetterPuzzleItem): Record<string, WordSpan> {
  const out: Record<string, WordSpan> = {};
  const matrix = getGridMatrix(item);
  const R = matrix.length;
  const C = matrix[0].length;
  for (const wObj of item.words) {
    const word = wObj.word;
    const g = splitGraphemes(word);
    for (let r = 0; r < R; r += 1) {
      for (let c = 0; c < C; c += 1) {
        if (matrix[r][c] !== g[0]) continue;
        for (const [dr, dc] of DIRS) {
          let ok = true;
          for (let i = 1; i < g.length; i += 1) {
            const nr = r + dr * i;
            const nc = c + dc * i;
            if (nr < 0 || nr >= R || nc < 0 || nc >= C || matrix[nr][nc] !== g[i]) {
              ok = false;
              break;
            }
          }
          if (ok) {
            out[word] = {
              word,
              r1: r,
              c1: c,
              r2: r + dr * (g.length - 1),
              c2: c + dc * (g.length - 1),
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

  const svgUid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const boardSize = 400;
  const cell = boardSize / size;
  const pad = won ? 6 : Math.ceil(cell * 0.32);

  const piecePaths = useMemo(() => {
    const { hEdges, vEdges } = buildEdgePolarities(size, `${item.id}-${size}`);
    return Array.from({ length: size * size }, (_, pieceId) => {
      const srcRow = Math.floor(pieceId / size);
      const srcCol = pieceId % size;
      return buildJigsawPiecePath(srcRow, srcCol, size, cell, hEdges, vEdges);
    });
  }, [item.id, size, cell]);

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
      playPop();
      setSelectedIdx(slotIdx);
      return;
    }
    if (selectedIdx === slotIdx) {
      playPop();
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
      playFanfare();
      setWon(true);
      onWin();
    } else if (next[slotIdx] === slotIdx || next[selectedIdx] === selectedIdx) {
      playChime();
    } else {
      playSwap();
    }
  };

  const correctCount = tiles.filter((val, i) => val === i).length;

  // Render non-selected pieces first, then right-spot? Keep right-spot underneath selected
  // and render the currently selected piece LAST so its glow & lift sit cleanly on top.
  const drawOrder = tiles
    .map((pieceId, slotIdx) => ({ pieceId, slotIdx }))
    .sort((a, b) => {
      const rank = (slotIdx: number) => {
        if (selectedIdx === slotIdx) return 2;
        if (tiles[slotIdx] === slotIdx) return 1;
        return 0;
      };
      return rank(a.slotIdx) - rank(b.slotIdx);
    });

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
          : `Tap two jigsaw pieces to swap them · ${correctCount}/${size * size} pieces in the right spot`}
      </p>

      {/* Optional Reference Peek */}
      {showPreview && (
        <div className="mx-auto mb-3 max-w-[220px] overflow-hidden rounded-2xl border-2 border-[#FACC15] shadow-sm">
          <img src={item.imageUrl} alt={item.title} className="h-auto w-full object-cover" />
        </div>
      )}

      {/* Interlocking Curved Jigsaw SVG Board */}
      <div
        className={`mx-auto w-full max-w-[430px] touch-manipulation select-none overflow-hidden rounded-3xl border-[3px] p-1 shadow-md transition-colors ${
          won
            ? 'border-[#22C55E] bg-[#ECFDF5]'
            : 'border-[#93C5FD] bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#E0E7FF]'
        }`}
      >
        <svg
          viewBox={`${-pad} ${-pad} ${boardSize + pad * 2} ${boardSize + pad * 2}`}
          className="block h-auto w-full overflow-visible"
          role="group"
          aria-label={`${item.title} jigsaw puzzle board`}
        >
          <defs>
            <filter id={`${svgUid}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0F172A" floodOpacity="0.28" />
            </filter>
            <filter id={`${svgUid}-shadow-lift`} x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#4C1D95" floodOpacity="0.45" />
            </filter>
            {piecePaths.map((d, pieceId) => (
              <clipPath key={pieceId} id={`${svgUid}-clip-${pieceId}`}>
                <path d={d} />
              </clipPath>
            ))}
          </defs>

          {/* Subtle board tray behind pieces */}
          <rect
            x={0}
            y={0}
            width={boardSize}
            height={boardSize}
            rx={won ? 10 : 12}
            fill={won ? '#FFFFFF' : 'rgba(255,255,255,0.65)'}
            stroke={won ? '#22C55E' : 'rgba(148,163,184,0.45)'}
            strokeWidth={won ? 3 : 2}
          />

          {/* Faint slot guide grid while unsolved */}
          {!won &&
            Array.from({ length: size - 1 }, (_, i) => {
              const pos = (i + 1) * cell;
              return (
                <g key={i} stroke="rgba(100,116,139,0.22)" strokeWidth={1.2} strokeDasharray="5 5">
                  <line x1={pos} y1={4} x2={pos} y2={boardSize - 4} />
                  <line x1={4} y1={pos} x2={boardSize - 4} y2={pos} />
                </g>
              );
            })}

          {/* Jigsaw Pieces */}
          {drawOrder.map(({ pieceId, slotIdx }) => {
            const srcRow = Math.floor(pieceId / size);
            const srcCol = pieceId % size;
            const slotRow = Math.floor(slotIdx / size);
            const slotCol = slotIdx % size;
            const isSelected = selectedIdx === slotIdx;
            const isRightSpot = pieceId === slotIdx;
            const d = piecePaths[pieceId];
            const clipId = `${svgUid}-clip-${pieceId}`;

            const slotCx = (slotCol + 0.5) * cell;
            const slotCy = (slotRow + 0.5) * cell;
            const srcCx = (srcCol + 0.5) * cell;
            const srcCy = (srcRow + 0.5) * cell;

            const transform = isSelected
              ? `translate(${slotCx} ${slotCy}) scale(1.045) translate(${-srcCx} ${-srcCy})`
              : `translate(${(slotCol - srcCol) * cell} ${(slotRow - srcRow) * cell})`;

            const strokeColor = isSelected
              ? '#7C5CFC'
              : isRightSpot && !won
                ? '#16A34A'
                : 'rgba(15,23,42,0.48)';
            const strokeWidth = isSelected
              ? cell * 0.042
              : isRightSpot && !won
                ? cell * 0.024
                : cell * 0.015;

            return (
              <g
                key={pieceId}
                transform={transform}
                onClick={() => handleTileTap(slotIdx)}
                role="button"
                tabIndex={0}
                aria-label={`Puzzle piece at row ${slotRow + 1}, column ${slotCol + 1}${
                  isRightSpot && !won ? ', correct spot' : ''
                }`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleTileTap(slotIdx);
                  }
                }}
                filter={
                  won
                    ? undefined
                    : isSelected
                      ? `url(#${svgUid}-shadow-lift)`
                      : `url(#${svgUid}-shadow)`
                }
                style={{
                  cursor: won ? 'default' : 'pointer',
                  transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Hit area + base fill */}
                <path d={d} fill="#E2E8F0" />

                {/* Cropped artwork slice matching this piece's curved jigsaw silhouette */}
                <image
                  href={item.imageUrl}
                  x={0}
                  y={0}
                  width={boardSize}
                  height={boardSize}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#${clipId})`}
                  pointerEvents="none"
                />

                {/* 3D glossy inner white bevel highlight */}
                {!won && (
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(255,255,255,0.62)"
                    strokeWidth={cell * 0.046}
                    strokeLinejoin="round"
                    clipPath={`url(#${clipId})`}
                    pointerEvents="none"
                  />
                )}

                {/* Crisp outer silhouette outline */}
                {!won && (
                  <path
                    d={d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeLinejoin="round"
                    pointerEvents="none"
                  />
                )}

                {/* Subtle right-spot emerald badge strictly inside the safe corner */}
                {isRightSpot && !won && (
                  <g pointerEvents="none">
                    <circle
                      cx={srcCol * cell + cell * 0.78}
                      cy={srcRow * cell + cell * 0.22}
                      r={cell * 0.085}
                      fill="#22C55E"
                      stroke="#FFFFFF"
                      strokeWidth={cell * 0.018}
                    />
                    <path
                      d={`M ${(srcCol * cell + cell * 0.742).toFixed(2)} ${(
                        srcRow * cell +
                        cell * 0.22
                      ).toFixed(2)} L ${(srcCol * cell + cell * 0.772).toFixed(2)} ${(
                        srcRow * cell +
                        cell * 0.25
                      ).toFixed(2)} L ${(srcCol * cell + cell * 0.822).toFixed(2)} ${(
                        srcRow * cell +
                        cell * 0.19
                      ).toFixed(2)}`}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth={cell * 0.022}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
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
  onAllFound,
}: {
  item: LetterPuzzleItem;
  onFindWord: () => void;
  onAllFound?: () => void;
}) {
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [startCell, setStartCell] = useState<[number, number] | null>(null);
  const [activeHint, setActiveHint] = useState<string | null>(null);
  const [message, setMessage] = useState(
    'Read a question below & tap the FIRST and LAST letter of its answer!'
  );

  const matrix = useMemo(() => getGridMatrix(item), [item]);
  const solutions = useMemo(() => solveGridWords(item), [item]);
  const rows = matrix.length;
  const cols = matrix[0].length;
  const isIndicGrid = useMemo(
    () => matrix.some((row) => row.some((ch) => /[\u0900-\u097F\u0D00-\u0D7F]/.test(ch))),
    [matrix]
  );
  const cellSize = 100; // SVG viewBox unit per cell

  const handleCellTap = (r: number, c: number) => {
    if (!startCell) {
      playPop();
      setStartCell([r, c]);
      setMessage(`Start letter "${matrix[r][c]}" selected — now tap the LAST letter!`);
      return;
    }
    if (startCell[0] === r && startCell[1] === c) {
      playPop();
      setStartCell(null);
      setMessage('Selection cleared. Tap the FIRST letter of an answer!');
      return;
    }
    const line = lineCellsBetween(startCell, [r, c]);
    if (!line) {
      playPop();
      setStartCell([r, c]);
      setMessage(`Pick a straight or diagonal line from "${matrix[r][c]}"!`);
      return;
    }
    const cells = line.map(([rr, cc]) => matrix[rr][cc]);
    const fwd = cells.join('');
    const rev = [...cells].reverse().join('');
    const hit = item.words.find(
      (w) => !foundWords.includes(w.word) && (w.word === fwd || w.word === rev)
    );
    if (hit) {
      const next = [...foundWords, hit.word];
      setFoundWords(next);
      setActiveHint(null);
      setMessage(`🎉 Correct! You found ${hit.word}! (+10 ★)`);
      onFindWord();
      if (next.length === item.words.length) {
        playFanfare();
        onAllFound?.();
      } else {
        playChime();
      }
    } else {
      playOops();
      setMessage(`"${fwd}" isn't an answer to the questions below — try again!`);
    }
    setStartCell(null);
  };

  const revealWord = (word: string) => {
    if (foundWords.includes(word)) return;
    const next = [...foundWords, word];
    setFoundWords(next);
    setActiveHint(null);
    setMessage(`💡 Answer revealed: ${word}!`);
    if (next.length === item.words.length) {
      playFanfare();
      onAllFound?.();
    } else {
      playChime();
    }
  };

  const allFound = foundWords.length === item.words.length;

  return (
    <div className="mt-5 rounded-[28px] border-2 border-[#A7F3D0] bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-extrabold text-[#065F46]">
          Solved {foundWords.length} / {item.words.length} questions
        </span>
        <button
          type="button"
          onClick={() => {
            setFoundWords([]);
            setStartCell(null);
            setActiveHint(null);
            setMessage('Read a question below & tap the FIRST and LAST letter of its answer!');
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
            {/* Hint pulse ring on the starting letter of the active hint question */}
            {activeHint &&
              !foundWords.includes(activeHint) &&
              solutions[activeHint] && (
                <circle
                  cx={(solutions[activeHint].c1 + 0.5) * cellSize}
                  cy={(solutions[activeHint].r1 + 0.5) * cellSize}
                  r={40}
                  fill="#FACC15"
                  fillOpacity={0.35}
                  stroke="#EAB308"
                  strokeWidth={6}
                />
              )}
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
            {matrix.flatMap((row, r) =>
              row.map((ch, c) => {
                const isStart = startCell && startCell[0] === r && startCell[1] === c;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => handleCellTap(r, c)}
                    className={`flex items-center justify-center rounded-full font-display font-black tracking-tight transition active:scale-90 ${
                      isIndicGrid
                        ? 'text-[12px] leading-none sm:text-[14px]'
                        : 'text-[15px] sm:text-[18px]'
                    } ${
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

      {/* Chapter Activity Questions (answers hidden until found in the grid!) */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-[#065F46]">
          Find the answer to each question in the grid:
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {item.words.map((wObj, idx) => {
            const done = foundWords.includes(wObj.word);
            const showHint = activeHint === wObj.word;
            const g = splitGraphemes(wObj.word);
            const maskedAnswer = showHint
              ? `${g[0]} ${'_ '.repeat(Math.max(0, g.length - 1)).trim()}`.trim()
              : '_ '.repeat(g.length).trim();

            return (
              <div
                key={wObj.word}
                style={
                  done
                    ? { backgroundColor: `${wObj.color}2E`, borderColor: wObj.color }
                    : showHint
                      ? { backgroundColor: '#FEFCE8', borderColor: '#FACC15' }
                      : undefined
                }
                className={`flex flex-col justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 transition ${
                  done || showHint ? '' : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <div>
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        style={
                          done ? { backgroundColor: wObj.color, color: '#0F172A' } : undefined
                        }
                        className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                          done ? '' : 'bg-[#E2E8F0] text-[#334155]'
                        }`}
                      >
                        Q{idx + 1}
                      </span>
                      {wObj.sourceLabel && (
                        <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-extrabold text-[#475569] ring-1 ring-[#CBD5E1]/70">
                          {wObj.sourceLabel}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-extrabold text-[#64748B]">
                      {done ? 'Solved!' : `${g.length} letters`}
                    </span>
                  </div>

                  <p className="text-[12.5px] font-bold leading-snug text-[#1E293B]">
                    {wObj.clue}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span
                    className={`font-display text-xs font-black tracking-[0.14em] ${
                      done
                        ? 'text-[#065F46]'
                        : showHint
                          ? 'text-[#92400E]'
                          : 'text-[#64748B]'
                    }`}
                  >
                    {done ? `✓ ${wObj.word}` : `Ans: ${maskedAnswer}`}
                  </span>

                  {!done && (
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setActiveHint(showHint ? null : wObj.word)}
                        aria-label={`Hint for question ${idx + 1}`}
                        title="Show first letter in grid"
                        className={`flex h-7 w-7 items-center justify-center rounded-xl transition ${
                          showHint
                            ? 'bg-[#FACC15] text-[#713F12]'
                            : 'bg-[#FEF9C3] text-[#854D0E] hover:bg-[#FEF08A]'
                        }`}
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
              </div>
            );
          })}
        </div>
      </div>

      {allFound && (
        <div className="mt-4 rounded-2xl bg-[#ECFDF5] p-4 text-center font-display text-base font-extrabold text-[#166534] ring-2 ring-[#86EFAC]">
          🏆 Woohoo! You solved all {item.words.length} questions from {item.chapterLabel}!
        </div>
      )}
    </div>
  );
}

/* ─── Main Puzzle View (Same Subject + Ribbon Term flow as Practice) ─ */
const SUBJECT_META: {
  id: PuzzleSubject;
  label: string;
  emoji: string;
  activeClass: string;
  inactiveClass: string;
}[] = [
  {
    id: 'english',
    label: 'English',
    emoji: '📖',
    activeClass: 'bp-hero-gradient text-white shadow-[0_6px_14px_rgba(111,82,245,0.3)]',
    inactiveClass: 'border border-[#E5DCFF] bg-white text-[#53587A] hover:bg-[#F3EEFF]',
  },
  {
    id: 'hindi',
    label: 'Hindi',
    emoji: '🪔',
    activeClass:
      'bg-gradient-to-r from-[#FF8C42] to-[#F26419] text-white shadow-[0_6px_14px_rgba(242,100,25,0.3)]',
    inactiveClass: 'border border-[#FFE0C4] bg-white text-[#53587A] hover:bg-[#FFF4EA]',
  },
  {
    id: 'malayalam',
    label: 'Malayalam',
    emoji: '🌺',
    activeClass:
      'bg-gradient-to-r from-[#EC4899] to-[#D946EF] text-white shadow-[0_6px_14px_rgba(236,72,153,0.3)]',
    inactiveClass: 'border border-[#FFD0E6] bg-white text-[#53587A] hover:bg-[#FFF0F7]',
  },
  {
    id: 'evs',
    label: 'EVS',
    emoji: '🌱',
    activeClass:
      'bg-gradient-to-r from-[#34C77B] to-[#1FA463] text-white shadow-[0_6px_14px_rgba(31,164,99,0.3)]',
    inactiveClass: 'border border-[#C9EEDB] bg-white text-[#53587A] hover:bg-[#ECFAF2]',
  },
  {
    id: 'science',
    label: 'Science',
    emoji: '🔬',
    activeClass:
      'bg-gradient-to-r from-[#10B981] to-[#047857] text-white shadow-[0_6px_14px_rgba(4,120,87,0.3)]',
    inactiveClass: 'border border-[#A7F3D0] bg-white text-[#53587A] hover:bg-[#ECFDF5]',
  },
  {
    id: 'computer',
    label: 'Computer',
    emoji: '💻',
    activeClass:
      'bg-gradient-to-r from-[#38BDF8] to-[#0284C7] text-white shadow-[0_6px_14px_rgba(2,132,199,0.3)]',
    inactiveClass: 'border border-[#BFE6FF] bg-white text-[#53587A] hover:bg-[#EFF8FF]',
  },
  {
    id: 'gk',
    label: 'GK',
    emoji: '🌍',
    activeClass:
      'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white shadow-[0_6px_14px_rgba(217,119,6,0.3)]',
    inactiveClass: 'border border-[#FDE68A] bg-white text-[#53587A] hover:bg-[#FFFBEB]',
  },
];

export function PuzzleView({ studentClassLevel, onBack, onPuzzleComplete }: PuzzleViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<PuzzleSubject>('english');
  const [selectedTerm, setSelectedTerm] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<PuzzleChapter | null>(null);
  const [active, setActive] = useState<ActivePuzzle>({ type: 'menu' });
  const [stars, setStars] = useState(0);
  const [muted, setMuted] = useState(() => isSfxMuted());
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const handleToggleMute = () => setMuted(toggleSfxMuted());
  const fireConfetti = () => setConfettiTrigger((c) => c + 1);

  const classChapters = useMemo(
    () => getAllPuzzleChapters(studentClassLevel),
    [studentClassLevel]
  );

  const availableSubjects = SUBJECT_META.filter((subj) =>
    classChapters.some((ch) => ch.subject === subj.id)
  );
  const effectiveSubjectMeta =
    availableSubjects.find((s) => s.id === selectedSubject) ??
    availableSubjects[0] ??
    null;

  const subjectChapters = effectiveSubjectMeta
    ? classChapters.filter((ch) => ch.subject === effectiveSubjectMeta.id)
    : [];

  const availableTerms = Array.from(
    new Set(
      subjectChapters
        .map((ch) => ch.term?.trim())
        .filter((t): t is string => Boolean(t))
    )
  ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const effectiveTerm =
    availableTerms.length > 0 && availableTerms.includes(selectedTerm)
      ? selectedTerm
      : (availableTerms[0] ?? '');

  const visibleChapters = subjectChapters.filter(
    (ch) =>
      availableTerms.length === 0 ||
      !ch.term?.trim() ||
      ch.term.trim() === effectiveTerm
  );

  const chapterImagePuzzles = useMemo(
    () => (selectedChapter ? getImagePuzzlesForChapter(selectedChapter) : []),
    [selectedChapter]
  );
  const chapterLetterPuzzles = useMemo(
    () => (selectedChapter ? getLetterPuzzlesForChapter(selectedChapter) : []),
    [selectedChapter]
  );

  const handleBack = () => {
    if (active.type !== 'menu') {
      setActive({ type: 'menu' });
      return;
    }
    if (selectedChapter) {
      setSelectedChapter(null);
      return;
    }
    onBack();
  };

  const backLabel =
    active.type !== 'menu'
      ? `Ch ${selectedChapter?.chapterNumber ?? ''} Puzzles`
      : selectedChapter
        ? 'Chapters'
        : 'Home';

  // Step 1: Subject & Ribbon Term → Choose Chapter (matches PracticeView!)
  if (!selectedChapter && active.type === 'menu') {
    const activeSubjectMeta = effectiveSubjectMeta;
    return (
      <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
        <div className="flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to dashboard"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] transition hover:bg-[#E8EEF5]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-xl font-extrabold text-[#1F2937]">
                Puzzle Zone · Class {studentClassLevel} ICSE
              </h1>
              <p className="text-xs font-medium text-[#6B7280]">
                Choose a subject and chapter to play its puzzles
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFFBEB] px-3 py-1.5 text-xs font-extrabold text-[#92400E] shadow-xs ring-1 ring-[#FDE68A]">
            <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
            {stars} ★
          </span>
        </div>

        {/* Subject Pills (only subjects with chapters in this class) */}
        {availableSubjects.length > 0 && (
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
            {availableSubjects.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSelectedSubject(subj.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 ${
                  effectiveSubjectMeta?.id === subj.id ? subj.activeClass : subj.inactiveClass
                }`}
              >
                <span>{subj.emoji}</span> {subj.label}
              </button>
            ))}
          </div>
        )}

        {/* Term / Ribbon Tabs (only terms/ribbons present for this class & subject) */}
        {availableTerms.length > 0 && (
          <div className="mt-1.5 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {availableTerms.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSelectedTerm(term)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                  effectiveTerm === term
                    ? 'bg-[#4E8A6E] text-white shadow-sm'
                    : 'bg-[#EEF6F1] text-[#4E8A6E] hover:bg-[#E0EFE6]'
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Chapter List */}
        <div className="mt-3 space-y-3">
          {visibleChapters.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#DCE3EC] bg-[#FAFBFD] px-5 py-8 text-center">
              <p className="font-display text-sm font-bold text-[#374151]">
                {activeSubjectMeta
                  ? effectiveTerm
                    ? `${activeSubjectMeta.label} · ${effectiveTerm} puzzles coming soon`
                    : `${activeSubjectMeta.label} puzzles coming soon`
                  : `No puzzles in Class ${studentClassLevel} yet!`}
              </p>
              <p className="mt-1 text-xs text-[#8B98A9]">
                Each chapter will include 1 Image Puzzle and 3–4 Letter Puzzles.
              </p>
            </div>
          ) : (
            visibleChapters.map((chapter) => {
              const imgCount = getImagePuzzlesForChapter(chapter).length;
              const letCount = getLetterPuzzlesForChapter(chapter).length;
              const totalCount = imgCount + letCount;
              const chapterTag =
                chapter.chapterNumber > 0
                  ? `${chapter.subjectLabel} · Ch ${chapter.chapterNumber}`
                  : chapter.subjectLabel === 'English Poem'
                    ? 'English Poem'
                    : chapter.subjectLabel;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    if (totalCount === 0) return;
                    setSelectedChapter(chapter);
                    setActive({ type: 'menu' });
                  }}
                  style={{ borderColor: `${chapter.accentColor}28` }}
                  className={`group flex w-full items-center gap-4 rounded-[26px] border-2 bg-white p-4 text-left shadow-[0_6px_20px_rgba(92,66,214,0.07)] transition sm:p-5 ${
                    totalCount === 0
                      ? 'cursor-default opacity-65'
                      : 'hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(92,66,214,0.14)] active:scale-[0.99]'
                  }`}
                >
                  <div
                    style={{ backgroundColor: chapter.bgColor }}
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-inner transition-transform group-hover:scale-110 group-hover:-rotate-3"
                  >
                    {chapter.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        style={{
                          backgroundColor: chapter.bgColor,
                          color: chapter.accentColor,
                        }}
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide"
                      >
                        {chapterTag}
                      </span>
                      <span className="rounded-full bg-[#FFF7ED] px-2.5 py-0.5 text-[10px] font-extrabold text-[#C2410C]">
                        {totalCount === 0
                          ? 'Coming soon'
                          : `${totalCount} ${totalCount === 1 ? 'Puzzle' : 'Puzzles'}`}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-extrabold text-[#1F2242]">
                      {chapter.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
                      {totalCount === 0
                        ? chapter.subtitle
                        : `${imgCount > 0 ? `${imgCount} Image` : ''}${
                            imgCount > 0 && letCount > 0 ? ' · ' : ''
                          }${letCount > 0 ? `${letCount} Letter` : ''}`}
                    </p>
                  </div>
                  {totalCount > 0 && (
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7C5CFC]" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // Step 2 & 3: Chapter's Puzzles (1 Image + 3–4 Letter) or Active Puzzle Game
  return (
    <div className="mx-auto w-full max-w-4xl px-5 pt-4 pb-32 sm:px-6">
      {/* Top Bar */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-[#1F2242] shadow-sm ring-1 ring-[#EAE4FF] transition hover:bg-[#F4F0FF]"
        >
          <ArrowLeft className="h-4 w-4 text-[#7C5CFC]" />
          {backLabel}
        </button>

        <div className="flex items-center gap-1.5">
          {active.type !== 'menu' && (
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={muted ? 'Turn sound on' : 'Mute sound'}
              className={`flex h-8 w-8 items-center justify-center rounded-full shadow-xs ring-1 transition ${
                muted
                  ? 'bg-[#F1F5F9] text-[#64748B] ring-[#CBD5E1]'
                  : 'bg-[#ECFDF5] text-[#059669] ring-[#A7F3D0]'
              }`}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-3.5 py-1.5 text-xs font-extrabold text-[#92400E] shadow-xs ring-1 ring-[#FDE68A]">
            <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
            {stars} Puzzle Stars
          </span>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-clip rounded-[30px] bg-gradient-to-br from-[#FF9F5A] via-[#FF8845] to-[#FFB46E] text-white shadow-[0_12px_28px_rgba(217,98,24,0.28)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/15" />
        </div>
        <div className="relative z-10 flex items-center justify-between gap-3 p-5 sm:gap-4 sm:p-6">
          <div className="min-w-0 flex-1">
            <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-white/25 px-2.5 py-0.5 text-[10.5px] font-extrabold leading-snug uppercase tracking-wide">
              <Trophy className="h-3 w-3 shrink-0 text-[#FFE45E]" />
              <span className="break-words">
                {active.type === 'menu'
                  ? `${selectedChapter?.subjectLabel} · Chapter ${selectedChapter?.chapterNumber}`
                  : active.type === 'image'
                    ? `Image Puzzle · ${active.item.subjectLabel}`
                    : `Letter Puzzle · ${active.item.chapterLabel}`}
              </span>
            </span>
            <h2 className="mt-1.5 break-words font-display text-xl font-extrabold leading-tight sm:text-2xl">
              {active.type === 'menu' ? selectedChapter?.title : active.item.title}
            </h2>
            <p className="mt-0.5 break-words text-[13px] font-semibold text-white/90">
              {active.type === 'menu' ? selectedChapter?.subtitle : active.item.subtitle}
            </p>
          </div>
          <div className="h-16 w-16 shrink-0 overflow-clip rounded-[20px] bg-white/90 p-1.5 shadow-md sm:h-20 sm:w-20 sm:rounded-[22px]">
            <img
              src="/images/tile3d-puzzle.svg"
              alt="Puzzle game icon"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Chapter's Puzzle Cards (All Image + Letter Puzzles in one clean list) */}
      {active.type === 'menu' && selectedChapter && (
        <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
          {chapterImagePuzzles.map((item) => (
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
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0F6EA8]">
                  <ImageIcon className="h-3 w-3" /> Image Puzzle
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

          {chapterLetterPuzzles.map((item) => (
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
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#047857]">
                  <Type className="h-3 w-3" /> Letter Puzzle
                </span>
                <h4 className="mt-1 font-display text-base font-extrabold text-[#064E3B]">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs font-semibold text-[#334155]">
                  {item.subtitle}
                </p>
                <span className="mt-2 inline-block text-xs font-extrabold text-[#059669]">
                  Solve {item.words.length} questions →
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {active.type === 'image' && (
        <ImagePuzzleBoard
          item={active.item}
          onWin={() => {
            setStars((s) => s + 20);
            fireConfetti();
            onPuzzleComplete?.(active.item.chapterId, active.item.id);
          }}
        />
      )}

      {active.type === 'letter' && (
        <LetterPuzzleBoard
          item={active.item}
          onFindWord={() => setStars((s) => s + 10)}
          onAllFound={() => {
            fireConfetti();
            onPuzzleComplete?.(active.item.chapterId, active.item.id);
          }}
        />
      )}

      <ConfettiBurst trigger={confettiTrigger} />
    </div>
  );
}
