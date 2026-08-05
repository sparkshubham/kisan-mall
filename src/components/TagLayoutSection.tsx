import { clampGrid, LAYOUT_PRESETS } from '../types/Product';

interface TagLayoutSectionProps {
  gridCols: number;
  gridRows: number;
  tagWidthPercent: number;
  tagHeightPercent: number;
  pageGap: number;
  onGridColsChange: (value: number) => void;
  onGridRowsChange: (value: number) => void;
  onPreset: (cols: number, rows: number) => void;
  onTagWidthChange: (value: number) => void;
  onTagHeightChange: (value: number) => void;
  onPageGapChange: (value: number) => void;
}

function clampPercent(value: number, min = 40, max = 100): number {
  return Math.min(max, Math.max(min, value || min));
}

export function TagLayoutSection({
  gridCols,
  gridRows,
  tagWidthPercent,
  tagHeightPercent,
  pageGap,
  onGridColsChange,
  onGridRowsChange,
  onPreset,
  onTagWidthChange,
  onTagHeightChange,
  onPageGapChange,
}: TagLayoutSectionProps) {
  const cols = clampGrid(gridCols);
  const rows = clampGrid(gridRows);
  const totalTags = cols * rows;

  return (
    <div className="space-y-4 rounded-lg border border-blue-100 bg-blue-50/40 p-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Tag Layout</p>
        <p className="mt-0.5 text-xs text-gray-500">
          {cols} horizontal × {rows} vertical = <strong>{totalTags} tags</strong> per A4 page
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Horizontal (Columns)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={cols}
              onChange={(e) => onGridColsChange(clampGrid(Number(e.target.value)))}
              className="w-full"
            />
            <input
              type="number"
              min={1}
              max={6}
              value={cols}
              onChange={(e) => onGridColsChange(clampGrid(Number(e.target.value)))}
              className="w-14 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Vertical (Rows)</label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={rows}
              onChange={(e) => onGridRowsChange(clampGrid(Number(e.target.value)))}
              className="w-full"
            />
            <input
              type="number"
              min={1}
              max={6}
              value={rows}
              onChange={(e) => onGridRowsChange(clampGrid(Number(e.target.value)))}
              className="w-14 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-center text-sm font-semibold text-blue-800">
        Grid: {cols} × {rows} = {totalTags} tags / page
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Quick Presets</label>
        <div className="flex flex-wrap gap-2">
          {LAYOUT_PRESETS.map((preset) => {
            const active = cols === preset.cols && rows === preset.rows;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onPreset(preset.cols, preset.rows)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
          <span>Tag Width</span>
          <span>{tagWidthPercent}%</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={40}
            max={100}
            step={1}
            value={tagWidthPercent}
            onChange={(e) => onTagWidthChange(clampPercent(Number(e.target.value)))}
            className="w-full"
          />
          <input
            type="number"
            min={40}
            max={100}
            value={tagWidthPercent}
            onChange={(e) => onTagWidthChange(clampPercent(Number(e.target.value)))}
            className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
          <span>Tag Height</span>
          <span>{tagHeightPercent}%</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={40}
            max={100}
            step={1}
            value={tagHeightPercent}
            onChange={(e) => onTagHeightChange(clampPercent(Number(e.target.value)))}
            className="w-full"
          />
          <input
            type="number"
            min={40}
            max={100}
            value={tagHeightPercent}
            onChange={(e) => onTagHeightChange(clampPercent(Number(e.target.value)))}
            className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 flex justify-between text-sm font-medium text-gray-700">
          <span>Gap Between Tags</span>
          <span>{pageGap}px</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={32}
            step={1}
            value={pageGap}
            onChange={(e) => onPageGapChange(Math.min(32, Math.max(0, Number(e.target.value) || 0)))}
            className="w-full"
          />
          <input
            type="number"
            min={0}
            max={32}
            value={pageGap}
            onChange={(e) => onPageGapChange(Math.min(32, Math.max(0, Number(e.target.value) || 0)))}
            className="w-16 rounded-lg border border-gray-300 px-2 py-1 text-center text-sm"
          />
        </div>
      </div>
    </div>
  );
}
