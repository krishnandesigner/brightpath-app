// Zero-DOM-mutation live reading highlight powered by the CSS Custom Highlight API.
// Highlights the currently spoken words inside any chapter page (exact selection look
// without modifying React-owned text nodes).

interface TextNodeEntry {
  node: Text;
  start: number;
  end: number;
}

interface HighlightRegistry {
  set: (name: string, highlight: unknown) => void;
  delete: (name: string) => void;
}

interface CssWithHighlights {
  highlights?: HighlightRegistry;
}

function getHighlightRegistry(): HighlightRegistry | null {
  if (typeof window === 'undefined' || typeof CSS === 'undefined') return null;
  const cssAny = CSS as unknown as CssWithHighlights;
  const winAny = window as unknown as { Highlight?: new (range: Range) => unknown };
  if (!cssAny.highlights || typeof winAny.Highlight !== 'function') return null;
  return cssAny.highlights;
}

export function clearReadingHighlight(): void {
  const reg = getHighlightRegistry();
  reg?.delete('bp-reading');
}

function collectNormalizedText(root: HTMLElement): {
  text: string;
  entries: TextNodeEntry[];
  origOffsets: number[];
} {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || parent.closest('svg')) {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.getAttribute('aria-hidden') === 'true') {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const entries: TextNodeEntry[] = [];
  const origOffsets: number[] = [];
  let text = '';
  let lastWasSpace = true;

  let current = walker.nextNode();
  while (current) {
    const tNode = current as Text;
    const raw = tNode.nodeValue ?? '';
    const start = origOffsets.length;
    for (let i = 0; i < raw.length; i += 1) {
      const ch = raw[i];
      if (/\s/.test(ch)) {
        if (!lastWasSpace) {
          text += ' ';
          origOffsets.push(start + i);
          lastWasSpace = true;
        }
      } else {
        text += ch;
        origOffsets.push(start + i);
        lastWasSpace = false;
      }
    }
    const end = start + raw.length;
    entries.push({ node: tNode, start, end });
    current = walker.nextNode();
  }

  return { text, entries, origOffsets };
}

function findNodePosition(
  entries: TextNodeEntry[],
  flatOffset: number
): { node: Text; offset: number } | null {
  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    if (flatOffset >= entry.start && flatOffset <= entry.end) {
      return { node: entry.node, offset: flatOffset - entry.start };
    }
  }
  return null;
}

