import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Lock, ChevronRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

type Step = 'information' | 'shipping' | 'payment' | 'confirmation';

const steps: { id: Step; label: string }[] = [
  { id: 'information', label: 'Informações' },
  { id: 'shipping', label: 'Entrega' },
  { id: 'payment', label: 'Pagamento' },
];

const shippingMethods = [
  { id: 'standard', label: 'Entrega Padrão', sub: '5-7 dias úteis', price: 0, threshold: 299 },
  { id: 'express', label: 'Entrega Expressa', sub: '2-3 dias úteis', price: 19.90, threshold: 0 },
  { id: 'same-day', label: 'Entrega no Mesmo Dia', sub: 'São Paulo Capital', price: 39.90, threshold: 0 },
];

const paymentMethods = [
  { id: 'credit', label: 'Cartão de Crédito', icon: '💳' },
  { id: 'pix', label: 'PIX — 5% de desconto', icon: '⚡' },
  { id: 'boleto', label: 'Boleto Bancário', icon: '📄' },
];

export default function Checkout() {
  const [step, setStep] = useState<Step>('information');
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [form, setForm] = useState({ name: '', email: '', phone: '', cpf: '', cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '', cardNumber: '', cardName: '', cardExpiry: '', cardCVV: '' });

  const { items, subtotal, clearCart } = useCartStore();
  const sub = subtotal();
  const selectedShipping = shippingMethods.find((s) => s.id === shippingMethod);
  const shippingCost = selectedShipping
    ? sub >= selectedShipping.threshold && selectedShipping.threshold > 0 ? 0 : selectedShipping.price
    : 0;
  const pixDiscount = paymentMethod === 'pix' ? sub * 0.05 : 0;
  const total = sub + shippingCost - pixDiscount;

  const handleField = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const stepIndex = steps.findIndex((s) => s.id === step);

  if (step === 'confirmation') {
    return (
      <main style={{ maxWidth: '600px', margin: '0 auto', padding: '5rem 2rem', textAlign: 'center' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--blush)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', animation: 'scaleIn 0.5s ease' }}>
          <Check size={36} strokeWidth={2} style={{ color: 'var(--rose)' }} />
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Pedido Confirmado!</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--stone)', lineHeight: 1.7, marginBottom: '2rem' }}>
          Recebemos seu pedido com sucesso! Você receberá um e-mail de confirmação em breve com os detalhes e o número de rastreamento.
        </p>
        <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', marginBottom: '2rem', textAlign: 'left' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '0.5rem' }}>Número do Pedido</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--ink)' }}>
            #PC{Math.floor(Math.random() * 90000) + 10000}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/" onClick={clearCart}><button className="btn btn-ink" style={{ borderRadius: '0.5rem' }}>Voltar ao Início</button></Link>
          <Link to="/shop" onClick={clearCart}><button className="btn btn-outline" style={{ borderRadius: '0.5rem' }}>Continuar Comprando</button></Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem', alignItems: 'flex-start' }}>
        {/* Left: Form */}
        <div>
          {/* Logo */}
          <div style={{ marginBottom: '2rem' }}>
            <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--ink)' }}>
              PawCouture
            </Link>
          </div>

          {/* Progress */}
          <nav aria-label="Etapas do checkout" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            <Link to="/cart" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--stone)' }}>Carrinho</Link>
            {steps.map((s, i) => (
              <span key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ChevronRight size={12} style={{ color: 'var(--stone)' }} />
                <button
                  onClick={() => i < stepIndex && setStep(s.id)}
                  disabled={i > stepIndex}
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.78rem', background: 'none', border: 'none',
                    cursor: i < stepIndex ? 'pointer' : 'default',
                    color: s.id === step ? 'var(--ink)' : i < stepIndex ? 'var(--rose)' : 'var(--stone)',
                    fontWeight: s.id === step ? 600 : 400,
                    textDecoration: i < stepIndex ? 'underline' : 'none',
                  }}
                >
                  {s.label}
                </button>
              </span>
            ))}
          </nav>

          {/* STEP: Information */}
          {step === 'information' && (
            <div style={{ animation: 'fadeInUp 0.4s ease' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.5rem' }}>Informações de Contato</h2>
              <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label htmlFor="name" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Nome Completo *</label>
                    <input id="name" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.name} onChange={e => handleField('name', e.target.value)} placeholder="Maria Silva" required />
                  </div>
                  <div>
                    <label htmlFor="cpf" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>CPF *</label>
                    <input id="cpf" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.cpf} onChange={e => handleField('cpf', e.target.value)} placeholder="000.000.000-00" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>E-mail *</label>
                  <input id="email" type="email" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.email} onChange={e => handleField('email', e.target.value)} placeholder="maria@email.com" required />
                </div>
                <div>
                  <label htmlFor="phone" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Telefone *</label>
                  <input id="phone" type="tel" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.phone} onChange={e => handleField('phone', e.target.value)} placeholder="(11) 99999-0000" required />
                </div>
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.5rem' }}>Endereço de Entrega</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
                  <div>
                    <label htmlFor="cep" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>CEP *</label>
                    <input id="cep" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.cep} onChange={e => handleField('cep', e.target.value)} placeholder="00000-000" required />
                  </div>
                  <div>
                    <label htmlFor="street" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Endereço *</label>
                    <input id="street" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.street} onChange={e => handleField('street', e.target.value)} placeholder="Rua das Flores" required />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
                  <div>
                    <label htmlFor="number" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Número *</label>
                    <input id="number" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.number} onChange={e => handleField('number', e.target.value)} placeholder="123" required />
                  </div>
                  <div>
                    <label htmlFor="complement" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Complemento</label>
                    <input id="complement" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.complement} onChange={e => handleField('complement', e.target.value)} placeholder="Apto 42" />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 0.5fr', gap: '1rem' }}>
                  <div>
                    <label htmlFor="neighborhood" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Bairro *</label>
                    <input id="neighborhood" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.neighborhood} onChange={e => handleField('neighborhood', e.target.value)} placeholder="Centro" required />
                  </div>
                  <div>
                    <label htmlFor="city" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Cidade *</label>
                    <input id="city" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.city} onChange={e => handleField('city', e.target.value)} placeholder="São Paulo" required />
                  </div>
                  <div>
                    <label htmlFor="state" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>UF *</label>
                    <input id="state" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.state} onChange={e => handleField('state', e.target.value)} placeholder="SP" maxLength={2} required />
                  </div>
                </div>
              </div>

              <button className="btn btn-ink" style={{ borderRadius: '0.5rem', marginTop: '2rem', width: '100%', justifyContent: 'center' }} onClick={() => setStep('shipping')}>
                Continuar para Entrega <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* STEP: Shipping */}
          {step === 'shipping' && (
            <div style={{ animation: 'fadeInUp 0.4s ease' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.5rem' }}>Método de Entrega</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {shippingMethods.map((m) => (
                  <label
                    key={m.id}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '1.25rem', border: `2px solid ${shippingMethod === m.id ? 'var(--ink)' : 'rgba(10,9,8,0.10)'}`,
                      borderRadius: '0.75rem', cursor: 'pointer', background: shippingMethod === m.id ? 'var(--blush)' : 'white',
                      transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <input type="radio" name="shipping" value={m.id} checked={shippingMethod === m.id} onChange={() => setShippingMethod(m.id)} style={{ accentColor: 'var(--ink)' }} />
                      <div>
                        <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', color: 'var(--ink)' }}>{m.label}</div>
                        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--stone)' }}>{m.sub}</div>
                      </div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, color: 'var(--ink)', fontSize: '0.9rem' }}>
                      {m.price === 0 || (sub >= m.threshold && m.threshold > 0) ? <span style={{ color: '#2d7d46' }}>Grátis</span> : `R$${m.price.toFixed(2).replace('.', ',')}`}
                    </span>
                  </label>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-outline" style={{ borderRadius: '0.5rem' }} onClick={() => setStep('information')}>← Voltar</button>
                <button className="btn btn-ink" style={{ borderRadius: '0.5rem', flex: 1, justifyContent: 'center' }} onClick={() => setStep('payment')}>
                  Continuar para Pagamento <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP: Payment */}
          {step === 'payment' && (
            <div style={{ animation: 'fadeInUp 0.4s ease' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, marginBottom: '1.5rem' }}>Forma de Pagamento</h2>

              {/* Payment method tabs */}
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {paymentMethods.map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500,
                      padding: '0.75rem 1.25rem', border: `2px solid ${paymentMethod === pm.id ? 'var(--ink)' : 'rgba(10,9,8,0.10)'}`,
                      background: paymentMethod === pm.id ? 'var(--ink)' : 'white',
                      color: paymentMethod === pm.id ? 'var(--ivory)' : 'var(--ink)',
                      cursor: 'pointer', borderRadius: '0.5rem', transition: 'all 0.2s',
                    }}
                    aria-pressed={paymentMethod === pm.id}
                  >
                    {pm.icon} {pm.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'credit' && (
                <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
                  <div>
                    <label htmlFor="cardNumber" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Número do Cartão *</label>
                    <input id="cardNumber" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.cardNumber} onChange={e => handleField('cardNumber', e.target.value)} placeholder="0000 0000 0000 0000" maxLength={19} required />
                  </div>
                  <div>
                    <label htmlFor="cardName" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Nome no Cartão *</label>
                    <input id="cardName" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.cardName} onChange={e => handleField('cardName', e.target.value)} placeholder="MARIA A SILVA" required />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label htmlFor="cardExpiry" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Validade *</label>
                      <input id="cardExpiry" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.cardExpiry} onChange={e => handleField('cardExpiry', e.target.value)} placeholder="MM/AA" maxLength={5} required />
                    </div>
                    <div>
                      <label htmlFor="cardCVV" style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>CVV *</label>
                      <input id="cardCVV" type="text" className="input-field" style={{ borderRadius: '0.5rem' }} value={form.cardCVV} onChange={e => handleField('cardCVV', e.target.value)} placeholder="000" maxLength={4} required />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'pix' && (
                <div style={{ background: 'var(--blush)', padding: '2rem', borderRadius: '1rem', textAlign: 'center', marginBottom: '2rem' }}>
                  <div style={{ width: '160px', height: '160px', background: 'white', margin: '0 auto 1rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: 'var(--stone)' }}>QR Code PIX</span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink)', marginBottom: '0.5rem' }}>
                    Escaneie o QR Code ou copie a chave abaixo
                  </p>
                  <code style={{ fontFamily: 'monospace', fontSize: '0.72rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', display: 'block' }}>
                    00020126580014BR.GOV.BCB.PIX...
                  </code>
                </div>
              )}

              {paymentMethod === 'boleto' && (
                <div style={{ background: 'var(--blush)', padding: '2rem', borderRadius: '1rem', marginBottom: '2rem' }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink)', lineHeight: 1.7 }}>
                    O boleto será gerado após a confirmação do pedido e enviado para o seu e-mail.
                    Vencimento em <strong>3 dias úteis</strong>.
                  </p>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--stone)' }}>
                <Lock size={14} strokeWidth={1.5} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem' }}>Pagamento processado com SSL 256-bit. Seus dados estão seguros.</span>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-outline" style={{ borderRadius: '0.5rem' }} onClick={() => setStep('shipping')}>← Voltar</button>
                <button className="btn btn-ink" style={{ borderRadius: '0.5rem', flex: 1, justifyContent: 'center' }} onClick={() => setStep('confirmation')}>
                  Finalizar Pedido — R${total.toFixed(2).replace('.', ',')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div style={{ position: 'sticky', top: '120px' }}>
          <div style={{ background: '#f8f5f2', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(10,9,8,0.10)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 600, marginBottom: '1.25rem' }}>Resumo do Pedido</h3>

            {/* Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.25rem', maxHeight: '280px', overflowY: 'auto' }}>
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}-${item.color.name}`} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <div style={{ width: '56px', height: '68px', borderRadius: '0.5rem', overflow: 'hidden', background: 'var(--blush)' }}>
                      <img src={item.product.images[0]} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                    </div>
                    <span style={{ position: 'absolute', top: '-6px', right: '-6px', width: '18px', height: '18px', borderRadius: '50%', background: 'var(--stone)', color: 'white', fontSize: '0.6rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-body)' }}>
                      {item.quantity}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink)' }}>{item.product.name}</p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'var(--stone)' }}>{item.size} · {item.color.name}</p>
                  </div>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink)', flexShrink: 0 }}>
                    R${(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                  </span>
                </div>
              ))}
            </div>

            <div className="divider" />

            {/* Promo code */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <input type="text" className="input-field" style={{ flex: 1, borderRadius: '0.375rem', padding: '0.6rem 0.75rem', fontSize: '0.78rem' }} placeholder="Cupom de desconto" aria-label="Código de desconto" />
              <button className="btn btn-outline" style={{ borderRadius: '0.375rem', padding: '0.6rem 1rem', fontSize: '0.7rem', whiteSpace: 'nowrap' }}>Aplicar</button>
            </div>

            {/* Totals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--stone)' }}>Subtotal</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}>R${sub.toFixed(2).replace('.', ',')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--stone)' }}>Frete</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: shippingCost === 0 ? '#2d7d46' : 'inherit' }}>
                  {shippingCost === 0 ? 'Grátis' : `R$${shippingCost.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              {pixDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: '#2d7d46' }}>Desconto PIX (5%)</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: '#2d7d46' }}>-R${pixDiscount.toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid rgba(10,9,8,0.10)' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>Total</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>R${total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
