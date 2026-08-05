import { memo } from 'react';
import type { Product, TagSettings } from '../types/Product';
import { getLayoutGrid } from '../types/Product';
import { ProductTag } from './ProductTag';

interface TagGridProps {
  products: Product[];
  settings: TagSettings;
  compact?: boolean;
}

function TagGridComponent({ products, settings, compact = false }: TagGridProps) {
  const { cols, rows } = getLayoutGrid(settings);
  const slots = cols * rows;

  return (
    <div
      className="grid h-full w-full"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        padding: settings.pageGap,
        gap: settings.pageGap,
      }}
    >
      {Array.from({ length: slots }).map((_, index) => {
        const product = products[index];
        return (
          <div
            key={index}
            className="flex min-h-0 min-w-0 items-center justify-center overflow-hidden"
          >
            {product ? (
              <div
                className="min-h-0 min-w-0"
                style={{
                  width: `${settings.tagWidthPercent}%`,
                  height: `${settings.tagHeightPercent}%`,
                }}
              >
                <ProductTag product={product} settings={settings} compact={compact} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export const TagGrid = memo(TagGridComponent);
