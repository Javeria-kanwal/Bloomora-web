import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flower2, HeartHandshake, Leaf, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Flower2,
    title: 'Curated Seasonal Stems',
    description:
      'We partner directly with heirloom Dutch growers and highland Pakistani rose farms to source blooms at their peak fragrance.',
  },
  {
    icon: Leaf,
    title: 'Zero-Plastic Atelier Craft',
    description:
      'Every bouquet is conditioned without toxic floral foam and dressed exclusively in Belgian linen paper and hand-dyed silk ribbons.',
  },
  {
    icon: HeartHandshake,
    title: 'Handwritten Calligraphy',
    description:
      'Your sentiment is transcribed in ink onto cotton rag cardstock and sealed with botanical wax at no extra charge.',
  },
  {
    icon: Award,
    title: 'Zone-Based Delivery (PKR)',
    description:
      'Transparent delivery charges calculated by province, city, and area before you confirm your order, with Cash on Delivery supported.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FFFDF8]">
      {/* Brand Introduction Hero */}
      <section className="py-14 sm:py-20 bg-[#FAF6F0] border-b border-[#292929]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4DDE2]/70 text-[#B06B7A] text-xs uppercase tracking-[0.2em] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Online Floral Boutique · Pakistan</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#292929] leading-tight">
              Poetry Composed in Fresh Petals & Quiet Light
            </h1>
            <p className="text-base text-[#5C5855] leading-relaxed">
              Bloomora is a modern online floral boutique crafted for customers in Pakistan—replacing
              rushed plastic bouquets with intentional, European-inspired floral artistry.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
              >
                Explore the Collection <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#292929]/20 text-sm font-medium text-[#292929] hover:bg-[#FFFDF8] transition-colors"
              >
                Book Bespoke Styling
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/4] max-w-lg mx-auto rounded-[2rem] overflow-hidden shadow-xl border border-[#292929]/10">
              <img
                src="/images/about-florist.jpg"
                alt="Bloomora master florist arranging blush roses and white anemones in a ceramic compote"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Mission */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-[2rem] overflow-hidden border border-[#292929]/10 shadow-md">
              <img
                src="/images/promo-atelier.jpg"
                alt="Wrapped bouquets on the Bloomora limestone studio workbench"
                loading="lazy"
                className="w-full h-full object-cover aspect-[16/11]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
                From Morning Flower Markets to Timeless Gifting
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5C5855] leading-relaxed">
              Bloomora began with a shared passion for soft garden palettes—blush peonies, champagne
              roses, wild chamomile, and silver eucalyptus—paired with transparent PKR pricing and
              convenient online ordering.
            </p>

            <div className="p-6 rounded-3xl bg-[#F4DDE2]/35 border border-[#C98795]/20 space-y-2">
              <h3 className="font-serif text-2xl font-semibold text-[#292929]">Our Mission</h3>
              <p className="text-sm text-[#5C5855] leading-relaxed">
                To make heartfelt floral gifting effortless, sustainable, and unforgettable—honoring
                every anniversary, nikah, apology, and quiet Tuesday with living sculptures that
                linger in memory long after the petals fade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Bloomora */}
      <section className="py-16 sm:py-24 bg-[#FAF6F0] border-t border-[#292929]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
              The Bloomora Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
              Why Choose Bloomora
            </h2>
            <p className="text-sm sm:text-base text-[#5C5855] mt-2">
              Every stem passes a five-point hydration and bloom-stage inspection before joining an
              arrangement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-3xl bg-[#FFFDF8] border border-[#292929]/8 space-y-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F4DDE2]/60 flex items-center justify-center text-[#B06B7A]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#292929]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#5C5855] leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
