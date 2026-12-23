/**
 * Editable Business & Localization Configuration for Bloomora (Pakistan)
 * Update these values before going live in production.
 */
const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const STORE_CONFIG = {
  brandName: 'Bloomora',
  brandSubtitle: 'Maison Florale · Pakistan',
  currency: 'PKR',
  announcementText:
    'Online Floral Boutique Across Pakistan · Cash on Delivery Available · Zone-Based Delivery Rates',
  // Clearly marked editable sample contact details (replace with verified business details before launch)
  contact: {
    isSampleConfig: true,
    businessLabel: 'Bloomora Online Floral Boutique (Pakistan)',
    phoneDisplay: env.VITE_STORE_PHONE || '+92 3XX XXXXXXX (Configure in storeConfig.js)',
    phoneHref: env.VITE_STORE_PHONE_HREF || '',
    whatsappHint: 'Format: +92 3XX XXXXXXX',
    email: env.VITE_STORE_EMAIL || 'support@bloomora-sample.example',
    serviceRegion: 'Online Delivery · Configurable Pakistan Service Zones',
    hours: 'Daily · 10:00 AM – 8:00 PM PKT (Editable)',
  },
  emailConfig: {
    serviceId: env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
  freeDeliveryThresholdPKR: 15000,
  demoModeNotice:
    'Demo Mode: Backend & payment gateway are not connected yet. Orders placed here are preview simulations only.',
};
