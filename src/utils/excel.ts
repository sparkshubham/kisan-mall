import * as XLSX from 'xlsx';
import type { Product } from '../types/Product';

export const REQUIRED_COLUMNS = ['Product Name', 'MRP', 'Sale Price'] as const;

export interface ParseResult {
  products: Product[];
  error?: string;
}

function normalizeHeader(header: string): string {
  return header.trim().toLowerCase();
}

function findColumnIndex(headers: string[], target: string): number {
  const normalized = normalizeHeader(target);
  return headers.findIndex((h) => normalizeHeader(h) === normalized);
}

function parseNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = typeof value === 'number' ? value : parseFloat(String(value).replace(/[,₹\s]/g, ''));
  return Number.isFinite(num) ? num : null;
}

export async function parseExcelFile(file: File): Promise<ParseResult> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });
  const sheetName = workbook.SheetNames[0];

  if (!sheetName) {
    return { products: [], error: 'The file contains no sheets.' };
  }

  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });

  if (rows.length === 0) {
    return { products: [], error: 'The file contains no data rows.' };
  }

  const headers = Object.keys(rows[0]);
  const missingColumns = REQUIRED_COLUMNS.filter(
    (col) => findColumnIndex(headers, col) === -1,
  );

  if (missingColumns.length > 0) {
    return {
      products: [],
      error: `Missing required columns: ${missingColumns.join(', ')}`,
    };
  }

  const nameIdx = findColumnIndex(headers, 'Product Name');
  const mrpIdx = findColumnIndex(headers, 'MRP');
  const saleIdx = findColumnIndex(headers, 'Sale Price');

  const nameKey = headers[nameIdx];
  const mrpKey = headers[mrpIdx];
  const saleKey = headers[saleIdx];

  const products: Product[] = [];
  const errors: string[] = [];

  rows.forEach((row, index) => {
    const productName = String(row[nameKey] ?? '').trim();
    const mrp = parseNumber(row[mrpKey]);
    const salePrice = parseNumber(row[saleKey]);

    if (!productName) return;

    if (mrp === null || salePrice === null) {
      errors.push(`Row ${index + 2}: invalid MRP or Sale Price`);
      return;
    }

    products.push({
      id: `product-${index}`,
      productName,
      mrp,
      salePrice,
    });
  });

  if (products.length === 0) {
    return {
      products: [],
      error: errors.length > 0 ? errors.slice(0, 5).join('; ') : 'No valid products found.',
    };
  }

  return { products, error: errors.length > 0 ? `${errors.length} row(s) skipped due to invalid data.` : undefined };
}

export function chunkProducts<T>(items: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize));
  }
  return chunks;
}
