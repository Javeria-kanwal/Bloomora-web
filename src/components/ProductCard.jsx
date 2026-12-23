import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { formatPKR } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);
  const secondaryImage = product.images?.[1];
  const discountPercent =
    product.isSale && product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.options?.[0]);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article className="group flex flex-col bg-[#FFFDF8] rounded-3xl border border-[#292929]/8 overflow-hidden hover:border-[#C98795]/35 hover:shadow-xl hover:shadow-[#292929]/6 transition-all duration-300">
      {/* Image Container with Secondary Hover Crossfade */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#FAF6F0]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full relative">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-700 ${
              secondaryImage
                ? 'group-hover:opacity-0 group-hover:scale-105'
                : 'group-hover:scale-105'
            }`}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} close-up view`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 pointer-events-none">
          {product.isSale && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#C98795] text-[#FFFDF8] text-[11px] font-semibold uppercase tracking-wider shadow-xs">
              {discountPercent ? `Save ${discountPercent}%` : 'Sale'}
            </span>
          )}
          {product.badge && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFFDF8]/92 backdrop-blur-xs text-[#292929] text-[11px] font-medium tracking-wide border border-[#292929]/10">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xs ${
            wishlisted
              ? 'bg-[#C98795] text-[#FFFDF8]'
              : 'bg-[#FFFDF8]/90 text-[#292929] hover:bg-[#F4DDE2] hover:text-[#B06B7A]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add Overlay Button */}
        <div className="absolute inset-x-3.5 bottom-3.5 translate-y-2 opacity-95 lg:opacity-0 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-2.5 px-4 rounded-full bg-[#292929]/95 hover:bg-[#C98795] text-[#FFFDF8] text-xs font-medium tracking-wide inline-flex items-center justify-center gap-2 backdrop-blur-xs shadow-md transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#7B8B72] font-medium truncate">
              {product.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#5C5855] shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#C98795] text-[#C98795]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="block group/title">
            <h3 className="font-serif text-xl font-semibold text-[#292929] group-hover/title:text-[#C98795] transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#5C5855] mt-1 line-clamp-2 leading-relaxed">
            {product.subtitle}
          </p>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-2.5 border-t border-[#292929]/6">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#292929]">
              {formatPKR(product.price)}
            </span>
            {product.isSale && product.originalPrice && (
              <span className="text-xs text-[#5C5855]/75 line-through">
                {formatPKR(product.originalPrice)}
              </span>
            )}
          </div>
          {product.options?.length > 1 && (
            <span className="text-[11px] text-[#7B8B72] font-medium">
              {product.options.length} Sizes
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
