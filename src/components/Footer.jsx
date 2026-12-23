import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export default function Footer() {
  const { contact } = STORE_CONFIG;

  return (
    <footer className="bg-[#292929] text-[#FFFDF8] pt-16 pb-10 border-t border-[#FFFDF8]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFFDF8]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <Link to="/" className="inline-block">
                <span className="font-serif text-3xl font-semibold tracking-[0.14em] uppercase text-[#FFFDF8]">
                  {STORE_CONFIG.brandName}
                </span>
              </Link>
              <p className="text-[10px] tracking-[0.34em] uppercase text-[#A8B5A0] mt-0.5">
                {STORE_CONFIG.brandSubtitle}
              </p>
            </div>
            <p className="text-sm text-[#FFFDF8]/75 leading-relaxed max-w-sm">
              An online floral boutique designed for customers in Pakistan—curating seasonal
              bouquets, heirloom roses, and botanical gifts priced in PKR with Cash on Delivery.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email Bloomora Support"
                className="w-9 h-9 rounded-full border border-[#FFFDF8]/20 flex items-center justify-center text-[#FFFDF8]/80 hover:bg-[#F4DDE2] hover:text-[#292929] hover:border-[#F4DDE2] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Contact Bloomora"
                className="px-4 h-9 rounded-full border border-[#FFFDF8]/20 flex items-center justify-center text-xs text-[#FFFDF8]/85 hover:bg-[#F4DDE2] hover:text-[#292929] hover:border-[#F4DDE2] transition-colors"
              >
                Customer Care
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#F4DDE2] font-semibold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFDF8]/75">
              <li>
                <Link to="/shop" className="hover:text-[#F4DDE2] transition-colors">
                  Shop All Flowers
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=signature-bouquets"
                  className="hover:text-[#F4DDE2] transition-colors"
                >
                  Signature Bouquets
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=luxury-roses"
                  className="hover:text-[#F4DDE2] transition-colors"
                >
                  Luxury Roses
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=vase-arrangements"
                  className="hover:text-[#F4DDE2] transition-colors"
                >
                  Vase Arrangements
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#F4DDE2] transition-colors">
                  All Categories
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Policies */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#F4DDE2] font-semibold">
              Store Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFFDF8]/75">
              <li>
                <Link to="/policies/delivery" className="hover:text-[#F4DDE2] transition-colors">
                  Delivery Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/returns" className="hover:text-[#F4DDE2] transition-colors">
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/privacy" className="hover:text-[#F4DDE2] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/terms" className="hover:text-[#F4DDE2] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F4DDE2] transition-colors">
                  About Bloomora
                </Link>
              </li>
            </ul>
          </div>

          {/* Configurable Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#F4DDE2] font-semibold">
              Pakistan Support Desk
            </h3>
            <ul className="space-y-3 text-sm text-[#FFFDF8]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A8B5A0] shrink-0 mt-0.5" />
                <span>{contact.serviceRegion}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A8B5A0] shrink-0" />
                {contact.phoneHref ? (
                  <a href={contact.phoneHref} className="hover:text-[#F4DDE2] transition-colors">
                    {contact.phoneDisplay}
                  </a>
                ) : (
                  <span>{contact.phoneDisplay}</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A8B5A0] shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[#F4DDE2] transition-colors break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#A8B5A0] shrink-0" />
                <span>{contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFDF8]/55">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.brandName}. Online Floral Boutique (Pakistan).</p>
          <p className="tracking-wide">
            Prices in PKR · Cash on Delivery · Phase 1 Demo Storefront
          </p>
        </div>
      </div>
    </footer>
  );
}
