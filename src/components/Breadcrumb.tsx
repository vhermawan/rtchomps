import { Link } from 'react-router-dom';
import { useLocale } from '../context/LocaleContext';

interface Crumb {
  label: string;
  path?: string;
}

export default function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const { t } = useLocale();

  return (
    <nav className="text-[13.5px] mb-5">
      <Link to="/" className="text-blue-link hover:underline">{t('breadcrumb.home')}</Link>
      {crumbs.map((c, i) => (
        <span key={i}>
          <span className="text-text-faint mx-0.5"> / </span>
          {c.path ? (
            <Link to={c.path} className="text-blue-link hover:underline">{c.label}</Link>
          ) : (
            <span className="text-text-muted">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
