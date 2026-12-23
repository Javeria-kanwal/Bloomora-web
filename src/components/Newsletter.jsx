import { useState } from 'react';
import { Check, Mail, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the Bloomora Journal! Check your inbox for 10% off.');
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F4DDE2]/45 border-y border-[#C98795]/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFFDF8] border border-[#C98795]/25 text-xs uppercase tracking-[0.2em] text-[#B06B7A] mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Atelier Journal</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929] mb-3">
          Receive Seasonal Stem Notes & 10% Off Your First Bouquet
        </h2>
        <p className="text-sm sm:text-base text-[#5C5855] max-w-xl mx-auto mb-8">
          Early access to limited peony harvests, seasonal floral collections, and botanical care
          guides from Bloomora Pakistan.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#A8B5A0]/25 border border-[#7B8B72]/35 text-[#292929] text-sm font-medium">
            <Check className="w-4 h-4 text-[#7B8B72]" />
            <span>Thank you for joining Bloomora. Your 10% privilege code: BLOOM10</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-[#5C5855] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#FFFDF8] border border-[#292929]/15 text-sm text-[#292929] placeholder-[#5C5855]/70 focus:outline-none focus:border-[#C98795]"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors shrink-0"
              >
                Subscribe
              </button>
            </div>
            {error && <p className="text-xs text-[#B06B7A] mt-2 text-left pl-4">{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
