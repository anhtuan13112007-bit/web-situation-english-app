import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignLeft,
  Eraser,
  Highlighter,
  MousePointer2,
  Palette,
  RotateCcw,
  Trash2,
  Type,
  X,
} from 'lucide-react';
import { TabId } from '../types';

export type HighlightToolMode = 'off' | 'selection' | 'word' | 'sentence' | 'eraser';

export interface HighlightManagerProps {
  activeTab: TabId;
  isOpen: boolean;
  onClose: () => void;
  onActiveModeChange?: (mode: HighlightToolMode) => void;
  onCountChange?: (count: number) => void;
}

type HighlightScope = 'selection' | 'word' | 'sentence';

interface RgbColor {
  r: number;
  g: number;
  b: number;
  alpha: number;
}

interface SavedHighlight {
  id: string;
  tabId: TabId;
  text: string;
  prefix: string;
  suffix: string;
  r: number;
  g: number;
  b: number;
  alpha: number;
  scope: HighlightScope;
  createdAt: string;
}

interface TextSpan {
  node: Text;
  start: number;
  end: number;
}

interface QuickBarState {
  range: Range;
  top: number;
  left: number;
}

type HighlightConstructor = new (...ranges: AbstractRange[]) => unknown;
type HighlightsRegistry = Map<string, unknown>;

const HIGHLIGHTS_STORAGE_KEY = 'wse_highlights_v1';
const COLOR_STORAGE_KEY = 'wse_highlight_color_v1';
const STYLE_ELEMENT_ID = 'wse-highlight-styles';
const HIGHLIGHT_ROOT_SELECTOR = '[data-highlight-root="true"]';
const HIGHLIGHT_KEY_PREFIX = 'wse-hl-';
const CONTEXT_LENGTH = 32;

const DEFAULT_COLOR: RgbColor = {
  r: 250,
  g: 204,
  b: 21,
  alpha: 0.45,
};

const PRESET_SWATCHES: { label: string; r: number; g: number; b: number }[] = [
  { label: 'Vàng', r: 250, g: 204, b: 21 },
  { label: 'Xanh lá', r: 74, g: 222, b: 128 },
  { label: 'Xanh dương', r: 96, g: 165, b: 250 },
  { label: 'Hồng', r: 244, g: 114, b: 182 },
  { label: 'Tím', r: 192, g: 132, b: 252 },
  { label: 'Cam', r: 251, g: 146, b: 60 },
];

const QUICK_COLOR_SWATCHES = PRESET_SWATCHES.slice(0, 4);

const TOOL_MODES: {
  id: HighlightToolMode;
  label: string;
  shortHint: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'off',
    label: 'Tắt chế độ bấm',
    shortHint: 'Bôi đen văn bản vẫn hiện thanh Highlight nhanh',
    icon: MousePointer2,
  },
  {
    id: 'selection',
    label: 'Vùng chọn',
    shortHint: 'Bôi đen đoạn bất kỳ để highlight ngay bằng màu đang chọn',
    icon: Highlighter,
  },
  {
    id: 'word',
    label: 'Bấm 1 từ',
    shortHint: 'Bấm trực tiếp vào bất kỳ từ nào để tô sáng cả từ đó',
    icon: Type,
  },
  {
    id: 'sentence',
    label: 'Bấm cả câu',
    shortHint: 'Bấm vào câu bất kỳ để tự động tô sáng trọn vẹn cả câu',
    icon: AlignLeft,
  },
  {
    id: 'eraser',
    label: 'Tẩy 1 vùng',
    shortHint: 'Bấm trực tiếp lên vùng đã tô màu để xóa đúng highlight đó',
    icon: Eraser,
  },
];

const SCOPE_LABELS: Record<HighlightScope, string> = {
  selection: 'Vùng',
  word: 'Từ',
  sentence: 'Câu',
};

const BLOCK_CONTAINER_SELECTOR = 'p, li, h1, h2, h3, h4, h5, h6, td, th, blockquote, div';
const WORD_CHAR_REGEX = /[\p{L}\p{N}'’-]/u;
const SENTENCE_END_CHAR_REGEX = /[.!?\n]/;
const CLOSING_PUNCT_REGEX = /["'”’)\]]/;

function getHighlightConstructor(): HighlightConstructor | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { Highlight?: HighlightConstructor }).Highlight;
}

function getHighlightRegistry(): HighlightsRegistry | undefined {
  if (typeof CSS === 'undefined') return undefined;
  return (CSS as unknown as { highlights?: HighlightsRegistry }).highlights;
}

function clampChannel(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(255, Math.round(value)));
}

function clampAlpha(value: number): number {
  if (!Number.isFinite(value)) return 0.45;
  return Math.max(0.2, Math.min(0.75, Math.round(value * 100) / 100));
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => clampChannel(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace(/^#/, '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function loadSavedHighlights(): SavedHighlight[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HIGHLIGHTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedHighlight =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.tabId === 'string' &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0 &&
        typeof item.r === 'number' &&
        typeof item.g === 'number' &&
        typeof item.b === 'number' &&
        typeof item.alpha === 'number'
    );
  } catch {
    return [];
  }
}

