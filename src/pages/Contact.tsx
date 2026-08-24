import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';

export default function Contact() {
  const { t } = useLocale();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      className="mx-2.5 max-sm:mx-1.5 bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-16 mb-2.5 max-sm:mb-1.5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-2xl sm:text-[28px] font-semibold mb-6 sm:mb-8">{t('contact.title')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
        {/* Form */}
        <div>
          {submitted ? (
            <div className="bg-success-bg border border-success-border rounded-[10px] p-6 sm:p-10 text-center">
              <div className="w-12 h-12 rounded-full bg-success-border text-success-text flex items-center justify-center text-2xl mx-auto mb-4">&#10003;</div>
              <h3 className="text-success-text font-semibold mb-2">{t('contact.success.title')}</h3>
              <p className="text-success-text text-sm">{t('contact.success.desc')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
              {[
                { label: t('contact.name'), type: 'text', required: true },
                { label: t('contact.company'), type: 'text', required: false },
                { label: t('contact.email'), type: 'email', required: true },
              ].map((f) => (
                <div key={f.label} className="flex flex-col gap-1">
                  <label className="text-[13px] font-medium text-text-muted">{f.label}{f.required ? ' *' : ''}</label>
                  <input type={f.type} required={f.required} className="px-3 py-2.5 border border-border-card rounded-md text-sm focus:outline-none focus:border-blue-link transition-colors" />
                </div>
              ))}
              <div className="flex flex-col gap-1">
                <label className="text-[13px] font-medium text-text-muted">{t('contact.message')}</label>
                <textarea rows={5} className="px-3 py-2.5 border border-border-card rounded-md text-sm focus:outline-none focus:border-blue-link transition-colors resize-y" />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-md text-sm sm:text-[15px] font-semibold bg-amber text-navy border-none cursor-pointer hover:opacity-90 transition-opacity self-start">
                {t('contact.submit')}
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="bg-navy text-white rounded-[10px] p-5 sm:p-7 mb-4">
            <h3 className="text-base sm:text-lg text-white font-semibold mb-4 sm:mb-5">{t('contact.info')}</h3>
            {[
              { label: t('contact.address'), value: 'Jl. Industri Raya No. 88, Kawasan Industri MM2100, Cikarang Barat, Bekasi 17520, Jawa Barat' },
              { label: t('contact.phone'), value: '+62 21 8990 1234' },
              { label: t('contact.email'), value: 'sales@rithacomps.co.id' },
              { label: t('contact.hours'), value: t('contact.hoursValue') },
            ].map((row) => (
              <div key={row.label} className="mb-3 sm:mb-4">
                <strong className="block text-[11px] sm:text-xs uppercase tracking-[0.05em] opacity-60 mb-1">{row.label}</strong>
                <p className="text-[13px] sm:text-sm opacity-90 leading-relaxed">{row.value}</p>
              </div>
            ))}
          </div>
          <div className="placeholder-img h-[160px] sm:h-[200px]">MAP PLACEHOLDER</div>
        </div>
      </div>
    </motion.div>
  );
}
