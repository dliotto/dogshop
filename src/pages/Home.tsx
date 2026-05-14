import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Sparkles } from 'lucide-react';
import { animate, stagger } from 'animejs';
import ProductCard from '../components/ProductCard';
import { products, reviews } from '../data/products';

const featured    = products.filter(p => p.isBestSeller).slice(0, 4);
const newArrivals = products.filter(p => p.isNew).slice(0, 3);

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

/* ── scroll reveal hook ─────────────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── HERO ─────────────────────────────────────────────────────────────────── */
function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    animate('.hero-word', {
      opacity: [0, 1], translateY: ['60px', '0px'],
      duration: 700, delay: stagger(100, { start: 100 }),
      ease: 'out(4)',
    });
    animate('.hero-sub',  { opacity: [0, 1], translateY: [20, 0], duration: 600, delay: 500, ease: 'out(3)' });
    animate('.hero-cta',  { opacity: [0, 1], scale: [0.9, 1], duration: 500, delay: 700, ease: 'out(4)' });
    animate('.hero-stat', { opacity: [0, 1], translateY: [20, 0], duration: 500, delay: stagger(80, { start: 800 }), ease: 'out(3)' });
    animate('.hero-img-wrap', { opacity: [0, 1], scale: [0.94, 1], duration: 900, delay: 150, ease: 'out(3)' });
    animate('.hero-float-badge', { opacity: [0, 1], translateY: [20, 0], duration: 600, delay: stagger(120, { start: 900 }), ease: 'out(4)' });
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        position: 'relative',
        background: 'var(--surface-1)',
        overflow: 'hidden',
        minHeight: 'calc(100vh - 108px)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Blob decorations */}
      <div className="blob blob-coral" style={{ position: 'absolute', top: '-10%', right: '-5%', width: 420, height: 420, zIndex: 0, opacity: 0.35 }} />
      <div className="blob blob-honey" style={{ position: 'absolute', bottom: '-15%', left: '-8%', width: 360, height: 360, zIndex: 0, opacity: 0.3 }} />
      <div className="blob blob-mint" style={{ position: 'absolute', top: '40%', left: '45%', width: 200, height: 200, zIndex: 0, opacity: 0.2 }} />

      {/* Floating paw decorations */}
      <div style={{ position: 'absolute', top: '15%', right: '15%', opacity: 0.08, animation: 'float 4s ease-in-out infinite', zIndex: 0 }}>
        <PawIcon size={80} color="var(--coral)" />
      </div>
      <div style={{ position: 'absolute', bottom: '20%', left: '8%', opacity: 0.06, animation: 'float 5s 1s ease-in-out infinite', zIndex: 0 }}>
        <PawIcon size={60} color="var(--honey)" />
      </div>

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '3rem 2rem 4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', position: 'relative', zIndex: 1, width: '100%' }}>

        {/* Left text */}
        <div>
          {/* Section pill */}
          <div className="hero-word" style={{ opacity: 0, marginBottom: '1.25rem' }}>
            <span className="section-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={13} />
              Coleção Inverno 2026
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ fontFamily: 'var(--font-head)', lineHeight: 1.05, marginBottom: '1.25rem' }}>
            <div className="hero-word" style={{ opacity: 0, fontSize: 'clamp(3.2rem, 7vw, 6.5rem)', fontWeight: 700, color: 'var(--ink)', display: 'block' }}>
              Moda para
            </div>
            <div className="hero-word" style={{ opacity: 0, fontSize: 'clamp(3.2rem, 7vw, 6.5rem)', fontWeight: 700, color: 'var(--coral)', display: 'block' }}>
              Pets Fofos
            </div>
            <div className="hero-word" style={{ opacity: 0, fontSize: 'clamp(1.6rem, 3vw, 2.6rem)', fontWeight: 600, color: 'var(--ink)', display: 'block', marginTop: '0.25rem' }}>
              com muito amor
            </div>
          </h1>

          <p className="hero-sub" style={{ opacity: 0, fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '1rem', color: 'var(--stone)', lineHeight: 1.75, maxWidth: 420, marginBottom: '2.25rem' }}>
            Roupinhas quentinhas e estilosas criadas especialmente para o seu melhor amigo brilhar em qualquer ocasião.
          </p>

          {/* CTAs */}
          <div className="hero-cta" style={{ opacity: 0, display: 'flex', gap: '0.875rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <Link to="/shop">
              <button className="btn-coral" style={{ gap: '0.5rem', display: 'flex', alignItems: 'center', fontSize: '0.95rem', padding: '0.875rem 1.75rem' }}>
                Ver Lojinha <ArrowRight size={16} strokeWidth={2.5} />
              </button>
            </Link>
            <Link to="/shop?filter=new">
              <button className="btn-outline" style={{ fontSize: '0.95rem', padding: '0.875rem 1.75rem' }}>
                Novidades
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              { num: '12k+', label: 'Pets felizes', color: 'var(--coral)', bg: 'var(--coral-soft)' },
              { num: '4.9★', label: 'Avaliação',   color: 'var(--honey)', bg: 'var(--honey-soft)' },
              { num: '500+', label: 'Modelos',      color: 'var(--mint)',  bg: 'var(--mint-soft)' },
            ].map(s => (
              <div key={s.label} className="hero-stat clay-card" style={{
                opacity: 0, textAlign: 'center', padding: '0.75rem 1.25rem',
                background: s.bg,
              }}>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, color: 'var(--stone)', marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: image */}
        <div className="hero-img-wrap" style={{ opacity: 0, position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Main image with clay style */}
          <div style={{
            width: '82%', maxWidth: 460,
            borderRadius: '60% 40% 55% 45% / 45% 55% 45% 55%',
            overflow: 'hidden',
            aspectRatio: '4/5',
            boxShadow: '10px 16px 0px rgba(61,44,44,0.12)',
            border: '4px solid #fff',
            position: 'relative',
          }}>
            <img
              src="https://picsum.photos/seed/hero-cute/800/1000"
              alt="Pet fofo com roupa PawCouture"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Badge 1 — rating */}
          <div className="hero-float-badge clay-card" style={{
            opacity: 0, position: 'absolute', top: '6%', right: '2%',
            padding: '0.875rem 1.1rem', background: '#fff',
            minWidth: 140, animation: 'float 3.5s ease-in-out infinite',
          }}>
            <div style={{ display: 'flex', gap: '2px', marginBottom: '0.25rem' }}>
              {[1,2,3,4,5].map(i => <Star key={i} size={11} fill="var(--honey)" stroke="none" />)}
            </div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--ink)', lineHeight: 1 }}>4.9</div>
            <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.62rem', color: 'var(--stone)', marginTop: 2 }}>+1.200 avaliações</div>
          </div>

          {/* Badge 2 — trending */}
          <div className="hero-float-badge clay-card" style={{
            opacity: 0, position: 'absolute', bottom: '12%', left: '0%',
            padding: '0.875rem 1.1rem',
            background: 'var(--coral)',
            minWidth: 155, animation: 'float 4s 0.5s ease-in-out infinite',
          }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Sparkles size={10} color="#fff" /> Em Alta
            </div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: '0.95rem', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>Casaco Quentinho</div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--honey)', marginTop: '0.25rem' }}>R$189,90</div>
          </div>

          {/* Paw circle badge */}
          <div style={{
            position: 'absolute', top: '42%', right: '-4%',
            width: 64, height: 64, borderRadius: '50%',
            background: 'var(--honey)',
            boxShadow: 'var(--clay-md)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'wiggle 3s ease-in-out infinite',
          }}>
            <PawIcon size={32} color="#fff" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── COLLECTIONS ────────────────────────────────────────────────────────── */
const collections = [
  { name: 'Inverno', emoji: 'Casacos quentinhos', img: 'https://picsum.photos/seed/col1/700/900', href: '/shop?category=casacos', color: 'var(--honey)', bg: 'var(--honey-soft)' },
  { name: 'Verão',   emoji: 'Looks leves e fofos', img: 'https://picsum.photos/seed/col2/700/900', href: '/shop?category=vestidos', color: 'var(--rose)', bg: 'var(--rose-soft)' },
  { name: 'Sport',   emoji: 'Aventuras ao ar livre', img: 'https://picsum.photos/seed/col3/700/900', href: '/shop?category=esportivo', color: 'var(--mint)', bg: 'var(--mint-soft)' },
  { name: 'Festa',   emoji: 'Ocasiões especiais', img: 'https://picsum.photos/seed/col4/700/900', href: '/shop?category=formal', color: 'var(--lilac)', bg: 'var(--lilac-soft)' },
];

/* ── MAIN COMPONENT ─────────────────────────────────────────────────────── */
export default function Home() {
  const [activeReview, setActiveReview] = useState(0);
  useReveal();

  useEffect(() => {
    const t = setInterval(() => setActiveReview(p => (p + 1) % reviews.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <main>
      <Hero />

      {/* ── TRUST BAR ──────────────────────────────────────────────────── */}
      <div style={{ background: 'var(--ink)', padding: '0.875rem 2rem', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {[
            { txt: 'Frete Grátis · R$299+', color: 'var(--coral)' },
            { txt: 'Troca Grátis 30 dias',   color: 'var(--honey)' },
            { txt: '10× Sem Juros',           color: 'var(--mint)' },
            { txt: 'Produção Sustentável',    color: 'var(--sky)' },
            { txt: 'Entrega 2-5 dias',        color: 'var(--lilac)' },
          ].map(item => (
            <div key={item.txt} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <PawIcon size={12} color={item.color} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,248,244,0.82)', whiteSpace: 'nowrap' }}>
                {item.txt}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── COLLECTIONS ─────────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 2rem', background: 'var(--surface-1)' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <PawIcon size={13} color="var(--coral)" /> Coleções
            </span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 700, color: 'var(--ink)' }}>
              Um look pra cada momento
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {collections.map((c, i) => (
              <Link
                key={c.name}
                to={c.href}
                className={`reveal reveal-delay-${i + 1}`}
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <div
                  className="clay-card"
                  style={{
                    overflow: 'hidden', cursor: 'pointer',
                    transition: 'transform 0.3s var(--bounce)',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px) rotate(1deg)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0) rotate(0deg)'; }}
                >
                  <div style={{ aspectRatio: '4/3', overflow: 'hidden', position: 'relative', borderRadius: 'var(--r-md) var(--r-md) 0 0' }}>
                    <img
                      src={c.img} alt={c.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                      loading="lazy"
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(61,44,44,0.45) 0%, transparent 60%)' }} />
                  </div>
                  <div style={{ padding: '1rem 1.1rem', background: c.bg, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)' }}>{c.name}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--stone)' }}>{c.emoji}</div>
                    </div>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--clay-sm)', flexShrink: 0 }}>
                      <ArrowRight size={16} color="#fff" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div style={{ lineHeight: 0, background: 'var(--surface-1)' }}>
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }} preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,25 C360,50 720,0 1080,25 C1260,37.5 1380,12.5 1440,25 L1440,50 L0,50 Z" fill="var(--warm)" />
        </svg>
      </div>

      {/* ── BEST SELLERS ────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--warm)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>
          <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-pill" style={{ marginBottom: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Heart size={12} color="var(--rose)" fill="var(--rose)" /> Mais Amados
              </span>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--ink)' }}>
                Os favoritos da galera
              </h2>
            </div>
            <Link to="/shop?filter=bestseller" style={{ textDecoration: 'none' }}>
              <button className="btn-outline" style={{ fontSize: '0.82rem' }}>
                Ver todos
              </button>
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {featured.map((p, i) => (
              <div key={p.id} className={`reveal reveal-delay-${i + 1}`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div style={{ lineHeight: 0, background: 'var(--warm)' }}>
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }} preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,25 C360,50 720,0 1080,25 C1260,37.5 1380,12.5 1440,25 L1440,50 L0,50 Z" fill="var(--coral-soft)" />
        </svg>
      </div>

      {/* ── BRAND STORY ─────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--coral-soft)', padding: '5rem 2rem', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative blobs */}
        <div className="blob blob-honey" style={{ position: 'absolute', top: '-20%', right: '-10%', width: 300, height: 300, opacity: 0.4, zIndex: 0 }} />
        <div className="blob blob-mint" style={{ position: 'absolute', bottom: '-20%', left: '-5%', width: 250, height: 250, opacity: 0.3, zIndex: 0 }} />

        <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            {/* Images */}
            <div className="reveal" style={{ position: 'relative' }}>
              <div style={{
                aspectRatio: '4/5', overflow: 'hidden',
                borderRadius: 'var(--r-xl)',
                boxShadow: 'var(--clay-xl)',
                border: '4px solid #fff',
              }}>
                <img src="https://picsum.photos/seed/brand-cute1/700/875" alt="Nossa história" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
              </div>
              {/* Overlapping image */}
              <div style={{
                position: 'absolute', bottom: '-1.25rem', right: '-1.25rem',
                width: '42%', aspectRatio: '1/1.2',
                overflow: 'hidden', borderRadius: 'var(--r-lg)',
                boxShadow: 'var(--clay-md)', border: '3px solid #fff',
              }}>
                <img src="https://picsum.photos/seed/brand-cute2/300/360" alt="Detalhe da costura" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
              </div>
              {/* Years badge */}
              <div className="clay-card" style={{
                position: 'absolute', top: '1.5rem', left: '-1rem',
                background: 'var(--coral)', padding: '1rem 1.25rem', textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', fontWeight: 700, color: '#fff', lineHeight: 1 }}>8+</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', fontWeight: 700, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>anos</div>
              </div>
            </div>

            {/* Text */}
            <div className="reveal">
              <span className="section-pill" style={{ marginBottom: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <PawIcon size={13} color="var(--coral)" /> Nossa História
              </span>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: 700, color: 'var(--ink)', marginBottom: '1.25rem', lineHeight: 1.15 }}>
                Nascida do amor<br />
                <span style={{ color: 'var(--coral)' }}>por pets fofos</span>
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.92rem', color: 'var(--stone)', lineHeight: 1.8, marginBottom: '1rem' }}>
                Em 2018, a estilista Marina Costa não encontrava roupinhas à altura de sua maltesa Luna. Inconformada, foi estudar moda pet em Paris e Londres.
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.92rem', color: 'var(--stone)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Hoje somos referência nacional em moda pet, com mais de 500 modelos fofos, produção sustentável e artesãos parceiros em todo o Brasil.
              </p>
              <Link to="/sobre">
                <button className="btn-coral" style={{ gap: '0.5rem', display: 'inline-flex', alignItems: 'center' }}>
                  Conhecer a história <ArrowRight size={15} strokeWidth={2.5} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div style={{ lineHeight: 0, background: 'var(--coral-soft)' }}>
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }} preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,25 C360,0 720,50 1080,25 C1260,12.5 1380,37.5 1440,25 L1440,50 L0,50 Z" fill="var(--surface-1)" />
        </svg>
      </div>

      {/* ── NEW ARRIVALS ─────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--surface-1)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>
          <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-pill" style={{ marginBottom: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={13} /> Novidades
              </span>
              <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--ink)' }}>
                Chegando agora
              </h2>
            </div>
            <Link to="/shop?filter=new" style={{ textDecoration: 'none' }}>
              <button className="btn-outline" style={{ fontSize: '0.82rem' }}>Ver tudo</button>
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: '1.25rem', alignItems: 'start' }}>
            {newArrivals.map((p, i) => (
              <div key={p.id} className={`reveal reveal-delay-${i + 1}`} style={{ marginTop: i === 0 ? 0 : i === 1 ? '2rem' : '4rem' }}>
                <ProductCard product={p} variant={i === 0 ? 'large' : 'default'} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM / UGC GRID ──────────────────────────────────────── */}
      <section style={{ padding: '5rem 2rem', background: 'var(--honey-soft)' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var(--honey)', color: '#fff', border: 'none' }}>
              @pawcouture.br
            </span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)', fontWeight: 700, color: 'var(--ink)' }}>
              Compartilhe seu look!
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--stone)', marginTop: '0.4rem' }}>
              Use a tag <strong style={{ color: 'var(--honey)' }}>#MeuPetPawCouture</strong>
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.75rem' }}>
            {[301,302,303,304,305,306].map((seed, i) => (
              <div
                key={seed}
                className={`reveal reveal-delay-${(i % 4) + 1}`}
                style={{ aspectRatio: '1/1', overflow: 'hidden', position: 'relative', borderRadius: 'var(--r-md)', border: '3px solid #fff', boxShadow: 'var(--clay-sm)', cursor: 'pointer' }}
                onMouseEnter={e => {
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement;
                  if (img) img.style.transform = 'scale(1.1)';
                  const ov = e.currentTarget.querySelector('.ig-ov') as HTMLElement;
                  if (ov) ov.style.opacity = '1';
                }}
                onMouseLeave={e => {
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement;
                  if (img) img.style.transform = 'scale(1)';
                  const ov = e.currentTarget.querySelector('.ig-ov') as HTMLElement;
                  if (ov) ov.style.opacity = '0';
                }}
              >
                <img src={`https://picsum.photos/seed/${seed}/300/300`} alt={`Foto de pet ${i+1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} loading="lazy" />
                <div className="ig-ov" style={{ position: 'absolute', inset: 0, background: 'rgba(255,123,94,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s', borderRadius: 'var(--r-md)' }}>
                  <Heart size={24} fill="#fff" color="#fff" strokeWidth={2} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--lilac-soft)', padding: '5rem 2rem', position: 'relative', overflow: 'hidden' }}>
        <div className="blob blob-lilac" style={{ position: 'absolute', top: '-20%', right: '-10%', width: 350, height: 350, opacity: 0.4, zIndex: 0 }} />
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="reveal" style={{ marginBottom: '2.5rem' }}>
            <span className="section-pill" style={{ marginBottom: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'var(--lilac)', color: '#fff', border: 'none' }}>
              <PawIcon size={13} color="#fff" /> Depoimentos
            </span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)', fontWeight: 700, color: 'var(--ink)' }}>
              Pets e tutores felizes
            </h2>
          </div>

          <div style={{ position: 'relative', minHeight: 200 }}>
            {reviews.map((r, i) => (
              <div key={r.id} style={{
                position: i === 0 ? 'relative' : 'absolute',
                top: 0, left: 0, right: 0,
                opacity: i === activeReview ? 1 : 0,
                transform: `translateY(${i === activeReview ? 0 : 20}px)`,
                transition: 'opacity 0.5s ease, transform 0.5s var(--ease)',
                pointerEvents: i === activeReview ? 'auto' : 'none',
              }}>
                <div className="clay-card" style={{ background: '#fff', padding: '2rem', maxWidth: 600, margin: '0 auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', marginBottom: '1rem' }}>
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill={s <= r.rating ? 'var(--honey)' : 'none'} stroke={s <= r.rating ? 'var(--honey)' : 'var(--warm-dark)'} strokeWidth={1.5} />)}
                  </div>
                  <blockquote style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'var(--ink)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    "{r.body}"
                  </blockquote>
                  <div style={{ fontFamily: 'var(--font-head)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--coral)' }}>
                    {r.author}
                    {r.petName && (
                      <span style={{ fontFamily: 'var(--font-body)', color: 'var(--stone)', fontWeight: 600, fontStyle: 'normal', marginLeft: 8, fontSize: '0.8rem' }}>
                        · {r.petName}, {r.petBreed}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
            {reviews.map((_, i) => (
              <button key={i} onClick={() => setActiveReview(i)}
                style={{
                  width: i === activeReview ? 28 : 10, height: 10,
                  borderRadius: 'var(--r-pill)', border: 'none',
                  background: i === activeReview ? 'var(--coral)' : 'var(--warm-dark)',
                  transition: 'all 0.3s var(--bounce)', cursor: 'pointer',
                  boxShadow: i === activeReview ? 'var(--clay-sm)' : 'none',
                }}
                aria-label={`Depoimento ${i + 1}`} aria-pressed={i === activeReview}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ──────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--surface-1)', padding: '5rem 2rem', position: 'relative', overflow: 'hidden' }}>
        <div className="blob blob-sky" style={{ position: 'absolute', top: '-30%', left: '-10%', width: 400, height: 400, opacity: 0.3, zIndex: 0 }} />
        <div className="blob blob-rose" style={{ position: 'absolute', bottom: '-30%', right: '-10%', width: 350, height: 350, opacity: 0.3, zIndex: 0 }} />

        <div style={{ maxWidth: 580, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="reveal">
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--clay-coral)', animation: 'float 3s ease-in-out infinite' }}>
              <PawIcon size={36} color="#fff" />
            </div>
            <span className="section-pill" style={{ marginBottom: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              Clube PawCouture
            </span>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.75rem', lineHeight: 1.15 }}>
              Fique por dentro de<br />tudo que é fofo!
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9rem', color: 'var(--stone)', lineHeight: 1.7, marginBottom: '1.75rem' }}>
              Lançamentos, promoções e dicas de moda pet direto no seu email. Sem spam, só coisas fofas!
            </p>
          </div>

          <form className="reveal" onSubmit={e => e.preventDefault()} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <label htmlFor="nl-email" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>Email</label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="seu@email.com"
              className="input-clay"
              style={{ flex: 1, minWidth: 220 }}
            />
            <button type="submit" className="btn-coral" style={{ flexShrink: 0 }}>
              Quero receber!
            </button>
          </form>
          <p className="reveal" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.68rem', color: 'var(--stone)', marginTop: '0.875rem' }}>
            Sem spam. Cancele quando quiser.
          </p>
        </div>
      </section>
    </main>
  );
}
