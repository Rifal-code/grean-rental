import { categories } from '@/data/campingItems';
import { Button } from '@/components/ui/button';

const FilterKategori = ({ selected, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selected === 'all' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange('all')}
        className="rounded-full"
      >
        Semua
      </Button>
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selected === category.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onChange(category.id)}
          className="rounded-full"
        >
          {category.nama}
        </Button>
      ))}
    </div>
  );
};

export default FilterKategori;
