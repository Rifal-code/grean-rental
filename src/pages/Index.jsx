import { Link } from 'react-router-dom';
import {
  Tent,
  BedDouble,
  Backpack,
  Flame,
  UtensilsCrossed,
  Moon,
  Lightbulb,
  Compass,
  CheckCircle,
  Users,
  Package,
  Award,
  ArrowRight,
  Phone,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import CardBarang from '@/components/CardBarang';
import TestimoniCard from '@/components/TestimoniCard';
import { campingItems, categories, testimonials, formatPrice } from '@/data/campingItems';
import heroCamping from '@/assets/hero-camping.jpg';

const iconMap = {
  Tent,
  BedDouble,
  Backpack,
  Flame,
  UtensilsCrossed,
  Moon,
  Lightbulb,
  Compass,
};

const stats = [
  { icon: Package, value: '50+', label: 'Alat Tersedia' },
  { icon: Users, value: '1000+', label: 'Pelanggan Puas' },
  { icon: Award, value: '5+', label: 'Tahun Pengalaman' },
];

const keunggulan = [
  { icon: CheckCircle, title: 'Alat Lengkap', desc: 'Berbagai pilihan alat camping berkualitas' },
  { icon: CheckCircle, title: 'Bersih & Terawat', desc: 'Semua alat selalu dibersihkan sebelum disewa' },
  { icon: CheckCircle, title: 'Harga Terjangkau', desc: 'Harga kompetitif dengan kualitas terbaik' },
  { icon: CheckCircle, title: 'Proses Cepat', desc: 'Sewa mudah via WhatsApp, ambil langsung' },
];

const Index = () => {
  const previewItems = campingItems.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroCamping}
            alt="Camping in nature"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-forest-dark/95 via-forest/85 to-forest-light/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/50 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-32">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-cream/15 backdrop-blur-md rounded-full text-cream text-sm font-medium mb-6 border border-cream/20">
              <Tent className="h-4 w-4" />
              #1 Rental Camping di Bandung
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6">
              Sewa Alat Camping{' '}
              <span className="bg-gradient-to-r from-sage to-mint bg-clip-text text-transparent">Mudah & Terpercaya</span>
            </h1>
            <p className="text-lg md:text-xl text-cream/85 mb-8 max-w-xl">
              Nikmati petualangan outdoor tanpa ribet. Alat lengkap, bersih, dan harga terjangkau untuk pengalaman camping terbaik.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="cream" className="gap-2">
                <Link to="/katalog">
                  Lihat Katalog
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10 hover:border-cream/50 gap-2">
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                  <Phone className="h-5 w-5" />
                  Hubungi Kami
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="absolute bottom-0 left-0 right-0 bg-cream/95 backdrop-blur-md border-t border-forest/10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-3 divide-x divide-forest/10">
              {stats.map((stat, index) => (
                <div key={index} className="py-6 md:py-8 text-center">
                  <stat.icon className="h-6 w-6 md:h-8 md:w-8 text-forest mx-auto mb-2" />
                  <p className="text-2xl md:text-3xl font-bold text-forest-dark">{stat.value}</p>
                  <p className="text-xs md:text-sm text-forest/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-dark mb-4">
              Kenapa Pilih <span className="bg-gradient-to-r from-forest to-forest-light bg-clip-text text-transparent">CampRent?</span>
            </h2>
            <p className="text-forest/70">
              Kami berkomitmen memberikan layanan terbaik untuk petualangan outdoor Anda
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keunggulan.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-card rounded-2xl border border-forest/10 hover-lift text-center shadow-sm hover:shadow-md transition-all"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-sage/30 to-mint/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-forest" />
                </div>
                <h3 className="font-semibold text-forest-dark mb-2">{item.title}</h3>
                <p className="text-sm text-forest/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kategori Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-dark mb-4">
              Kategori Alat
            </h2>
            <p className="text-forest/70">
              Temukan berbagai alat camping sesuai kebutuhan Anda
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category, index) => {
              const IconComponent = iconMap[category.icon];
              return (
                <Link
                  key={category.id}
                  to={`/kategori/${category.id}`}
                  className="group p-6 bg-card rounded-2xl border border-forest/10 hover-lift text-center shadow-sm hover:shadow-md transition-all"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-sage/20 to-mint/20 group-hover:from-forest group-hover:to-forest-light rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-300">
                    {IconComponent && (
                      <IconComponent className="h-7 w-7 text-forest group-hover:text-cream transition-colors" />
                    )}
                  </div>
                  <h3 className="font-medium text-forest-dark group-hover:text-forest transition-colors">
                    {category.nama}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Preview Katalog Section */}
      <section className="py-16 md:py-24 bg-beige/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-forest-dark mb-4">
                Alat Camping Populer
              </h2>
              <p className="text-forest/70 max-w-xl">
                Koleksi alat camping terlengkap untuk petualangan Anda
              </p>
            </div>
            <Button asChild variant="outline" className="mt-4 md:mt-0 gap-2">
              <Link to="/katalog">
                Lihat Semua
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewItems.map((item, index) => (
              <div
                key={item.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardBarang item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni Section */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-dark mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-forest/70">
              Testimoni dari pelanggan yang sudah mempercayakan kebutuhan camping mereka kepada kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimoni, index) => (
              <div
                key={testimoni.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TestimoniCard testimoni={testimoni} />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="gap-2">
              <Link to="/testimoni">
                Lihat Semua Testimoni
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-forest-dark via-forest to-forest-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold text-cream mb-4">
            Siap Untuk Petualangan?
          </h2>
          <p className="text-cream/80 max-w-xl mx-auto mb-8">
            Jangan tunda lagi! Sewa alat camping sekarang dan nikmati pengalaman outdoor terbaik bersama CampRent.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="cream" className="gap-2">
              <Link to="/katalog">
                Sewa Sekarang
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10 hover:border-cream/50 gap-2">
              <Link to="/cara-sewa">
                Cara Sewa
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
