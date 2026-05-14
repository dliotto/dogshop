import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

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

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, subtotal, shipping, totalPrice } = useCartStore();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') closeCart(); };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [closeCart]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const sub  = subtotal();
  const ship = shipping();
  const tot  = totalPrice();
  const freeRemain = Math.max(0, 299 - sub);
  const progress   = Math.min(100, (sub / 299) * 100);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(61,44,44,0.35)',
          backdropFilter: 'blur(4px)',
          zIndex: 400,
        }}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho de compras"
        tabIndex={-1}
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0,
          width: '100%', maxWidth: 420,
          background: 'var(--surface-1)',
          zIndex: 401,
          display: 'flex', flexDirection: 'column',
          borderLeft: '3px solid var(--coral-soft)',
          borderRadius: '24px 0 0 24px',
          animation: 'slideFromRight 0.35s var(--bounce)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '2px solid var(--coral-soft)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: '#fff',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--coral)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--clay-coral)' }}>
              <ShoppingBag size={16} strokeWidth={2.5} color="#fff" />
            </div>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink)' }}>
              Meu Carrinho
              {items.length > 0 && (
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--coral)', marginLeft: '0.5rem', background: 'var(--coral-soft)', borderRadius: 'var(--r-pill)', padding: '0.1rem 0.5rem' }}>
                  {items.length}
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeCart}
            style={{
              background: 'var(--coral-soft)', border: 'none',
              color: 'var(--coral)', borderRadius: 'var(--r-pill)',
              padding: '0.45rem', cursor: 'pointer',
              transition: 'background 0.2s, transform 0.2s',
            }}
            aria-label="Fechar carrinho"
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--coral)'; (e.currentTarget.querySelector('svg') as SVGElement | null)!.style.color = '#fff'; e.currentTarget.style.transform = 'rotate(90deg)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--coral-soft)'; (e.currentTarget.querySelector('svg') as SVGElement | null)!.style.color = 'var(--coral)'; e.currentTarget.style.transform = 'rotate(0deg)'; }}
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Free shipping progress */}
        {sub > 0 && (
          <div style={{
            padding: '0.75rem 1.5rem',
            background: freeRemain === 0 ? 'rgba(77,214,160,0.12)' : 'var(--warm)',
            borderBottom: '2px solid var(--warm-dark)',
          }}>
            {freeRemain > 0 ? (
              <>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.4rem' }}>
                  Falta só <strong style={{ color: 'var(--coral)' }}>R${freeRemain.toFixed(2).replace('.', ',')}</strong> para frete grátis!
                </p>
                <div style={{ height: 8, background: 'var(--warm-dark)', borderRadius: 'var(--r-pill)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${progress}%`,
                    background: 'linear-gradient(90deg, var(--coral), var(--honey))',
                    borderRadius: 'var(--r-pill)',
                    transition: 'width 0.5s var(--ease)',
                  }} />
                </div>
              </>
            ) : (
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--mint)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <PawIcon size={14} color="var(--mint)" /> Frete grátis desbloqueado!
              </p>
            )}
          </div>
        )}

        {/* Items list */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }}>
          {items.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '3rem 1rem', textAlign: 'center' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--coral-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', animation: 'float 3s ease-in-out infinite' }}>
                <PawIcon size={40} color="var(--coral)" />
              </div>
              <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.4rem' }}>
                Seu carrinho está vazio!
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--stone)', marginBottom: '1.75rem', lineHeight: 1.6 }}>
                Que tal adicionar algum look fofo para o seu pet?
              </p>
              <Link to="/shop" onClick={closeCart}>
                <button className="btn-coral">Ver Lojinha</button>
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {items.map(item => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color.name}`}
                  className="clay-card"
                  style={{ display: 'flex', gap: '0.75rem', padding: '0.875rem' }}
                >
                  {/* Thumb */}
                  <Link to={`/produto/${item.product.id}`} onClick={closeCart} style={{
                    flexShrink: 0, width: 72, height: 90,
                    overflow: 'hidden', borderRadius: 'var(--r-md)',
                    background: 'var(--warm)',
                    border: '2px solid var(--coral-soft)',
                  }}>
                    <img
                      src={item.product.images[0]} alt={item.product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.07)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                      loading="lazy"
                    />
                  </Link>

                  {/* Details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: 'var(--font-head)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.2rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.product.name}
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                      <span className="tag tag-honey" style={{ fontSize: '0.6rem', padding: '0.1rem 0.45rem' }}>
                        Tam {item.size}
                      </span>
                      <span className="tag tag-sky" style={{ fontSize: '0.6rem', padding: '0.1rem 0.45rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: item.color.hex, border: '1px solid rgba(0,0,0,0.1)', display: 'inline-block', flexShrink: 0 }} />
                        {item.color.name}
                      </span>
                    </div>

                    {/* Qty + price + remove */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {/* Qty stepper */}
                      <div style={{
                        display: 'inline-flex', alignItems: 'center',
                        background: 'var(--warm)', borderRadius: 'var(--r-pill)',
                        border: '2px solid var(--coral-soft)',
                        overflow: 'hidden',
                      }}>
                        <button
                          onClick={() => updateQty(item.product.id, item.size, item.color.name, item.quantity - 1)}
                          style={{ width: 30, height: 30, background: 'none', border: 'none', color: 'var(--coral)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.15s' }}
                          aria-label="Diminuir"
                          onMouseEnter={e => (e.currentTarget.style.background = 'var(--coral-soft)')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                        >
                          <Minus size={10} strokeWidth={3} />
                        </button>
                        <span style={{ width: 30, textAlign: 'center', fontFamily: 'var(--font-head)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink)' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.product.id, item.size, item.color.name, item.quantity + 1)}
                          style={{ width: 30, height: 30, background: 'none', border: 'none', color: 'var(--coral)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.15s' }}
                          aria-label="Aumentar"
                          onMouseEnter={e => (e.currentTarget.style.background = 'var(--coral-soft)')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                        >
                          <Plus size={10} strokeWidth={3} />
                        </button>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <span style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 700, color: 'var(--ink)' }}>
                          R${(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id, item.size, item.color.name)}
                          style={{ background: 'none', border: 'none', color: 'var(--stone)', cursor: 'pointer', padding: '0.25rem', borderRadius: 'var(--r-sm)', transition: 'color 0.2s, background 0.2s' }}
                          aria-label="Remover"
                          onMouseEnter={e => { e.currentTarget.style.color = 'var(--coral)'; e.currentTarget.style.background = 'var(--coral-soft)'; }}
                          onMouseLeave={e => { e.currentTarget.style.color = 'var(--stone)'; e.currentTarget.style.background = 'none'; }}
                        >
                          <Trash2 size={14} strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer totals */}
        {items.length > 0 && (
          <div style={{
            borderTop: '2px solid var(--coral-soft)',
            padding: '1.25rem 1.5rem',
            background: '#fff',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--stone)', fontWeight: 600 }}>Subtotal</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink)' }}>R${sub.toFixed(2).replace('.', ',')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--stone)', fontWeight: 600 }}>Frete</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 700, color: ship === 0 ? 'var(--mint)' : 'var(--ink)' }}>
                  {ship === 0 ? 'Grátis!' : `R$${ship.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              <div style={{ height: '2px', background: 'var(--coral-soft)', borderRadius: 'var(--r-pill)', margin: '0.25rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)' }}>Total</span>
                <span style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--coral)' }}>R${tot.toFixed(2).replace('.', ',')}</span>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', color: 'var(--stone)', textAlign: 'right', fontWeight: 600 }}>
                ou 10× de R${(tot / 10).toFixed(2).replace('.', ',')} sem juros
              </p>
            </div>

            <Link to="/checkout" onClick={closeCart} style={{ display: 'block' }}>
              <button className="btn-coral" style={{ width: '100%', justifyContent: 'center', gap: '0.5rem', display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}>
                Finalizar Compra <ArrowRight size={16} strokeWidth={2.5} />
              </button>
            </Link>
            <Link to="/cart" onClick={closeCart} style={{ display: 'block', marginTop: '0.6rem' }}>
              <button className="btn-outline" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', fontSize: '0.78rem' }}>
                Ver carrinho completo
              </button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
