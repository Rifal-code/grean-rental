import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const SearchBar = ({ value, onChange, placeholder = 'Cari alat camping...' }) => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 h-12 bg-card border-border focus:border-primary"
      />
    </div>
  );
};

export default SearchBar;
