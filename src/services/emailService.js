import emailjs from '@emailjs/browser';
import { STORE_CONFIG } from '../config/storeConfig.js';

export function isEmailServiceConfigured() {
  const { serviceId, templateId, publicKey } = STORE_CONFIG.emailConfig;
  return Boolean(serviceId && templateId && publicKey);
}

/**
 * Sends a contact inquiry via EmailJS to the configured store email.
 */
export async function sendContactEmail({ name, phone, email, subject, message }) {
  const { serviceId, templateId, publicKey } = STORE_CONFIG.emailConfig;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      'EmailJS is not configured. Check VITE_EMAILJS_* variables in .env.local.'
    );
  }

  const templateParams = {
    to_email: STORE_CONFIG.contact.email,
    name,
    from_name: name,
    email,
    from_email: email,
    reply_to: email,
    phone,
    subject,
    title: subject,
    message,
  };

  return emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
  });
}
