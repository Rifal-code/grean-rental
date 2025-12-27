import { Star } from 'lucide-react';

const TestimoniCard = ({ testimoni }) => {
  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 hover-lift">
      <div className="flex items-start gap-4">
        <img
          src={testimoni.avatar}
          alt={testimoni.nama}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground">{testimoni.nama}</h4>
          <div className="flex items-center gap-1 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < testimoni.rating
                    ? 'fill-gold text-gold'
                    : 'fill-muted text-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
        "{testimoni.komentar}"
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        {new Date(testimoni.tanggal).toLocaleDateString('id-ID', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>
    </div>
  );
};

export default TestimoniCard;
