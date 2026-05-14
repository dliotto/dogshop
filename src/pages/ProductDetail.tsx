import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Share2, Truck, RefreshCw, Shield, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { animate } from 'animejs';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import type { ColorOption } from '../types';
import StarRating from '../components/ui/StarRating';
import ProductCard from '../components/ProductCard';
import { reviews } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');
  const [addedAnim, setAddedAnim] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  const { addItem, openCart, toggleWishlist, isWishlisted } = useCartStore();
  const wishlisted = product ? isWishlisted(product.id) : false;

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setActiveImg(0);
      // Animate in
      animate('.pdp-content', { opacity: [0, 1], translateY: [20, 0], duration: 600, ease: 'out(3)' });
    }
  }, [id, product]);

  if (!product) {
    return (
      <div style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem' }}>Produto não encontrado</h1>
        <Link to="/shop"><button className="btn btn-ink" style={{ borderRadius: '0.5rem' }}>Voltar à Loja</button></Link>
      </div>
    );
  }

  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.isBestSeller)).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addItem(product, selectedSize, selectedColor, qty);
    openCart();

    // Button animation
    setAddedAnim(true);
    if (btnRef.current) {
      animate(btnRef.current, { scale: [1, 1.05, 1], duration: 400, ease: 'spring(1, 80, 10, 0)' });
    }
    setTimeout(() => setAddedAnim(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const accordionSections = [
    { id: 'details', label: 'Detalhes do Produto', content: product.details },
    { id: 'care', label: 'Cuidados e Lavagem', content: product.care },
    { id: 'shipping', label: 'Entrega e Devoluções', content: ['Entrega em 2-5 dias úteis', 'Frete grátis acima de R$299', 'Troca gratuita em 30 dias', 'Devolução fácil pelo nosso portal'] },
  ];

  return (
    <main>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '2rem' }}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '1.5rem' }}>
          <ol style={{ display: 'flex', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--stone)', flexWrap: 'wrap' }}>
            <li><Link to="/" style={{ color: 'var(--stone)' }}>Início</Link></li>
            <li>·</li>
            <li><Link to="/shop" style={{ color: 'var(--stone)' }}>Loja</Link></li>
            <li>·</li>
            <li><Link to={`/shop?category=${product.category}`} style={{ color: 'var(--stone)', textTransform: 'capitalize' }}>{product.category}</Link></li>
            <li>·</li>
            <li style={{ color: 'var(--ink)', fontWeight: 600 }}>{product.name}</li>
          </ol>
        </nav>

        <div className="pdp-content" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', opacity: 0 }}>
          {/* Image Gallery */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            {/* Thumbnails */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '80px', flexShrink: 0 }}>
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  style={{
                    width: '80px', height: '95px', borderRadius: '0.5rem', overflow: 'hidden', border: `2px solid ${i === activeImg ? 'var(--ink)' : 'transparent'}`, cursor: 'pointer', background: 'var(--blush)', padding: 0, transition: 'border-color 0.2s',
                  }}
                  aria-label={`Ver imagem ${i + 1}`}
                  aria-pressed={i === activeImg}
                >
                  <img src={img} alt={`${product.name} — foto ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div style={{ flex: 1, position: 'relative', borderRadius: '1rem', overflow: 'hidden', background: 'var(--blush)', aspectRatio: '3/4' }}>
              <img
                key={activeImg}
                src={product.images[activeImg]}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'scaleIn 0.35s ease' }}
              />
              {/* Badge overlay */}
              <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {product.isNew && <span className="badge badge-new">Novo</span>}
                {product.isBestSeller && <span className="badge badge-gold">Top Venda</span>}
                {discount > 0 && <span className="badge" style={{ background: 'var(--rose)', color: 'white' }}>-{discount}%</span>}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '0.4rem' }}>
                {product.brand} · {product.category}
              </p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 700, marginBottom: '0.75rem' }}>
                {product.name}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <StarRating rating={product.rating} size={16} showValue count={product.reviews} />
                <a href="#reviews" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--rose)', transition: 'opacity 0.2s' }}>
                  Ver avaliações
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--ink)' }}>
                  R${product.price.toFixed(2).replace('.', ',')}
                </span>
                {product.originalPrice && (
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--stone)', textDecoration: 'line-through' }}>
                    R${product.originalPrice.toFixed(2).replace('.', ',')}
                  </span>
                )}
                {discount > 0 && <span className="badge" style={{ background: 'var(--rose)', color: 'white' }}>{discount}% off</span>}
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--stone)', marginTop: '0.3rem' }}>
                ou 10x de R${(product.price / 10).toFixed(2).replace('.', ',')} sem juros
              </p>
            </div>

            <div className="divider" />

            {/* Color selector */}
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Cor: <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>{selectedColor?.name}</span>
              </p>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    title={c.name}
                    style={{
                      width: '32px', height: '32px', borderRadius: '50%', background: c.hex, border: 'none', cursor: 'pointer',
                      boxShadow: selectedColor?.name === c.name ? `0 0 0 3px white, 0 0 0 5px ${c.hex}` : '0 0 0 1px rgba(0,0,0,0.15)',
                      transition: 'box-shadow 0.2s', transform: selectedColor?.name === c.name ? 'scale(1.15)' : 'scale(1)',
                    }}
                    aria-label={c.name}
                    aria-pressed={selectedColor?.name === c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>
                  Tamanho: <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>{selectedSize}</span>
                </p>
                <button style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--rose)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                  Guia de Tamanhos
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600, minWidth: '50px',
                      padding: '0.55rem 0.8rem', border: `2px solid ${selectedSize === s ? 'var(--ink)' : 'rgba(10,9,8,0.10)'}`,
                      background: selectedSize === s ? 'var(--ink)' : 'transparent',
                      color: selectedSize === s ? 'var(--ivory)' : 'var(--ink)',
                      cursor: 'pointer', transition: 'all 0.2s', borderRadius: '0.375rem',
                    }}
                    aria-pressed={selectedSize === s}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Quantidade</p>
              <div style={{ display: 'inline-flex', border: '1.5px solid rgba(10,9,8,0.10)', borderRadius: '0.5rem', overflow: 'hidden' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.6rem 1rem', fontSize: '1rem', color: 'var(--ink)', transition: 'background 0.2s' }} aria-label="Diminuir quantidade" onMouseEnter={e => (e.currentTarget.style.background = 'var(--blush)')} onMouseLeave={e => (e.currentTarget.style.background = 'none')}>−</button>
                <span style={{ padding: '0.6rem 1.25rem', fontFamily: 'var(--font-body)', fontWeight: 600, borderLeft: '1.5px solid rgba(10,9,8,0.10)', borderRight: '1.5px solid rgba(10,9,8,0.10)', minWidth: '50px', textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(Math.min(10, qty + 1))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.6rem 1rem', fontSize: '1rem', color: 'var(--ink)', transition: 'background 0.2s' }} aria-label="Aumentar quantidade" onMouseEnter={e => (e.currentTarget.style.background = 'var(--blush)')} onMouseLeave={e => (e.currentTarget.style.background = 'none')}>+</button>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: product.stock <= 5 ? 'var(--rose)' : '#2d7d46', marginTop: '0.5rem' }}>
                {product.stock <= 5 ? `⚡ Apenas ${product.stock} unidades restantes!` : `✓ Em estoque — ${product.stock} disponíveis`}
              </p>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <button
                ref={btnRef}
                className="btn btn-ink"
                style={{ flex: 1, borderRadius: '0.5rem', fontSize: '0.78rem' }}
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
              >
                {addedAnim ? '✓ Adicionado!' : 'Adicionar ao Carrinho'}
              </button>
              <button
                onClick={() => product && toggleWishlist(product.id)}
                style={{
                  width: '52px', height: '52px', borderRadius: '0.5rem', border: '1.5px solid rgba(10,9,8,0.10)', background: wishlisted ? 'var(--blush)' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: wishlisted ? 'var(--rose)' : 'var(--ink)', transition: 'all 0.2s', flexShrink: 0,
                }}
                aria-label={wishlisted ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              >
                <Heart size={18} fill={wishlisted ? 'var(--rose)' : 'none'} strokeWidth={1.5} />
              </button>
              <button
                style={{ width: '52px', height: '52px', borderRadius: '0.5rem', border: '1.5px solid rgba(10,9,8,0.10)', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink)', flexShrink: 0 }}
                aria-label="Compartilhar produto"
                onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}
              >
                <Share2 size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Trust icons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '1.25rem', background: 'var(--blush)', borderRadius: '0.75rem', marginBottom: '1.5rem' }}>
              {[
                { icon: Truck, text: 'Entrega em 2-5 dias úteis — Frete grátis acima de R$299' },
                { icon: RefreshCw, text: 'Troca grátis em 30 dias' },
                { icon: Shield, text: 'Pagamento 100% seguro' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <Icon size={15} strokeWidth={1.5} style={{ color: 'var(--rose)', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--ink)' }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Accordions */}
            <div>
              {accordionSections.map((section) => (
                <div key={section.id} style={{ borderTop: '1px solid rgba(10,9,8,0.10)' }}>
                  <button
                    onClick={() => setOpenAccordion(openAccordion === section.id ? null : section.id)}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', padding: '1rem 0', cursor: 'pointer' }}
                    aria-expanded={openAccordion === section.id}
                  >
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--ink)' }}>{section.label}</span>
                    {openAccordion === section.id ? <ChevronUp size={16} strokeWidth={1.5} style={{ color: 'var(--stone)' }} /> : <ChevronDown size={16} strokeWidth={1.5} style={{ color: 'var(--stone)' }} />}
                  </button>
                  {openAccordion === section.id && (
                    <ul style={{ padding: '0 0 1rem 0', margin: 0, listStyle: 'none', animation: 'fadeInUp 0.3s ease' }}>
                      {section.content.map((item) => (
                        <li key={item} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', padding: '0.3rem 0', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.5 }}>
                          <span style={{ color: 'var(--gold)', flexShrink: 0 }}>·</span> {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section id="reviews" style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid rgba(10,9,8,0.10)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                Avaliações dos Clientes
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <StarRating rating={product.rating} size={18} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--stone)' }}>
                  {product.rating.toFixed(1)} de 5 · {product.reviews} avaliações
                </span>
              </div>
            </div>
            <button className="btn btn-outline" style={{ borderRadius: '0.5rem' }}>Escrever Avaliação</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {reviews.map((r) => (
              <div key={r.id} style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <StarRating rating={r.rating} size={14} />
                    <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.4rem' }}>{r.title}</h4>
                  </div>
                  {r.verified && <span className="badge" style={{ background: '#d4edda', color: '#155724', fontSize: '0.6rem' }}>✓ Verificado</span>}
                </div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--stone)', lineHeight: 1.6, marginBottom: '0.75rem' }}>{r.body}</p>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--stone)' }}>
                  <strong style={{ color: 'var(--ink)' }}>{r.author}</strong>
                  {r.petName && <span> · {r.petName} ({r.petBreed})</span>}
                  <span style={{ marginLeft: '0.5rem' }}>· {new Date(r.date).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section style={{ marginTop: '5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700 }}>Você Também Vai Amar</h2>
              <Link to="/shop"><button className="btn btn-outline" style={{ borderRadius: '0.5rem' }}>Ver Mais <ArrowRight size={13} /></button></Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