function normalizeForMatch(s: string): string {
  return s
    .replace(/\s+/g, ' ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .trim();
}

export interface HighlightWordOptions {
  root: HTMLElement | null;
  chunk: string;
  progress: number;
  charIndex?: number;
  /** Minimum normalized index inside root text to search forward from */
  searchFrom?: number;
}

/**
 * Highlights the active word/short phrase inside `root` matching `chunk` and returns
 * the chunk's starting offset so subsequent words advance smoothly forward.
 */
export function highlightSpokenPhrase(opts: HighlightWordOptions): number {
  const { root, chunk, progress, charIndex, searchFrom = 0 } = opts;
  const reg = getHighlightRegistry();
  if (!reg || !root) return searchFrom;

  const cleanChunk = normalizeForMatch(chunk);
  if (!cleanChunk) return searchFrom;

  const { text: rawDoc, entries } = collectNormalizedText(root);
  if (entries.length === 0 || !rawDoc) return searchFrom;

  const docLower = rawDoc.toLowerCase().replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
  const chunkLower = cleanChunk.toLowerCase();

  // Locate chunk in page text (preferring forward from searchFrom, then full page)
  let matchStart = docLower.indexOf(chunkLower, Math.max(0, Math.min(searchFrom, docLower.length)));
  if (matchStart === -1) {
    matchStart = docLower.indexOf(chunkLower);
  }
  if (matchStart === -1) {
    // Try matching the first 4 words if punctuation/prefix differs slightly
    const head = chunkLower.split(' ').slice(0, 4).join(' ');
    if (head.length >= 6) {
      matchStart = docLower.indexOf(head, Math.max(0, Math.min(searchFrom, docLower.length)));
      if (matchStart === -1) matchStart = docLower.indexOf(head);
    }
  }
  if (matchStart === -1) return searchFrom;

  // Determine active word index inside the matched phrase
  const words = cleanChunk.split(' ').filter(Boolean);
  if (words.length === 0) return matchStart;

  let wordIdx = 0;
  if (typeof charIndex === 'number' && Number.isFinite(charIndex)) {
    let seen = 0;
    for (let i = 0; i < words.length; i += 1) {
      const nextSeen = seen + words[i].length + 1;
      if (charIndex < nextSeen) {
        wordIdx = i;
        break;
      }
      seen = nextSeen;
      wordIdx = i;
    }
  } else {
    const clamped = Math.max(0, Math.min(0.999, progress));
    wordIdx = Math.min(words.length - 1, Math.floor(clamped * words.length));
  }

  // Highlight a crisp 2-word span (like "The collected") so kids can read smoothly
  const spanCount = words.length > 1 && wordIdx < words.length - 1 ? 2 : 1;
  let relStart = 0;
  for (let i = 0; i < wordIdx; i += 1) {
    relStart += words[i].length + 1;
  }
  let relEnd = relStart;
  for (let i = 0; i < spanCount; i += 1) {
    relEnd += words[wordIdx + i].length + (i > 0 ? 1 : 0);
  }

  // Map normalized indices back to raw Text node positions
  const normDocStart = matchStart + relStart;
  const normDocEnd = matchStart + relEnd;

  // Rebuild raw index lookup directly from raw text nodes
  let normPos = 0;
  let lastSpace = true;
  let rawStartFlat = -1;
  let rawEndFlat = -1;
  let flatCounter = 0;

  for (let i = 0; i < entries.length; i += 1) {
    const nodeVal = entries[i].node.nodeValue ?? '';
    for (let j = 0; j < nodeVal.length; j += 1) {
      const isSp = /\s/.test(nodeVal[j]);
      if (isSp) {
        if (!lastSpace) {
          if (normPos === normDocStart && rawStartFlat === -1) rawStartFlat = flatCounter;
          normPos += 1;
          if (normPos === normDocEnd && rawEndFlat === -1) rawEndFlat = flatCounter;
          lastSpace = true;
        }
      } else {
        if (normPos === normDocStart && rawStartFlat === -1) rawStartFlat = flatCounter;
        normPos += 1;
        if (normPos === normDocEnd && rawEndFlat === -1) rawEndFlat = flatCounter + 1;
        lastSpace = false;
      }
      flatCounter += 1;
      if (rawStartFlat !== -1 && rawEndFlat !== -1) break;
    }
    if (rawStartFlat !== -1 && rawEndFlat !== -1) break;
  }

  if (rawStartFlat === -1 || rawEndFlat === -1 || rawEndFlat <= rawStartFlat) {
    return matchStart;
  }

  const startPos = findNodePosition(entries, rawStartFlat);
  const endPos = findNodePosition(entries, rawEndFlat);
  if (!startPos || !endPos) return matchStart;

  try {
    const range = document.createRange();
    range.setStart(startPos.node, startPos.offset);
    range.setEnd(endPos.node, endPos.offset);
    const winAny = window as unknown as { Highlight: new (r: Range) => unknown };
    reg.set('bp-reading', new winAny.Highlight(range));

    // Gently keep the active spoken phrase comfortably visible without jumpy scrolling
    const rect = range.getBoundingClientRect();
    if (rect.height > 0 && (rect.top < 90 || rect.bottom > window.innerHeight - 100)) {
      const targetEl = startPos.node.parentElement;
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  } catch {
    // Ignore transient range errors during page switches
  }

  return matchStart;
}
