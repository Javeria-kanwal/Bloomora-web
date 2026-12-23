import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/products';

export default function TestimonialSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
            Client Stories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
            Loved Across Celebrations
          </h2>
          <p className="text-sm sm:text-base text-[#5C5855] mt-2">
            Real notes from patrons who chose Bloomora for anniversaries, nikahs, and heartfelt gifts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between p-6 rounded-3xl bg-[#FAF6F0] border border-[#292929]/8 hover:border-[#C98795]/35 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#C98795] text-[#C98795]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#C98795]/45" />
                </div>
                <p className="text-sm text-[#292929]/90 leading-relaxed">“{item.quote}”</p>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#292929]/8">
                <p className="font-serif text-lg font-semibold text-[#292929]">{item.name}</p>
                <p className="text-xs text-[#7B8B72]">
                  {item.occasion} · {item.city}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
