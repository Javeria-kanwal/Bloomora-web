import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Tag, X } from 'lucide-react';
import ProductGrid from '../components/ProductGrid';
import { CATEGORIES, PRODUCTS } from '../data/products';

const OCCASION_OPTIONS = [
  'All Occasions',
  'Romance',
  'Anniversary',
  'Birthday',
  'Bridal',
  'Housewarming',
  'Congratulations',
  'Sympathy',
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices (PKR)' },
  { id: 'under-13k', label: 'Under PKR 13,000' },
  { id: '13k-17k', label: 'PKR 13,000 – 17,000' },
  { id: 'above-17k', label: 'Above PKR 17,000' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get('search') || '';
  const activeCategory = searchParams.get('category') || 'all';
  const activeOccasion = searchParams.get('occasion') || 'All Occasions';
  const activePrice = searchParams.get('price') || 'all';
  const activeSort = searchParams.get('sort') || 'popularity';
  const saleOnly = searchParams.get('sale') === 'true';

  const [searchInput, setSearchInput] = useState(initialSearch);

  useEffect(() => {
    setSearchInput(searchParams.get('search') || '');
  }, [searchParams]);

  const updateParam = (key, value, defaultVal) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultVal) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const handleSearchChange = (val) => {
    setSearchInput(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) {
      next.set('search', val);
    } else {
      next.delete('search');
    }
    setSearchParams(next);
  };

  const resetAllFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = (searchParams.get('search') || searchInput).trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false;
      if (activeOccasion !== 'All Occasions' && product.occasion !== activeOccasion) return false;
      if (saleOnly && !product.isSale) return false;
      if (activePrice === 'under-13k' && product.price >= 13000) return false;
      if (activePrice === '13k-17k' && (product.price < 13000 || product.price > 17000)) return false;
      if (activePrice === 'above-17k' && product.price <= 17000) return false;
      if (q) {
        const haystack =
          `${product.name} ${product.subtitle} ${product.description} ${product.categoryLabel} ${product.occasion}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (activeSort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'popularity':
        default:
          return b.popularity - a.popularity;
      }
    });
  }, [activeCategory, activeOccasion, activePrice, activeSort, saleOnly, searchInput, searchParams]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeOccasion !== 'All Occasions' ||
    activePrice !== 'all' ||
    saleOnly ||
    Boolean((searchParams.get('search') || searchInput).trim());

  return (
    <div className="bg-[#FFFDF8] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
            Bloomora Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292929]">
            Shop All Flowers
          </h1>
          <p className="text-sm sm:text-base text-[#5C5855] mt-3">
            {PRODUCTS.length} distinct floral compositions across 6 boutique categories, priced in PKR.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-[#FAF6F0] rounded-3xl p-4 sm:p-6 border border-[#292929]/8 mb-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 items-center">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-[#5C5855] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search peonies, Vendela, tulips, hatbox..."
                aria-label="Search floral products"
                className="w-full pl-11 pr-10 py-3 rounded-full bg-[#FFFDF8] border border-[#292929]/12 text-sm text-[#292929] placeholder-[#5C5855]/70 focus:outline-none focus:border-[#C98795]"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5C5855] hover:text-[#292929]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Occasion Select */}
            <div className="lg:col-span-2">
              <label htmlFor="occasion-select" className="sr-only">
                Filter by occasion
              </label>
              <select
                id="occasion-select"
                value={activeOccasion}
                onChange={(e) => updateParam('occasion', e.target.value, 'All Occasions')}
                className="w-full px-4 py-3 rounded-full bg-[#FFFDF8] border border-[#292929]/12 text-sm text-[#292929] focus:outline-none focus:border-[#C98795]"
              >
                {OCCASION_OPTIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Select */}
            <div className="lg:col-span-3">
              <label htmlFor="price-select" className="sr-only">
                Filter by price range
              </label>
              <select
                id="price-select"
                value={activePrice}
                onChange={(e) => updateParam('price', e.target.value, 'all')}
                className="w-full px-4 py-3 rounded-full bg-[#FFFDF8] border border-[#292929]/12 text-sm text-[#292929] focus:outline-none focus:border-[#C98795]"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="lg:col-span-2 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#7B8B72] shrink-0 hidden xl:block" />
              <label htmlFor="sort-select" className="sr-only">
                Sort bouquets
              </label>
              <select
                id="sort-select"
                value={activeSort}
                onChange={(e) => updateParam('sort', e.target.value, 'popularity')}
                className="w-full px-4 py-3 rounded-full bg-[#FFFDF8] border border-[#292929]/12 text-sm text-[#292929] focus:outline-none focus:border-[#C98795]"
              >
                <option value="popularity">Popular</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Sale Filter Pill */}
            <div className="lg:col-span-1 flex lg:justify-end">
              <button
                type="button"
                onClick={() => updateParam('sale', saleOnly ? '' : 'true', '')}
                aria-pressed={saleOnly}
                className={`w-full lg:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-xs font-medium border transition-colors ${
                  saleOnly
                    ? 'bg-[#C98795] text-[#FFFDF8] border-[#C98795]'
                    : 'bg-[#FFFDF8] text-[#292929] border-[#292929]/12 hover:bg-[#F4DDE2]/45'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                Sale
              </button>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#292929]/8">
            <button
              type="button"
              onClick={() => updateParam('category', 'all', 'all')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#292929] text-[#FFFDF8]'
                  : 'bg-[#FFFDF8] text-[#5C5855] border border-[#292929]/10 hover:text-[#292929] hover:border-[#C98795]'
              }`}
            >
              All Flowers ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateParam('category', cat.id, 'all')}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#292929] text-[#FFFDF8]'
                      : 'bg-[#FFFDF8] text-[#5C5855] border border-[#292929]/10 hover:text-[#292929] hover:border-[#C98795]'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count & Clear */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-[#5C5855]">
            Showing <strong className="text-[#292929]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'arrangement' : 'arrangements'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-medium text-[#C98795] hover:text-[#B06B7A] inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Clear all filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        <ProductGrid
          products={filteredProducts}
          emptyTitle="No blooms match your selection"
          emptyDescription="Try adjusting your search keywords, price range, occasion, or category filter to discover more arrangements."
          onReset={resetAllFilters}
        />
      </div>
    </div>
  );
}
