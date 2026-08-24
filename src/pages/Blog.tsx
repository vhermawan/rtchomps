import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';
import { blogPosts } from '../data/blog';

export default function Blog() {
  const { locale, t } = useLocale();

  return (
    <motion.div
      className="mx-2.5 max-sm:mx-1.5 bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-16 mb-2.5 max-sm:mb-1.5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-2xl sm:text-[28px] font-semibold mb-2">{t('blog.title')}</h1>
      <p className="text-text-muted text-sm sm:text-base mb-6 sm:mb-8">{t('blog.subtitle')}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {blogPosts.map((post) => (
          <Link
            to={`/blog/${post.slug}`}
            key={post.slug}
            className="bg-surface border border-border-card rounded-[10px] overflow-hidden no-underline text-inherit transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(15,44,70,0.08)]"
          >
            <div className="placeholder-img h-[140px] sm:h-[180px] !rounded-none">BLOG IMAGE</div>
            <div className="px-4 sm:px-5 pt-3 sm:pt-4 pb-4 sm:pb-5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-blue-link mb-1.5">{post.category[locale]}</span>
              <h3 className="text-[15px] sm:text-base font-semibold mb-2 leading-tight text-text-primary">{post.title[locale]}</h3>
              <p className="text-[13px] sm:text-[13.5px] text-text-muted mb-2 sm:mb-2.5 leading-relaxed line-clamp-2">{post.excerpt[locale]}</p>
              <span className="text-xs text-text-faint">{post.date}</span>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
