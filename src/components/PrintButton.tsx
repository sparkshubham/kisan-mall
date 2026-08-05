import { useCallback, useState } from 'react';
import { Download, Loader2, Printer } from 'lucide-react';
import { exportToPdf } from '../utils/pdf';

interface PrintButtonProps {
  onPrint: () => void;
  printing: boolean;
  disabled: boolean;
  productCount: number;
  printContainerRef: React.RefObject<HTMLDivElement | null>;
}

export function PrintButton({
  onPrint,
  printing,
  disabled,
  productCount,
  printContainerRef,
}: PrintButtonProps) {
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
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onPrint}
        disabled={disabled || printing}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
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
        onClick={handlePdfExport}
        disabled={disabled || exporting || printing}
        className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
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

      {!disabled && productCount > 500 && (
        <p className="w-full text-xs text-amber-600">
          Large export ({productCount.toLocaleString()} products): export may take a few minutes.
        </p>
      )}
    </div>
  );
}
