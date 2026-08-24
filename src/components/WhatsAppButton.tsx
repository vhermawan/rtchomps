import { useLocale } from '../context/LocaleContext';

export default function WhatsAppButton() {
  const { locale } = useLocale();
  const label = locale === 'id' ? 'Chat WhatsApp' : 'WhatsApp Chat';
  const phone = '622189901234';
  const message = locale === 'id'
    ? 'Halo rithacomps, saya ingin bertanya tentang kompresor udara.'
    : 'Hello rithacomps, I would like to inquire about air compressors.';

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed right-4 sm:right-[22px] bottom-4 sm:bottom-[22px] z-[55] inline-flex items-center gap-2 sm:gap-2.5 bg-[#25d366] text-white rounded-full py-2.5 sm:py-[11px] pl-3 sm:pl-[13px] pr-4 sm:pr-5 shadow-[0_10px_28px_rgba(11,26,41,0.28)] no-underline hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(11,26,41,0.34)] transition-all"
    >
      <svg width="24" height="24" className="sm:w-[26px] sm:h-[26px]" viewBox="0 0 24 24" fill="#fff">
        <path d="M17.5 14.4c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.1-.2.3-.7 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.2.5-.6.6-.8.1-.2.2-.3.3-.6.1-.2 0-.4 0-.6 0-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.1 3.3 5.2 4.5 3.1 1.2 3.5.9 4.1.9.6 0 2-.6 2.3-1.4.3-.8.3-1.4.2-1.5-.1-.1-.3-.2-.5-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.3-1.3c1.4.8 3 1.3 4.7 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.5-4.4-1.3l-.3-.2-3.1.8.8-3-.2-.3C4 15 3.5 13.5 3.5 12 3.5 7.3 7.3 3.5 12 3.5S20.5 7.3 20.5 12 16.7 20.2 12 20.2z" />
      </svg>
      <span className="text-[13px] sm:text-[14px] font-semibold whitespace-nowrap text-white">{label}</span>
    </a>
  );
}
