import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/data/campingItems';

const CardBarang = ({ item }) => {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-sm hover-lift border border-forest/10 hover:shadow-md transition-all">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.images[0]}
          alt={item.nama}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-3 right-3">
          <Badge
            variant={item.status === 'tersedia' ? 'default' : 'secondary'}
            className={`${
              item.status === 'tersedia'
                ? 'bg-gradient-to-r from-forest to-forest-light text-cream shadow-sm'
                : 'bg-beige text-forest/70'
            }`}
          >
            {item.status === 'tersedia' ? 'Tersedia' : 'Disewa'}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-forest-dark line-clamp-1 group-hover:text-forest transition-colors">
            {item.nama}
          </h3>
          <p className="text-sm text-forest/60 capitalize">{item.kategori.replace('-', ' ')}</p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold bg-gradient-to-r from-forest to-forest-light bg-clip-text text-transparent">
              {formatPrice(item.harga)}
            </p>
            <p className="text-xs text-forest/50">/ hari</p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link to={`/katalog/${item.id}`}>Detail</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CardBarang;