function loadSavedColor(): RgbColor {
  if (typeof window === 'undefined') return DEFAULT_COLOR;
  try {
    const raw = window.localStorage.getItem(COLOR_STORAGE_KEY);
    if (!raw) return DEFAULT_COLOR;
    const parsed = JSON.parse(raw) as Partial<RgbColor>;
    return {
      r: clampChannel(parsed.r ?? DEFAULT_COLOR.r),
      g: clampChannel(parsed.g ?? DEFAULT_COLOR.g),
      b: clampChannel(parsed.b ?? DEFAULT_COLOR.b),
      alpha: clampAlpha(parsed.alpha ?? DEFAULT_COLOR.alpha),
    };
  } catch {
    return DEFAULT_COLOR;
  }
}

function getHighlightRoot(): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  return document.querySelector<HTMLElement>(HIGHLIGHT_ROOT_SELECTOR);
}

function isIgnoredElement(target: EventTarget | null, interactiveIgnore: boolean): boolean {
  if (!(target instanceof Node)) return true;
  const element = target instanceof Element ? target : target.parentElement;
  if (!element) return true;
  if (!element.closest(HIGHLIGHT_ROOT_SELECTOR) && !element.closest('[data-highlight-ui="true"]')) {
    return true;
  }
  if (element.closest('input, textarea, select, [contenteditable="true"], [data-highlight-ui="true"]')) {
    return true;
  }
  if (interactiveIgnore && element.closest('button, a, label, [role="button"]')) {
    return true;
  }
  return false;
}

function isInsideHighlightRoot(node: Node | null): boolean {
  if (!node) return false;
  const root = getHighlightRoot();
  if (!root || !root.contains(node)) return false;
  const element = node instanceof Element ? node : node.parentElement;
  if (!element) return false;
  return !element.closest('input, textarea, select, [contenteditable="true"], [data-highlight-ui="true"]');
}

function collectTextSpans(container: Node): { fullText: string; spans: TextSpan[] } {
  const spans: TextSpan[] = [];
  const parts: string[] = [];
  let cursor = 0;

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest('[data-highlight-ui="true"], script, style, noscript')) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const value = textNode.nodeValue ?? '';
    if (value.length > 0) {
      spans.push({
        node: textNode,
        start: cursor,
        end: cursor + value.length,
      });
      parts.push(value);
      cursor += value.length;
    }
    current = walker.nextNode();
  }

  return { fullText: parts.join(''), spans };
}

function mapOffsetToPoint(spans: TextSpan[], offset: number, isEnd: boolean): { node: Text; offset: number } | null {
  if (spans.length === 0) return null;
  for (let i = 0; i < spans.length; i++) {
    const span = spans[i];
    if (isEnd ? offset <= span.end : offset < span.end) {
      return {
        node: span.node,
        offset: Math.max(0, Math.min(span.node.length, offset - span.start)),
      };
    }
  }
  const last = spans[spans.length - 1];
  return {
    node: last.node,
    offset: last.node.length,
  };
}

function mapPointToOffset(spans: TextSpan[], targetNode: Node, targetOffset: number): number | null {
  if (targetNode.nodeType === Node.TEXT_NODE) {
    const span = spans.find((s) => s.node === targetNode);
    if (!span) return null;
    return span.start + Math.max(0, Math.min((targetNode as Text).length, targetOffset));
  }

  const child = targetNode.childNodes[targetOffset] ?? targetNode.childNodes[Math.max(0, targetOffset - 1)];
  if (!child) return null;
  const span = spans.find((s) => s.node === child || child.contains(s.node));
  if (!span) return null;
  return span.start;
}

function createRangeFromOffsets(spans: TextSpan[], startOffset: number, endOffset: number): Range | null {
  if (endOffset <= startOffset) return null;
  const startPoint = mapOffsetToPoint(spans, startOffset, false);
  const endPoint = mapOffsetToPoint(spans, endOffset, true);
  if (!startPoint || !endPoint) return null;
  const range = document.createRange();
  range.setStart(startPoint.node, startPoint.offset);
  range.setEnd(endPoint.node, endPoint.offset);
  return range;
}

function getCaretPositionFromPoint(x: number, y: number): { node: Node; offset: number } | null {
  const doc = document as Document & {
    caretPositionFromPoint?: (px: number, py: number) => { offsetNode: Node; offset: number } | null;
    caretRangeFromPoint?: (px: number, py: number) => Range | null;
  };

  if (typeof doc.caretPositionFromPoint === 'function') {
    const pos = doc.caretPositionFromPoint(x, y);
    if (pos && pos.offsetNode) {
      return { node: pos.offsetNode, offset: pos.offset };
    }
  }

  if (typeof doc.caretRangeFromPoint === 'function') {
    const range = doc.caretRangeFromPoint(x, y);
    if (range) {
      return { node: range.startContainer, offset: range.startOffset };
    }
  }

  return null;
}

