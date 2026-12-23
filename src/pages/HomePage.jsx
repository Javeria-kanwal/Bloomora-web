import { Link } from 'react-router-dom';
import { ArrowRight, Flower2, Gift, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';
import TestimonialSection from '../components/TestimonialSection';
import Newsletter from '../components/Newsletter';
import { CATEGORIES, OCCASIONS, PRODUCTS } from '../data/products';

const PROMISE_PILLARS = [
  {
    icon: Flower2,
    title: 'Hand-Conditioned Stems',
    detail: 'Curated seasonal blooms selected for petal density & longevity',
  },
  {
    icon: Leaf,
    title: 'Belgian Linen & Silk',
    detail: 'Signature breathable paper wraps with zero single-use plastics',
  },
  {
    icon: Gift,
    title: 'Optional Gift Card',
    detail: 'Include a complimentary personalized message at checkout',
  },
  {
    icon: ShieldCheck,
    title: 'PKR & Cash on Delivery',
    detail: 'Transparent zone-based fees displayed before order confirmation',
  },
];

const ORDER_STEPS = [
  {
    step: '01',
    title: 'Curate Your Arrangement',
    description:
      'Browse 18 unique floral silhouettes across bouquets, luxury roses, ceramic vases, and orchids.',
  },
  {
    step: '02',
    title: 'Personalize & Select Zone',
    description:
      'Choose your stem size, add a heartfelt gift card message, and select your Pakistan delivery zone.',
  },
  {
    step: '03',
    title: 'Transparent COD Checkout',
    description:
      'Review subtotal, exact PKR zone fee, and preferred date before confirming your Cash on Delivery order.',
  },
];

export default function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  const getCategoryCount = (catId) => PRODUCTS.filter((p) => p.category === catId).length;

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Boutique Promise Strip */}
      <section className="bg-[#FAF6F0] border-b border-[#292929]/8 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROMISE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#F4DDE2]/65 flex items-center justify-center text-[#B06B7A] shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#292929] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#5C5855] mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Collections (All 6 Categories with Unique Covers) */}
      <section className="py-16 sm:py-24 bg-[#FFFDF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
                Curated Edit
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
                Featured Collections
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#292929] hover:text-[#C98795] transition-colors"
            >
              View Category Guide <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                count={getCategoryCount(category.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best-Selling Bouquets */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]/75 border-y border-[#292929]/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#C98795] font-medium mb-2">
                Most Adored
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
                Best-Selling Bouquets
              </h2>
            </div>
            <Link
              to="/shop?sort=popularity"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#292929] hover:text-[#C98795] transition-colors"
            >
              Shop Best Sellers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProductGrid products={bestSellers} />
        </div>
      </section>

      {/* 5. Special Occasion Flowers */}
      <section className="py-16 sm:py-24 bg-[#FFFDF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
              Every Milestone
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
              Special Occasion Flowers
            </h2>
            <p className="text-sm sm:text-base text-[#5C5855] mt-2">
              Select stems thoughtfully composed to honor life’s quiet moments and grand celebrations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OCCASIONS.map((item) => (
              <Link
                key={item.occasion}
                to={`/shop?occasion=${encodeURIComponent(item.occasion)}`}
                className="group rounded-3xl overflow-hidden bg-[#FAF6F0] border border-[#292929]/8 hover:shadow-lg transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#292929] group-hover:text-[#C98795] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C5855] mt-0.5">{item.subtitle}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#C98795] shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Promotional Editorial Banner */}
      <section className="py-10 sm:py-14 bg-[#FFFDF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2rem] overflow-hidden bg-[#F4EDE4] border border-[#292929]/10 grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFFDF8] text-[#B06B7A] text-xs uppercase tracking-[0.2em] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Atelier Seasonal Privilege</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#292929] leading-tight">
                Hand-Wrapped Couture With Every Order
              </h2>
              <p className="text-sm sm:text-base text-[#5C5855] leading-relaxed">
                Every Bloomora bouquet arrives nestled in Belgian linen paper, tied with raw silk
                ribbons, and accompanied by a complimentary gift card note.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/shop?sale=true"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
                >
                  Shop Seasonal Offers <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#292929]/20 text-sm font-medium text-[#292929] hover:bg-[#FFFDF8] transition-colors"
                >
                  Our Craft & Story
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 h-72 sm:h-96 lg:h-full min-h-[340px]">
              <img
                src="/images/promo-atelier.jpg"
                alt="Freshly wrapped dusty rose and blush peony bouquets on the Bloomora atelier table"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. New Arrivals */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0]/65 border-t border-[#292929]/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
                Just Harvested
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#292929] hover:text-[#C98795] transition-colors"
            >
              Explore All New Blooms <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProductGrid products={newArrivals} />
        </div>
      </section>

      {/* 8. How Bloomora Works */}
      <section className="py-16 sm:py-20 bg-[#F4EDE4]/55 border-y border-[#292929]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
              Effortless Gifting
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
              Three Thoughtful Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-7 rounded-3xl bg-[#FFFDF8] border border-[#292929]/8 space-y-3"
              >
                <span className="font-serif text-3xl font-semibold text-[#C98795]">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#292929]">{item.title}</h3>
                <p className="text-sm text-[#5C5855] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials */}
      <TestimonialSection />

      {/* 10. Newsletter Subscription */}
      <Newsletter />
    </div>
  );
}
