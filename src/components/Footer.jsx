import { Link } from 'react-router-dom';
import { Tent, MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-forest-dark via-forest to-forest-light text-cream">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
              <div className="p-2 bg-cream/20 rounded-lg">
                <Tent className="h-5 w-5" />
              </div>
              <span>CampRent</span>
            </Link>
            <p className="text-cream/75 text-sm leading-relaxed">
              Solusi terpercaya untuk kebutuhan camping Anda. Alat lengkap, bersih, dan harga terjangkau.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-cream/10 rounded-lg hover:bg-cream/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-cream/10 rounded-lg hover:bg-cream/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-cream/10 rounded-lg hover:bg-cream/20 transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Menu</h3>
            <ul className="space-y-2">
              {[
                { path: '/katalog', label: 'Katalog Alat' },
                { path: '/cara-sewa', label: 'Cara Sewa' },
                { path: '/about', label: 'Tentang Kami' },
                { path: '/testimoni', label: 'Testimoni' },
                { path: '/faq', label: 'FAQ' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream/75 hover:text-cream transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Kategori</h3>
            <ul className="space-y-2">
              {[
                { path: '/kategori/tenda', label: 'Tenda' },
                { path: '/kategori/carrier', label: 'Carrier' },
                { path: '/kategori/sleeping-bag', label: 'Sleeping Bag' },
                { path: '/kategori/kompor', label: 'Kompor' },
                { path: '/kategori/cooking-set', label: 'Cooking Set' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream/75 hover:text-cream transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-sage" />
                <span className="text-cream/75 text-sm">
                  Jl. Gunung Rinjani No. 123, Bandung, Jawa Barat
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-sage" />
                <a
                  href="https://wa.me/6281234567890"
                  className="text-cream/75 hover:text-cream transition-colors text-sm"
                >
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-sage" />
                <a
                  href="mailto:info@camprent.id"
                  className="text-cream/75 hover:text-cream transition-colors text-sm"
                >
                  info@camprent.id
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-sage" />
                <span className="text-cream/75 text-sm">
                  08:00 - 21:00 WIB
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-cream/15">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/50 text-sm">
              © {currentYear} CampRent. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-cream/50 hover:text-cream transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-cream/50 hover:text-cream transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
