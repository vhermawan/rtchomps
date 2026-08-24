import { Link } from 'react-router-dom';
import { useLocale } from '../context/LocaleContext';
import { useQuote } from '../context/QuoteContext';
import type { Product } from '../data/products';
import { productImages, productImageFallback } from '../data/images';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { locale, t } = useLocale();
  const { addItem, openModalWithItems } = useQuote();

  const desc = product.description[locale];
  const truncated = desc.length > 92 ? desc.slice(0, 92) + '…' : desc;

  return (
    <div className="bg-[#f4f5f7] rounded-[22px] max-sm:rounded-[14px] p-2 sm:p-2.5 flex flex-col h-full transition-colors duration-250 hover:bg-[#edeff2]">
      {/* Image */}
      <Link to={`/produk/${product.id}`} className="no-underline">
        <div
          className="relative h-[160px] sm:h-[190px] rounded-[16px] max-sm:rounded-[10px] overflow-hidden bg-[#dfe4ea]"
          style={{ backgroundImage: `url('${productImages[product.id] || productImageFallback}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <span className="absolute left-2.5 sm:left-3 bottom-2.5 sm:bottom-3 bg-[rgba(11,26,41,0.62)] backdrop-blur-md rounded-full px-2.5 sm:px-3 py-1 sm:py-[5px] font-mono text-[10px] sm:text-[10.5px] tracking-[0.06em] text-[#eef3f8]">{product.model}</span>
          {product.popular && (
            <span className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 bg-amber text-white text-[10px] sm:text-[10.5px] font-semibold px-2.5 sm:px-3 py-1 sm:py-[5px] rounded-full tracking-[0.04em]">{t('detail.popular')}</span>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className="px-2.5 sm:px-3 pt-3 sm:pt-4 pb-2 sm:pb-2.5 flex flex-col flex-1">
        {/* Title + arrow */}
        <div className="flex justify-between items-start gap-3 mb-2">
          <Link to={`/produk/${product.id}`} className="no-underline text-inherit">
            <h3 className="text-[16px] sm:text-[18px] font-semibold tracking-tight text-[#111820]">{product.model}</h3>
          </Link>
          <Link to={`/produk/${product.id}`} className="shrink-0 w-8 h-8 rounded-full bg-[#0b1a29] text-white flex items-center justify-center text-sm no-underline">↗</Link>
        </div>

        {/* Spec pills */}
        <div className="flex gap-1.5 mb-2.5 flex-wrap">
          <span className="text-[11px] sm:text-[11.5px] text-[#3d4b59] font-mono bg-white rounded-full px-2.5 sm:px-3 py-1 sm:py-[5px]">{product.hp} HP</span>
          <span className="text-[11px] sm:text-[11.5px] text-[#3d4b59] font-mono bg-white rounded-full px-2.5 sm:px-3 py-1 sm:py-[5px]">{product.cfm} CFM</span>
        </div>

        {/* Description */}
        <p className="text-[12.5px] sm:text-[13px] text-text-muted leading-relaxed mb-3 sm:mb-3.5 flex-1">{truncated}</p>

        {/* Actions */}
        <div className="flex gap-2 flex-wrap">
          <button
            className="flex-1 bg-amber text-white border-none px-3 sm:px-3.5 py-2.5 sm:py-[11px] text-[12.5px] sm:text-[13px] font-semibold rounded-full cursor-pointer whitespace-nowrap hover:opacity-90 transition-opacity"
            onClick={() => openModalWithItems([{ product, qty: 1 }])}
          >
            {t('card.quote')}
          </button>
          <button
            className="bg-white text-[#111820] border-none px-3 sm:px-3.5 py-2.5 sm:py-[11px] text-[12px] sm:text-[12.5px] font-semibold rounded-full cursor-pointer whitespace-nowrap hover:bg-[#f0f0f0] transition-colors"
            onClick={() => addItem(product)}
          >
            {t('card.addList')}
          </button>
        </div>
      </div>
    </div>
  );
}
