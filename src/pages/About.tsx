import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function About() {
  const { t } = useLocale();

  const values = [
    { title: t('about.val1.title'), desc: t('about.val1.desc') },
    { title: t('about.val2.title'), desc: t('about.val2.desc') },
    { title: t('about.val3.title'), desc: t('about.val3.desc') },
  ];

  const advantages = [
    { num: '01', title: t('adv.1.title'), desc: t('adv.1.desc') },
    { num: '02', title: t('adv.2.title'), desc: t('adv.2.desc') },
    { num: '03', title: t('adv.3.title'), desc: t('adv.3.desc') },
    { num: '04', title: t('adv.4.title'), desc: t('adv.4.desc') },
  ];

  return (
    <div className="flex flex-col gap-2.5 max-sm:gap-1.5 px-2.5 max-sm:px-1.5 pb-2.5 max-sm:pb-1.5">
      {/* Hero */}
      <section className="bg-[#0b1a29] text-white text-center rounded-[28px] max-sm:rounded-[18px] py-10 sm:py-16 px-5 sm:px-8">
        <h1 className="text-2xl sm:text-[30px] text-white mb-3">{t('about.title')}</h1>
        <p className="opacity-75 text-sm sm:text-base max-w-[600px] mx-auto">{t('about.subtitle')}</p>
      </section>

      {/* Profile */}
      <motion.section
        className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-10 sm:py-14"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
      >
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center">
          <div className="placeholder-img h-[200px] sm:h-[280px]">FOTO FASILITAS</div>
          <p className="text-sm sm:text-base leading-[1.75]">{t('about.profile')}</p>
        </div>
      </motion.section>

      {/* Values */}
      <motion.section
        className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-10 sm:py-14"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
      >
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-xl sm:text-2xl text-center mb-5 sm:mb-7">{t('about.values')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
            {values.map((v) => (
              <div key={v.title} className="bg-[#f4f5f7] rounded-[18px] p-5 sm:p-6 text-center">
                <h3 className="text-[15px] sm:text-base font-semibold mb-2">{v.title}</h3>
                <p className="text-[13px] sm:text-sm text-text-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Advantages */}
      <motion.section
        className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-10 sm:py-14"
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}
      >
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
          {advantages.map((a) => (
            <div key={a.num} className="bg-[#f4f5f7] rounded-[18px] p-5 sm:p-6">
              <span className="block font-mono text-lg sm:text-xl font-medium text-amber mb-2">{a.num}</span>
              <h4 className="text-sm sm:text-[15px] font-semibold mb-1.5">{a.title}</h4>
              <p className="text-[13px] sm:text-sm text-text-muted leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