function resolveTextNodeAtCaret(node: Node, offset: number): { node: Text; offset: number } | null {
  if (node.nodeType === Node.TEXT_NODE) {
    return { node: node as Text, offset };
  }
  const child = node.childNodes[offset] ?? node.childNodes[Math.max(0, offset - 1)];
  if (!child) return null;
  if (child.nodeType === Node.TEXT_NODE) {
    return { node: child as Text, offset: 0 };
  }
  const walker = document.createTreeWalker(child, NodeFilter.SHOW_TEXT);
  const firstText = walker.nextNode();
  if (firstText && firstText.nodeType === Node.TEXT_NODE) {
    return { node: firstText as Text, offset: 0 };
  }
  return null;
}

function expandToWordRange(textNode: Text, rawOffset: number): Range | null {
  const text = textNode.nodeValue ?? '';
  if (!text.length) return null;

  let index = Math.max(0, Math.min(text.length - 1, rawOffset));
  if (!WORD_CHAR_REGEX.test(text[index]) && index > 0 && WORD_CHAR_REGEX.test(text[index - 1])) {
    index -= 1;
  }
  if (!WORD_CHAR_REGEX.test(text[index])) {
    return null;
  }

  let start = index;
  let end = index + 1;
  while (start > 0 && WORD_CHAR_REGEX.test(text[start - 1])) {
    start -= 1;
  }
  while (end < text.length && WORD_CHAR_REGEX.test(text[end])) {
    end += 1;
  }

  const range = document.createRange();
  range.setStart(textNode, start);
  range.setEnd(textNode, end);
  return range;
}

function expandSelectionToWordRange(selectionRange: Range): Range | null {
  const startResolved = resolveTextNodeAtCaret(selectionRange.startContainer, selectionRange.startOffset);
  if (!startResolved) return null;

  const endResolved = resolveTextNodeAtCaret(selectionRange.endContainer, selectionRange.endOffset);
  if (endResolved && endResolved.node === startResolved.node) {
    const text = startResolved.node.nodeValue ?? '';
    let start = Math.max(0, Math.min(text.length - 1, startResolved.offset));
    let end = Math.max(start + 1, Math.min(text.length, endResolved.offset));

    while (start > 0 && WORD_CHAR_REGEX.test(text[start - 1])) {
      start -= 1;
    }
    while (end < text.length && WORD_CHAR_REGEX.test(text[end])) {
      end += 1;
    }

    const slice = text.slice(start, end).trim();
    if (!slice) return null;
    const range = document.createRange();
    range.setStart(startResolved.node, start);
    range.setEnd(startResolved.node, end);
    return range;
  }

  return expandToWordRange(startResolved.node, startResolved.offset);
}

function findNearestBlockContainer(node: Node, root: HTMLElement): HTMLElement {
  const el = node instanceof Element ? node : node.parentElement;
  const candidate = el?.closest<HTMLElement>(BLOCK_CONTAINER_SELECTOR);
  if (candidate && root.contains(candidate)) {
    return candidate;
  }
  return root;
}

function expandOffsetsToSentence(
  fullText: string,
  startAnchor: number,
  endAnchor: number
): { start: number; end: number } | null {
  if (!fullText.trim()) return null;

  let start = Math.max(0, Math.min(fullText.length - 1, startAnchor));
  let end = Math.max(start + 1, Math.min(fullText.length, endAnchor));

  while (start > 0 && !SENTENCE_END_CHAR_REGEX.test(fullText[start - 1])) {
    start -= 1;
  }
  while (start < end && /\s/.test(fullText[start])) {
    start += 1;
  }

  let cursor = Math.max(start, end - 1);
  while (cursor < fullText.length && !SENTENCE_END_CHAR_REGEX.test(fullText[cursor])) {
    cursor += 1;
  }
  if (cursor < fullText.length && SENTENCE_END_CHAR_REGEX.test(fullText[cursor])) {
    if (fullText[cursor] === '\n') {
      end = cursor;
    } else {
      end = cursor + 1;
      while (end < fullText.length && /[.!?]/.test(fullText[end])) {
        end += 1;
      }
      while (end < fullText.length && CLOSING_PUNCT_REGEX.test(fullText[end])) {
        end += 1;
      }
    }
  } else {
    end = fullText.length;
  }

  while (end > start && /\s/.test(fullText[end - 1])) {
    end -= 1;
  }

  if (end <= start) return null;
  return { start, end };
}

function expandPointToSentenceRange(node: Node, offset: number, root: HTMLElement): Range | null {
  const block = findNearestBlockContainer(node, root);
  const { fullText, spans } = collectTextSpans(block);
  const clickOffset = mapPointToOffset(spans, node, offset);
  if (clickOffset === null) return null;

  const bounds = expandOffsetsToSentence(fullText, clickOffset, clickOffset + 1);
  if (!bounds) return null;
  return createRangeFromOffsets(spans, bounds.start, bounds.end);
}

