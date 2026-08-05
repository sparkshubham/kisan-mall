import { useCallback, useRef, useState } from 'react';
import { Download, FileSpreadsheet, Loader2, Upload, X } from 'lucide-react';

const SAMPLE_CSV_URL = '/sample-products.csv';

interface UploadExcelProps {
  onFileSelect: (file: File) => void;
  loading: boolean;
  error: string | null;
  warning: string | null;
  fileName: string | null;
  productCount: number;
  onClear: () => void;
}

export function UploadExcel({
  onFileSelect,
  loading,
  error,
  warning,
  fileName,
  productCount,
  onClear,
}: UploadExcelProps) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (file) onFileSelect(file);
    },
    [onFileSelect],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      handleFile(e.dataTransfer.files[0]);
    },
    [handleFile],
  );

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
          dragOver
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        {loading ? (
          <div className="flex flex-col items-center gap-2 text-blue-600">
            <Loader2 className="h-10 w-10 animate-spin" />
            <p className="font-medium">Reading file...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload className="h-10 w-10 text-gray-400" />
            <p className="font-medium text-gray-700">Drag & drop Excel file here</p>
            <p className="text-sm text-gray-500">or click to browse (.xlsx, .xls, .csv)</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
        <a
          href={SAMPLE_CSV_URL}
          download="sample-products.csv"
          className="inline-flex items-center gap-1.5 font-medium text-blue-600 hover:text-blue-700 hover:underline"
        >
          <Download className="h-4 w-4" />
          Download sample CSV
        </a>
        <span className="text-gray-300">|</span>
        <button
          type="button"
          disabled={loading}
          onClick={async () => {
            try {
              const response = await fetch(SAMPLE_CSV_URL);
              const blob = await response.blob();
              const file = new File([blob], 'sample-products.csv', { type: 'text/csv' });
              onFileSelect(file);
            } catch {
              /* handled by parent error state if fetch fails */
            }
          }}
          className="font-medium text-blue-600 hover:text-blue-700 hover:underline disabled:opacity-50"
        >
          Load sample CSV
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {warning && !error && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {warning}
        </div>
      )}

      {fileName && productCount > 0 && (
        <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-green-800">
            <FileSpreadsheet className="h-4 w-4" />
            <span className="font-medium">{fileName}</span>
            <span className="text-green-600">({productCount.toLocaleString()} products)</span>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="rounded p-1 text-green-700 hover:bg-green-100"
            aria-label="Clear file"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
