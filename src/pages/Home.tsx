import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';
import { products } from '../data/products';
import { partsItems, serviceItems, industryItems } from '../data/sections';
import { heroImage, categoryImages, partsImages, serviceImages, industryImages } from '../data/images';
import ProductCard from '../components/ProductCard';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
};

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={fadeUp}
    >
      {children}
    </motion.section>
  );
}

function EyebrowPill({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return dark ? (
    <span className="inline-flex items-center gap-2 border border-white/[0.18] rounded-full px-3.5 py-[7px] text-[11.5px] tracking-[0.12em] uppercase text-[#a7b3bf] mb-5">
      <span className="w-[7px] h-[7px] rounded-full bg-amber" />
      {children}
    </span>
  ) : (
    <span className="inline-flex items-center gap-2 bg-[#f1f3f5] rounded-full px-3.5 py-[7px] text-[11.5px] tracking-[0.12em] uppercase text-text-muted mb-5">
      <span className="w-[7px] h-[7px] rounded-full bg-amber" />
      {children}
    </span>
  );
}

function SectionHeader({ eyebrow, title, subtitle, dark, eyebrowDark }: { eyebrow: string; title: string; subtitle?: string; dark?: boolean; eyebrowDark?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 sm:gap-8 mb-6 sm:mb-8">
      <div className="max-w-[640px]">
        <EyebrowPill dark={eyebrowDark || dark}>{eyebrow}</EyebrowPill>
        <h2 className={`text-2xl sm:text-[38px] leading-[1.12] font-semibold tracking-tight ${dark ? '' : ''}`}>{title}</h2>
      </div>
      {subtitle && (
        <p className={`text-sm sm:text-[14.5px] leading-relaxed sm:max-w-[300px] ${dark ? 'text-[#93a0ad]' : 'text-text-muted'}`}>{subtitle}</p>
      )}
    </div>
  );
}

export default function Home() {
  const { locale, t } = useLocale();

  const popularProducts = [...products].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0)).slice(0, 3);

  const stats = [
    { value: '5–30 HP', label: t('stats.power') },
    { value: '6', label: t('stats.sectors') },
    { value: locale === 'id' ? '5 Tahun' : '5 Years', label: t('stats.warranty') },
    { value: '100%', label: t('stats.quote') },
  ];

  const categories = [
    { num: '01', title: t('cat.1.title'), desc: t('cat.1.desc'), imgLabel: 'ROTARY SCREW', img: categoryImages[0] },
    { num: '02', title: t('cat.2.title'), desc: t('cat.2.desc'), imgLabel: 'LIGHT INDUSTRIAL', img: categoryImages[1] },
    { num: '03', title: t('cat.3.title'), desc: t('cat.3.desc'), imgLabel: 'AIR DRYER', img: categoryImages[2] },
  ];

  const advantages = [
    { num: '01', title: t('adv.1.title'), desc: t('adv.1.desc') },
    { num: '02', title: t('adv.2.title'), desc: t('adv.2.desc') },
    { num: '03', title: t('adv.3.title'), desc: t('adv.3.desc') },
    { num: '04', title: t('adv.4.title'), desc: t('adv.4.desc') },
  ];

  const parts = partsItems[locale];
  const services = serviceItems[locale];
  const industries = industryItems[locale];

  return (
    <div className="flex flex-col gap-2.5 p-2.5 max-sm:p-1.5 max-sm:gap-1.5">

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1a29] via-[#0f2740] to-[#123a5c] text-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 pt-8 sm:pt-9 pb-0 min-h-[520px] sm:min-h-[620px] flex flex-col">
        <div className="flex justify-between items-center text-[11px] tracking-[0.14em] uppercase text-[#8ea3b8] pb-6 border-b border-white/[0.12]">
          <span>{t('footer.tagline')}</span>
          <Link to="/kontak" className="text-white no-underline hover:underline">{t('nav.contact')} ↗</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_0.9fr] gap-6 sm:gap-8 items-center flex-1 py-8 sm:py-11">
          <div className="relative z-[2]">
            <h1 className="text-[28px] sm:text-[36px] md:text-[40px] leading-[1.1] font-semibold tracking-tight mb-4">{t('hero.headline')}</h1>
            <p className="text-[14px] sm:text-[15.5px] leading-relaxed text-[#b9c8d6] mb-6 sm:mb-7 max-w-[520px]">{t('hero.subhead')}</p>
            <div className="flex gap-2.5 flex-wrap items-center">
              <Link to="/produk" className="group inline-flex items-center gap-3 sm:gap-3.5 bg-amber rounded-full pl-5 sm:pl-6 pr-[7px] py-[7px] no-underline hover:opacity-95 transition-opacity">
                <span className="text-[14px] sm:text-[15px] font-semibold text-navy whitespace-nowrap">{t('hero.catalog')}</span>
                <span className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full bg-navy text-white flex items-center justify-center text-base">→</span>
              </Link>
              <Link to="/kontak" className="group inline-flex items-center gap-3 sm:gap-3.5 bg-white/[0.08] border border-white/[0.22] rounded-full pl-5 sm:pl-6 pr-[7px] py-[7px] no-underline hover:bg-white/[0.14] transition-colors">
                <span className="text-[14px] sm:text-[15px] font-medium text-white whitespace-nowrap">{t('hero.contact')}</span>
                <span className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full bg-white/20 text-white flex items-center justify-center text-base">↗</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[240px] sm:min-h-[340px] h-full rounded-[24px] max-sm:rounded-[16px] overflow-hidden border border-white/[0.12]">
            <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(200deg,rgba(11,26,41,0.15),rgba(11,26,41,0.7)),url('${heroImage}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <span className="absolute left-3 sm:left-4 bottom-3 sm:bottom-4 bg-[rgba(11,26,41,0.6)] backdrop-blur-md border border-white/[0.16] rounded-full px-3 sm:px-3.5 py-[6px] sm:py-[7px] font-mono text-[10px] sm:text-[11px] tracking-[0.08em] text-[#e3ecf4]">
              QUINCY QGS · SCREW COMPRESSOR
            </span>
          </div>
        </div>

        <div className="relative z-[3] text-[80px] sm:text-[140px] md:text-[196px] leading-[0.78] font-semibold tracking-tighter text-white -mx-1.5 -mb-1 whitespace-nowrap overflow-hidden select-none opacity-90">
          rithacomps
        </div>
      </section>

      {/* ===== STATS ===== */}
      <Section className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-7 sm:py-8">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-0">
          {stats.map((s, i) => (
            <div key={i} className="border-l-2 border-amber pl-4 sm:pl-5">
              <span className="block font-mono text-lg sm:text-[22px] font-semibold text-[#0f2c46] mb-1">{s.value}</span>
              <span className="text-xs sm:text-[12.5px] text-text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== CATEGORIES ===== */}
      <Section className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-8 sm:py-[52px]">
        <SectionHeader eyebrow={t('cat.eyebrow')} title={t('cat.sectionTitle')} subtitle={t('cat.sectionSubtitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-3.5">
          {categories.map((c) => (
            <Link
              to="/produk"
              key={c.num}
              className="bg-[#f4f5f7] rounded-[22px] max-sm:rounded-[14px] overflow-hidden p-2 sm:p-2.5 flex flex-col no-underline text-inherit transition-all duration-250 hover:bg-[#edeff2] hover:-translate-y-[3px]"
            >
              <div className="relative flex-1 min-h-[140px] sm:min-h-[180px] rounded-[16px] max-sm:rounded-[10px] overflow-hidden bg-[#dfe4ea]" style={{ backgroundImage: `url('${c.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <span className="absolute top-3 left-3 sm:left-3.5 bg-white rounded-full px-2.5 sm:px-3 py-1 sm:py-[5px] font-mono text-[11px] sm:text-[11.5px] font-semibold text-[#0b1a29]">{c.num}</span>
                <span className="absolute left-3 sm:left-3.5 bottom-3 sm:bottom-3.5 bg-[rgba(11,26,41,0.62)] backdrop-blur-md rounded-full px-2.5 sm:px-3 py-1 sm:py-[5px] font-mono text-[10px] sm:text-[11px] tracking-[0.08em] text-[#eef3f8]">{c.imgLabel}</span>
              </div>
              <div className="px-2.5 sm:px-3 pt-4 pb-2 sm:pb-2.5 flex justify-between items-start gap-3">
                <div>
                  <h3 className="text-[16px] sm:text-[18px] font-semibold tracking-tight mb-1.5">{c.title}</h3>
                  <p className="text-[13px] sm:text-[13.5px] text-text-muted leading-relaxed">{c.desc}</p>
                </div>
                <span className="shrink-0 w-8 h-8 sm:w-[34px] sm:h-[34px] rounded-full bg-[#0b1a29] text-white flex items-center justify-center text-[14px] sm:text-[15px]">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ===== POPULAR PRODUCTS ===== */}
      <Section className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-8 sm:py-[52px]">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="max-w-[660px]">
            <EyebrowPill>{t('popular.eyebrow')}</EyebrowPill>
            <h2 className="text-2xl sm:text-[38px] leading-[1.12] font-semibold tracking-tight mb-2">{t('popular.sectionTitle')}</h2>
            <p className="text-text-muted text-sm sm:text-[14.5px]">{t('popular.sectionSubtitle')}</p>
          </div>
          <Link to="/produk" className="inline-flex items-center gap-2.5 bg-amber text-white rounded-full px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold whitespace-nowrap no-underline hover:opacity-90 transition-opacity shrink-0">
            {t('popular.viewAll')} →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-3.5">
          {popularProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      {/* ===== PARTS & ACCESSORIES ===== */}
      <Section className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-8 sm:py-[52px]">
        <SectionHeader eyebrow={t('parts.eyebrow')} title={t('parts.title')} subtitle={t('parts.subtitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-3.5">
          {parts.map((it, idx) => (
            <div key={it.num} className="bg-[#f4f5f7] rounded-[22px] max-sm:rounded-[14px] p-2 sm:p-2.5 flex flex-col transition-colors duration-250 hover:bg-[#edeff2]">
              <div className="relative h-[140px] sm:h-[168px] rounded-[16px] max-sm:rounded-[10px] overflow-hidden bg-[#dfe4ea]" style={{ backgroundImage: `url('${partsImages[idx]}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <span className="absolute top-3 left-3 sm:left-3.5 bg-white rounded-full px-2.5 sm:px-3 py-1 sm:py-[5px] font-mono text-[11px] sm:text-[11.5px] font-semibold text-[#0b1a29]">{it.num}</span>
              </div>
              <div className="px-2.5 sm:px-3 pt-4 pb-2">
                <h3 className="text-[16px] sm:text-[17px] font-semibold tracking-tight mb-1.5">{it.name}</h3>
                <p className="text-[13px] sm:text-[13.5px] text-text-muted leading-[1.55]">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== SERVICES (dark overlay cards) ===== */}
      <Section className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-8 sm:py-[52px]">
        <SectionHeader eyebrow={t('services.eyebrow')} title={t('services.title')} subtitle={t('services.subtitle')} />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-3.5">
          {services.map((it, idx) => (
            <Link
              to="/kontak"
              key={it.name}
              className="relative rounded-[22px] max-sm:rounded-[14px] overflow-hidden min-h-[240px] sm:min-h-[280px] flex flex-col justify-end bg-[#0b1a29] no-underline text-inherit"
            >
              <div className="absolute inset-0 opacity-55" style={{ backgroundImage: `url('${serviceImages[idx]}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div className="absolute inset-0 bg-gradient-to-b from-[rgba(11,26,41,0.25)] to-[rgba(11,26,41,0.92)]" />
              <span className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-amber text-white rounded-full px-2.5 sm:px-3 py-1 sm:py-[5px] font-mono text-[10px] sm:text-[10.5px] tracking-[0.1em] font-semibold">{it.tag}</span>
              <div className="relative p-5 sm:p-[22px] text-white">
                <h3 className="text-[17px] sm:text-[19px] font-semibold tracking-tight mb-1.5">{it.name}</h3>
                <p className="text-[13px] sm:text-[13.5px] text-[#c3d1de] leading-[1.55]">{it.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ===== INDUSTRIES (dark) ===== */}
      <Section className="bg-[#101418] text-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-8 sm:py-[52px]">
        <SectionHeader eyebrow={t('industries.eyebrow')} title={t('industries.title')} subtitle={t('industries.subtitle')} dark eyebrowDark />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          {industries.map((it, idx) => (
            <div key={it.name} className="rounded-[20px] max-sm:rounded-[12px] overflow-hidden bg-[#181d23] flex flex-col">
              <div className="h-[120px] sm:h-[180px] bg-[#20262d]" style={{ backgroundImage: `url('${industryImages[idx]}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div className="p-3.5 sm:p-[18px]">
                <h3 className="text-[15px] sm:text-[16.5px] font-semibold tracking-tight mb-1.5">{it.name}</h3>
                <p className="text-[12px] sm:text-[13px] text-[#93a0ad] leading-[1.55]">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== WHY CHOOSE US (dark) ===== */}
      <Section className="bg-[#101418] text-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-8 sm:py-[52px]">
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-10 mb-6 sm:mb-8">
          <EyebrowPill dark>{t('why.eyebrow')}</EyebrowPill>
          <h2 className="text-2xl sm:text-[40px] leading-[1.1] font-semibold tracking-tight flex-1 min-w-0 max-w-[760px]">{t('why.heading')}</h2>
        </div>
        <div className="flex flex-col gap-0.5">
          {advantages.map((a, i) => (
            <div
              key={a.num}
              className={`flex items-center gap-4 sm:gap-5 px-4 sm:px-5 py-4 sm:py-5 rounded-[16px] max-sm:rounded-[12px] border-b border-white/[0.08] ${i === 0 ? 'bg-amber/10' : 'hover:bg-white/[0.04]'} transition-colors`}
            >
              <span className={`font-mono text-[13px] ${i === 0 ? 'text-amber' : 'text-[#5b6b7a]'} w-8 shrink-0`}>{a.num}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-[16px] sm:text-[18px] font-medium tracking-tight mb-1">{a.title}</h3>
                <p className={`text-[13px] sm:text-[13.5px] leading-relaxed ${i === 0 ? 'text-[#b9c8d6]' : 'text-[#6b7a88]'}`}>{a.desc}</p>
              </div>
              <span className={`shrink-0 w-8 h-8 sm:w-[34px] sm:h-[34px] rounded-full ${i === 0 ? 'bg-amber' : 'bg-white/10'} text-white flex items-center justify-center text-[14px] sm:text-[15px]`}>↗</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== CTA ===== */}
      <Section className="bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 py-10 sm:py-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10">
        <div className="max-w-[640px]">
          <h2 className="text-2xl sm:text-[38px] leading-[1.12] font-semibold tracking-tight mb-2.5">{t('cta.heading')}</h2>
          <p className="text-text-muted text-sm sm:text-[15px] leading-relaxed">{t('cta.subhead')}</p>
        </div>
        <Link to="/kontak" className="group inline-flex items-center gap-3.5 sm:gap-4 bg-[#0b1a29] rounded-full pl-5 sm:pl-7 pr-[8px] py-[8px] no-underline hover:opacity-95 transition-opacity shrink-0">
          <span className="text-[14px] sm:text-[15px] font-semibold text-white whitespace-nowrap">{t('cta.button')}</span>
          <span className="w-[38px] h-[38px] sm:w-[46px] sm:h-[46px] rounded-full bg-amber text-navy flex items-center justify-center text-base sm:text-lg">↗</span>
        </Link>
      </Section>
    </div>
  );
}
