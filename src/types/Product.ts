export interface Product {
  id: string;
  productName: string;
  mrp: number;
  salePrice: number;
}

export type PaperSize = 'A4';

export interface TagSettings {
  storeName: string;
  storeLogo: string | null;
  backgroundColor: string;
  priceColor: string;
  discountLabel: string;
  discountFontSize: number;
  discountOffsetY: number;
  productNameFontSize: number;
  productNameOffsetY: number;
  showSeparatorLine: boolean;
  separatorLineWidth: number;
  productNameWidth: number;
  priceFontSize: number;
  priceRowOffsetY: number;
  tagWidthPercent: number;
  tagHeightPercent: number;
  pageGap: number;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  tagPadding: number;
  paperSize: PaperSize;
  gridCols: number;
  gridRows: number;
}

export const DEFAULT_TAG_SETTINGS: TagSettings = {
  storeName: 'KISAN',
  storeLogo: null,
  backgroundColor: '#ffffff',
  priceColor: '#000000',
  discountLabel: 'Off',
  discountFontSize: 72,
  discountOffsetY: 0,
  productNameFontSize: 40,
  productNameOffsetY: 0,
  showSeparatorLine: true,
  separatorLineWidth: 1,
  productNameWidth: 100,
  priceFontSize: 32,
  priceRowOffsetY: 0,
  tagWidthPercent: 100,
  tagHeightPercent: 100,
  pageGap: 8,
  borderColor: '#000000',
  borderWidth: 2,
  borderRadius: 12,
  tagPadding: 12,
  paperSize: 'A4',
  gridCols: 2,
  gridRows: 3,
};

export const LAYOUT_PRESETS: { label: string; cols: number; rows: number }[] = [
  { label: '1×1', cols: 1, rows: 1 },
  { label: '1×2', cols: 1, rows: 2 },
  { label: '2×3', cols: 2, rows: 3 },
  { label: '3×3', cols: 3, rows: 3 },
  { label: '4×3', cols: 4, rows: 3 },
  { label: '3×4', cols: 3, rows: 4 },
  { label: '4×4', cols: 4, rows: 4 },
];

export function clampGrid(value: number, min = 1, max = 6): number {
  return Math.min(max, Math.max(min, Math.round(value) || min));
}

export function clampOffset(value: number, min = -80, max = 80): number {
  return Math.min(max, Math.max(min, Math.round(value) || 0));
}

export function getLayoutGrid(settings: Pick<TagSettings, 'gridCols' | 'gridRows'>): {
  cols: number;
  rows: number;
} {
  return {
    cols: clampGrid(settings.gridCols),
    rows: clampGrid(settings.gridRows),
  };
}

export function getTagsPerPage(settings: Pick<TagSettings, 'gridCols' | 'gridRows'>): number {
  const { cols, rows } = getLayoutGrid(settings);
  return cols * rows;
}

export function isCompactLayout(settings: Pick<TagSettings, 'gridCols' | 'gridRows'>): boolean {
  return getTagsPerPage(settings) > 2;
}

export function getSavings(mrp: number, salePrice: number): number {
  return Math.max(0, mrp - salePrice);
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatRupee(amount: number): string {
  return `₹ ${amount.toLocaleString('en-IN')}`;
}
