import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { TagSettings } from '../types/Product';
import { TagLayoutSection } from './TagLayoutSection';

interface ToolbarProps {
  settings: TagSettings;
  onChange: (settings: TagSettings) => void;
}

export function Toolbar({ settings, onChange }: ToolbarProps) {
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

  const clampVerticalOffset = (
    field: 'discountOffsetY' | 'productNameOffsetY' | 'priceRowOffsetY',
    value: number,
  ) => {
    setValue(field, Math.min(80, Math.max(-80, Math.round(value) || 0)));
  };

  const formatOffsetLabel = (value: number | undefined) => {
    const v = value ?? 0;
    if (v === 0) return '0 (center)';
    return v > 0 ? `${v}px down` : `${Math.abs(v)}px up`;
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

          <div className="space-y-3 rounded-lg border border-gray-100 bg-gray-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Tag Layout</p>

            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                {...register('showSeparatorLine')}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              Show line between name and prices
            </label>

            {formValues.showSeparatorLine && (
              <div>
                <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                  <span>Separator Line Width</span>
                  <span>{formValues.separatorLineWidth}px</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  {...register('separatorLineWidth', { valueAsNumber: true })}
                  className="w-full"
                />
              </div>
            )}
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
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Discount Label
              </label>
              <input
                {...register('discountLabel')}
                placeholder="Off"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                Text after savings amount (e.g. Off, Save, Discount). Leave empty to hide.
              </p>
            </div>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>Discount Size (₹ + amount + label)</span>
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

          <div className="space-y-3 rounded-lg border border-gray-100 bg-gray-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Vertical Position</p>
            <p className="text-xs text-gray-500">Move each section up or down on the tag.</p>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>Discount</span>
                <span>{formatOffsetLabel(formValues.discountOffsetY)}</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={-80}
                  max={80}
                  step={1}
                  {...register('discountOffsetY', { valueAsNumber: true })}
                  className="w-full"
                />
                <input
                  type="number"
                  min={-80}
                  max={80}
                  value={formValues.discountOffsetY ?? 0}
                  onChange={(e) => clampVerticalOffset('discountOffsetY', Number(e.target.value))}
                  className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>Product Name</span>
                <span>{formatOffsetLabel(formValues.productNameOffsetY)}</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={-80}
                  max={80}
                  step={1}
                  {...register('productNameOffsetY', { valueAsNumber: true })}
                  className="w-full"
                />
                <input
                  type="number"
                  min={-80}
                  max={80}
                  value={formValues.productNameOffsetY ?? 0}
                  onChange={(e) => clampVerticalOffset('productNameOffsetY', Number(e.target.value))}
                  className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
                <span>MRP &amp; Our Price</span>
                <span>{formatOffsetLabel(formValues.priceRowOffsetY)}</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={-80}
                  max={80}
                  step={1}
                  {...register('priceRowOffsetY', { valueAsNumber: true })}
                  className="w-full"
                />
                <input
                  type="number"
                  min={-80}
                  max={80}
                  value={formValues.priceRowOffsetY ?? 0}
                  onChange={(e) => clampVerticalOffset('priceRowOffsetY', Number(e.target.value))}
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
      </div>
    </div>
  );
}
