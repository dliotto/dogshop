import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

const navLinks = [
  {
    label: 'Lojinha',
    href: '/shop',
    children: [
      { label: 'Ver Tudo', href: '/shop' },
      { label: 'Novidades', href: '/shop?filter=new' },
      { label: 'Mais Amados', href: '/shop?filter=bestseller' },
      { label: 'Casacos & Suéteres', href: '/shop?category=casacos' },
      { label: 'Vestidos', href: '/shop?category=vestidos' },
      { label: 'Esportivo', href: '/shop?category=esportivo' },
      { label: 'Pijamas', href: '/shop?category=pijamas' },
      { label: 'Promoções', href: '/shop?filter=sale' },
    ],
  },
  { label: 'Novidades', href: '/shop?filter=new' },
  { label: 'Promoções', href: '/shop?filter=sale', accent: true },
  { label: 'Sobre Nós', href: '/sobre' },
];

// Paw print SVG icon
function PawIcon({ size = 22, color = 'currentColor' }: { size?: number; color?: string }) {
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

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen]     = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery]           = useState('');
  const { totalItems, openCart }    = useCartStore();
  const loc = useLocation();
  const count = totalItems();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMobileOpen(false); setSearchOpen(false); }, [loc]);
  useEffect(() => { document.body.style.overflow = mobileOpen ? 'hidden' : ''; }, [mobileOpen]);

  return (
    <>
      {/* ── Announcement bar ── */}
      <div style={{
        background: 'var(--coral)',
        color: '#fff',
        overflow: 'hidden',
        height: 36,
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{
          display: 'flex',
          gap: '3rem',
          animation: 'marquee 28s linear infinite',
          whiteSpace: 'nowrap',
          fontFamily: 'var(--font-body)',
          fontSize: '0.78rem',
          fontWeight: 700,
        }}>
          {[...Array(3)].map((_, i) => (
            <span key={i} style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
              <span>Frete grátis acima de R$299</span>
              <PawIcon size={12} color="rgba(255,255,255,0.7)" />
              <span>Troca grátis em 30 dias</span>
              <PawIcon size={12} color="rgba(255,255,255,0.7)" />
              <span>Parcele em 10× sem juros</span>
              <PawIcon size={12} color="rgba(255,255,255,0.7)" />
              <span>Nova coleção inverno 2026</span>
              <PawIcon size={12} color="rgba(255,255,255,0.7)" />
            </span>
          ))}
        </div>
      </div>

      {/* ── Main bar ── */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: scrolled ? 'rgba(255,248,244,0.95)' : 'var(--surface-1)',
          backdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '2px solid var(--coral-soft)' : '2px solid transparent',
          transition: 'all 0.3s ease',
        }}
        role="navigation"
        aria-label="Navegação principal"
      >
        <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

          {/* Logo */}
          <Link to="/" aria-label="PawCouture — início" style={{ flexShrink: 0, textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'var(--coral)',
                boxShadow: 'var(--clay-coral)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.2s var(--bounce)',
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'rotate(-8deg) scale(1.1)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'rotate(0deg) scale(1)')}
              >
                <PawIcon size={24} color="#fff" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--ink)', lineHeight: 1, letterSpacing: '-0.01em' }}>
                  PawCouture
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--coral)', marginTop: '1px' }}>
                  Moda para Pets
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex" style={{ gap: '0.25rem', alignItems: 'center', display: 'flex' }}>
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  style={{ position: 'relative' }}
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                    fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 700,
                    color: 'var(--ink)',
                    background: 'none', border: 'none',
                    padding: '0.5rem 0.85rem', borderRadius: 'var(--r-pill)',
                    transition: 'background 0.2s, color 0.2s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--coral-soft)'; e.currentTarget.style.color = 'var(--coral)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--ink)'; }}
                  >
                    {link.label} <ChevronDown size={12} />
                  </button>
                  {megaOpen && (
                    <div style={{
                      position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                      paddingTop: '8px',
                      minWidth: 200, zIndex: 200,
                    }}>
                    <div style={{
                      background: '#fff', borderRadius: 'var(--r-md)',
                      boxShadow: 'var(--clay-lg)', padding: '1rem',
                      border: '2px solid var(--coral-soft)',
                      animation: 'bounce-in 0.2s var(--bounce)',
                    }}>
                      {link.children.map((c) => (
                        <Link key={c.label} to={c.href} style={{
                          display: 'flex', alignItems: 'center', gap: '0.4rem',
                          padding: '0.5rem 0.75rem', borderRadius: 'var(--r-sm)',
                          fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600,
                          color: 'var(--ink)', textDecoration: 'none',
                          transition: 'background 0.15s, color 0.15s',
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--coral-soft)'; (e.currentTarget as HTMLElement).style.color = 'var(--coral)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'var(--ink)'; }}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 700,
                    color: link.accent ? 'var(--coral)' : loc.pathname === link.href ? 'var(--coral)' : 'var(--ink)',
                    textDecoration: 'none',
                    padding: '0.5rem 0.85rem', borderRadius: 'var(--r-pill)',
                    background: link.accent ? 'var(--coral-soft)' : loc.pathname === link.href ? 'var(--coral-soft)' : 'none',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--coral-soft)'; e.currentTarget.style.color = 'var(--coral)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = link.accent ? 'var(--coral-soft)' : loc.pathname === link.href ? 'var(--coral-soft)' : 'none'; e.currentTarget.style.color = link.accent ? 'var(--coral)' : loc.pathname === link.href ? 'var(--coral)' : 'var(--ink)'; }}
                >
                  {link.accent && <Sparkles size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />}
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              style={{
                background: 'none', border: 'none', padding: '0.55rem',
                color: 'var(--ink)', borderRadius: 'var(--r-pill)',
                transition: 'background 0.2s, color 0.2s', cursor: 'pointer',
              }}
              aria-label="Buscar"
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--sky-soft)'; e.currentTarget.style.color = 'var(--sky)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--ink)'; }}
            >
              <Search size={20} strokeWidth={2.5} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              style={{ padding: '0.55rem', color: 'var(--ink)', display: 'inline-flex', borderRadius: 'var(--r-pill)', transition: 'background 0.2s, color 0.2s' }}
              aria-label="Lista de desejos"
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--rose-soft)'; e.currentTarget.style.color = 'var(--rose)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--ink)'; }}
            >
              <Heart size={20} strokeWidth={2.5} />
            </Link>

            {/* Cart */}
            <button
              onClick={openCart}
              style={{
                position: 'relative',
                background: count > 0 ? 'var(--coral)' : 'none',
                border: count > 0 ? 'none' : 'none',
                padding: '0.55rem',
                borderRadius: 'var(--r-pill)',
                color: count > 0 ? '#fff' : 'var(--ink)',
                boxShadow: count > 0 ? 'var(--clay-coral)' : 'none',
                transition: 'all 0.25s var(--bounce)',
                cursor: 'pointer',
              }}
              aria-label={`Carrinho, ${count} itens`}
              onMouseEnter={e => { if (count === 0) { e.currentTarget.style.background = 'var(--honey-soft)'; e.currentTarget.style.color = 'var(--honey)'; } else { e.currentTarget.style.transform = 'scale(1.08)'; } }}
              onMouseLeave={e => { if (count === 0) { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--ink)'; } else { e.currentTarget.style.transform = 'scale(1)'; } }}
            >
              <ShoppingBag size={20} strokeWidth={2.5} />
              {count > 0 && (
                <span style={{
                  position: 'absolute', top: '2px', right: '2px',
                  width: 16, height: 16, borderRadius: '50%',
                  background: 'var(--honey)', color: '#fff',
                  fontSize: '0.58rem', fontWeight: 800, fontFamily: 'var(--font-body)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid #fff',
                  animation: 'pop 0.3s var(--bounce)',
                }}>
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: mobileOpen ? 'var(--coral)' : 'none',
                border: 'none', padding: '0.55rem',
                color: mobileOpen ? '#fff' : 'var(--ink)',
                borderRadius: 'var(--r-pill)',
                marginLeft: '0.15rem', transition: 'all 0.2s', cursor: 'pointer',
              }}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div style={{ padding: '1rem 2rem', borderTop: '2px solid var(--coral-soft)', animation: 'slideUp 0.25s var(--ease)' }}>
            <div style={{ maxWidth: 520, margin: '0 auto', position: 'relative' }}>
              <Search size={16} strokeWidth={2} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--stone)' }} />
              <input
                className="input-clay"
                style={{ paddingLeft: '2.75rem' }}
                type="search"
                placeholder="Buscar casinhos, vestidões, pijaminhas..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                autoFocus
                aria-label="Busca"
              />
            </div>
          </div>
        )}
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'var(--surface-1)', zIndex: 300,
          display: 'flex', flexDirection: 'column',
          animation: 'slideFromRight 0.35s var(--ease)',
          overflowY: 'auto',
        }}>
          {/* Drawer header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '2px solid var(--coral-soft)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--clay-coral)' }}>
                <PawIcon size={20} color="#fff" />
              </div>
              <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--ink)' }}>PawCouture</span>
            </div>
            <button onClick={() => setMobileOpen(false)} style={{ background: 'var(--coral-soft)', border: 'none', color: 'var(--coral)', borderRadius: 'var(--r-pill)', padding: '0.5rem', cursor: 'pointer' }} aria-label="Fechar">
              <X size={20} strokeWidth={2.5} />
            </button>
          </div>

          {/* Drawer nav */}
          <nav style={{ flex: 1, padding: '1.5rem' }}>
            {navLinks.map(link => (
              <Link key={link.label} to={link.href} onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.6rem',
                  fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '1.8rem',
                  color: link.accent ? 'var(--coral)' : 'var(--ink)',
                  padding: '0.7rem 0.5rem',
                  borderBottom: '2px solid var(--warm-dark)',
                  lineHeight: 1.2, textDecoration: 'none',
                  transition: 'color 0.2s, padding-left 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--coral)'; e.currentTarget.style.paddingLeft = '1rem'; }}
                onMouseLeave={e => { e.currentTarget.style.color = link.accent ? 'var(--coral)' : 'var(--ink)'; e.currentTarget.style.paddingLeft = '0.5rem'; }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Drawer bottom */}
          <div style={{ padding: '1.5rem', borderTop: '2px solid var(--coral-soft)' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--stone)', textAlign: 'center' }}>
              Feito com muito amor para o seu pet
            </p>
          </div>
        </div>
      )}
    </>
  );
}
