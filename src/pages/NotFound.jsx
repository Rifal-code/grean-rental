import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, Tent } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-8 animate-float">
            <Tent className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-muted-foreground mb-8">
            Maaf, halaman yang Anda cari tidak ditemukan. Mungkin Anda tersesat di hutan? Mari kembali ke base camp!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <Link to="/">
                <Home className="h-5 w-5" />
                Kembali ke Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/katalog">Lihat Katalog</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
