import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Heart,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import ProductGrid from '../components/ProductGrid';
import { formatPKR, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((item) => item.slug === slug || item.id === slug),
    [slug]
  );

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedOptionIdx(0);
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-20 text-center bg-[#FFFDF8]">
        <h1 className="font-serif text-4xl font-semibold text-[#292929] mb-3">
          Arrangement Not Found
        </h1>
        <p className="text-sm text-[#5C5855] max-w-md mb-6">
          This seasonal floral piece may have finished its harvest window. Explore our current
          curated collection instead.
        </p>
        <Link
          to="/shop"
          className="px-7 py-3 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const activeOption = product.options?.[selectedOptionIdx] || {
    label: 'Signature Size',
    priceDelta: 0,
  };
  const unitPrice = product.price + (activeOption.priceDelta || 0);
  const wishlisted = isInWishlist(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.occasion === product.occasion)
  ).slice(0, 4);

  return (
    <div className="bg-[#FFFDF8] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#5C5855] mb-8 flex-wrap">
          <Link to="/" className="hover:text-[#292929] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-[#292929] transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to={`/shop?category=${product.category}`}
            className="hover:text-[#292929] transition-colors"
          >
            {product.categoryLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#292929] font-medium">{product.name}</span>
        </nav>

        {/* Product Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-[#FAF6F0] border border-[#292929]/8">
              <img
                src={product.images[selectedImageIdx] || product.images[0]}
                alt={`${product.name} view ${selectedImageIdx + 1}`}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {product.isSale && (
                <span className="absolute top-5 left-5 px-3.5 py-1 rounded-full bg-[#C98795] text-[#FFFDF8] text-xs font-semibold uppercase tracking-wider">
                  Seasonal Offer
                </span>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all bg-[#FAF6F0] ${
                      selectedImageIdx === idx
                        ? 'border-[#C98795] shadow-md'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Controls Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="text-xs uppercase tracking-[0.22em] text-[#7B8B72] font-semibold">
                  {product.categoryLabel}
                </span>
                <span className="text-[#292929]/25">•</span>
                <span className="text-xs text-[#5C5855] inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#C98795] text-[#C98795]" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292929] leading-tight">
                {product.name}
              </h1>
              <p className="text-sm sm:text-base text-[#5C5855] mt-2">{product.subtitle}</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 pb-5 border-b border-[#292929]/10">
              <span className="text-2xl sm:text-3xl font-semibold text-[#292929]">
                {formatPKR(unitPrice)}
              </span>
              {product.isSale && product.originalPrice && (
                <span className="text-base text-[#5C5855]/75 line-through">
                  {formatPKR(product.originalPrice + (activeOption.priceDelta || 0))}
                </span>
              )}
              <span className="ml-auto text-xs px-3 py-1 rounded-full bg-[#A8B5A0]/20 text-[#5C5855]">
                Occasion: <strong className="text-[#292929]">{product.occasion}</strong>
              </span>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#292929]/85 leading-relaxed">
              {product.description}
            </p>

            {/* Flower Options Selector */}
            {product.options && product.options.length > 0 && (
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#292929]">
                  Select Arrangement Option
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.options.map((opt, idx) => {
                    const selected = selectedOptionIdx === idx;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedOptionIdx(idx)}
                        className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition-all ${
                          selected
                            ? 'bg-[#F4DDE2]/45 border-[#C98795] text-[#292929] shadow-xs'
                            : 'bg-[#FAF6F0] border-[#292929]/10 text-[#5C5855] hover:border-[#C98795]/50'
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-medium text-[#292929]">
                          {opt.label}
                        </span>
                        <span className="text-xs font-semibold text-[#B06B7A] ml-2">
                          {opt.priceDelta > 0 ? `+${formatPKR(opt.priceDelta)}` : 'Included'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & CTA Buttons */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                {/* Quantity Selector */}
                <div className="inline-flex items-center border border-[#292929]/15 rounded-full bg-[#FAF6F0] px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2 text-[#292929] hover:text-[#C98795] transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-[#292929]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    aria-label="Increase quantity"
                    className="p-2 text-[#292929] hover:text-[#C98795] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={() => addToCart(product, quantity, activeOption)}
                  className="flex-1 min-w-[200px] py-3.5 px-7 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors inline-flex items-center justify-center gap-2 shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart · {formatPKR(unitPrice * quantity)}
                </button>

                {/* Add to Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  className={`py-3.5 px-5 rounded-full border text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                    wishlisted
                      ? 'bg-[#F4DDE2] border-[#C98795] text-[#292929]'
                      : 'bg-[#FFFDF8] border-[#292929]/15 text-[#292929] hover:bg-[#F4DDE2]/40'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#C98795] text-[#C98795]' : ''}`} />
                  <span className="hidden sm:inline">{wishlisted ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>
            </div>

            {/* Floral Composition & Care */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#292929]/8 space-y-2.5">
                <h2 className="font-serif text-xl font-semibold text-[#292929] flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-[#7B8B72]" /> Botanical Notes
                </h2>
                <ul className="space-y-1.5 text-xs text-[#5C5855]">
                  {product.floralNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#7B8B72] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#292929]/8 space-y-2.5">
                <h2 className="font-serif text-xl font-semibold text-[#292929] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C98795]" /> Atelier Care Tip
                </h2>
                <p className="text-xs text-[#5C5855] leading-relaxed">{product.careTip}</p>
                <div className="pt-2 flex items-center gap-2 text-xs text-[#7B8B72] font-medium">
                  <Truck className="w-3.5 h-3.5 shrink-0" />
                  <span>Zone-based delivery in PKR · Cash on Delivery available at checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#292929]/10">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#7B8B72] font-medium mb-1">
                  Pair Or Explore More
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
                  You May Also Adore
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-sm font-medium text-[#C98795] hover:text-[#B06B7A] transition-colors"
              >
                View All →
              </Link>
            </div>
            <ProductGrid products={relatedProducts} />
          </section>
        )}
      </div>
    </div>
  );
}
