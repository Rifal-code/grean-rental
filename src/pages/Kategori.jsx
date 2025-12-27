import { useParams } from 'react-router-dom';
import { useMemo } from 'react';
import { campingItems, categories } from '@/data/campingItems';
import CardBarang from '@/components/CardBarang';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Kategori = () => {
  const { nama } = useParams();

  const category = categories.find((c) => c.id === nama);
  const items = useMemo(() => {
    return campingItems.filter((item) => item.kategori === nama);
  }, [nama]);

  if (!category) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Kategori tidak ditemukan</h1>
          <Button asChild>
            <Link to="/katalog">Kembali ke Katalog</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <div className="bg-muted/50 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Katalog', path: '/katalog' },
              { label: category.nama },
            ]}
          />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-2">
            {category.nama}
          </h1>
          <p className="text-muted-foreground">
            Koleksi {category.nama.toLowerCase()} terbaik untuk camping Anda
          </p>
        </div>
      </div>

      {/* Items Grid */}
      <div className="container mx-auto px-4 py-8">
        {items.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-6">
              Menampilkan {items.length} item
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardBarang item={item} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              Belum ada item dalam kategori ini
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link to="/katalog">Lihat Katalog Lainnya</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Kategori;
