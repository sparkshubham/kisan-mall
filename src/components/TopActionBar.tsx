import { useCallback, useState } from 'react';
import { Download, Loader2, Printer, RotateCcw, Save } from 'lucide-react';
import { exportToPdf } from '../utils/pdf';

interface TopActionBarProps {
  onPrint: () => void;
  printing: boolean;
  onSaveConfig: () => void;
  onResetConfig: () => void;
  notice: string | null;
  disabled: boolean;
  productCount: number;
  printContainerRef: React.RefObject<HTMLDivElement | null>;
}

export function TopActionBar({
  onPrint,
  printing,
  onSaveConfig,
  onResetConfig,
  notice,
  disabled,
  productCount,
  printContainerRef,
}: TopActionBarProps) {
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState('');

  const handlePdfExport = useCallback(async () => {
    const container = printContainerRef.current;
    if (!container?.querySelector('[data-print-page]')) {
      alert('No tags to export. Please upload an Excel file and wait for the preview to load.');
      return;
    }

    setExporting(true);
    setExportProgress('Preparing PDF...');

    try {
      await exportToPdf(container, 'product-tags.pdf', (current, total) => {
        setExportProgress(`Page ${current} of ${total}...`);
      });
    } catch (err) {
      console.error(err);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setExporting(false);
      setExportProgress('');
    }
  }, [printContainerRef]);

  return (
    <div className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onPrint}
              disabled={disabled || printing}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {printing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Preparing print...
                </>
              ) : (
                <>
                  <Printer className="h-4 w-4" />
                  Print Tags
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onSaveConfig}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-600 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Save className="h-4 w-4" />
              Save Configuration
            </button>

            <button
              type="button"
              onClick={onResetConfig}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              title="Reset to defaults"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>

          <button
            type="button"
            onClick={handlePdfExport}
            disabled={disabled || exporting || printing}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {exporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {exportProgress || 'Exporting...'}
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Save as PDF
              </>
            )}
          </button>
        </div>

        {notice && (
          <div className="mt-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
            {notice}
          </div>
        )}

        {!disabled && productCount > 500 && (
          <p className="mt-2 text-xs text-amber-600">
            Large export ({productCount.toLocaleString()} products): PDF may take a few minutes.
          </p>
        )}
      </div>
    </div>
  );
}
