import { Link } from 'react-router-dom';
import { ArrowRight, Flower2, ShieldCheck, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F0]">
      <div className="relative min-h-[560px] lg:min-h-[680px] flex items-center">
        {/* Background Editorial Photography */}
        <img
          src="/images/hero-bouquet.jpg"
          alt="Luxury blush pink peonies, creamy garden roses, and eucalyptus in a matte ceramic vase"
          className="absolute inset-0 w-full h-full object-cover object-right lg:object-center"
        />

        {/* Soft Editorial Gradient for crisp legibility on left while keeping flowers luminous */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FFFDF8]/95 via-[#FFFDF8]/80 sm:via-[#FFFDF8]/68 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#FFFDF8]/50 via-transparent to-transparent lg:hidden"
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-xl space-y-6 animate-fade-slide-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4DDE2]/80 border border-[#C98795]/30 text-[#292929] text-xs uppercase tracking-[0.2em] font-medium backdrop-blur-xs">
              <Flower2 className="w-3.5 h-3.5 text-[#B06B7A]" />
              <span>Autumn–Winter Atelier Collection</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#292929] leading-[1.08] tracking-tight">
              Flowers That Speak From The Heart
            </h1>

            <p className="text-base sm:text-lg text-[#5C5855] leading-relaxed max-w-md">
              Make every moment bloom with our thoughtfully curated flowers. Hand-tied daily with
              heirloom peonies, garden roses, and organic foliage.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium tracking-wide hover:bg-[#C98795] transition-all shadow-md hover:shadow-lg"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFFDF8]/90 border border-[#292929]/20 text-[#292929] text-sm font-medium hover:bg-[#F4DDE2]/50 transition-colors backdrop-blur-xs"
              >
                Explore Categories
              </Link>
            </div>

            {/* Subtle Trust Pillars */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md text-xs text-[#5C5855]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#7B8B72] shrink-0" />
                <span>Zone-based delivery across Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#7B8B72] shrink-0" />
                <span>Cash on Delivery · Priced in PKR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
