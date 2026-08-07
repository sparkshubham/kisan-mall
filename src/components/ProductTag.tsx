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

function scaleOffset(offset: number, compact: boolean): number {
  return compact ? Math.round(offset * 0.48) : offset;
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
  const discountOffset = scaleOffset(settings.discountOffsetY, compact);
  const nameOffset = scaleOffset(settings.productNameOffsetY, compact);
  const priceOffset = scaleOffset(settings.priceRowOffsetY, compact);

  return (
    <div
      className="tag-dmart flex h-full w-full flex-col font-serif"
      style={{
        backgroundColor: settings.backgroundColor,
        borderColor: settings.borderColor,
        borderWidth: settings.borderWidth,
        borderStyle: 'solid',
        borderRadius: settings.borderRadius,
        padding: settings.tagPadding,
        color: textColor,
      }}
    >
      {showSavings && (
        <div
          className="flex shrink-0 flex-wrap items-center justify-center gap-x-1 py-0.5 leading-none"
          style={{ marginTop: discountOffset }}
        >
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
          {settings.discountLabel.trim() !== '' && (
            <span
              className="font-bold font-sans"
              style={{ fontSize: offSize, color: textColor, lineHeight: 1 }}
            >
              {settings.discountLabel}
            </span>
          )}
        </div>
      )}

      <div
        className="tag-name-row flex flex-1 items-center justify-center px-1 py-1"
        style={{ marginTop: nameOffset }}
      >
        <p
          className="tag-product-name text-center font-bold"
          style={{
            fontSize: productSize,
            color: textColor,
            lineHeight: 1.35,
            width: `${settings.productNameWidth}%`,
            maxWidth: `${settings.productNameWidth}%`,
          }}
        >
          {product.productName}
        </p>
      </div>

      {settings.showSeparatorLine && (
        <hr
          className="tag-separator mx-auto w-[92%] shrink-0 border-0 border-t border-solid"
          style={{
            borderTopColor: settings.borderColor,
            borderTopWidth: settings.separatorLineWidth,
          }}
        />
      )}

      <div
        className="flex w-full shrink-0 items-end justify-between gap-x-1 px-0.5 pb-0.5"
        style={{ fontSize: priceRowSize, lineHeight: 1.3, marginTop: priceOffset }}
      >
        <span className="shrink-0 text-left font-bold font-sans" style={{ color: textColor }}>
          MRP {formatRupee(product.mrp)}
        </span>
        <span className="shrink-0 text-right font-bold font-sans" style={{ color: textColor }}>
          {settings.storeName} Price {formatRupee(product.salePrice)}
        </span>
      </div>
    </div>
  );
}

export const ProductTag = memo(ProductTagComponent);
