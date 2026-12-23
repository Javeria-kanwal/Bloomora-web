/**
 * EDITABLE DRAFT STORE POLICIES (PAKISTAN E-COMMERCE)
 * Replace draft placeholders with final legal counsel & courier terms before production launch.
 */

export const STORE_POLICIES = [
  {
    slug: 'delivery',
    title: 'Delivery Policy',
    shortTitle: 'Delivery',
    badge: 'Editable Draft Policy',
    lastUpdated: 'Draft · Phase 1 Configuration',
    summary:
      'How Bloomora calculates zone-based PKR delivery rates, handles preferred delivery dates, and dispatches across supported areas in Pakistan.',
    sections: [
      {
        heading: '1. Serviceable Areas & Delivery Zones',
        body: 'Bloomora currently operates through a configurable delivery zone model across Pakistan. Serviceability and delivery charges are determined by Province, City, and Area selection during checkout. Orders for unlisted or unsupported areas cannot be placed until courier coverage is added.',
      },
      {
        heading: '2. Delivery Charges (PKR)',
        body: 'Zone-based delivery charges are displayed transparently in Pakistani Rupees (PKR) before you confirm an order. Orders meeting our configurable threshold (currently PKR 15,000 in supported sample zones) may qualify for complimentary delivery as displayed in the Order Summary.',
      },
      {
        heading: '3. Preferred Delivery Dates & Confirmation',
        body: 'Customers may select a preferred delivery date during checkout. Because fresh botanicals depend on daily stem conditioning and regional courier capacity, your preferred date is a request rather than a guarantee until confirmed by our dispatch team after order review.',
      },
      {
        heading: '4. Recipient Availability & Handling',
        body: 'Please verify the recipient’s mobile number (+92 format) and complete street address. If the recipient is unreachable at the time of delivery, our courier may follow your special delivery instructions or contact the sender to arrange a safe handover.',
      },
    ],
  },
  {
    slug: 'returns',
    title: 'Return & Refund Policy',
    shortTitle: 'Returns & Refunds',
    badge: 'Editable Draft Policy',
    lastUpdated: 'Draft · Phase 1 Configuration',
    summary:
      'Draft guidelines for perishable floral orders, damaged-in-transit reports, and order cancellations.',
    sections: [
      {
        heading: '1. Perishable Nature of Fresh Flowers',
        body: 'Cut flowers, peonies, roses, and live orchids are perishable botanical items. Once an arrangement has been conditioned and dispatched, standard change-of-mind returns do not apply.',
      },
      {
        heading: '2. Damaged or Incorrect Arrangements',
        body: 'If an arrangement arrives visibly damaged or materially different from your order summary, please contact our support team within 24 hours of delivery with your order reference and clear photographs so we can review a replacement or adjustment.',
      },
      {
        heading: '3. Order Cancellations Before Dispatch',
        body: 'Cancellation requests received before floral conditioning or courier handover may be eligible for full cancellation. Custom bridal or bulk floral orders may have a separate cut-off window once stem procurement begins.',
      },
      {
        heading: '4. Cash on Delivery (COD) Adjustments',
        body: 'For eligible refunds on Cash on Delivery orders, approved reimbursements are processed via bank transfer or mobile wallet details confirmed directly with the customer (subject to final backend/payment workflow setup).',
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy',
    badge: 'Editable Draft Policy',
    lastUpdated: 'Draft · Phase 1 Configuration',
    summary:
      'How Bloomora handles customer names, +92 mobile numbers, delivery addresses, gift notes, and local browser storage.',
    sections: [
      {
        heading: '1. Information Collected During Checkout',
        body: 'To prepare and route your floral order, we collect customer and recipient details including full name, Pakistani mobile number (+92), email address, delivery address, postal code, and optional gift messages.',
      },
      {
        heading: '2. Local Storage & Current Demo State',
        body: 'In this Phase 1 storefront, your shopping cart and wishlist selections are stored locally in your browser via localStorage. No live backend database or third-party payment processor is connected yet.',
      },
      {
        heading: '3. How Your Data Will Be Used',
        body: 'Once connected to production services, contact and address information will be used strictly for order confirmation, courier routing, gift card preparation, and customer support.',
      },
      {
        heading: '4. Updates & Data Inquiries',
        body: 'Customers may request updates or removal of stored contact records via our configurable support email listed on the Contact page.',
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    shortTitle: 'Terms',
    badge: 'Editable Draft Policy',
    lastUpdated: 'Draft · Phase 1 Configuration',
    summary:
      'Draft terms governing use of the Bloomora online storefront, PKR pricing, seasonal stem variations, and Cash on Delivery.',
    sections: [
      {
        heading: '1. Storefront & Demo Notice',
        body: 'Bloomora is an online floral boutique storefront designed for customers in Pakistan. During Phase 1 development, checkout submissions generate a demo order preview only and do not constitute a binding dispatch or payment transaction.',
      },
      {
        heading: '2. Pricing & Currency',
        body: 'All product prices and delivery fees are listed in Pakistani Rupees (PKR). Prices and seasonal promotions are subject to change prior to order confirmation.',
      },
      {
        heading: '3. Natural & Seasonal Stem Variations',
        body: 'Fresh flowers are living seasonal products. While our florists honor the color palette, silhouette, and value of every arrangement, minor stem or foliage substitutions of equal or greater aesthetic value may occur based on seasonal availability.',
      },
      {
        heading: '4. Cash on Delivery (COD) Terms',
        body: 'Cash on Delivery orders are payable in PKR upon delivery handover. Refusal of confirmed perishable orders without a valid quality issue may limit future COD eligibility.',
      },
    ],
  },
];

export function getPolicyBySlug(slug) {
  return STORE_POLICIES.find((p) => p.slug === slug) || STORE_POLICIES[0];
}
