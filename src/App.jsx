import { Link, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';
import CartDrawer from './components/CartDrawer';
import ToastContainer from './components/ToastContainer';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CategoriesPage from './pages/CategoriesPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import PolicyPage from './pages/PolicyPage';

function NotFoundPage() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4 py-20 bg-[#FFFDF8]">
      <p className="text-xs uppercase tracking-[0.25em] text-[#C98795] font-medium mb-2">404</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292929] mb-3">
        Page Not Found
      </h1>
      <p className="text-sm text-[#5C5855] max-w-md mb-7">
        The botanical page you are looking for may have moved. Let us guide you back to our fresh
        arrangements.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="px-7 py-3 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
        >
          Go Home
        </Link>
        <Link
          to="/shop"
          className="px-7 py-3 rounded-full border border-[#292929]/20 text-sm font-medium text-[#292929] hover:bg-[#FAF6F0] transition-colors"
        >
          Shop All Flowers
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#292929]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/policies" element={<PolicyPage />} />
            <Route path="/policies/:policySlug" element={<PolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <SearchBar />
        <CartDrawer />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
}
