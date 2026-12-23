import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category, count }) {
  return (
    <Link
      to={`/shop?category=${category.id}`}
      className="group relative flex flex-col rounded-3xl overflow-hidden bg-[#FAF6F0] border border-[#292929]/8 hover:shadow-xl hover:shadow-[#292929]/6 transition-all duration-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#292929]/75 via-[#292929]/15 to-transparent"
        />

        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FFFDF8]/90 text-[#292929] flex items-center justify-center group-hover:bg-[#F4DDE2] transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </div>

        <div className="absolute inset-x-5 bottom-5 text-[#FFFDF8]">
          {typeof count === 'number' && (
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F4DDE2] mb-1">
              {count} {count === 1 ? 'Arrangement' : 'Arrangements'}
            </p>
          )}
          <h3 className="font-serif text-2xl font-semibold leading-tight">{category.name}</h3>
          <p className="text-xs text-[#FFFDF8]/85 mt-1 line-clamp-2">{category.tagline}</p>
        </div>
      </div>
    </Link>
  );
}
