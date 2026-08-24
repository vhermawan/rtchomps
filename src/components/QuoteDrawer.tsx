import { useLocale } from '../context/LocaleContext';
import { useQuote } from '../context/QuoteContext';
import { AnimatePresence, motion } from 'framer-motion';

export default function QuoteDrawer() {
  const { locale, t } = useLocale();
  const { items, drawerOpen, setDrawerOpen, removeItem, updateQty, openModalWithItems } = useQuote();

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div
          className="fixed inset-0 bg-black/40 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setDrawerOpen(false)}
        >
          <motion.div
            className="w-[400px] max-w-full bg-surface h-full flex flex-col shadow-[-4px_0_24px_rgba(0,0,0,0.15)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border-card">
              <h3 className="text-lg font-semibold text-text-primary">{t('quote.drawer.title')}</h3>
              <button className="bg-transparent border-none text-[28px] text-text-muted leading-none cursor-pointer" onClick={() => setDrawerOpen(false)}>&times;</button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <p className="text-text-muted text-center py-10">{locale === 'id' ? 'Daftar kosong.' : 'List is empty.'}</p>
              ) : (
                items.map((item) => (
                  <div key={item.product.id} className="flex gap-3.5 py-3.5 border-b border-border-subtle">
                    <div className="placeholder-img w-16 h-16 text-[10px] shrink-0 !rounded-md">{item.product.model}</div>
                    <div className="flex flex-col gap-0.5 text-sm">
                      <strong className="text-text-primary">{item.product.model}</strong>
                      <span className="font-mono text-xs text-blue-link">{item.product.hp} HP · {item.product.cfm} CFM</span>
                      <div className="flex items-center gap-2.5 mt-1.5">
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) => updateQty(item.product.id, parseInt(e.target.value) || 1)}
                          className="w-14 px-2 py-1 border border-border-card rounded text-[13px] text-center"
                        />
                        <button className="bg-transparent border-none text-red-600 text-xs cursor-pointer" onClick={() => removeItem(item.product.id)}>
                          {t('quote.remove')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-4 border-t border-border-card">
                <button
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-md text-[15px] font-semibold bg-amber text-navy border-none cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => openModalWithItems([...items])}
                >
                  {t('card.quote')}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
