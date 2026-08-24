import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLocale } from '../context/LocaleContext';
import { useQuote } from '../context/QuoteContext';

export default function Header() {
  const { locale, setLocale, t } = useLocale();
  const { items, setDrawerOpen } = useQuote();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { key: 'nav.home', path: '/' },
    { key: 'nav.products', path: '/produk' },
    { key: 'nav.about', path: '/tentang' },
    { key: 'nav.blog', path: '/blog' },
    { key: 'nav.contact', path: '/kontak' },
  ];

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <header className="sticky top-2.5 max-sm:top-1.5 z-40 mx-2.5 max-sm:mx-1.5">
      <div className="bg-[#0b1a29] text-white rounded-[22px] max-sm:rounded-[14px] px-4 sm:px-5 py-3 flex items-center justify-between gap-3 sm:gap-4 shadow-[0_6px_24px_rgba(11,26,41,0.14)]">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 text-white no-underline shrink-0" onClick={() => setMobileOpen(false)}>
          <span className="flex items-center justify-center w-9 h-9 bg-amber rounded-full text-white font-semibold text-[13px] shrink-0">RC</span>
          <span className="flex flex-col leading-[1.1]">
            <span className="font-bold text-[16px] sm:text-[17px] tracking-[0.02em]">rithacomps</span>
            <span className="text-[9px] sm:text-[10px] text-[#9db3c9] tracking-[0.08em] uppercase">{t('footer.tagline')}</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className={`${mobileOpen ? 'flex' : 'hidden'} md:flex items-center gap-1 flex-1 justify-center max-md:absolute max-md:top-[60px] max-md:left-0 max-md:right-0 max-md:bg-[#0f2c46] max-md:flex-col max-md:mx-2.5 max-md:px-4 max-md:py-4 max-md:gap-0.5 max-md:rounded-[16px] max-md:z-50 max-md:shadow-lg`}>
          {navItems.map((item) => (
            <Link
              key={item.key}
              to={item.path}
              className="text-[#c8d5e1] text-[13px] sm:text-[13.5px] font-medium no-underline px-3 sm:px-3.5 py-2 rounded-full hover:bg-white/10 hover:text-white transition-all max-md:w-full max-md:rounded-none max-md:py-3 max-md:border-b max-md:border-[#1c3d5c] max-md:text-[15px]"
              onClick={() => setMobileOpen(false)}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          {/* Locale toggle */}
          <div className="flex border border-[#2e5578] rounded-md overflow-hidden">
            <button
              className={`px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold border-none cursor-pointer transition-all ${locale === 'id' ? 'bg-amber text-navy' : 'bg-transparent text-white/60'}`}
              onClick={() => setLocale('id')}
            >
              ID
            </button>
            <button
              className={`px-2 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold border-none cursor-pointer transition-all ${locale === 'en' ? 'bg-amber text-navy' : 'bg-transparent text-white/60'}`}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
          </div>

          {/* Cart */}
          <button
            className="relative bg-transparent border-none text-[#dbe6f0] p-1 cursor-pointer"
            onClick={() => {
              if (items.length === 0) navigate('/produk');
              else setDrawerOpen(true);
            }}
            aria-label="Quote list"
          >
            <svg width="20" height="20" className="sm:w-[22px] sm:h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-12z"/>
              <circle cx="9" cy="20" r="1.3" fill="currentColor"/>
              <circle cx="18" cy="20" r="1.3" fill="currentColor"/>
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          {/* Hamburger */}
          <button
            className="flex md:hidden bg-transparent border-none text-white text-[22px] leading-none cursor-pointer p-0"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            &#9776;
          </button>
        </div>
      </div>
    </header>
  );
}
