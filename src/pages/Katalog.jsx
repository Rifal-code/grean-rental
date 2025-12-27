import { useState, useMemo } from 'react';
import { campingItems } from '@/data/campingItems';
import CardBarang from '@/components/CardBarang';
import SearchBar from '@/components/SearchBar';
import FilterKategori from '@/components/FilterKategori';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';

const Katalog = () => {
  const [search, setSearch] = useState('');
  const [kategori, setKategori] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const filteredItems = useMemo(() => {
    let items = [...campingItems];

    // Filter by search
    if (search) {
      items = items.filter(
        (item) =>
          item.nama.toLowerCase().includes(search.toLowerCase()) ||
          item.kategori.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (kategori !== 'all') {
      items = items.filter((item) => item.kategori === kategori);
    }

    // Sort
    if (sortBy === 'price-asc') {
      items.sort((a, b) => a.harga - b.harga);
    } else if (sortBy === 'price-desc') {
      items.sort((a, b) => b.harga - a.harga);
    }

    return items;
  }, [search, kategori, sortBy]);

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Header */}
      <div className="bg-muted/50 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Katalog' }]} />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-2">
            Katalog Alat Camping
          </h1>
          <p className="text-muted-foreground">
            Temukan berbagai alat camping berkualitas untuk petualangan Anda
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-6 border-b border-border">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="flex gap-2">
            <Button
              variant={sortBy === 'price-asc' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy(sortBy === 'price-asc' ? 'default' : 'price-asc')}
              className="gap-2"
            >
              <ArrowUpDown className="h-4 w-4" />
              Termurah
            </Button>
            <Button
              variant={sortBy === 'price-desc' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy(sortBy === 'price-desc' ? 'default' : 'price-desc')}
              className="gap-2"
            >
              <ArrowUpDown className="h-4 w-4" />
              Termahal
            </Button>
          </div>
        </div>
        <div className="mt-4">
          <FilterKategori selected={kategori} onChange={setKategori} />
        </div>
      </div>

      {/* Items Grid */}
      <div className="container mx-auto px-4 py-8">
        {filteredItems.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-6">
              Menampilkan {filteredItems.length} alat camping
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item, index) => (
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
              Tidak ada alat camping yang ditemukan
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearch('');
                setKategori('all');
              }}
            >
              Reset Filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Katalog;
