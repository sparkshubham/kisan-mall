import type { TagSettings } from '../types/Product';
import { clampGrid, DEFAULT_TAG_SETTINGS } from '../types/Product';

const STORAGE_KEY = 'kisan-tag-generator-settings';

function sanitizeSettings(raw: Partial<TagSettings>): TagSettings {
  return {
    ...DEFAULT_TAG_SETTINGS,
    ...raw,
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
