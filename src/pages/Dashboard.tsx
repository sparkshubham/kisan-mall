import { Tag } from 'lucide-react';
import { useExcel } from '../hooks/useExcel';
import { usePrint } from '../hooks/usePrint';
import { useTagSettings } from '../hooks/useTagSettings';
import { UploadExcel } from '../components/UploadExcel';
import { Toolbar } from '../components/Toolbar';
import { Preview, PreviewPages } from '../components/Preview';
import { PrintButton } from '../components/PrintButton';

export function Dashboard() {
  const { settings, setSettings, saveConfiguration, resetConfiguration, notice } = useTagSettings();
  const { products, error, warning, fileName, loading, processFile, clearProducts } = useExcel();
  const { printRef, print, printing } = usePrint();

  return (
    <div className="app-shell min-h-screen bg-gray-50">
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

      <main className="mx-auto grid max-w-[1600px] gap-6 p-4 sm:p-6 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-6">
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
            <Toolbar
              settings={settings}
              onChange={setSettings}
              onSave={saveConfiguration}
              onReset={resetConfiguration}
              notice={notice}
            />
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Print & Export</h2>
            <PrintButton
              onPrint={print}
              printing={printing}
              disabled={products.length === 0}
              productCount={products.length}
              printContainerRef={printRef}
            />
          </section>
        </aside>

        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Live Preview</h2>
          <Preview products={products} settings={settings} />
        </section>
      </main>

      {/* Always mounted so print/PDF ref is ready — hidden off-screen, not visibility:hidden */}
      <div className="print-only-container" aria-hidden="true">
        <PreviewPages ref={printRef} products={products} settings={settings} />
      </div>
    </div>
  );
}
