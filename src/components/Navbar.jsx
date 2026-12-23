import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop All' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { cartCount, wishlistCount, setIsCartDrawerOpen, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setIsSearchOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#292929] text-[#FFFDF8] text-xs tracking-wide py-2 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#F4DDE2] shrink-0" />
          <span>{STORE_CONFIG.announcementText}</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#FFFDF8]/95 backdrop-blur-md border-[#292929]/10 shadow-sm'
            : 'bg-[#FFFDF8] border-[#292929]/8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-18 sm:h-20 flex items-center justify-between gap-4">
            {/* Mobile Hamburger Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="p-2 -ml-2 text-[#292929] hover:text-[#C98795] transition-colors rounded-full focus:outline-none focus:ring-2 focus:ring-[#C98795]/40"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Desktop Left Nav Links */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.slice(0, 3).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `text-sm tracking-wide transition-colors relative py-1 ${
                      isActive
                        ? 'text-[#292929] font-medium after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#C98795]'
                        : 'text-[#5C5855] hover:text-[#292929]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Center Brand Logo */}
            <Link
              to="/"
              className="flex flex-col items-center group focus:outline-none"
              aria-label="Bloomora Home"
            >
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.14em] text-[#292929] uppercase group-hover:text-[#B06B7A] transition-colors">
                {STORE_CONFIG.brandName}
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.34em] uppercase text-[#7B8B72] -mt-0.5">
                {STORE_CONFIG.brandSubtitle}
              </span>
            </Link>

            {/* Desktop Right Nav + Action Icons */}
            <div className="flex items-center gap-2 sm:gap-5">
              <div className="hidden lg:flex items-center gap-7 mr-3">
                {NAV_LINKS.slice(3).map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `text-sm tracking-wide transition-colors relative py-1 ${
                        isActive
                          ? 'text-[#292929] font-medium after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#C98795]'
                          : 'text-[#5C5855] hover:text-[#292929]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>

              {/* Search Icon */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search flowers (Ctrl+K)"
                title="Search blooms (Ctrl+K)"
                className="p-2 text-[#292929] hover:text-[#C98795] transition-colors rounded-full hover:bg-[#F4DDE2]/35 focus:outline-none focus:ring-2 focus:ring-[#C98795]/40"
              >
                <Search className="w-5 h-5 stroke-[1.7]" />
              </button>

              {/* Wishlist Icon */}
              <Link
                to="/wishlist"
                aria-label={`Wishlist (${wishlistCount} items)`}
                className="relative p-2 text-[#292929] hover:text-[#C98795] transition-colors rounded-full hover:bg-[#F4DDE2]/35 focus:outline-none focus:ring-2 focus:ring-[#C98795]/40"
              >
                <Heart className="w-5 h-5 stroke-[1.7]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C98795] text-[#FFFDF8] text-[10px] font-semibold flex items-center justify-center leading-none">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Shopping Cart Icon */}
              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(true)}
                aria-label={`Shopping bag (${cartCount} items)`}
                className="relative p-2 text-[#292929] hover:text-[#C98795] transition-colors rounded-full hover:bg-[#F4DDE2]/35 focus:outline-none focus:ring-2 focus:ring-[#C98795]/40"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.7]" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#292929] text-[#FFFDF8] text-[10px] font-semibold flex items-center justify-center leading-none">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#292929]/10 bg-[#FFFDF8] px-5 py-5 space-y-1 animate-fade-slide-up">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `block py-3 px-3 rounded-xl text-base transition-colors ${
                    isActive
                      ? 'bg-[#F4DDE2]/55 text-[#292929] font-medium'
                      : 'text-[#5C5855] hover:bg-[#FAF6F0] hover:text-[#292929]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-[#292929]/10 flex items-center gap-3">
              <Link
                to="/wishlist"
                className="flex-1 text-center py-2.5 px-4 rounded-full border border-[#292929]/15 text-sm font-medium text-[#292929] hover:bg-[#F4DDE2]/40 transition-colors"
              >
                Wishlist ({wishlistCount})
              </Link>
              <Link
                to="/cart"
                className="flex-1 text-center py-2.5 px-4 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
              >
                View Cart ({cartCount})
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
