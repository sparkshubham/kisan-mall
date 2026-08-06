import { Tag } from 'lucide-react';
import { useExcel } from '../hooks/useExcel';
import { usePrint } from '../hooks/usePrint';
import { useTagSettings } from '../hooks/useTagSettings';
import { UploadExcel } from '../components/UploadExcel';
import { Toolbar } from '../components/Toolbar';
import { Preview, PreviewPages } from '../components/Preview';
import { TopActionBar } from '../components/TopActionBar';

export function Dashboard() {
  const { settings, setSettings, saveConfiguration, resetConfiguration, notice } = useTagSettings();
  const { products, error, warning, fileName, loading, processFile, clearProducts } = useExcel();
  const { printRef, print, printing } = usePrint();

  return (
    <>
      <div className="app-shell screen-only min-h-screen bg-gray-50">
        <header className="border-b border-gray-200 bg-white shadow-sm">
          <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-4 sm:px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Tag className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Kisan Mall Tag Generator</h1>
              <p className="text-sm text-gray-500">Printable product tags from Excel</p>
            </div>
          </div>
        </header>

        <TopActionBar
          onPrint={print}
          printing={printing}
          onSaveConfig={saveConfiguration}
          onResetConfig={resetConfiguration}
          notice={notice}
          disabled={products.length === 0}
          productCount={products.length}
          printContainerRef={printRef}
        />

        <main className="mx-auto grid max-w-[1600px] gap-6 p-4 sm:p-6 lg:grid-cols-[340px_1fr] lg:items-start">
          <aside className="sidebar-scroll space-y-6">
            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Upload Excel</h2>
              <UploadExcel
                onFileSelect={processFile}
                loading={loading}
                error={error}
                warning={warning}
                fileName={fileName}
                productCount={products.length}
                onClear={clearProducts}
              />
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <Toolbar settings={settings} onChange={setSettings} />
            </section>
          </aside>

          <section className="preview-panel rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 shrink-0 text-lg font-semibold text-gray-900">Live Preview</h2>
            <div className="min-h-0 flex-1">
              <Preview products={products} settings={settings} />
            </div>
          </section>
        </main>
      </div>

      {/* Tags only — used for print & PDF (no buttons, no sidebar) */}
      <div className="print-only-container" aria-hidden="true">
        <PreviewPages ref={printRef} products={products} settings={settings} />
      </div>
    </>
  );
}
