export interface Product {
  id: string;
  productName: string;
  mrp: number;
  salePrice: number;
}

export type LayoutType = 1 | 2 | 6 | 9 | 12;

export type PaperSize = 'A4';

export interface TagSettings {
  storeName: string;
  storeLogo: string | null;
  backgroundColor: string;
  priceColor: string;
  discountFontSize: number;
  productNameFontSize: number;
  productNameWidth: number;
  priceFontSize: number;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  tagPadding: number;
  paperSize: PaperSize;
  layout: LayoutType;
}

export const DEFAULT_TAG_SETTINGS: TagSettings = {
  storeName: 'KISAN',
  storeLogo: null,
  backgroundColor: '#ffffff',
  priceColor: '#000000',
  discountFontSize: 72,
  productNameFontSize: 40,
  productNameWidth: 100,
  priceFontSize: 32,
  borderColor: '#000000',
  borderWidth: 2,
  borderRadius: 12,
  tagPadding: 12,
  paperSize: 'A4',
  layout: 6,
};

export const LAYOUT_OPTIONS: { value: LayoutType; label: string; cols: number; rows: number }[] = [
  { value: 1, label: '1 Tag', cols: 1, rows: 1 },
  { value: 2, label: '2 Tags', cols: 1, rows: 2 },
  { value: 6, label: '6 Tags (2×3)', cols: 2, rows: 3 },
  { value: 9, label: '9 Tags (3×3)', cols: 3, rows: 3 },
  { value: 12, label: '12 Tags (3×4)', cols: 3, rows: 4 },
];

export function getLayoutGrid(layout: LayoutType): { cols: number; rows: number } {
  const option = LAYOUT_OPTIONS.find((o) => o.value === layout);
  return { cols: option?.cols ?? 2, rows: option?.rows ?? 3 };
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
