import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteDrawer from './components/QuoteDrawer';
import QuoteModal from './components/QuoteModal';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Terms from './pages/Terms';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col pt-2.5 max-sm:pt-1.5">
      <ScrollToTop />
      <Header />
      <main className="flex-1 mt-2.5 max-sm:mt-1.5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produk" element={<Category />} />
          <Route path="/produk/:id" element={<ProductDetail />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/kontak" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/syarat-ketentuan" element={<Terms />} />
        </Routes>
      </main>
      <Footer />
      <QuoteDrawer />
      <QuoteModal />
      <WhatsAppButton />
    </div>
  );
}
