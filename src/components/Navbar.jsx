import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Tent, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/katalog', label: 'Katalog' },
  { path: '/cara-sewa', label: 'Cara Sewa' },
  { path: '/about', label: 'Tentang Kami' },
  { path: '/testimoni', label: 'Testimoni' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Kontak' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-md border-b border-forest/10'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-forest-dark font-bold text-xl"
          >
            <div className="p-2 bg-gradient-to-br from-forest to-forest-light rounded-lg">
              <Tent className="h-5 w-5 text-cream" />
            </div>
            <span className="hidden sm:inline">CampRent</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'bg-gradient-to-r from-forest to-forest-light text-cream'
                    : 'text-forest/80 hover:text-forest hover:bg-sage/20'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Button asChild variant="default" size="sm" className="gap-2">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <Phone className="h-4 w-4" />
                Hubungi Kami
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-sage/20 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-forest-dark" />
            ) : (
              <Menu className="h-6 w-6 text-forest-dark" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-[400px] pb-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-1 bg-cream rounded-xl p-2 shadow-lg border border-forest/10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'bg-gradient-to-r from-forest to-forest-light text-cream'
                    : 'text-forest/80 hover:text-forest hover:bg-sage/20'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="default" size="sm" className="mt-2 gap-2">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <Phone className="h-4 w-4" />
                Hubungi Kami
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
