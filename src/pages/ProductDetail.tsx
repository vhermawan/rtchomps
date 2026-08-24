import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';
import { useQuote } from '../context/QuoteContext';
import { products, sharedFeatures, applications, warrantyText } from '../data/products';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';
import { productImages, productImageFallback } from '../data/images';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { locale, t } = useLocale();
  const { addItem, openModalWithItems } = useQuote();

  const product = products.find((p) => p.id === id);
  if (!product) {
    return <div className="max-w-[1280px] mx-auto px-4 sm:px-7 py-16 text-center"><h2>Product not found</h2></div>;
  }

  const specRows = [
    { label: t('spec.model'), value: product.model },
    { label: t('spec.power'), value: `${product.hp} HP / ${product.kw} kW` },
    { label: t('spec.airCapacity'), value: `${product.cfm} CFM / ${product.m3min} m³/min` },
    { label: t('spec.pressure'), value: '8.5 bar' },
    { label: t('spec.mount'), value: product.mount },
    { label: t('spec.tank'), value: product.tank },
    { label: t('spec.voltage'), value: product.voltage },
    { label: t('spec.starter'), value: product.starter },
    { label: t('spec.noise'), value: product.noise },
    { label: t('spec.weight'), value: product.weight },
    { label: t('spec.dimensions'), value: product.dimensions },
  ];

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <motion.div
      className="mx-2.5 max-sm:mx-1.5 bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-16 mb-2.5 max-sm:mb-1.5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Breadcrumb crumbs={[{ label: t('category.title'), path: '/produk' }, { label: product.model }]} />

      {/* Top split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 mb-8 sm:mb-12">
        {/* Images */}
        <div>
          <div
            className="h-[240px] sm:h-[300px] md:h-[360px] mb-3 rounded-[10px] overflow-hidden bg-[#dfe4ea]"
            style={{ backgroundImage: `url('${productImages[product.id] || productImageFallback}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[52px] sm:h-[72px] rounded-md overflow-hidden bg-[#dfe4ea]"
                style={{ backgroundImage: `url('${productImages[product.id] || productImageFallback}')`, backgroundSize: 'cover', backgroundPosition: `${n * 25}% center` }}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          {product.popular && (
            <span className="inline-block font-mono text-[11px] font-bold tracking-[0.08em] bg-amber text-navy px-3 py-1 rounded-full mb-3">{t('detail.popular')}</span>
          )}
          <h1 className="text-2xl sm:text-[28px] font-semibold mb-1">{product.model}</h1>
          <p className="text-[13px] sm:text-[13.5px] text-text-muted mb-3 sm:mb-4">{t('card.by')}</p>
          <p className="mb-4 sm:mb-5 text-sm sm:text-base leading-[1.65]">{product.description[locale]}</p>

          {/* Stat chips */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-5">
            {[
              { value: product.hp, label: 'HP' },
              { value: product.cfm, label: 'CFM' },
              { value: '8.5', label: 'bar' },
            ].map((s) => (
              <div key={s.label} className="bg-tint rounded-lg p-2.5 sm:p-3.5 text-center">
                <span className="block font-mono text-lg sm:text-xl font-medium text-blue-link">{s.value}</span>
                <span className="text-[11px] sm:text-xs text-text-muted">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2 sm:gap-2.5 mb-5 sm:mb-6 flex-wrap">
            <button
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-md text-sm sm:text-[15px] font-semibold bg-amber text-navy border-none cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => openModalWithItems([{ product, qty: 1 }])}
            >
              {t('card.quote')}
            </button>
            <button
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-md text-sm sm:text-[15px] font-semibold bg-transparent text-text-primary border-[1.5px] border-border-card cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => addItem(product)}
            >
              {t('card.addList')}
            </button>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm sm:text-[15px] font-semibold mb-2 sm:mb-2.5">{t('detail.features')}</h4>
            <ul className="pl-4 sm:pl-5 space-y-1 sm:space-y-1.5">
              {sharedFeatures[locale].map((f, i) => (
                <li key={i} className="text-[13px] sm:text-sm text-text-body leading-relaxed">{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom split */}
      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-6 sm:gap-10 mb-8 sm:mb-12">
        {/* Spec table */}
        <div className="overflow-x-auto">
          <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 pb-2 border-b-2 border-amber">{t('detail.specs')}</h3>
          <table className="w-full border-collapse min-w-[320px]">
            <tbody>
              {specRows.map((r) => (
                <tr key={r.label} className="border-b border-border-subtle">
                  <td className="py-2 sm:py-2.5 text-[13px] sm:text-sm text-text-muted w-[35%] sm:w-[40%]">{r.label}</td>
                  <td className="py-2 sm:py-2.5 font-mono text-[13px] sm:text-sm font-medium text-text-primary">{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Apps + Warranty */}
        <div>
          <div className="mb-6 sm:mb-8">
            <h4 className="text-sm sm:text-[15px] font-semibold mb-2.5 sm:mb-3">{t('detail.applications')}</h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {applications[locale].map((a) => (
                <span key={a} className="bg-tint text-blue-link text-xs sm:text-[13px] px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full">{a}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm sm:text-[15px] font-semibold mb-2.5 sm:mb-3">{t('detail.warranty')}</h4>
            <p className="text-[13px] sm:text-sm text-text-body leading-relaxed">{warrantyText[locale]}</p>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="border-t border-border-card pt-6 sm:pt-8">
        <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-5">{t('detail.related')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
