import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/produto/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/cart" element={<Checkout />} />
        <Route
          path="*"
          element={
            <div style={{ padding: '8rem 2.5rem', textAlign: 'center', background: 'var(--surface-1)', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <h1 style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 'clamp(5rem, 10vw, 9rem)', color: 'var(--coral)', marginBottom: '0.25rem', lineHeight: 1 }}>404</h1>
              <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '0.5rem' }}>Ops! Página não encontrada</p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--stone)', marginBottom: '2rem' }}>Parece que esse look sumiu do nosso armário!</p>
              <a href="/" className="btn-coral" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>Voltar à Lojinha</a>
            </div>
          }
        />
      </Routes>
      <Footer />
      <CartDrawer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
