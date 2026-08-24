import { useState, useMemo } from 'react';
import { useLocale } from '../context/LocaleContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import Breadcrumb from '../components/Breadcrumb';

export default function Category() {
  const { t } = useLocale();
  const [hpFilter, setHpFilter] = useState<number[]>([]);
  const [mountFilter, setMountFilter] = useState<string[]>([]);
  const [sort, setSort] = useState('az');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleHp = (hp: number) =>
    setHpFilter((prev) => prev.includes(hp) ? prev.filter((h) => h !== hp) : [...prev, hp]);

  const toggleMount = (m: string) =>
    setMountFilter((prev) => prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (hpFilter.length > 0) result = result.filter((p) => hpFilter.includes(p.hp));
    if (mountFilter.length > 0) result = result.filter((p) => mountFilter.includes(p.mountShort));
    switch (sort) {
      case 'hp-low': result.sort((a, b) => a.hp - b.hp); break;
      case 'hp-high': result.sort((a, b) => b.hp - a.hp); break;
      default: result.sort((a, b) => a.model.localeCompare(b.model));
    }
    return result;
  }, [hpFilter, mountFilter, sort]);

  const hpOptions = [5, 10, 15, 20, 30];
  const mountOptions = [
    { key: 'BM', label: 'Base Mounted (BM)' },
    { key: 'TM', label: 'Tank Mounted (TM)' },
    { key: 'TMD', label: 'Tank Mounted + Dryer (TMD)' },
  ];

  const activeFilters = hpFilter.length + mountFilter.length;

  return (
    <div className="mx-2.5 max-sm:mx-1.5 bg-white rounded-[28px] max-sm:rounded-[18px] px-5 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-16 mb-2.5 max-sm:mb-1.5">
      <Breadcrumb crumbs={[{ label: t('category.title') }]} />
      <h1 className="text-2xl sm:text-[28px] font-semibold mb-2">{t('category.title')}</h1>
      <p className="text-text-muted text-sm sm:text-base mb-6 sm:mb-8">{t('category.subtitle')}</p>

      {/* Mobile filter toggle */}
      <button
        className="md:hidden flex items-center gap-2 mb-4 px-4 py-2 bg-surface border border-border-card rounded-md text-sm font-medium text-text-body cursor-pointer"
        onClick={() => setFiltersOpen(!filtersOpen)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M6 12h12M8 18h8"/></svg>
        Filter {activeFilters > 0 && `(${activeFilters})`}
      </button>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 sm:gap-8">
        {/* Sidebar */}
        <aside className={`${filtersOpen ? 'block' : 'hidden'} md:block md:sticky md:top-20 self-start bg-surface md:bg-transparent p-4 md:p-0 rounded-lg md:rounded-none border md:border-0 border-border-card mb-2 md:mb-0`}>
          <div className="mb-5 sm:mb-6">
            <h4 className="text-sm font-semibold text-text-primary mb-2.5">{t('category.power')}</h4>
            {hpOptions.map((hp) => (
              <label key={hp} className="flex items-center gap-2 text-sm text-text-body cursor-pointer py-1">
                <input type="checkbox" checked={hpFilter.includes(hp)} onChange={() => toggleHp(hp)} className="accent-amber w-4 h-4" />
                {hp} HP
              </label>
            ))}
          </div>
          <div className="mb-2 sm:mb-6">
            <h4 className="text-sm font-semibold text-text-primary mb-2.5">{t('category.mount')}</h4>
            {mountOptions.map((m) => (
              <label key={m.key} className="flex items-center gap-2 text-sm text-text-body cursor-pointer py-1">
                <input type="checkbox" checked={mountFilter.includes(m.key)} onChange={() => toggleMount(m.key)} className="accent-amber w-4 h-4" />
                {m.label}
              </label>
            ))}
          </div>
        </aside>

        {/* Main */}
        <div>
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <span className="text-sm text-text-muted">{filtered.length} {t('category.results')}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 border border-border-card rounded-md text-[13px] bg-surface text-text-body">
              <option value="az">{t('category.sortAZ')}</option>
              <option value="hp-low">{t('category.sortHPLow')}</option>
              <option value="hp-high">{t('category.sortHPHigh')}</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-text-muted py-16">{t('category.noResults')}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
