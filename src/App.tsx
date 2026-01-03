import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Chatbot from './components/Chatbot';

// Komponen Navbar yang Pintar (Bisa mendeteksi halaman)
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tutup menu mobile setiap kali rute berubah
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Styling dinamis Navbar
  const navClass = isHome && !scrolled ? 'bg-transparent py-6' : 'bg-white shadow-md py-4';
  const textClass = isHome && !scrolled ? 'text-white' : 'text-citra-dark';
  const linkClass = isHome && !scrolled ? 'text-white/90 hover:text-citra-gold' : 'text-slate-600 hover:text-citra-gold';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className={`text-2xl font-serif font-bold tracking-widest ${textClass}`}>
          CITRA<span className="text-citra-gold">TEXTILE</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className={`hidden md:flex space-x-8 font-medium ${linkClass}`}>
          <Link to="/" className="transition">Home</Link>
          {isHome ? (
            <>
              <a href="#about" className="transition">Story</a>
              <a href="#contact" className="transition">Visit Us</a>
            </>
          ) : null}
          <Link to="/catalog" className="transition">Collection</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-citra-gold" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center space-y-6 md:hidden border-t animate-fade-in-down">
            <Link to="/" className="text-citra-dark font-bold text-lg">Home</Link>
            <Link to="/catalog" className="text-citra-dark font-bold text-lg">Collection</Link>
            {isHome && (
              <>
                <a href="#about" className="text-citra-dark font-medium" onClick={() => setIsMenuOpen(false)}>Story</a>
                <a href="#contact" className="text-citra-dark font-medium" onClick={() => setIsMenuOpen(false)}>Contact</a>
              </>
            )}
        </div>
      )}
    </nav>
  );
};

// Komponen ScrollToTop agar saat pindah halaman otomatis ke atas
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="bg-black text-white py-12 border-t border-gray-800">
    <div className="container mx-auto px-6 text-center">
      <div className="text-2xl font-serif font-bold tracking-widest mb-6">
        CITRA<span className="text-citra-gold">TEXTILE</span>
      </div>
      <p className="text-gray-500 text-sm max-w-md mx-auto mb-8">
        Menyediakan tekstil premium untuk kebutuhan fashion Anda sejak 2010. Kualitas adalah janji kami.
      </p>
      <div className="border-t border-white/10 pt-8">
        <p className="text-gray-600 text-xs">
          &copy; {new Date().getFullYear()} Citra Textile. All rights reserved. <br/>
          <span className="mt-2 block">Designed with elegance for your masterpieces.</span>
        </p>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans selection:bg-citra-gold selection:text-white">
        <Navbar />
        
        {/* Konten Utama */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
          </Routes>
        </main>

        {/* Floating AI Virtual Assistant */}
        <Chatbot />

        <Footer />
      </div>
    </Router>
  );
}

export default App;