import { useState } from 'react';
import { useLocale } from '../context/LocaleContext';
import { useQuote } from '../context/QuoteContext';
import { AnimatePresence, motion } from 'framer-motion';

export default function QuoteModal() {
  const { t } = useLocale();
  const { modalOpen, setModalOpen, modalItems } = useQuote();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-60 flex items-center justify-center p-3 sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="bg-surface rounded-[10px] max-w-[520px] w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 relative"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="absolute top-3 right-3 sm:right-4 bg-transparent border-none text-2xl sm:text-[28px] text-text-muted leading-none cursor-pointer" onClick={handleClose}>&times;</button>

            {submitted ? (
              <div className="text-center py-5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-success-bg border-2 border-success-border text-success-text flex items-center justify-center text-2xl sm:text-[28px] mx-auto mb-4">&#10003;</div>
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-2">{t('quote.success.title')}</h3>
                <p className="text-text-muted text-sm mb-6">{t('quote.success.desc')}</p>
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-[15px] font-semibold bg-amber text-navy border-none cursor-pointer hover:opacity-90 transition-opacity" onClick={handleClose}>
                  {t('quote.close')}
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-4">{t('quote.title')}</h3>

                <div className="bg-page-bg rounded-lg px-3.5 sm:px-[18px] py-3 sm:py-3.5 mb-5">
                  {modalItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between items-center py-1.5 text-sm border-b border-border-subtle last:border-b-0">
                      <span>{item.product.model}</span>
                      <span className="font-mono text-[13px] text-text-muted">×{item.qty}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-3.5">
                  <div className="flex flex-col gap-1">
                    <label className="text-[13px] font-medium text-text-muted">{t('quote.company')} *</label>
                    <input type="text" required className="px-3 py-2.5 border border-border-card rounded-md text-sm focus:outline-none focus:border-blue-link transition-colors" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[13px] font-medium text-text-muted">{t('quote.pic')} *</label>
                    <input type="text" required className="px-3 py-2.5 border border-border-card rounded-md text-sm focus:outline-none focus:border-blue-link transition-colors" />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex flex-col gap-1 flex-1">
                      <label className="text-[13px] font-medium text-text-muted">{t('quote.email')} *</label>
                      <input type="email" required className="px-3 py-2.5 border border-border-card rounded-md text-sm focus:outline-none focus:border-blue-link transition-colors" />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                      <label className="text-[13px] font-medium text-text-muted">{t('quote.phone')} *</label>
                      <input type="tel" required className="px-3 py-2.5 border border-border-card rounded-md text-sm focus:outline-none focus:border-blue-link transition-colors" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[13px] font-medium text-text-muted">{t('quote.notes')}</label>
                    <textarea rows={3} className="px-3 py-2.5 border border-border-card rounded-md text-sm focus:outline-none focus:border-blue-link transition-colors resize-y" />
                  </div>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-md text-[15px] font-semibold bg-amber text-navy border-none cursor-pointer hover:opacity-90 transition-opacity mt-1">
                    {t('quote.submit')}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
