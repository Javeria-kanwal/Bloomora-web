import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function SearchBar() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.occasion.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setIsSearchOpen(false);
    navigate(trimmed ? `/shop?search=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#292929]/45 backdrop-blur-sm flex items-start justify-center pt-14 sm:pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search floral collection"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#FFFDF8] rounded-3xl shadow-2xl border border-[#292929]/10 overflow-hidden animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-[#292929]/10">
          <Search className="w-5 h-5 text-[#C98795] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search peonies, velvet roses, orchids, bridal..."
            className="w-full bg-transparent text-[#292929] placeholder-[#5C5855]/70 text-base focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="text-xs text-[#5C5855] hover:text-[#292929] px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 rounded-full hover:bg-[#F4DDE2]/50 text-[#292929] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        {/* Results Panel */}
        <div className="p-5 sm:p-6 max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7B8B72] font-medium">
              {query.trim() ? `Matching Blooms (${results.length})` : 'Curated Favorites'}
            </p>
            <Link
              to={query.trim() ? `/shop?search=${encodeURIComponent(query.trim())}` : '/shop'}
              onClick={() => setIsSearchOpen(false)}
              className="text-xs font-medium text-[#C98795] hover:text-[#B06B7A] inline-flex items-center gap-1"
            >
              View in Shop <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-2xl text-[#292929] mb-1">No matching bouquets found</p>
              <p className="text-sm text-[#5C5855]">
                Try searching for "peony", "rose", "orchid", "ranunculus", or "bridal".
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-[#FAF6F0] border border-transparent hover:border-[#292929]/8 transition-all group"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded-xl shrink-0 bg-[#FAF6F0]"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#7B8B72]">
                      {item.categoryLabel}
                    </p>
                    <h4 className="font-serif text-lg text-[#292929] group-hover:text-[#C98795] transition-colors truncate">
                      {item.name}
                    </h4>
                    <p className="text-sm font-medium text-[#292929]">{formatPKR(item.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
