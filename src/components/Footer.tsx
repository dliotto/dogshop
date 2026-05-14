import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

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

const cols = [
  {
    title: 'Comprar',
    color: 'var(--coral)',
    bg: 'var(--coral-soft)',
    links: [
      { label: 'Novidades', href: '/shop?filter=new' },
      { label: 'Mais Amados', href: '/shop?filter=bestseller' },
      { label: 'Promoções', href: '/shop?filter=sale' },
      { label: 'Casacos', href: '/shop?category=casacos' },
      { label: 'Vestidos', href: '/shop?category=vestidos' },
      { label: 'Esportivo', href: '/shop?category=esportivo' },
    ],
  },
  {
    title: 'Ajuda',
    color: 'var(--sky)',
    bg: 'var(--sky-soft)',
    links: [
      { label: 'Guia de Tamanhos', href: '/guia' },
      { label: 'Rastrear Pedido', href: '/rastrear' },
      { label: 'Trocas & Devoluções', href: '/trocas' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Fale Conosco', href: '/contato' },
    ],
  },
  {
    title: 'Empresa',
    color: 'var(--mint)',
    bg: 'var(--mint-soft)',
    links: [
      { label: 'Sobre Nós', href: '/sobre' },
      { label: 'Sustentabilidade', href: '/sustentabilidade' },
      { label: 'Afiliados', href: '/afiliados' },
      { label: 'Trabalhe Conosco', href: '/carreiras' },
    ],
  },
];

const socials = [
  { label: 'Instagram', href: '#', bg: 'var(--rose-soft)', color: 'var(--rose)' },
  { label: 'TikTok', href: '#', bg: 'var(--lilac-soft)', color: 'var(--lilac)' },
  { label: 'YouTube', href: '#', bg: 'var(--coral-soft)', color: 'var(--coral)' },
  { label: 'Pinterest', href: '#', bg: 'var(--honey-soft)', color: 'var(--honey)' },
];

export default function Footer() {
  const yr = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--warm)', position: 'relative', overflow: 'hidden' }}>
      {/* Wavy top divider */}
      <div style={{ lineHeight: 0, marginBottom: '-2px' }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }} aria-hidden="true" preserveAspectRatio="none">
          <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,0 L0,0 Z" fill="var(--surface-1)" />
        </svg>
      </div>

      {/* Newsletter strip */}
      <div style={{
        background: 'var(--coral)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: '-30px', left: '5%', width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-40px', right: '8%', width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />

        <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.4rem' }}>
          Fique por dentro das novidades!
        </p>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', marginBottom: '1.25rem' }}>
          Receba looks novos, promoções e dicas fofas direto no seu email.
        </p>
        <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', maxWidth: 480, margin: '0 auto' }}>
          <input
            type="email"
            placeholder="seu@email.com"
            style={{
              flex: 1, minWidth: 220,
              padding: '0.75rem 1.25rem',
              borderRadius: 'var(--r-pill)',
              border: '2px solid rgba(255,255,255,0.4)',
              background: 'rgba(255,255,255,0.2)',
              color: '#fff',
              fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600,
              outline: 'none',
            }}
            onFocus={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)')}
            onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)')}
            aria-label="Email para newsletter"
          />
          <button
            type="submit"
            className="btn-honey"
            style={{ flexShrink: 0 }}
          >
            Quero receber!
          </button>
        </form>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '3.5rem 2rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>

          {/* Brand column */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1.25rem' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--clay-coral)' }}>
                <PawIcon size={22} color="#fff" />
              </div>
              <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--ink)' }}>PawCouture</span>
            </Link>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--stone)', lineHeight: 1.7, maxWidth: 240, marginBottom: '1.5rem' }}>
              Moda com amor para pets que merecem o melhor. Roupinhas fofas criadas com carinho e materiais de qualidade.
            </p>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    padding: '0.45rem 0.9rem', borderRadius: 'var(--r-pill)',
                    background: s.bg, color: s.color,
                    fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700,
                    textDecoration: 'none',
                    boxShadow: 'var(--clay-sm)',
                    transition: 'transform 0.2s var(--bounce), box-shadow 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--clay-md)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--clay-sm)'; }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.title}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: col.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PawIcon size={14} color={col.color} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--ink)' }}>
                  {col.title}
                </h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {col.links.map(lnk => (
                  <li key={lnk.label}>
                    <Link
                      to={lnk.href}
                      style={{
                        fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.85rem',
                        color: 'var(--stone)', textDecoration: 'none',
                        transition: 'color 0.2s, padding-left 0.2s',
                        display: 'block',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = col.color; e.currentTarget.style.paddingLeft = '6px'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'var(--stone)'; e.currentTarget.style.paddingLeft = '0'; }}
                    >
                      {lnk.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact + trust badges */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '1.25rem',
          padding: '1.5rem 0',
          borderTop: '2px solid var(--warm-dark)',
          borderBottom: '2px solid var(--warm-dark)',
          marginBottom: '1.5rem',
        }}>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[
              { Icon: Mail,   txt: 'oi@pawcouture.com.br' },
              { Icon: Phone,  txt: '(11) 99999-0000' },
              { Icon: MapPin, txt: 'São Paulo, SP' },
            ].map(({ Icon, txt }) => (
              <div key={txt} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--honey-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={13} strokeWidth={2} style={{ color: 'var(--honey)' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.82rem', color: 'var(--stone)' }}>{txt}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {[
              { txt: 'SSL Seguro', bg: 'var(--mint-soft)', color: 'var(--mint)' },
              { txt: '10× Sem Juros', bg: 'var(--honey-soft)', color: 'var(--honey)' },
              { txt: 'Entrega Rápida', bg: 'var(--sky-soft)', color: 'var(--sky)' },
              { txt: 'Troca Grátis', bg: 'var(--lilac-soft)', color: 'var(--lilac)' },
            ].map(b => (
              <span key={b.txt} style={{
                fontFamily: 'var(--font-body)', fontSize: '0.68rem', fontWeight: 700,
                color: b.color, padding: '0.3rem 0.75rem',
                background: b.bg, borderRadius: 'var(--r-pill)',
                boxShadow: 'var(--clay-sm)',
              }}>
                {b.txt}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.72rem', color: 'var(--stone)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <PawIcon size={12} color="var(--coral)" />
            © {yr} PawCouture. Feito com muito amor.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {['Privacidade', 'Termos', 'Cookies'].map(t => (
              <Link
                key={t}
                to="#"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.72rem', color: 'var(--stone)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--coral)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--stone)')}
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
