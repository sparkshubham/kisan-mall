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
  const { cols, rows } = getLayoutGrid(settings.layout);
  const slots = cols * rows;

  return (
    <div
      className="grid h-full w-full"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        padding: 8,
        gap: 8,
      }}
    >
      {Array.from({ length: slots }).map((_, index) => {
        const product = products[index];
        return (
          <div key={index} className="min-h-0 min-w-0 overflow-hidden">
            {product ? (
              <ProductTag product={product} settings={settings} compact={compact} />
            ) : (
              <div className="h-full w-full" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export const TagGrid = memo(TagGridComponent);
