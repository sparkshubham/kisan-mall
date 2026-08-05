import { memo } from 'react';
import type { Product, TagSettings } from '../types/Product';
import { formatRupee, getSavings } from '../types/Product';

interface ProductTagProps {
  product: Product;
  settings: TagSettings;
  compact?: boolean;
}

function scaleSize(size: number, compact: boolean): number {
  return compact ? Math.max(10, Math.round(size * 0.48)) : size;
}

function ProductTagComponent({
  product,
  settings,
  compact = false,
}: ProductTagProps) {
  const savings = getSavings(product.mrp, product.salePrice);
  const showSavings = savings > 0;
  const textColor = settings.priceColor;

  const discountNumSize = scaleSize(settings.discountFontSize, compact);
  const discountRupeeSize = scaleSize(Math.round(settings.discountFontSize * 0.55), compact);
  const offSize = scaleSize(Math.round(settings.discountFontSize * 0.38), compact);
  const productSize = scaleSize(settings.productNameFontSize, compact);
  const priceRowSize = scaleSize(settings.priceFontSize, compact);

  return (
    <div
      className="tag-dmart grid h-full w-full font-serif"
      style={{
        gridTemplateRows: showSavings ? 'auto minmax(0, 1fr) auto' : 'minmax(0, 1fr) auto',
        backgroundColor: settings.backgroundColor,
        borderColor: settings.borderColor,
        borderWidth: settings.borderWidth,
        borderStyle: 'solid',
        borderRadius: settings.borderRadius,
        padding: settings.tagPadding,
        color: textColor,
        overflow: 'hidden',
      }}
    >
      {showSavings && (
        <div className="flex flex-wrap items-center justify-center gap-x-1 py-0.5 leading-none">
          <span
            className="font-bold font-sans"
            style={{ fontSize: discountRupeeSize, color: textColor, lineHeight: 1 }}
          >
            ₹
          </span>
          <span
            className="font-black font-sans"
            style={{ fontSize: discountNumSize, color: textColor, lineHeight: 1 }}
          >
            {savings.toLocaleString('en-IN')}
          </span>
          <span
            className="font-bold font-sans"
            style={{ fontSize: offSize, color: textColor, lineHeight: 1 }}
          >
            Off
          </span>
        </div>
      )}

      <div className="flex items-center justify-center px-1 py-1">
        <p
          className="tag-product-name text-center font-bold"
          style={{
            fontSize: productSize,
            color: textColor,
            lineHeight: 1.25,
            width: `${settings.productNameWidth}%`,
            maxWidth: `${settings.productNameWidth}%`,
          }}
        >
          {product.productName}
        </p>
      </div>

      <div
        className={`flex w-full shrink-0 px-0.5 pb-0.5 ${
          compact
            ? 'flex-col items-center gap-0.5 text-center'
            : 'flex-row flex-wrap items-end justify-between gap-x-2 gap-y-0.5'
        }`}
        style={{ fontSize: priceRowSize, lineHeight: 1.25 }}
      >
        <span className="font-bold font-sans" style={{ color: textColor }}>
          MRP {formatRupee(product.mrp)}
        </span>
        <span className="font-bold font-sans" style={{ color: textColor }}>
          {settings.storeName} Price {formatRupee(product.salePrice)}
        </span>
      </div>
    </div>
  );
}

export const ProductTag = memo(ProductTagComponent);
