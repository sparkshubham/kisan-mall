import { forwardRef, memo, useCallback, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { Product, TagSettings } from '../types/Product';
import { getTagsPerPage, isCompactLayout } from '../types/Product';
import { chunkProducts } from '../utils/excel';
import { TagGrid } from './TagGrid';

interface PreviewProps {
  products: Product[];
  settings: TagSettings;
}

const A4_ASPECT = 297 / 210;

const PrintPage = memo(function PrintPage({
  pageProducts,
  settings,
  pageIndex,
}: {
  pageProducts: Product[];
  settings: TagSettings;
  pageIndex: number;
}) {
  return (
    <div
      data-print-page={pageIndex}
      className="print-page bg-white"
      style={{
        width: '210mm',
        height: '297mm',
        minHeight: '297mm',
        backgroundColor: '#ffffff',
        pageBreakAfter: 'always',
        breakAfter: 'page',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <TagGrid products={pageProducts} settings={settings} compact={isCompactLayout(settings)} />
    </div>
  );
});

export const PreviewPages = forwardRef<HTMLDivElement, PreviewProps>(
  function PreviewPages({ products, settings }, ref) {
    const tagsPerPage = getTagsPerPage(settings);
    const pages = useMemo(
      () => chunkProducts(products, tagsPerPage),
      [products, tagsPerPage],
    );

    return (
      <div ref={ref} className="print-container">
        {pages.map((pageProducts, index) => (
          <PrintPage
            key={index}
            pageProducts={pageProducts}
            settings={settings}
            pageIndex={index}
          />
        ))}
      </div>
    );
  },
);

export function Preview({ products, settings }: PreviewProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(0.45);

  const tagsPerPage = getTagsPerPage(settings);
  const pages = useMemo(
    () => chunkProducts(products, tagsPerPage),
    [products, tagsPerPage],
  );

  const totalPages = pages.length;

  const goToPage = useCallback(
    (page: number) => {
      setCurrentPage(Math.max(0, Math.min(page, totalPages - 1)));
    },
    [totalPages],
  );

  const adjustZoom = useCallback((delta: number) => {
    setZoom((z) => Math.max(0.2, Math.min(1.2, +(z + delta).toFixed(2))));
  }, []);

  if (products.length === 0) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center">
        <p className="text-lg font-medium text-gray-500">Upload an Excel file to preview tags</p>
        <p className="mt-1 text-sm text-gray-400">
          Required columns: Product Name, MRP, Sale Price
        </p>
      </div>
    );
  }

  const pageProducts = pages[currentPage] ?? [];

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 0}
            className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50 disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[120px] text-center text-sm text-gray-600">
            Page {currentPage + 1} of {totalPages.toLocaleString()}
          </span>
          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage >= totalPages - 1}
            className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50 disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => adjustZoom(-0.1)}
            className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50"
            aria-label="Zoom out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[48px] text-center text-sm text-gray-600">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => adjustZoom(0.1)}
            className="rounded-lg border border-gray-300 p-2 hover:bg-gray-50"
            aria-label="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 items-start justify-center overflow-auto rounded-xl border border-gray-200 bg-gray-100 p-4">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            width: '210mm',
            height: `${210 * A4_ASPECT}mm`,
          }}
        >
          <div
            className="bg-white shadow-xl"
            style={{
              width: '210mm',
              height: '297mm',
            }}
          >
            <TagGrid
              products={pageProducts}
              settings={settings}
              compact={isCompactLayout(settings)}
            />
          </div>
        </div>
      </div>

      <p className="mt-2 text-center text-xs text-gray-500">
        {products.length.toLocaleString()} products · {settings.gridCols}×{settings.gridRows} (
        {tagsPerPage} tags/page) · {totalPages.toLocaleString()} page(s) total
      </p>
    </div>
  );
}
