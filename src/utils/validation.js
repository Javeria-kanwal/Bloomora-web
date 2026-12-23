/**
 * Pakistani Phone, Email, Postal Code, and Address Validation Utilities
 */

export function sanitizePhoneInput(value) {
  return String(value || '').replace(/[\s\-()]/g, '');
}

/**
 * Validates Pakistani mobile numbers in formats:
 * +923001234567, +92 300 1234567, 00923001234567, 923001234567, 03001234567
 */
export function isValidPakistanPhone(value) {
  const cleaned = sanitizePhoneInput(value);
  return /^(\+92|0092|92|0)?3\d{9}$/.test(cleaned);
}

/**
 * Formats a valid Pakistani mobile number into "+92 3XX XXXXXXX"
 */
export function formatPakistanPhone(value) {
  const cleaned = sanitizePhoneInput(value);
  const match = cleaned.match(/^(?:\+92|0092|92|0)?(3\d{9})$/);
  if (!match) return value;
  const digits = match[1]; // e.g., 3001234567
  return `+92 ${digits.slice(0, 3)} ${digits.slice(3)}`;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

/**
 * Standard 5-digit Pakistan postal code (e.g., 54000, 75500, 44000)
 */
export function isValidPakistanPostalCode(value) {
  return /^\d{5}$/.test(String(value || '').trim());
}

export function validateCheckoutForm(form, selectedArea) {
  const errors = {};

  if (!form.fullName?.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the customer’s full name.';
  }

  if (!form.mobile?.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!isValidPakistanPhone(form.mobile)) {
    errors.mobile = 'Enter a valid Pakistani mobile number (e.g. +92 300 1234567 or 03001234567).';
  }

  if (!form.email?.trim()) {
    errors.email = 'Email address is required for order updates.';
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.provinceId) {
    errors.provinceId = 'Please select a province.';
  }

  if (!form.cityId) {
    errors.cityId = 'Please select a delivery city or zone.';
  }

  if (!form.areaId) {
    errors.areaId = 'Please select a delivery area.';
  } else if (!selectedArea || !selectedArea.supported) {
    errors.areaId =
      'Checkout is unavailable for this area because it is outside our current delivery coverage.';
  }

  if (!form.streetAddress?.trim() || form.streetAddress.trim().length < 8) {
    errors.streetAddress = 'Please enter the complete street address (House/Flat, Street, Landmark).';
  }

  if (!form.postalCode?.trim()) {
    errors.postalCode = 'Postal code is required.';
  } else if (!isValidPakistanPostalCode(form.postalCode)) {
    errors.postalCode = 'Enter a valid 5-digit Pakistani postal code (e.g. 54000).';
  }

  if (form.recipientName?.trim() && form.recipientName.trim().length < 2) {
    errors.recipientName = 'Recipient name must be at least 2 characters.';
  }

  if (form.preferredDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${form.preferredDate}T00:00:00`);
    if (Number.isNaN(chosen.getTime()) || chosen < today) {
      errors.preferredDate = 'Preferred delivery date cannot be in the past.';
    }
  }

  return errors;
}
