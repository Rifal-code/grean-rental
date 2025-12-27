import { testimonials } from '@/data/campingItems';
import TestimoniCard from '@/components/TestimoniCard';
import Breadcrumb from '@/components/Breadcrumb';
import { Star } from 'lucide-react';

const Testimoni = () => {
  const averageRating =
    testimonials.reduce((acc, t) => acc + t.rating, 0) / testimonials.length;

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <div className="bg-muted/50 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Testimoni' }]} />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-2">
            Testimoni Pelanggan
          </h1>
          <p className="text-muted-foreground">
            Apa kata mereka tentang pengalaman sewa di CampRent
          </p>
        </div>
      </div>

      {/* Stats */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-6 w-6 ${
                      i < Math.round(averageRating)
                        ? 'fill-gold text-gold'
                        : 'fill-muted text-muted'
                    }`}
                  />
                ))}
              </div>
              <p className="text-2xl font-bold text-foreground">
                {averageRating.toFixed(1)}/5
              </p>
              <p className="text-sm text-muted-foreground">Rating Rata-rata</p>
            </div>
            <div className="w-px h-12 bg-border hidden sm:block" />
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">
                {testimonials.length}+
              </p>
              <p className="text-sm text-muted-foreground">Total Ulasan</p>
            </div>
            <div className="w-px h-12 bg-border hidden sm:block" />
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Kepuasan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimoni, index) => (
              <div
                key={testimoni.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TestimoniCard testimoni={testimoni} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Punya Pengalaman dengan CampRent?
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Bagikan cerita Anda dan bantu orang lain menemukan kami!
          </p>
          <a
            href="https://wa.me/6281234567890?text=Halo%20admin,%20saya%20ingin%20memberikan%20testimoni%20tentang%20pengalaman%20sewa%20di%20CampRent!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary-foreground/90 transition-colors"
          >
            Kirim Testimoni
          </a>
        </div>
      </section>
    </div>
  );
};

export default Testimoni;
