import { Link } from 'react-router-dom';
import { useLocale } from '../context/LocaleContext';

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="mx-2.5 max-sm:mx-1.5 mb-2.5 max-sm:mb-1.5 mt-0">
      <div className="bg-[#0b1a29] text-[#9db3c9] rounded-[28px] max-sm:rounded-[18px] overflow-hidden">
        <div className="px-5 sm:px-8 pt-10 sm:pt-12 pb-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 sm:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Link to="/" className="flex items-center gap-2.5 no-underline">
                <span className="flex items-center justify-center w-[30px] h-[30px] bg-amber rounded-md text-[#0f2c46] font-bold text-xs">RC</span>
                <span className="text-white text-[15px] font-bold">rithacomps</span>
              </Link>
            </div>
            <p className="text-[13px] leading-relaxed max-w-[280px]">
              {t('footer.tagline') === 'Industrial Air Solutions'
                ? (t('nav.home') === 'Beranda'
                  ? 'Distributor rotary screw air compressor untuk kebutuhan B2B — penjualan melalui proses permintaan penawaran formal.'
                  : 'Rotary screw air compressor distributor for B2B needs — sales handled through a formal request-for-quote process.')
                : t('footer.tagline')}
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.05em] text-[#5f7d99] mb-3.5">{t('footer.company')}</h4>
            <div className="flex flex-col gap-2.5 text-[13.5px]">
              <Link to="/tentang" className="text-[#9db3c9] no-underline hover:text-white transition-colors">{t('nav.about')}</Link>
              <Link to="/blog" className="text-[#9db3c9] no-underline hover:text-white transition-colors">{t('nav.blog')}</Link>
              <Link to="/syarat-ketentuan" className="text-[#9db3c9] no-underline hover:text-white transition-colors">{t('terms.title')}</Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.05em] text-[#5f7d99] mb-3.5">{t('footer.products')}</h4>
            <div className="flex flex-col gap-2.5 text-[13.5px]">
              <Link to="/produk" className="text-[#9db3c9] no-underline hover:text-white transition-colors">{t('category.title')}</Link>
              <Link to="/kontak" className="text-[#9db3c9] no-underline hover:text-white transition-colors">{t('nav.contact')}</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.05em] text-[#5f7d99] mb-3.5">{t('footer.contactInfo')}</h4>
            <p className="text-[13.5px] leading-[1.7] mb-1.5">+62 21 8990 1234</p>
            <p className="text-[13.5px] leading-[1.7]">sales@rithacomps.co.id</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mx-5 sm:mx-8 mt-8 pt-[18px] border-t border-[#17324a] text-xs text-[#5f7d99] flex justify-between gap-4 flex-wrap">
          <span>{t('footer.copyright')}</span>
          <span>EST — 2016</span>
        </div>

        {/* Watermark */}
        <div className="text-[80px] sm:text-[140px] md:text-[180px] leading-[0.8] font-semibold tracking-tighter text-[#132a41] mt-2.5 -mx-2 -mb-[46px] whitespace-nowrap overflow-hidden select-none">
          rithacomps
        </div>
      </div>
    </footer>
  );
}
