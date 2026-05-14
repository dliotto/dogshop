import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, X, Grid3X3, LayoutList, Sparkles } from 'lucide-react';
import { animate, stagger } from 'animejs';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

type SortKey = 'default' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'default',    label: 'Em Destaque' },
  { value: 'newest',     label: 'Mais Recentes' },
  { value: 'price-asc',  label: 'Menor Preço' },
  { value: 'price-desc', label: 'Maior Preço' },
  { value: 'rating',     label: 'Melhor Avaliação' },
];

const sizeOptions = ['PP', 'P', 'M', 'G', 'GG'];

function PawIcon({ size = 14, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <ellipse cx="7" cy="6" rx="2" ry="2.5" />
      <ellipse cx="17" cy="6" rx="2" ry="2.5" />
      <ellipse cx="4.5" cy="11" rx="1.8" ry="2.2" />
      <ellipse cx="19.5" cy="11" rx="1.8" ry="2.2" />
      <path d="M12 10C8.5 10 6 13 6 16.5C6 19 8 21 12 21C16 21 18 19 18 16.5C18 13 15.5 10 12 10Z" />
    </svg>
  );
}

const filterBadgeColors: Record<string, { bg: string; color: string }> = {
  new:        { bg: 'var(--mint-soft)',   color: 'var(--mint)' },
  bestseller: { bg: 'var(--honey-soft)',  color: 'var(--honey)' },
  sale:       { bg: 'var(--coral-soft)',  color: 'var(--coral)' },
};

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('todos');
  const [activeFilter, setActiveFilter]     = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes]   = useState<string[]>([]);
  const [priceRange, setPriceRange]         = useState<[number, number]>([0, 500]);
  const [sort, setSort]                     = useState<SortKey>('default');
  const [viewMode, setViewMode]             = useState<'grid' | 'list'>('grid');
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cat    = searchParams.get('category');
    const filter = searchParams.get('filter');
    if (cat)    setActiveCategory(cat);
    if (filter) setActiveFilter(filter);
  }, [searchParams]);

  const filtered = products
    .filter((p) => {
      if (activeCategory !== 'todos' && p.category !== activeCategory) return false;
      if (activeFilter === 'new'        && !p.isNew)       return false;
      if (activeFilter === 'bestseller' && !p.isBestSeller) return false;
      if (activeFilter === 'sale'       && !p.isSale)       return false;
      if (selectedSizes.length > 0 && !selectedSizes.some((s) => p.sizes.includes(s))) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating')     return b.rating - a.rating;
      if (sort === 'newest')     return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });

  useEffect(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll('article');
    animate(items, { opacity: [0, 1], translateY: [16, 0], duration: 350, delay: stagger(50), ease: 'out(3)' });
  }, [filtered.length, activeCategory, activeFilter, selectedSizes, sort]);

  const toggleSize = (s: string) =>
    setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const clearFilters = () => {
    setActiveCategory('todos');
    setActiveFilter(null);
    setSelectedSizes([]);
    setPriceRange([0, 500]);
    setSort('default');
  };

  const hasActiveFilters =
    activeCategory !== 'todos' || activeFilter !== null ||
    selectedSizes.length > 0 || priceRange[0] > 0 || priceRange[1] < 500;

  const pageTitle =
    activeFilter === 'new'        ? 'Novidades'     :
    activeFilter === 'bestseller' ? 'Mais Amados'   :
    activeFilter === 'sale'       ? 'Promoções'     : 'Toda a Lojinha';

  return (
    <main style={{ background: 'var(--surface-1)', minHeight: '100vh' }}>

      {/* ── Page header ─────────────────────────────────────────────────── */}
      <div style={{ background: '#fff', borderBottom: '2px solid var(--coral-soft)', padding: '2.5rem 2rem 1.5rem' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: '0.75rem' }}>
            <ol style={{ display: 'flex', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--stone)' }}>
              <li>
                <a href="/" style={{ color: 'var(--stone)', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--coral)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--stone)')}>
                  Início
                </a>
              </li>
              <li style={{ color: 'var(--warm-dark)' }}>›</li>
              <li style={{ color: 'var(--coral)' }}>Lojinha</li>
            </ol>
          </nav>

          {/* Title + sort */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.2rem', lineHeight: 1.1 }}>
                {pageTitle}
              </h1>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--stone)' }}>
                <span style={{ color: 'var(--coral)', fontWeight: 800 }}>{filtered.length}</span> produtos encontrados
              </p>
            </div>

            {/* Sort select */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <label htmlFor="sort-select" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--stone)' }}>
                Ordenar:
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  id="sort-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 700,
                    padding: '0.6rem 2.4rem 0.6rem 1rem',
                    border: '2px solid var(--coral-soft)',
                    background: '#fff', color: 'var(--ink)',
                    cursor: 'pointer', borderRadius: 'var(--r-pill)',
                    appearance: 'none', outline: 'none',
                    boxShadow: 'var(--clay-sm)',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = 'var(--coral)')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'var(--coral-soft)')}
                >
                  {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <ChevronDown size={13} strokeWidth={2.5} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--coral)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Category pills ────────────────────────────────────────────────── */}
      <div style={{ background: '#fff', borderBottom: '2px solid var(--warm-dark)', padding: '0.75rem 2rem', overflowX: 'auto' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', gap: '0.5rem', flexWrap: 'nowrap' }}>
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setActiveFilter(null); }}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 700,
                  padding: '0.45rem 1.1rem', borderRadius: 'var(--r-pill)',
                  border: isActive ? '2px solid var(--coral)' : '2px solid var(--warm-dark)',
                  background: isActive ? 'var(--coral)' : '#fff',
                  color: isActive ? '#fff' : 'var(--ink)',
                  boxShadow: isActive ? 'var(--clay-coral)' : 'var(--clay-sm)',
                  cursor: 'pointer', whiteSpace: 'nowrap',
                  transition: 'all 0.2s var(--bounce)',
                  transform: isActive ? 'translateY(-2px)' : 'translateY(0)',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = 'var(--coral)'; e.currentTarget.style.color = 'var(--coral)'; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = 'var(--warm-dark)'; e.currentTarget.style.color = 'var(--ink)'; } }}
              >
                {cat.name}
                <span style={{ marginLeft: '0.35rem', opacity: isActive ? 0.8 : 0.5, fontSize: '0.68rem' }}>
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '2rem', display: 'flex', gap: '1.75rem', alignItems: 'flex-start' }}>

        {/* ── Sidebar ────────────────────────────────────────────────────── */}
        <aside style={{ width: 240, flexShrink: 0 }} aria-label="Filtros">
          <div className="clay-card" style={{ padding: '1.25rem', background: '#fff' }}>

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--coral-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <SlidersHorizontal size={14} color="var(--coral)" />
                </div>
                Filtros
              </h2>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--coral)', background: 'var(--coral-soft)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.3rem 0.6rem', borderRadius: 'var(--r-pill)' }}
                >
                  <X size={11} strokeWidth={3} /> Limpar
                </button>
              )}
            </div>

            <div style={{ height: '2px', background: 'var(--warm-dark)', borderRadius: 'var(--r-pill)', marginBottom: '1.25rem' }} />

            {/* Price Range */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <PawIcon size={11} color="var(--honey)" /> Preço
              </h3>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input
                  type="number"
                  className="input-clay"
                  style={{ padding: '0.5rem 0.6rem', fontSize: '0.78rem', borderRadius: 'var(--r-sm)' }}
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                  aria-label="Preço mínimo"
                  min={0} max={priceRange[1]}
                />
                <span style={{ alignSelf: 'center', color: 'var(--stone)', fontSize: '0.85rem', fontWeight: 700, flexShrink: 0 }}>–</span>
                <input
                  type="number"
                  className="input-clay"
                  style={{ padding: '0.5rem 0.6rem', fontSize: '0.78rem', borderRadius: 'var(--r-sm)' }}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                  aria-label="Preço máximo"
                  min={priceRange[0]} max={500}
                />
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600, color: 'var(--stone)' }}>
                R${priceRange[0]} – R${priceRange[1]}
              </p>
            </div>

            <div style={{ height: '2px', background: 'var(--warm-dark)', borderRadius: 'var(--r-pill)', marginBottom: '1.25rem' }} />

            {/* Sizes */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <PawIcon size={11} color="var(--sky)" /> Tamanho
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {sizeOptions.map((s) => {
                  const active = selectedSizes.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() => toggleSize(s)}
                      style={{
                        fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 700,
                        padding: '0.4rem 0.75rem', borderRadius: 'var(--r-sm)',
                        border: active ? '2px solid var(--coral)' : '2px solid var(--warm-dark)',
                        background: active ? 'var(--coral)' : '#fff',
                        color: active ? '#fff' : 'var(--ink)',
                        cursor: 'pointer',
                        boxShadow: active ? 'var(--clay-coral)' : 'var(--clay-sm)',
                        transition: 'all 0.2s var(--bounce)',
                        transform: active ? 'translateY(-2px)' : 'none',
                      }}
                      aria-pressed={active}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ height: '2px', background: 'var(--warm-dark)', borderRadius: 'var(--r-pill)', marginBottom: '1.25rem' }} />

            {/* Collection filters */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <PawIcon size={11} color="var(--mint)" /> Coleção
              </h3>
              {[
                { id: 'new',        label: 'Novidades',     icon: <Sparkles size={12} color="var(--mint)" />,   bg: 'var(--mint-soft)',  active_bg: 'var(--mint)',  color: 'var(--mint)' },
                { id: 'bestseller', label: 'Mais Amados',   icon: <PawIcon size={12} color="var(--honey)" />,   bg: 'var(--honey-soft)', active_bg: 'var(--honey)', color: 'var(--honey)' },
                { id: 'sale',       label: 'Promoção',      icon: <PawIcon size={12} color="var(--coral)" />,   bg: 'var(--coral-soft)', active_bg: 'var(--coral)', color: 'var(--coral)' },
              ].map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setActiveFilter(active ? null : f.id)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: '0.6rem',
                      padding: '0.6rem 0.75rem', borderRadius: 'var(--r-md)',
                      border: active ? `2px solid ${f.color}` : '2px solid transparent',
                      background: active ? f.bg : 'transparent',
                      cursor: 'pointer', marginBottom: '0.4rem',
                      transition: 'all 0.2s var(--bounce)',
                      textAlign: 'left',
                    }}
                    onMouseEnter={e => { if (!active) e.currentTarget.style.background = f.bg; }}
                    onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
                    aria-pressed={active}
                  >
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: active ? f.color : f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.2s' }}>
                      {active
                        ? <PawIcon size={12} color="#fff" />
                        : f.icon
                      }
                    </div>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 700, color: active ? f.color : 'var(--ink)' }}>
                      {f.label}
                    </span>
                    {active && <X size={12} strokeWidth={3} style={{ marginLeft: 'auto', color: f.color, flexShrink: 0 }} />}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ── Product area ────────────────────────────────────────────────── */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
              {activeCategory !== 'todos' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, background: 'var(--sky-soft)', color: 'var(--sky)', padding: '0.3rem 0.75rem', borderRadius: 'var(--r-pill)', boxShadow: 'var(--clay-sm)' }}>
                  {activeCategory}
                  <button onClick={() => setActiveCategory('todos')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, lineHeight: 0, color: 'inherit', display: 'flex' }}>
                    <X size={11} strokeWidth={3} />
                  </button>
                </span>
              )}
              {activeFilter && (() => {
                const bc = filterBadgeColors[activeFilter] ?? { bg: 'var(--coral-soft)', color: 'var(--coral)' };
                return (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, background: bc.bg, color: bc.color, padding: '0.3rem 0.75rem', borderRadius: 'var(--r-pill)', boxShadow: 'var(--clay-sm)' }}>
                    {activeFilter}
                    <button onClick={() => setActiveFilter(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, lineHeight: 0, color: 'inherit', display: 'flex' }}>
                      <X size={11} strokeWidth={3} />
                    </button>
                  </span>
                );
              })()}
              {selectedSizes.map((s) => (
                <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, background: 'var(--honey-soft)', color: 'var(--honey)', padding: '0.3rem 0.75rem', borderRadius: 'var(--r-pill)', boxShadow: 'var(--clay-sm)' }}>
                  Tam. {s}
                  <button onClick={() => toggleSize(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, lineHeight: 0, color: 'inherit', display: 'flex' }}>
                    <X size={11} strokeWidth={3} />
                  </button>
                </span>
              ))}
              <button onClick={clearFilters} style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--stone)', background: 'var(--warm)', border: '2px solid var(--warm-dark)', padding: '0.3rem 0.75rem', borderRadius: 'var(--r-pill)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <X size={11} strokeWidth={3} /> Limpar tudo
              </button>
            </div>
          )}

          {/* Count + view mode */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--stone)' }}>
              Mostrando <strong style={{ color: 'var(--ink)', fontFamily: 'var(--font-head)' }}>{filtered.length}</strong> produtos
            </p>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {([{ mode: 'grid' as const, Icon: Grid3X3 }, { mode: 'list' as const, Icon: LayoutList }]).map(({ mode, Icon }) => {
                const active = viewMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    style={{
                      background: active ? 'var(--coral)' : '#fff',
                      color: active ? '#fff' : 'var(--stone)',
                      border: active ? '2px solid var(--coral)' : '2px solid var(--warm-dark)',
                      borderRadius: 'var(--r-sm)', padding: '0.4rem 0.5rem',
                      cursor: 'pointer', lineHeight: 0,
                      boxShadow: active ? 'var(--clay-coral)' : 'var(--clay-sm)',
                      transition: 'all 0.2s var(--bounce)',
                    }}
                    aria-label={mode === 'grid' ? 'Visualizar em grade' : 'Visualizar em lista'}
                    aria-pressed={active}
                  >
                    <Icon size={16} strokeWidth={2} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empty state */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--coral-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', animation: 'float 3s ease-in-out infinite' }}>
                <PawIcon size={40} color="var(--coral)" />
              </div>
              <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.4rem' }}>
                Nenhum produto encontrado
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--stone)', marginBottom: '1.5rem' }}>
                Tente ajustar os filtros para encontrar algo fofo!
              </p>
              <button className="btn-coral" onClick={clearFilters}>
                Limpar Filtros
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              style={{
                display: 'grid',
                gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(220px, 1fr))' : '1fr',
                gap: '1.25rem',
              }}
            >
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