function expandSelectionToSentenceRange(selectionRange: Range, root: HTMLElement): Range | null {
  const block = findNearestBlockContainer(selectionRange.commonAncestorContainer, root);
  const { fullText, spans } = collectTextSpans(block);
  const startOffset = mapPointToOffset(spans, selectionRange.startContainer, selectionRange.startOffset);
  const endOffset = mapPointToOffset(spans, selectionRange.endContainer, selectionRange.endOffset);
  if (startOffset === null || endOffset === null) return null;

  const bounds = expandOffsetsToSentence(
    fullText,
    Math.min(startOffset, endOffset),
    Math.max(startOffset, endOffset)
  );
  if (!bounds) return null;
  return createRangeFromOffsets(spans, bounds.start, bounds.end);
}

function extractContextFromRange(
  range: Range,
  root: HTMLElement
): { text: string; prefix: string; suffix: string } | null {
  const { fullText, spans } = collectTextSpans(root);
  const startOffset = mapPointToOffset(spans, range.startContainer, range.startOffset);
  const endOffset = mapPointToOffset(spans, range.endContainer, range.endOffset);
  if (startOffset === null || endOffset === null || endOffset <= startOffset) {
    const rawText = range.toString().trim();
    if (!rawText) return null;
    return { text: rawText, prefix: '', suffix: '' };
  }

  let s = startOffset;
  let e = endOffset;
  while (s < e && /\s/.test(fullText[s])) s += 1;
  while (e > s && /\s/.test(fullText[e - 1])) e -= 1;

  const text = fullText.slice(s, e);
  if (!text.trim()) return null;

  const prefix = fullText.slice(Math.max(0, s - CONTEXT_LENGTH), s);
  const suffix = fullText.slice(e, Math.min(fullText.length, e + CONTEXT_LENGTH));
  return { text, prefix, suffix };
}

function computeContextScore(
  fullText: string,
  index: number,
  length: number,
  prefix: string,
  suffix: string
): number {
  let score = 0;

  if (prefix) {
    const actualPrefix = fullText.slice(Math.max(0, index - prefix.length), index);
    const minLen = Math.min(actualPrefix.length, prefix.length);
    for (let i = 1; i <= minLen; i++) {
      if (actualPrefix[actualPrefix.length - i] === prefix[prefix.length - i]) {
        score += 2;
      } else {
        break;
      }
    }
  }

  if (suffix) {
    const afterStart = index + length;
    const actualSuffix = fullText.slice(afterStart, afterStart + suffix.length);
    const minLen = Math.min(actualSuffix.length, suffix.length);
    for (let i = 0; i < minLen; i++) {
      if (actualSuffix[i] === suffix[i]) {
        score += 2;
      } else {
        break;
      }
    }
  }

  return score;
}

function resolveHighlightRange(
  item: SavedHighlight,
  fullText: string,
  spans: TextSpan[]
): Range | null {
  if (!item.text) return null;

  const occurrences: number[] = [];
  let searchFrom = 0;
  while (searchFrom <= fullText.length - item.text.length) {
    const found = fullText.indexOf(item.text, searchFrom);
    if (found === -1) break;
    occurrences.push(found);
    searchFrom = found + Math.max(1, item.text.length);
  }

  if (occurrences.length === 0) return null;

  let bestIndex = occurrences[0];
  if (occurrences.length > 1) {
    let bestScore = -1;
    for (const idx of occurrences) {
      const score = computeContextScore(fullText, idx, item.text.length, item.prefix, item.suffix);
      if (score > bestScore) {
        bestScore = score;
        bestIndex = idx;
      }
    }
  }

  return createRangeFromOffsets(spans, bestIndex, bestIndex + item.text.length);
}

