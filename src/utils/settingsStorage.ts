import type { TagSettings } from '../types/Product';
import { clampGrid, clampOffset, DEFAULT_TAG_SETTINGS } from '../types/Product';

const STORAGE_KEY = 'kisan-tag-generator-settings';

function clampSeparatorWidth(value: unknown): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return DEFAULT_TAG_SETTINGS.separatorLineWidth;
  return Math.min(6, Math.max(1, Math.round(n)));
}

function sanitizeSettings(raw: Partial<TagSettings>): TagSettings {
  return {
    ...DEFAULT_TAG_SETTINGS,
    ...raw,
    discountLabel:
      typeof raw.discountLabel === 'string'
        ? raw.discountLabel
        : DEFAULT_TAG_SETTINGS.discountLabel,
    showSeparatorLine:
      typeof raw.showSeparatorLine === 'boolean'
        ? raw.showSeparatorLine
        : DEFAULT_TAG_SETTINGS.showSeparatorLine,
    separatorLineWidth: clampSeparatorWidth(raw.separatorLineWidth),
    discountOffsetY: clampOffset(raw.discountOffsetY ?? DEFAULT_TAG_SETTINGS.discountOffsetY),
    productNameOffsetY: clampOffset(raw.productNameOffsetY ?? DEFAULT_TAG_SETTINGS.productNameOffsetY),
    priceRowOffsetY: clampOffset(raw.priceRowOffsetY ?? DEFAULT_TAG_SETTINGS.priceRowOffsetY),
    gridCols: clampGrid(raw.gridCols ?? DEFAULT_TAG_SETTINGS.gridCols),
    gridRows: clampGrid(raw.gridRows ?? DEFAULT_TAG_SETTINGS.gridRows),
    paperSize: 'A4',
  };
}

export function loadTagSettings(): TagSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_TAG_SETTINGS;
    return sanitizeSettings(JSON.parse(raw) as Partial<TagSettings>);
  } catch {
    return DEFAULT_TAG_SETTINGS;
  }
}

export function saveTagSettings(settings: TagSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function clearTagSettings(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function hasSavedSettings(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
