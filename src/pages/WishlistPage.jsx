import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const handleMoveToCart = (savedItem) => {
    const fullProduct = PRODUCTS.find((p) => p.id === savedItem.id) || {
      ...savedItem,
      images: [savedItem.image],
    };
    addToCart(fullProduct, 1, fullProduct.options?.[0]);
  };

  return (
    <div className="bg-[#FFFDF8] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#292929]/10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#C98795] font-medium mb-1">
              Saved Florals
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292929]">
              Your Wishlist
            </h1>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#292929] hover:text-[#C98795] transition-colors"
          >
            Browse More Blooms <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="py-20 px-6 rounded-[2rem] bg-[#FAF6F0] border border-[#292929]/8 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F4DDE2]/65 flex items-center justify-center mx-auto mb-5">
              <Heart className="w-7 h-7 text-[#C98795]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#292929] mb-2">
              Your wishlist is waiting for its first bloom
            </h2>
            <p className="text-sm text-[#5C5855] max-w-md mx-auto mb-7">
              Tap the heart icon on any arrangement to save your favorites for upcoming celebrations
              and effortless gifting.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
            >
              Explore All Flowers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-3xl bg-[#FFFDF8] border border-[#292929]/8 overflow-hidden shadow-xs hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[3/4] bg-[#FAF6F0] overflow-hidden">
                  <Link to={`/product/${item.slug}`} className="block w-full h-full">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist({ ...item, images: [item.image] })}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFDF8]/95 text-[#B06B7A] hover:bg-[#C98795] hover:text-[#FFFDF8] flex items-center justify-center shadow-xs transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#7B8B72] font-medium mb-1">
                      {item.categoryLabel}
                    </p>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-serif text-xl font-semibold text-[#292929] hover:text-[#C98795] transition-colors block"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-base font-semibold text-[#292929]">
                        {formatPKR(item.price)}
                      </span>
                      {item.isSale && item.originalPrice && (
                        <span className="text-xs text-[#5C5855] line-through">
                          {formatPKR(item.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <Link
                      to={`/product/${item.slug}`}
                      className="py-2.5 px-3 rounded-full border border-[#292929]/15 text-xs font-medium text-center text-[#292929] hover:bg-[#FAF6F0] transition-colors"
                    >
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleMoveToCart(item)}
                      className="py-2.5 px-3 rounded-full bg-[#292929] text-[#FFFDF8] text-xs font-medium hover:bg-[#C98795] transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
