import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import CheckoutForm from '../components/CheckoutForm';
import { STORE_CONFIG } from '../config/storeConfig';
import { FREE_DELIVERY_THRESHOLD, formatPKR } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPakistanPhone, validateCheckoutForm } from '../utils/validation';

const INITIAL_CHECKOUT_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  streetAddress: '',
  postalCode: '',
  deliveryInstructions: '',
  recipientName: '',
  preferredDate: '',
  giftMessage: '',
};

export default function CartPage() {
  const {
    cart,
    cartSubtotal,
    deliveryZone,
    setDeliveryZone,
    selectedDelivery,
    deliveryCalculation,
    deliveryFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  const [searchParams] = useSearchParams();
  const [showCheckout, setShowCheckout] = useState(searchParams.get('checkout') === 'true');
  const [orderConfirmed, setOrderConfirmed] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState(INITIAL_CHECKOUT_FORM);
  const [checkoutErrors, setCheckoutErrors] = useState({});

  useEffect(() => {
    if (searchParams.get('checkout') === 'true' && cart.length > 0) {
      setShowCheckout(true);
    }
  }, [searchParams, cart.length]);

  const handleFieldChange = (field, value) => {
    setCheckoutForm((prev) => ({ ...prev, [field]: value }));
    if (checkoutErrors[field]) {
      setCheckoutErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleZoneChange = (nextZone) => {
    setDeliveryZone(nextZone);
    setCheckoutErrors((prev) => ({
      ...prev,
      provinceId: '',
      cityId: '',
      areaId: '',
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const formWithZone = {
      ...checkoutForm,
      provinceId: deliveryZone.provinceId,
      cityId: deliveryZone.cityId,
      areaId: deliveryZone.areaId,
    };
    const errs = validateCheckoutForm(formWithZone, selectedDelivery.area);
    if (Object.keys(errs).length > 0) {
      setCheckoutErrors(errs);
      showToast('Please check the highlighted delivery & contact details.', 'info');
      return;
    }

    const demoOrderRef = `DEMO-BLM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmed({
      orderRef: demoOrderRef,
      paymentMethod: 'Cash on Delivery (COD)',
      customerName: checkoutForm.fullName.trim(),
      recipientName: checkoutForm.recipientName.trim() || checkoutForm.fullName.trim(),
      mobile: formatPakistanPhone(checkoutForm.mobile),
      email: checkoutForm.email.trim(),
      province: selectedDelivery.province?.name,
      city: selectedDelivery.city?.name,
      area: selectedDelivery.area?.name,
      streetAddress: checkoutForm.streetAddress.trim(),
      postalCode: checkoutForm.postalCode.trim(),
      preferredDate: checkoutForm.preferredDate,
      giftMessage: checkoutForm.giftMessage.trim(),
      deliveryInstructions: checkoutForm.deliveryInstructions.trim(),
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee: deliveryFee ?? 0,
      total: cartTotal,
    });
    clearCart();
    setShowCheckout(false);
    setCheckoutForm(INITIAL_CHECKOUT_FORM);
    showToast(`Demo order preview ${demoOrderRef} generated.`);
  };

  if (orderConfirmed) {
    return (
      <div className="bg-[#FFFDF8] min-h-[70vh] py-14 sm:py-20 px-4 flex items-center justify-center">
        <div className="max-w-2xl w-full p-7 sm:p-10 rounded-[2rem] bg-[#FAF6F0] border border-[#292929]/10 space-y-6 shadow-sm">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#A8B5A0]/25 text-[#7B8B72] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4DDE2] text-[#292929] text-xs font-semibold uppercase tracking-wider">
              <Info className="w-3.5 h-3.5 text-[#B06B7A]" /> Demo Order Preview · No Real Order Placed
            </span>
            <p className="text-xs uppercase tracking-[0.22em] text-[#7B8B72] font-semibold">
              Preview Reference · {orderConfirmed.orderRef}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292929]">
              Cash on Delivery Summary
            </h1>
            <p className="text-sm text-[#5C5855] max-w-lg mx-auto">
              {STORE_CONFIG.demoModeNotice}
            </p>
          </div>

          {/* Customer & Delivery Snapshot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#FFFDF8] border border-[#292929]/8 text-xs space-y-1">
            <div className="space-y-1">
              <p className="uppercase tracking-wider text-[#7B8B72] font-semibold">Customer & Payment</p>
              <p className="text-[#292929] font-medium">{orderConfirmed.customerName}</p>
              <p className="text-[#5C5855]">{orderConfirmed.mobile}</p>
              <p className="text-[#5C5855]">{orderConfirmed.email}</p>
              <p className="text-[#B06B7A] font-semibold pt-1 inline-flex items-center gap-1">
                <Banknote className="w-3.5 h-3.5" /> {orderConfirmed.paymentMethod}
              </p>
            </div>

            <div className="space-y-1">
              <p className="uppercase tracking-wider text-[#7B8B72] font-semibold">Delivery Destination</p>
              <p className="text-[#292929] font-medium">
                Recipient: {orderConfirmed.recipientName}
              </p>
              <p className="text-[#5C5855]">
                {orderConfirmed.streetAddress}, {orderConfirmed.postalCode}
              </p>
              <p className="text-[#5C5855]">
                {orderConfirmed.area} · {orderConfirmed.city}, {orderConfirmed.province}
              </p>
              {orderConfirmed.preferredDate && (
                <p className="text-[#5C5855] pt-1">
                  Preferred Date: <strong>{orderConfirmed.preferredDate}</strong> (pending
                  availability confirmation)
                </p>
              )}
            </div>
          </div>

          {/* Itemized Summary */}
          <div className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#292929]/8 space-y-3">
            <p className="text-xs uppercase tracking-wider text-[#7B8B72] font-semibold">
              Order Items
            </p>
            <div className="divide-y divide-[#292929]/8">
              {orderConfirmed.items.map((item) => (
                <div key={item.key} className="py-2.5 flex justify-between text-sm gap-4">
                  <div>
                    <p className="font-medium text-[#292929]">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="text-xs text-[#5C5855]">{item.optionLabel}</p>
                  </div>
                  <span className="font-medium text-[#292929] shrink-0">
                    {formatPKR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#292929]/10 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C5855]">
                <span>Subtotal</span>
                <span>{formatPKR(orderConfirmed.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C5855]">
                <span>Zone Delivery Fee</span>
                <span>
                  {orderConfirmed.deliveryFee === 0
                    ? 'Complimentary'
                    : formatPKR(orderConfirmed.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-base text-[#292929] pt-1">
                <span>Grand Total (COD)</span>
                <span>{formatPKR(orderConfirmed.total)}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="px-7 py-3 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="px-7 py-3 rounded-full border border-[#292929]/20 text-sm font-medium text-[#292929] hover:bg-[#FFFDF8] transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFDF8] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#292929]/10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-1">
              Your Selection · Priced in PKR
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292929]">
              Shopping Cart
            </h1>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5C5855] hover:text-[#292929] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        {/* Empty State */}
        {cart.length === 0 ? (
          <div className="py-20 px-6 rounded-[2rem] bg-[#FAF6F0] border border-[#292929]/8 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F4DDE2]/65 flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-7 h-7 text-[#C98795]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#292929] mb-2">
              Your shopping bag is currently empty
            </h2>
            <p className="text-sm text-[#5C5855] max-w-md mx-auto mb-7">
              Discover freshly curated blush peonies, velvet roses, and artisanal vase arrangements
              priced in PKR.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors"
            >
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Cart Items & Checkout Form */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="p-4 sm:p-5 rounded-3xl bg-[#FAF6F0] border border-[#292929]/8 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <Link to={`/product/${item.slug}`} className="shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-32 object-cover rounded-2xl bg-[#FFFDF8]"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#7B8B72] font-medium">
                      {item.categoryLabel}
                    </p>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-serif text-2xl font-semibold text-[#292929] hover:text-[#C98795] transition-colors block"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#5C5855] mt-1">{item.optionLabel}</p>
                    <p className="text-sm font-medium text-[#292929] mt-2">
                      {formatPKR(item.unitPrice)} each
                    </p>
                  </div>

                  {/* Quantity & Line Total */}
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#292929]/8">
                    <div className="inline-flex items-center border border-[#292929]/15 rounded-full bg-[#FFFDF8]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2 px-3 text-[#292929] hover:text-[#C98795] transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-semibold px-2.5 min-w-[28px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2 px-3 text-[#292929] hover:text-[#C98795] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-base font-semibold text-[#292929]">
                        {formatPKR(item.unitPrice * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="p-2 rounded-full text-[#5C5855] hover:text-[#B06B7A] hover:bg-[#F4DDE2]/45 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {showCheckout && (
                <CheckoutForm
                  form={checkoutForm}
                  errors={checkoutErrors}
                  onFieldChange={handleFieldChange}
                  deliveryZone={deliveryZone}
                  onZoneChange={handleZoneChange}
                  selectedDelivery={selectedDelivery}
                  deliveryCalculation={deliveryCalculation}
                  cartSubtotal={cartSubtotal}
                  cartTotal={cartTotal}
                  onSubmit={handlePlaceOrder}
                  onCancel={() => setShowCheckout(false)}
                />
              )}
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="p-6 sm:p-7 rounded-3xl bg-[#FAF6F0] border border-[#292929]/10 space-y-5 sticky top-28">
                <h2 className="font-serif text-2xl font-semibold text-[#292929]">Order Summary</h2>

                <div className="space-y-3 text-sm border-b border-[#292929]/10 pb-4">
                  <div className="flex justify-between text-[#5C5855]">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#292929]">{formatPKR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#5C5855] gap-3">
                    <span>Zone Delivery</span>
                    <span className="font-medium text-[#292929] text-right">
                      {!selectedDelivery.area
                        ? 'Select zone in checkout'
                        : !deliveryCalculation.supported
                          ? 'Area unsupported'
                          : deliveryFee === 0
                            ? 'Complimentary'
                            : formatPKR(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5C5855]">
                    <span>Payment Method</span>
                    <span className="font-medium text-[#292929]">Cash on Delivery</span>
                  </div>
                  {cartSubtotal < FREE_DELIVERY_THRESHOLD && (
                    <p className="text-xs text-[#7B8B72] flex items-center gap-1.5 pt-1">
                      <Truck className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Add {formatPKR(FREE_DELIVERY_THRESHOLD - cartSubtotal)} more for free
                        delivery in supported sample zones
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-baseline text-lg font-semibold text-[#292929]">
                  <span>
                    {selectedDelivery.area && deliveryCalculation.supported
                      ? 'Grand Total'
                      : 'Estimated Subtotal'}
                  </span>
                  <span>
                    {formatPKR(
                      selectedDelivery.area && deliveryCalculation.supported
                        ? cartTotal
                        : cartSubtotal
                    )}
                  </span>
                </div>

                <div className="space-y-3 pt-1">
                  {!showCheckout && (
                    <button
                      type="button"
                      onClick={() => setShowCheckout(true)}
                      className="w-full py-3.5 px-6 rounded-full bg-[#292929] text-[#FFFDF8] text-sm font-medium hover:bg-[#C98795] transition-colors inline-flex items-center justify-center gap-2 shadow-md"
                    >
                      Proceed to Checkout <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                  <Link
                    to="/shop"
                    className="w-full py-3 px-6 rounded-full border border-[#292929]/20 text-sm font-medium text-[#292929] hover:bg-[#FFFDF8] transition-colors inline-flex items-center justify-center"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
