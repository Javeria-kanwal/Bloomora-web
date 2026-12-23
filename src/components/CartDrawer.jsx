import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, formatPKR } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    deliveryFee,
    selectedDelivery,
    deliveryCalculation,
    cartTotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isCartDrawerOpen) {
        setIsCartDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartDrawerOpen, setIsCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progressPercent = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const goTo = (path) => {
    setIsCartDrawerOpen(false);
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#292929]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
      onClick={() => setIsCartDrawerOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#FFFDF8] h-full shadow-2xl flex flex-col border-l border-[#292929]/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#292929]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C98795]" />
            <h2 className="font-serif text-2xl font-semibold text-[#292929]">Your Floral Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close bag drawer"
            className="p-2 rounded-full hover:bg-[#F4DDE2]/50 text-[#292929] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#FAF6F0] border-b border-[#292929]/8">
            <div className="flex items-center gap-2 text-xs text-[#292929] mb-2">
              <Truck className="w-4 h-4 text-[#7B8B72] shrink-0" />
              {remainingForFree === 0 ? (
                <span>
                  Subtotal qualifies for <strong className="text-[#7B8B72]">Complimentary Delivery</strong> in supported sample zones
                </span>
              ) : (
                <span>
                  Add <strong>{formatPKR(remainingForFree)}</strong> more for free delivery in supported sample zones
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-[#EDE4DC] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#A8B5A0] transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F4DDE2]/55 flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#C98795]" />
              </div>
              <h3 className="font-serif text-2xl text-[#292929] mb-2">Your floral bag is empty</h3>
              <p className="text-sm text-[#5C5855] max-w-xs mb-6">
                Explore our seasonal bouquets, luxury Ecuadorian roses, and bespoke ceramic arrangements.
              </p>
              <button
                type="button"
                onClick={() => goTo('/shop')}
                className="px-7 py-3 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
              >
                Explore Blooms
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 pb-4 border-b border-[#292929]/8 last:border-b-0"
              >
                <Link
                  to={`/product/${item.slug}`}
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-2xl bg-[#FAF6F0]"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="font-serif text-lg text-[#292929] hover:text-[#C98795] transition-colors leading-snug"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#5C5855] hover:text-[#B06B7A] p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#5C5855] mt-0.5">{item.optionLabel}</p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#292929]/15 rounded-full bg-[#FFFDF8]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 px-2.5 text-[#292929] hover:text-[#C98795] transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-medium px-2 min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-1.5 px-2.5 text-[#292929] hover:text-[#C98795] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-[#292929]">
                      {formatPKR(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#292929]/10 bg-[#FAF6F0]/80 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C5855]">
                <span>Subtotal</span>
                <span className="text-[#292929] font-medium">{formatPKR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C5855]">
                <span>Delivery Fee</span>
                <span className="text-[#292929] font-medium text-right">
                  {selectedDelivery.area
                    ? deliveryCalculation.supported
                      ? deliveryFee === 0
                        ? 'Complimentary'
                        : formatPKR(deliveryFee)
                      : 'Area Unsupported'
                    : 'Selected by zone'}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#292929] pt-2 border-t border-[#292929]/10">
                <span>{selectedDelivery.area && deliveryCalculation.supported ? 'Estimated Total' : 'Subtotal (excl. delivery)'}</span>
                <span>{formatPKR(selectedDelivery.area && deliveryCalculation.supported ? cartTotal : cartSubtotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => goTo('/cart')}
                className="py-3 px-4 rounded-full border border-[#292929]/20 text-sm font-medium text-[#292929] hover:bg-[#F4DDE2]/40 transition-colors"
              >
                View Bag
              </button>
              <button
                type="button"
                onClick={() => goTo('/cart?checkout=true')}
                className="py-3 px-4 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors inline-flex items-center justify-center gap-1.5"
              >
                Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
