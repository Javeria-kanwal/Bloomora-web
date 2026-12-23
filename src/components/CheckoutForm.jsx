import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Banknote, Calendar, Gift, Info, MapPin, Truck } from 'lucide-react';
import { DELIVERY_ZONES_META, PROVINCES } from '../config/deliveryZones';
import { formatPKR } from '../data/products';
import { formatPakistanPhone, isValidPakistanPhone } from '../utils/validation';

export default function CheckoutForm({
  form,
  errors,
  onFieldChange,
  deliveryZone,
  onZoneChange,
  selectedDelivery,
  deliveryCalculation,
  cartSubtotal,
  cartTotal,
  onSubmit,
  onCancel,
}) {
  const availableCities = useMemo(() => {
    const prov = PROVINCES.find((p) => p.id === deliveryZone.provinceId);
    return prov ? prov.cities : [];
  }, [deliveryZone.provinceId]);

  const availableAreas = useMemo(() => {
    const city = availableCities.find((c) => c.id === deliveryZone.cityId);
    return city ? city.areas : [];
  }, [availableCities, deliveryZone.cityId]);

  const todayISO = useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const isAreaUnsupported = Boolean(
    selectedDelivery.area && !selectedDelivery.area.supported
  );

  const handleProvinceChange = (provinceId) => {
    const prov = PROVINCES.find((p) => p.id === provinceId);
    const firstCity = prov?.cities?.[0];
    const firstArea = firstCity?.areas?.[0];
    onZoneChange({
      provinceId,
      cityId: firstCity?.id || '',
      areaId: firstArea?.id || '',
    });
  };

  const handleCityChange = (cityId) => {
    const city = availableCities.find((c) => c.id === cityId);
    const firstArea = city?.areas?.[0];
    onZoneChange({
      ...deliveryZone,
      cityId,
      areaId: firstArea?.id || '',
    });
  };

  const handleAreaChange = (areaId) => {
    onZoneChange({
      ...deliveryZone,
      areaId,
    });
  };

  const handleMobileBlur = () => {
    if (isValidPakistanPhone(form.mobile)) {
      onFieldChange('mobile', formatPakistanPhone(form.mobile));
    }
  };

  const inputClass = (fieldError) =>
    `w-full px-4 py-2.5 rounded-2xl bg-[#FAF6F0] border text-sm text-[#292929] focus:outline-none ${
      fieldError
        ? 'border-[#B06B7A] bg-[#F4DDE2]/20'
        : 'border-[#292929]/12 focus:border-[#C98795]'
    }`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mt-6 p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] border border-[#C98795]/40 shadow-sm space-y-7 animate-fade-slide-up"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292929]/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#B06B7A] font-semibold">
            <Info className="w-3.5 h-3.5" /> Phase 1 Demo Checkout · Pakistan
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#292929] mt-0.5">
            Delivery, Gifting & Cash on Delivery
          </h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-medium text-[#5C5855] hover:text-[#292929] underline underline-offset-4"
        >
          Collapse Checkout
        </button>
      </div>

      {/* 1. Customer Information */}
      <fieldset className="space-y-4">
        <legend className="text-xs uppercase tracking-[0.2em] font-semibold text-[#7B8B72]">
          1. Customer Information
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="checkout-fullname"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              Customer Full Name *
            </label>
            <input
              id="checkout-fullname"
              type="text"
              value={form.fullName}
              onChange={(e) => onFieldChange('fullName', e.target.value)}
              placeholder="e.g., Hira Salman"
              className={inputClass(errors.fullName)}
            />
            {errors.fullName && <p className="text-xs text-[#B06B7A] mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label
              htmlFor="checkout-mobile"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              Mobile Number (+92 Format) *
            </label>
            <input
              id="checkout-mobile"
              type="tel"
              value={form.mobile}
              onChange={(e) => onFieldChange('mobile', e.target.value)}
              onBlur={handleMobileBlur}
              placeholder="+92 300 1234567"
              className={inputClass(errors.mobile)}
            />
            {errors.mobile && <p className="text-xs text-[#B06B7A] mt-1">{errors.mobile}</p>}
          </div>
        </div>

        <div>
          <label
            htmlFor="checkout-email"
            className="block text-xs font-medium text-[#292929] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="checkout-email"
            type="email"
            value={form.email}
            onChange={(e) => onFieldChange('email', e.target.value)}
            placeholder="customer@example.com"
            className={inputClass(errors.email)}
          />
          {errors.email && <p className="text-xs text-[#B06B7A] mt-1">{errors.email}</p>}
        </div>
      </fieldset>

      {/* 2. Delivery Zone & Address */}
      <fieldset className="space-y-4 pt-4 border-t border-[#292929]/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className="text-xs uppercase tracking-[0.2em] font-semibold text-[#7B8B72] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> 2. Delivery Zone & Address
          </legend>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF6F0] border border-[#292929]/10 text-[#5C5855]">
            {DELIVERY_ZONES_META.label}
          </span>
        </div>

        <p className="text-xs text-[#5C5855] bg-[#FAF6F0] px-3.5 py-2.5 rounded-2xl border border-[#292929]/8">
          {DELIVERY_ZONES_META.disclaimer}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="checkout-province"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              Province *
            </label>
            <select
              id="checkout-province"
              value={deliveryZone.provinceId}
              onChange={(e) => handleProvinceChange(e.target.value)}
              className={inputClass(errors.provinceId)}
            >
              <option value="">Select Province</option>
              {PROVINCES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.provinceId && (
              <p className="text-xs text-[#B06B7A] mt-1">{errors.provinceId}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-city"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              City / Service Zone *
            </label>
            <select
              id="checkout-city"
              value={deliveryZone.cityId}
              disabled={!deliveryZone.provinceId}
              onChange={(e) => handleCityChange(e.target.value)}
              className={inputClass(errors.cityId)}
            >
              <option value="">Select City / Zone</option>
              {availableCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.cityId && <p className="text-xs text-[#B06B7A] mt-1">{errors.cityId}</p>}
          </div>

          <div>
            <label
              htmlFor="checkout-area"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              Delivery Area *
            </label>
            <select
              id="checkout-area"
              value={deliveryZone.areaId}
              disabled={!deliveryZone.cityId}
              onChange={(e) => handleAreaChange(e.target.value)}
              className={inputClass(errors.areaId || isAreaUnsupported)}
            >
              <option value="">Select Area</option>
              {availableAreas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} {a.supported ? `(${formatPKR(a.fee)})` : '— Unsupported'}
                </option>
              ))}
            </select>
            {errors.areaId && <p className="text-xs text-[#B06B7A] mt-1">{errors.areaId}</p>}
          </div>
        </div>

        {/* Live Zone Fee & Estimated Delivery Feedback */}
        {selectedDelivery.area && (
          <div
            className={`p-4 rounded-2xl border flex items-start gap-3 text-xs ${
              isAreaUnsupported
                ? 'bg-[#F4DDE2]/60 border-[#B06B7A]/50 text-[#292929]'
                : 'bg-[#A8B5A0]/15 border-[#7B8B72]/35 text-[#292929]'
            }`}
          >
            {isAreaUnsupported ? (
              <AlertTriangle className="w-4 h-4 text-[#B06B7A] shrink-0 mt-0.5" />
            ) : (
              <Truck className="w-4 h-4 text-[#7B8B72] shrink-0 mt-0.5" />
            )}
            <div className="space-y-0.5">
              {isAreaUnsupported ? (
                <>
                  <p className="font-semibold text-[#B06B7A]">
                    Unsupported Delivery Area Selected
                  </p>
                  <p className="text-[#5C5855]">
                    {selectedDelivery.area.estimatedInfo}. Please choose a supported sample service
                    area to continue with demo checkout.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-semibold">
                    Zone Delivery Fee:{' '}
                    {deliveryCalculation.fee === 0
                      ? `Complimentary (Base rate ${formatPKR(deliveryCalculation.baseFee)} waived over PKR 15,000)`
                      : formatPKR(deliveryCalculation.fee)}
                  </p>
                  <p className="text-[#5C5855]">{selectedDelivery.area.estimatedInfo}</p>
                </>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="checkout-street"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              Complete Street Address *
            </label>
            <input
              id="checkout-street"
              type="text"
              value={form.streetAddress}
              onChange={(e) => onFieldChange('streetAddress', e.target.value)}
              placeholder="House / Flat #, Street, Block / Sector, Nearest Landmark"
              className={inputClass(errors.streetAddress)}
            />
            {errors.streetAddress && (
              <p className="text-xs text-[#B06B7A] mt-1">{errors.streetAddress}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-postal"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              Postal Code (5 digits) *
            </label>
            <input
              id="checkout-postal"
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={form.postalCode}
              onChange={(e) => onFieldChange('postalCode', e.target.value)}
              placeholder="e.g., 54000"
              className={inputClass(errors.postalCode)}
            />
            {errors.postalCode && (
              <p className="text-xs text-[#B06B7A] mt-1">{errors.postalCode}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="checkout-instructions"
            className="block text-xs font-medium text-[#292929] mb-1.5"
          >
            Delivery Instructions (Optional)
          </label>
          <input
            id="checkout-instructions"
            type="text"
            value={form.deliveryInstructions}
            onChange={(e) => onFieldChange('deliveryInstructions', e.target.value)}
            placeholder="e.g., Call recipient 15 minutes before arrival, leave with reception"
            className={inputClass(false)}
          />
        </div>
      </fieldset>

      {/* 3. Flower Shopping & Gifting Experience */}
      <fieldset className="space-y-4 pt-4 border-t border-[#292929]/10">
        <legend className="text-xs uppercase tracking-[0.2em] font-semibold text-[#7B8B72] flex items-center gap-1.5">
          <Gift className="w-3.5 h-3.5" /> 3. Gifting & Preferred Schedule
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="checkout-recipient"
              className="block text-xs font-medium text-[#292929] mb-1.5"
            >
              Recipient Name (Optional if same as customer)
            </label>
            <input
              id="checkout-recipient"
              type="text"
              value={form.recipientName}
              onChange={(e) => onFieldChange('recipientName', e.target.value)}
              placeholder="Leave blank if delivering to yourself"
              className={inputClass(errors.recipientName)}
            />
            {errors.recipientName && (
              <p className="text-xs text-[#B06B7A] mt-1">{errors.recipientName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="checkout-date"
              className="block text-xs font-medium text-[#292929] mb-1.5 items-center gap-1.5 flex"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C98795]" /> Preferred Delivery Date (Optional)
            </label>
            <input
              id="checkout-date"
              type="date"
              min={todayISO}
              value={form.preferredDate}
              onChange={(e) => onFieldChange('preferredDate', e.target.value)}
              className={inputClass(errors.preferredDate)}
            />
            <p className="text-[11px] text-[#5C5855] mt-1">
              Preferred date only — actual dispatch date is confirmed after stem & courier review.
            </p>
            {errors.preferredDate && (
              <p className="text-xs text-[#B06B7A] mt-1">{errors.preferredDate}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="checkout-gift-message"
            className="block text-xs font-medium text-[#292929] mb-1.5"
          >
            Optional Gift Message (Card Enclosure)
          </label>
          <textarea
            id="checkout-gift-message"
            rows={3}
            maxLength={300}
            value={form.giftMessage}
            onChange={(e) => onFieldChange('giftMessage', e.target.value)}
            placeholder="Write a warm note to accompany your bouquet..."
            className={`${inputClass(false)} resize-none`}
          />
          <p className="text-[11px] text-[#5C5855] mt-1 text-right">
            {form.giftMessage.length}/300 characters
          </p>
        </div>
      </fieldset>

      {/* 4. Payment Method (Cash on Delivery) */}
      <fieldset className="space-y-3 pt-4 border-t border-[#292929]/10">
        <legend className="text-xs uppercase tracking-[0.2em] font-semibold text-[#7B8B72] flex items-center gap-1.5">
          <Banknote className="w-3.5 h-3.5" /> 4. Payment Method
        </legend>

        <div className="p-4 rounded-2xl bg-[#F4DDE2]/35 border border-[#C98795] flex items-start gap-3">
          <input
            id="payment-cod"
            type="radio"
            name="paymentMethod"
            value="COD"
            checked
            readOnly
            className="mt-1 accent-[#C98795]"
          />
          <label htmlFor="payment-cod" className="text-sm text-[#292929] cursor-pointer">
            <span className="font-semibold block">Cash on Delivery (COD)</span>
            <span className="text-xs text-[#5C5855] block mt-0.5">
              Pay {formatPKR(selectedDelivery.area && deliveryCalculation.supported ? cartTotal : cartSubtotal)} in
              Pakistani Rupees upon delivery. Online card & local wallet options will be added in a
              later phase.
            </span>
          </label>
        </div>
      </fieldset>

      {/* Policy & Demo Agreement Notice */}
      <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#292929]/8 text-xs text-[#5C5855] space-y-1.5">
        <p>
          <strong className="text-[#292929]">Demo Order Notice:</strong> No live backend or courier
          API is connected yet. Submitting creates a demo order preview only.
        </p>
        <p>
          Review our draft{' '}
          <Link to="/policies/delivery" className="text-[#B06B7A] underline">
            Delivery Policy
          </Link>
          ,{' '}
          <Link to="/policies/returns" className="text-[#B06B7A] underline">
            Return & Refund Policy
          </Link>
          ,{' '}
          <Link to="/policies/privacy" className="text-[#B06B7A] underline">
            Privacy Policy
          </Link>
          , and{' '}
          <Link to="/policies/terms" className="text-[#B06B7A] underline">
            Terms & Conditions
          </Link>
          .
        </p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isAreaUnsupported}
        className={`w-full py-3.5 px-7 rounded-full text-sm font-medium transition-colors shadow-md ${
          isAreaUnsupported
            ? 'bg-[#292929]/30 text-[#FFFDF8] cursor-not-allowed'
            : 'bg-[#C98795] hover:bg-[#B06B7A] text-[#FFFDF8]'
        }`}
      >
        {isAreaUnsupported
          ? 'Delivery Unavailable in Selected Area'
          : `Place Demo COD Order · ${formatPKR(
              selectedDelivery.area && deliveryCalculation.supported ? cartTotal : cartSubtotal
            )}`}
      </button>
    </form>
  );
}
