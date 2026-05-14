import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../types';
import { useCartStore } from '../store/cartStore';
import StarRating from './ui/StarRating';

interface Props {
  product: Product;
  onQuickView?: (product: Product) => void;
  variant?: 'default' | 'large' | 'compact';
}

const categoryColors: Record<string, string> = {
  casacos:       'tag-honey',
  vestidos:      'tag-rose',
  esportivo:     'tag-mint',
  pijamas:       'tag-lilac',
  impermeáveis:  'tag-sky',
  suéteres:      'tag-honey',
  moletons:      'tag-coral',
  básicos:       'tag-sky',
  formal:        'tag-lilac',
  fantasias:     'tag-rose',
  bodies:        'tag-mint',
};

export default function ProductCard({ product, onQuickView, variant = 'default' }: Props) {
  const [hovered, setHovered] = useState(false);
  const [imgIdx, setImgIdx]   = useState(0);
  const { toggleWishlist, isWishlisted, addItem, openCart } = useCartStore();
  const wishlisted = isWishlisted(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const catTag = categoryColors[product.category.toLowerCase()] ?? 'tag-coral';

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    addItem(product, product.sizes[0], product.colors[0]);
    openCart();
  };
  const onWishlist = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    toggleWishlist(product.id);
  };
  const onView = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    onQuickView?.(product);
  };

  return (
    <article
      className="product-card"
      onMouseEnter={() => { setHovered(true); if (product.images[1]) setImgIdx(1); }}
      onMouseLeave={() => { setHovered(false); setImgIdx(0); }}
    >
      <Link to={`/produto/${product.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        {/* Image container */}
        <div style={{
          position: 'relative',
          aspectRatio: variant === 'compact' ? '1/1' : '3/4',
          overflow: 'hidden',
          background: 'var(--warm)',
          borderRadius: 'var(--r-lg) var(--r-lg) 0 0',
        }}>
          <img
            src={product.images[imgIdx]}
            alt={product.name}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.6s var(--ease), opacity 0.3s ease',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
            }}
            loading="lazy"
          />

          {/* Tags top-left */}
          <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', zIndex: 2 }}>
            {product.isNew && (
              <span className="tag tag-mint" style={{ animation: 'wiggle 2.5s ease-in-out infinite' }}>
                Novidade
              </span>
            )}
            {product.isBestSeller && (
              <span className="tag tag-honey">
                Mais Amado
              </span>
            )}
            {discount > 0 && (
              <span className="tag tag-coral">
                -{discount}%
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={onWishlist}
            style={{
              position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 3,
              width: 38, height: 38, borderRadius: '50%',
              background: wishlisted ? 'var(--rose)' : 'rgba(255,255,255,0.92)',
              border: `2px solid ${wishlisted ? 'var(--rose)' : 'var(--rose-soft)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--clay-sm)',
              color: wishlisted ? '#fff' : 'var(--rose)',
              transform: hovered ? 'scale(1) rotate(0deg)' : 'scale(0.85) rotate(-10deg)',
              opacity: hovered || wishlisted ? 1 : 0,
              transition: 'all 0.3s var(--bounce)',
              cursor: 'pointer',
            }}
            aria-label={wishlisted ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.2) rotate(10deg)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1) rotate(0deg)')}
          >
            <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={2.5} />
          </button>

          {/* Quick view button */}
          {onQuickView && (
            <button
              onClick={onView}
              style={{
                position: 'absolute', bottom: '0.75rem', right: '0.75rem', zIndex: 3,
                width: 38, height: 38, borderRadius: '50%',
                background: 'rgba(255,255,255,0.92)',
                border: '2px solid var(--sky-soft)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'var(--clay-sm)',
                color: 'var(--sky)',
                transform: hovered ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(8px)',
                opacity: hovered ? 1 : 0,
                transition: 'all 0.3s var(--bounce) 0.05s',
                cursor: 'pointer',
              }}
              aria-label="Ver rápido"
            >
              <Eye size={15} strokeWidth={2.5} />
            </button>
          )}
        </div>

        {/* Info block */}
        <div style={{ padding: '1rem 1.1rem 0.25rem', background: 'transparent' }}>
          {/* Category tag + rating */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span className={`tag ${catTag}`} style={{ fontSize: '0.62rem', padding: '0.18rem 0.55rem' }}>
              {product.category}
            </span>
            <StarRating rating={product.rating} size={10} />
          </div>

          {/* Name */}
          <h3 style={{
            fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 600,
            color: 'var(--ink)', lineHeight: 1.3, marginBottom: '0.5rem',
          }}>
            {product.name}
          </h3>

          {/* Price + colors */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
              <span style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--coral)' }}>
                R${product.price.toFixed(2).replace('.', ',')}
              </span>
              {product.originalPrice && (
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--stone)', textDecoration: 'line-through' }}>
                  R${product.originalPrice.toFixed(2).replace('.', ',')}
                </span>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.3rem' }}>
              {product.colors.slice(0, 4).map(c => (
                <div key={c.name} title={c.name} style={{
                  width: 14, height: 14, borderRadius: '50%', background: c.hex,
                  border: '2px solid #fff',
                  boxShadow: 'var(--clay-sm)',
                  transition: 'transform 0.2s var(--bounce)',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.5)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Add to cart button */}
        <div style={{ padding: '0.75rem 1.1rem 1.1rem' }}>
          <button
            onClick={addToCart}
            className="btn-coral"
            style={{
              width: '100%', justifyContent: 'center', gap: '0.5rem',
              display: 'flex', alignItems: 'center',
              fontSize: '0.8rem', fontWeight: 700,
              opacity: hovered ? 1 : 0.75,
              transform: hovered ? 'translateY(0)' : 'translateY(4px)',
              transition: 'all 0.25s var(--bounce)',
            }}
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <ShoppingBag size={14} strokeWidth={2.5} />
            Adicionar ao Carrinho
          </button>
        </div>
      </Link>
    </article>
  );
}