function createHighlightId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `hl-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const HighlightManager: React.FC<HighlightManagerProps> = ({
  activeTab,
  isOpen,
  onClose,
  onActiveModeChange,
  onCountChange,
}) => {
  const [toolMode, setToolMode] = useState<HighlightToolMode>('off');
  const [color, setColor] = useState<RgbColor>(loadSavedColor);
  const [highlights, setHighlights] = useState<SavedHighlight[]>(loadSavedHighlights);
  const [quickBar, setQuickBar] = useState<QuickBarState | null>(null);

  const resolvedRangesRef = useRef<Map<string, Range>>(new Map());
  const registeredKeysRef = useRef<Set<string>>(new Set());

  const isApiSupported = useMemo(
    () => Boolean(getHighlightRegistry() && getHighlightConstructor()),
    []
  );

  const currentTabHighlights = useMemo(
    () => highlights.filter((item) => item.tabId === activeTab),
    [highlights, activeTab]
  );

  const hexColor = useMemo(() => rgbToHex(color.r, color.g, color.b), [color.r, color.g, color.b]);

  // Persist highlights & notify parent count
  useEffect(() => {
    try {
      window.localStorage.setItem(HIGHLIGHTS_STORAGE_KEY, JSON.stringify(highlights));
    } catch {
      // Ignore storage quota errors
    }
    onCountChange?.(highlights.length);
  }, [highlights, onCountChange]);

  // Persist active RGB color
  useEffect(() => {
    try {
      window.localStorage.setItem(COLOR_STORAGE_KEY, JSON.stringify(color));
    } catch {
      // Ignore storage quota errors
    }
  }, [color]);

  // Sync dataset attribute and notify parent mode
  useEffect(() => {
    document.documentElement.dataset.highlightMode = toolMode;
    onActiveModeChange?.(toolMode);
    return () => {
      delete document.documentElement.dataset.highlightMode;
    };
  }, [toolMode, onActiveModeChange]);

  // Sync CSS.highlights & managed <style id="wse-highlight-styles">
  const syncHighlights = useCallback(() => {
    const registry = getHighlightRegistry();
    const HighlightCtor = getHighlightConstructor();
    resolvedRangesRef.current.clear();

    if (!registry || !HighlightCtor) return;

    // Clear previously registered keys from this manager
    for (const prevKey of registeredKeysRef.current) {
      registry.delete(prevKey);
    }
    registeredKeysRef.current.clear();

    const root = getHighlightRoot();
    let styleEl = document.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null;

    if (!root || currentTabHighlights.length === 0) {
      if (styleEl) {
        styleEl.textContent = '';
      }
      return;
    }

    const { fullText, spans } = collectTextSpans(root);
    const groupedByColor = new Map<
      string,
      { r: number; g: number; b: number; alpha: number; ranges: Range[] }
    >();

    for (const item of currentTabHighlights) {
      const range = resolveHighlightRange(item, fullText, spans);
      if (!range) continue;

      resolvedRangesRef.current.set(item.id, range);

      const alphaPct = Math.round(clampAlpha(item.alpha) * 100);
      const colorKey = `${HIGHLIGHT_KEY_PREFIX}${clampChannel(item.r)}-${clampChannel(
        item.g
      )}-${clampChannel(item.b)}-${alphaPct}`;

      const existing = groupedByColor.get(colorKey);
      if (existing) {
        existing.ranges.push(range);
      } else {
        groupedByColor.set(colorKey, {
          r: clampChannel(item.r),
          g: clampChannel(item.g),
          b: clampChannel(item.b),
          alpha: clampAlpha(item.alpha),
          ranges: [range],
        });
      }
    }

    const cssRules: string[] = [];
    for (const [key, bucket] of groupedByColor.entries()) {
      registry.set(key, new HighlightCtor(...bucket.ranges));
      registeredKeysRef.current.add(key);
      cssRules.push(
        `::highlight(${key}) { background-color: rgba(${bucket.r}, ${bucket.g}, ${bucket.b}, ${bucket.alpha}); color: inherit; }`
      );
    }

    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = STYLE_ELEMENT_ID;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = cssRules.join('\n');
  }, [currentTabHighlights]);

  // Re-hydrate on tab / highlight change & MutationObserver on [data-highlight-root="true"]
  useEffect(() => {
    syncHighlights();

    const root = getHighlightRoot();
    if (!root) return;

    let timer: number | undefined;
    const observer = new MutationObserver((mutations) => {
      const hasRelevantMutation = mutations.some((m) => {
        const targetEl =
          m.target instanceof Element ? m.target : m.target.parentElement;
        return !targetEl?.closest('[data-highlight-ui="true"]');
      });
      if (!hasRelevantMutation) return;

      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
      timer = window.setTimeout(() => {
        syncHighlights();
      }, 60);
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };
  }, [syncHighlights, activeTab]);

  // Clean up CSS highlights & style tag on unmount
  useEffect(() => {
    return () => {
      const registry = getHighlightRegistry();
      if (registry) {
        for (const key of registeredKeysRef.current) {
          registry.delete(key);
        }
      }
      registeredKeysRef.current.clear();
      const styleEl = document.getElementById(STYLE_ELEMENT_ID);
      if (styleEl) {
        styleEl.remove();
      }
    };
  }, []);

  // Save a highlight from a DOM Range
  const addHighlightFromRange = useCallback(
    (range: Range, scope: HighlightScope, overrideColor?: Partial<RgbColor>): boolean => {
      const root = getHighlightRoot();
      if (!root) return false;
      if (!isInsideHighlightRoot(range.commonAncestorContainer)) return false;

      const context = extractContextFromRange(range, root);
      if (!context) return false;

      const appliedColor: RgbColor = {
        r: clampChannel(overrideColor?.r ?? color.r),
        g: clampChannel(overrideColor?.g ?? color.g),
        b: clampChannel(overrideColor?.b ?? color.b),
        alpha: clampAlpha(overrideColor?.alpha ?? color.alpha),
      };

      const newItem: SavedHighlight = {
        id: createHighlightId(),
        tabId: activeTab,
        text: context.text,
        prefix: context.prefix,
        suffix: context.suffix,
        r: appliedColor.r,
        g: appliedColor.g,
        b: appliedColor.b,
        alpha: appliedColor.alpha,
        scope,
        createdAt: new Date().toISOString(),
      };

      setHighlights((prev) => [newItem, ...prev]);
      return true;
    },
    [activeTab, color]
  );

  // Clear Quick Bar on scroll or tab switch
  useEffect(() => {
    setQuickBar(null);
  }, [activeTab]);

  useEffect(() => {
    if (!quickBar) return;
    const hideQuickBar = () => setQuickBar(null);
    window.addEventListener('scroll', hideQuickBar, { passive: true, capture: true });
    return () => {
      window.removeEventListener('scroll', hideQuickBar, { capture: true });
    };
  }, [quickBar]);

  // Escape key handling
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (quickBar) {
        setQuickBar(null);
        return;
      }
      if (isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quickBar, isOpen, onClose]);

  // Global mouseup handler for drag selections (both selection mode & automatic Quick Bar)
  useEffect(() => {
    const handleMouseUp = (event: MouseEvent) => {
      if (event.button !== 0) return;

      const targetEl = event.target instanceof Element ? event.target : null;
      if (targetEl?.closest('[data-highlight-ui="true"]')) {
        return;
      }

      if (toolMode === 'eraser') {
        setQuickBar(null);
        return;
      }

      window.setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
          setQuickBar(null);
          return;
        }

        const range = selection.getRangeAt(0);
        const selectedText = range.toString().trim();
        if (!selectedText) {
          setQuickBar(null);
          return;
        }

        if (!isInsideHighlightRoot(range.commonAncestorContainer)) {
          setQuickBar(null);
          return;
        }

        if (toolMode === 'selection') {
          const added = addHighlightFromRange(range.cloneRange(), 'selection');
          if (added) {
            selection.removeAllRanges();
            setQuickBar(null);
          }
          return;
        }

        const rect = range.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
          setQuickBar(null);
          return;
        }

        const barWidth = 340;
        const clampedLeft = Math.max(
          12,
          Math.min(window.innerWidth - barWidth - 12, rect.left + rect.width / 2 - barWidth / 2)
        );
        const placeAbove = rect.top > 68;
        const top = placeAbove ? rect.top - 54 : Math.min(window.innerHeight - 60, rect.bottom + 10);

        setQuickBar({
          range: range.cloneRange(),
          top,
          left: clampedLeft,
        });
      }, 0);
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, [toolMode, addHighlightFromRange]);

  // Click handler for 1-word, whole-sentence, and eraser modes
  useEffect(() => {
    if (toolMode !== 'word' && toolMode !== 'sentence' && toolMode !== 'eraser') {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey) return;
      if (isIgnoredElement(event.target, true)) return;

      const root = getHighlightRoot();
      if (!root) return;

      if (toolMode === 'eraser') {
        const tolerance = 2;
        for (const item of currentTabHighlights) {
          const range = resolvedRangesRef.current.get(item.id);
          if (!range) continue;
          const rects = range.getClientRects();
          for (let i = 0; i < rects.length; i++) {
            const rect = rects[i];
            if (
              event.clientX >= rect.left - tolerance &&
              event.clientX <= rect.right + tolerance &&
              event.clientY >= rect.top - tolerance &&
              event.clientY <= rect.bottom + tolerance
            ) {
              setHighlights((prev) => prev.filter((h) => h.id !== item.id));
              return;
            }
          }
        }
        return;
      }

      // Ignore click if user dragged a non-empty text selection
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed && selection.toString().trim().length > 0) {
        return;
      }

      const caret = getCaretPositionFromPoint(event.clientX, event.clientY);
      if (!caret || !isInsideHighlightRoot(caret.node)) return;

      if (toolMode === 'word') {
        const resolved = resolveTextNodeAtCaret(caret.node, caret.offset);
        if (!resolved) return;
        const wordRange = expandToWordRange(resolved.node, resolved.offset);
        if (wordRange) {
          addHighlightFromRange(wordRange, 'word');
        }
        return;
      }

      if (toolMode === 'sentence') {
        const sentenceRange = expandPointToSentenceRange(caret.node, caret.offset, root);
        if (sentenceRange) {
          addHighlightFromRange(sentenceRange, 'sentence');
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [toolMode, currentTabHighlights, addHighlightFromRange]);

  const handleQuickHighlight = (scope: HighlightScope, overrideColor?: { r: number; g: number; b: number }) => {
    if (!quickBar) return;
    const root = getHighlightRoot();
    if (!root) return;

    let targetRange: Range | null = quickBar.range;
    if (scope === 'word') {
      targetRange = expandSelectionToWordRange(quickBar.range);
    } else if (scope === 'sentence') {
      targetRange = expandSelectionToSentenceRange(quickBar.range, root);
    }

    if (targetRange) {
      addHighlightFromRange(targetRange, scope, overrideColor);
    }

    if (overrideColor) {
      setColor((prev) => ({
        ...prev,
        r: overrideColor.r,
        g: overrideColor.g,
        b: overrideColor.b,
      }));
    }

    window.getSelection()?.removeAllRanges();
    setQuickBar(null);
  };

  const handleRemoveSingle = (id: string) => {
    setHighlights((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCurrentTab = () => {
    setHighlights((prev) => prev.filter((item) => item.tabId !== activeTab));
  };

  const handleClearAll = () => {
    setHighlights([]);
  };

  const handleNativeColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rgb = hexToRgb(event.target.value);
    if (!rgb) return;
    setColor((prev) => ({ ...prev, ...rgb }));
  };

  const activeModeInfo = TOOL_MODES.find((m) => m.id === toolMode) ?? TOOL_MODES[0];

  return (
    <>
      {/* Floating Quick Highlight Bar on drag selection */}
      {quickBar && (
        <div
          data-highlight-ui="true"
          style={{ top: `${quickBar.top}px`, left: `${quickBar.left}px` }}
          className="fixed z-[60] flex flex-wrap items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl text-xs"
          onMouseDown={(e) => e.preventDefault()}
        >
          <button
            type="button"
            onClick={() => handleQuickHighlight('selection')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-[#1B365D] dark:bg-blue-600 text-white hover:opacity-90 transition cursor-pointer"
          >
            <Highlighter className="w-3.5 h-3.5" />
            Highlight vùng chọn
          </button>
          <button
            type="button"
            onClick={() => handleQuickHighlight('sentence')}
            className="px-2 py-1.5 rounded-lg font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            Cả câu
          </button>
          <button
            type="button"
            onClick={() => handleQuickHighlight('word')}
            className="px-2 py-1.5 rounded-lg font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            1 Từ
          </button>

          <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" />

          {QUICK_COLOR_SWATCHES.map((swatch) => (
            <button
              key={swatch.label}
              type="button"
              title={`Tô nhanh màu ${swatch.label}`}
              onClick={() => handleQuickHighlight('selection', swatch)}
              className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 hover:scale-110 transition cursor-pointer"
              style={{ backgroundColor: `rgb(${swatch.r}, ${swatch.g}, ${swatch.b})` }}
            />
          ))}

          <button
            type="button"
            title={`Dùng màu RGB hiện tại (${hexColor})`}
            onClick={() => handleQuickHighlight('selection')}
            className="w-5 h-5 rounded-full ring-2 ring-[#1B365D] dark:ring-blue-400 ring-offset-1 dark:ring-offset-slate-900 hover:scale-110 transition cursor-pointer"
            style={{ backgroundColor: `rgb(${color.r}, ${color.g}, ${color.b})` }}
          />
        </div>
      )}

      {/* Dockable / Floating RGB Highlighter Panel */}
      {isOpen && (
        <aside
          data-highlight-ui="true"
          aria-label="Bảng điều khiển Highlight RGB"
          className="fixed right-3 sm:right-5 bottom-20 md:bottom-5 z-50 w-[calc(100vw-24px)] sm:w-[375px] max-h-[82vh] flex flex-col rounded-2xl bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <Highlighter className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#1B365D] dark:text-slate-100 leading-tight">
                  Bút Highlight RGB
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tab hiện tại: {currentTabHighlights.length} • Tổng: {highlights.length}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bảng Highlight"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {!isApiSupported && (
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 text-xs text-amber-800 dark:text-amber-200">
                Trình duyệt hiện tại chưa hỗ trợ CSS Custom Highlight API. Vui lòng dùng Chrome, Edge hoặc Safari bản mới để hiển thị màu tô sáng trực tiếp.
              </div>
            )}

            {/* Mode Selector */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Chế độ Highlight
                </span>
                <span className="text-[11px] font-medium text-[#2E6B9E] dark:text-blue-400">
                  {activeModeInfo.label}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {TOOL_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = toolMode === mode.id;
                  const isEraser = mode.id === 'eraser';
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setToolMode(mode.id)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        mode.id === 'off' ? 'col-span-2' : ''
                      } ${
                        isActive
                          ? isEraser
                            ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                            : 'bg-[#1B365D] dark:bg-blue-600 text-white border-[#1B365D] dark:border-blue-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {activeModeInfo.shortHint}
              </p>
            </section>

            {/* Full RGB Color Picker */}
            <section className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700/80">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <Palette className="w-3.5 h-3.5" />
                  Tùy chỉnh màu RGB
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    rgb({color.r}, {color.g}, {color.b}) • {hexColor}
                  </span>
                </div>
              </div>

              {/* Preview + Native Color Input */}
              <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-700 dark:text-slate-200">
                  Xem trước:{' '}
                  <span
                    className="px-1.5 py-0.5 rounded font-semibold"
                    style={{
                      backgroundColor: `rgba(${color.r}, ${color.g}, ${color.b}, ${color.alpha})`,
                    }}
                  >
                    Highlight mẫu
                  </span>
                </div>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 cursor-pointer">
                  <span>Chọn màu</span>
                  <input
                    type="color"
                    value={hexColor}
                    onChange={handleNativeColorChange}
                    aria-label="Chọn màu từ bảng màu"
                    className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>

              {/* 6 Preset Swatches */}
              <div className="flex items-center justify-between gap-1.5">
                {PRESET_SWATCHES.map((swatch) => {
                  const selected =
                    color.r === swatch.r && color.g === swatch.g && color.b === swatch.b;
                  return (
                    <button
                      key={swatch.label}
                      type="button"
                      title={swatch.label}
                      onClick={() =>
                        setColor((prev) => ({
                          ...prev,
                          r: swatch.r,
                          g: swatch.g,
                          b: swatch.b,
                        }))
                      }
                      className={`flex-1 h-7 rounded-lg border transition cursor-pointer ${
                        selected
                          ? 'ring-2 ring-[#1B365D] dark:ring-blue-400 ring-offset-1 dark:ring-offset-slate-900 border-white'
                          : 'border-slate-300 dark:border-slate-600 hover:scale-105'
                      }`}
                      style={{ backgroundColor: `rgb(${swatch.r}, ${swatch.g}, ${swatch.b})` }}
                    />
                  );
                })}
              </div>

              {/* RGB & Alpha Sliders */}
              <div className="space-y-2 text-xs">
                <label className="grid grid-cols-[24px_1fr_32px] items-center gap-2">
                  <span className="font-bold text-rose-600 dark:text-rose-400">R</span>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={color.r}
                    onChange={(e) => setColor((prev) => ({ ...prev, r: Number(e.target.value) }))}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                  <span className="text-right font-mono text-slate-600 dark:text-slate-300">
                    {color.r}
                  </span>
                </label>

                <label className="grid grid-cols-[24px_1fr_32px] items-center gap-2">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">G</span>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={color.g}
                    onChange={(e) => setColor((prev) => ({ ...prev, g: Number(e.target.value) }))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                  <span className="text-right font-mono text-slate-600 dark:text-slate-300">
                    {color.g}
                  </span>
                </label>

                <label className="grid grid-cols-[24px_1fr_32px] items-center gap-2">
                  <span className="font-bold text-blue-600 dark:text-blue-400">B</span>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={color.b}
                    onChange={(e) => setColor((prev) => ({ ...prev, b: Number(e.target.value) }))}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                  <span className="text-right font-mono text-slate-600 dark:text-slate-300">
                    {color.b}
                  </span>
                </label>

                <label className="grid grid-cols-[56px_1fr_36px] items-center gap-2 pt-1">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">Độ đậm</span>
                  <input
                    type="range"
                    min={20}
                    max={75}
                    value={Math.round(color.alpha * 100)}
                    onChange={(e) =>
                      setColor((prev) => ({
                        ...prev,
                        alpha: clampAlpha(Number(e.target.value) / 100),
                      }))
                    }
                    className="w-full accent-[#1B365D] dark:accent-blue-500 cursor-pointer"
                  />
                  <span className="text-right font-mono text-slate-600 dark:text-slate-300">
                    {Math.round(color.alpha * 100)}%
                  </span>
                </label>
              </div>
            </section>

            {/* Saved Highlights for Current Tab */}
            <section className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Đã highlight ở tab này ({currentTabHighlights.length})
                </span>
              </div>

              {currentTabHighlights.length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-slate-500 italic py-2">
                  Chưa có đoạn highlight nào ở tab này. Hãy bôi đen văn bản hoặc chọn chế độ bấm 1 từ / cả câu.
                </p>
              ) : (
                <ul className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                  {currentTabHighlights.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 text-xs"
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0 mt-0.5 border border-black/15"
                        style={{
                          backgroundColor: `rgba(${item.r}, ${item.g}, ${item.b}, ${Math.max(
                            0.55,
                            item.alpha
                          )})`,
                        }}
                      />
                      <span className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-700 text-[10px] font-semibold text-slate-700 dark:text-slate-200 shrink-0">
                        {SCOPE_LABELS[item.scope]}
                      </span>
                      <span className="flex-1 text-slate-700 dark:text-slate-200 line-clamp-2 break-words">
                        {item.text}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSingle(item.id)}
                        aria-label="Xóa highlight này"
                        title="Xóa highlight này"
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* Footer Clear Actions */}
          <div className="flex items-center gap-2 px-4 py-3 border-t border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/60">
            <button
              type="button"
              disabled={currentTabHighlights.length === 0}
              onClick={handleClearCurrentTab}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Xóa tab này
            </button>
            <button
              type="button"
              disabled={highlights.length === 0}
              onClick={handleClearAll}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Xóa toàn bộ
            </button>
          </div>
        </aside>
      )}
    </>
  );
};
