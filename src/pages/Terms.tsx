import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';
import { termsSections } from '../data/terms';

export default function Terms() {
  const { locale, t } = useLocale();

  return (
    <motion.div
      className="mx-2.5 max-sm:mx-1.5 bg-white rounded-[28px] max-sm:rounded-[18px] max-w-[860px] lg:mx-auto px-5 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-16 mb-2.5 max-sm:mb-1.5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-2xl sm:text-[28px] font-semibold mb-6 sm:mb-8">{t('terms.title')}</h1>

      {termsSections.map((section, i) => (
        <div key={i} className="mb-5 sm:mb-7">
          <h2 className="text-base sm:text-lg font-semibold mb-2 sm:mb-2.5">{i + 1}. {section.title[locale]}</h2>
          <p className="text-sm sm:text-base leading-[1.75] text-text-body">{section.body[locale]}</p>
        </div>
      ))}
    </motion.div>
  );
}
