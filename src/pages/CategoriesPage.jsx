import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import { CATEGORIES, formatPKR, PRODUCTS } from '../data/products';

export default function CategoriesPage() {
  return (
    <div className="bg-[#FFFDF8] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
            Botanical Archive
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292929]">
            Flower Categories
          </h1>
          <p className="text-sm sm:text-base text-[#5C5855] mt-3">
            Explore Bloomora by silhouette, stem character, and vessel—each thoughtfully designed to
            suit your occasion.
          </p>
        </div>

        {/* Visual Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {CATEGORIES.map((category) => {
            const count = PRODUCTS.filter((p) => p.category === category.id).length;
            return <CategoryCard key={category.id} category={category} count={count} />;
          })}
        </div>

        {/* Editorial Breakdown per Category */}
        <div className="space-y-12">
          <div className="border-b border-[#292929]/10 pb-4">
            <h2 className="font-serif text-3xl font-semibold text-[#292929]">
              Signature Previews by Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CATEGORIES.map((category) => {
              const items = PRODUCTS.filter((p) => p.category === category.id);
              return (
                <div
                  key={category.id}
                  className="p-6 sm:p-8 rounded-3xl bg-[#FAF6F0] border border-[#292929]/8 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292929]">
                        {category.name}
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-[#FFFDF8] text-xs font-medium text-[#7B8B72] border border-[#292929]/8 shrink-0">
                        {items.length} Stems
                      </span>
                    </div>
                    <p className="text-sm text-[#5C5855] leading-relaxed mb-5">
                      {category.description}
                    </p>

                    <div className="space-y-2.5">
                      {items.map((item) => (
                        <Link
                          key={item.id}
                          to={`/product/${item.slug}`}
                          className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-[#FFFDF8] hover:bg-[#F4DDE2]/35 border border-[#292929]/6 transition-colors group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.images[0]}
                              alt={item.name}
                              className="w-12 h-14 object-cover rounded-xl shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-serif text-lg text-[#292929] group-hover:text-[#C98795] transition-colors truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#5C5855] truncate">{item.subtitle}</p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-[#292929] shrink-0">
                            {formatPKR(item.price)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/shop?category=${category.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#292929] hover:text-[#C98795] transition-colors pt-2"
                  >
                    Browse {category.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
