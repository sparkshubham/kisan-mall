import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { RotateCcw, Save } from 'lucide-react';
import type { TagSettings } from '../types/Product';
import { TagLayoutSection } from './TagLayoutSection';

interface ToolbarProps {
  settings: TagSettings;
  onChange: (settings: TagSettings) => void;
  onSave: () => void;
  onReset: () => void;
  notice: string | null;
}

export function Toolbar({ settings, onChange, onSave, onReset, notice }: ToolbarProps) {
  const { register, watch, setValue } = useForm<TagSettings>({
    defaultValues: settings,
    values: settings,
  });

  const formValues = watch();

  useEffect(() => {
    const subscription = watch((values) => {
      onChange(values as TagSettings);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setValue('storeLogo', reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const clearLogo = () => setValue('storeLogo', null);

  const clampFontSize = (field: 'discountFontSize' | 'productNameFontSize' | 'priceFontSize', value: number, min: number, max: number) => {
    const clamped = Math.min(max, Math.max(min, value || min));
    setValue(field, clamped);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Customization</h2>
        <div className="space-y-4">
          <TagLayoutSection
            gridCols={formValues.gridCols ?? 2}
            gridRows={formValues.gridRows ?? 3}
            tagWidthPercent={formValues.tagWidthPercent ?? 100}
            tagHeightPercent={formValues.tagHeightPercent ?? 100}
            pageGap={formValues.pageGap ?? 8}
            onGridColsChange={(v) => setValue('gridCols', v)}
            onGridRowsChange={(v) => setValue('gridRows', v)}
            onPreset={(cols, rows) => {
              setValue('gridCols', cols);
              setValue('gridRows', rows);
            }}
            onTagWidthChange={(v) => setValue('tagWidthPercent', v)}
            onTagHeightChange={(v) => setValue('tagHeightPercent', v)}
            onPageGapChange={(v) => setValue('pageGap', v)}
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Store Name</label>
            <input
              {...register('storeName')}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Store Logo</label>
            <div className="flex items-center gap-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="w-full text-sm file:mr-2 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
              />
              {settings.storeLogo && (
                <button
                  type="button"
                  onClick={clearLogo}
                  className="shrink-0 rounded-lg border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-50"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Background</label>
              <input type="color" {...register('backgroundColor')} className="h-10 w-full cursor-pointer rounded-lg border border-gray-300" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Price Color</label>
              <input type="color" {...register('priceColor')} className="h-10 w-full cursor-pointer rounded-lg border border-gray-300" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Border Color</label>
              <input type="color" {...register('borderColor')} className="h-10 w-full cursor-pointer rounded-lg border border-gray-300" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Paper Size</label>
              <select {...register('paperSize')} className="h-10 w-full rounded-lg border border-gray-300 px-2 text-sm focus:border-blue-500 focus:outline-none">
                <option value="A4">A4</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 rounded-lg border border-gray-100 bg-gray-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Font Sizes</p>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>Discount (₹ Off)</span>
                <span>{formValues.discountFontSize}px</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={24}
                  max={150}
                  step={1}
                  {...register('discountFontSize', { valueAsNumber: true })}
                  className="w-full"
                />
                <input
                  type="number"
                  min={24}
                  max={150}
                  value={formValues.discountFontSize ?? 72}
                  onChange={(e) => clampFontSize('discountFontSize', Number(e.target.value), 24, 150)}
                  className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>Product Name Size</span>
                <span>{formValues.productNameFontSize}px</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={16}
                  max={120}
                  step={1}
                  {...register('productNameFontSize', { valueAsNumber: true })}
                  className="w-full"
                />
                <input
                  type="number"
                  min={16}
                  max={120}
                  value={formValues.productNameFontSize ?? 40}
                  onChange={(e) => clampFontSize('productNameFontSize', Number(e.target.value), 16, 120)}
                  className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>Product Name Width</span>
                <span>{formValues.productNameWidth}%</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={50}
                  max={100}
                  step={1}
                  {...register('productNameWidth', { valueAsNumber: true })}
                  className="w-full"
                />
                <input
                  type="number"
                  min={50}
                  max={100}
                  value={formValues.productNameWidth ?? 100}
                  onChange={(e) => {
                    const v = Math.min(100, Math.max(50, Number(e.target.value) || 50));
                    setValue('productNameWidth', v);
                  }}
                  className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>MRP &amp; Our Price</span>
                <span>{formValues.priceFontSize}px</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={14}
                  max={120}
                  step={1}
                  {...register('priceFontSize', { valueAsNumber: true })}
                  className="w-full"
                />
                <input
                  type="number"
                  min={14}
                  max={120}
                  value={formValues.priceFontSize ?? 32}
                  onChange={(e) => clampFontSize('priceFontSize', Number(e.target.value), 14, 120)}
                  className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
              <span>Border Width</span>
              <span>{formValues.borderWidth}px</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={1}
                max={24}
                step={1}
                {...register('borderWidth', { valueAsNumber: true })}
                className="w-full"
              />
              <input
                type="number"
                min={1}
                max={24}
                value={formValues.borderWidth ?? 2}
                onChange={(e) => {
                  const v = Math.min(24, Math.max(1, Number(e.target.value) || 1));
                  setValue('borderWidth', v);
                }}
                className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
              <span>Border Radius</span>
              <span>{formValues.borderRadius}px</span>
            </label>
            <input type="range" min={0} max={24} {...register('borderRadius', { valueAsNumber: true })} className="w-full" />
          </div>

          <div>
            <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
              <span>Tag Padding</span>
              <span>{formValues.tagPadding}px</span>
            </label>
            <input type="range" min={4} max={32} {...register('tagPadding', { valueAsNumber: true })} className="w-full" />
          </div>
        </div>

        <div className="space-y-2 border-t border-gray-200 pt-4">
          {notice && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
              {notice}
            </div>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onSave}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Save className="h-4 w-4" />
              Save Configuration
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              title="Reset to defaults"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Saved settings load automatically when you open the app again.
          </p>
        </div>
      </div>
    </div>
  );
}
