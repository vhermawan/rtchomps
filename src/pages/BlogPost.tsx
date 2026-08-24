import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLocale } from '../context/LocaleContext';
import { blogPosts } from '../data/blog';
import Breadcrumb from '../components/Breadcrumb';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLocale();

  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return <div className="max-w-[760px] mx-auto px-4 sm:px-7 py-16 text-center"><h2>Post not found</h2></div>;
  }

  return (
    <motion.div
      className="mx-2.5 max-sm:mx-1.5 bg-white rounded-[28px] max-sm:rounded-[18px] max-w-[860px] lg:mx-auto px-5 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-16 mb-2.5 max-sm:mb-1.5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Breadcrumb crumbs={[{ label: t('blog.title'), path: '/blog' }, { label: post.title[locale] }]} />

      <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-blue-link mb-2">{post.category[locale]}</span>
      <h1 className="text-2xl sm:text-[28px] font-semibold mb-2 leading-[1.3]">{post.title[locale]}</h1>
      <span className="block text-[13px] text-text-faint mb-5 sm:mb-6">{post.date}</span>

      <div className="placeholder-img h-[180px] sm:h-[280px] mb-6 sm:mb-8">BLOG IMAGE</div>

      <div className="space-y-4 sm:space-y-5">
        {post.body[locale].map((p, i) => (
          <p key={i} className="text-sm sm:text-[15px] leading-[1.75]">{p}</p>
        ))}
      </div>
    </motion.div>
  );
}
