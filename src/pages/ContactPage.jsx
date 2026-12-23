import { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Info, Mail, MapPin, Phone, Send } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { isEmailServiceConfigured, sendContactEmail } from '../services/emailService';
import { formatPakistanPhone, isValidEmail, isValidPakistanPhone } from '../utils/validation';
import { useStore } from '../context/StoreContext';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const { showToast } = useStore();
  const { contact } = STORE_CONFIG;
  const emailConfigured = isEmailServiceConfigured();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSending, setIsSending] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Pakistani mobile number is required.';
    } else if (!isValidPakistanPhone(form.phone)) {
      nextErrors.phone = 'Enter a valid +92 mobile number (e.g., +92 300 1234567 or 03001234567).';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please specify a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handlePhoneBlur = () => {
    if (isValidPakistanPhone(form.phone)) {
      setForm((prev) => ({ ...prev, phone: formatPakistanPhone(prev.phone) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      showToast('Please check the highlighted fields before sending.', 'info');
      return;
    }

    setErrors({});

    if (!emailConfigured) {
      setSubmitted(true);
      setForm(INITIAL_FORM);
      showToast('Demo inquiry validated! Add VITE_EMAILJS_* keys to send live emails.');
      return;
    }

    setIsSending(true);
    try {
      await sendContactEmail({
        name: form.name.trim(),
        phone: formatPakistanPhone(form.phone),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setSubmitted(true);
      setForm(INITIAL_FORM);
      showToast('Your message has been sent! We will reply shortly.');
    } catch (err) {
      console.error('EmailJS send failed:', err);
      const errMsg =
        err?.text || err?.message || 'Unable to send message right now. Please try again.';
      setSubmitted(false);
      setSubmitError(errMsg);
      showToast(`EmailJS error: ${errMsg}`, 'info');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-[#FFFDF8] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-[#7B8B72] font-medium mb-2">
            Pakistan Customer Care
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#292929]">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#5C5855] mt-3">
            Have a question about delivery zones, seasonal bouquets, or custom gifting? Reach out
            using the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Configurable Contact Information Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 rounded-3xl bg-[#FAF6F0] border border-[#292929]/8 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4DDE2]/65 text-[#B06B7A] text-[11px] font-medium mb-3">
                  <Info className="w-3.5 h-3.5" />
                  <span>Configurable Business Contact</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#292929] mb-1">
                  {contact.businessLabel}
                </h2>
                <p className="text-sm text-[#5C5855]">
                  Update these placeholder values in <code className="text-xs bg-[#FFFDF8] px-1.5 py-0.5 rounded border border-[#292929]/10">src/config/storeConfig.js</code> or environment variables before launch.
                </p>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#F4DDE2]/65 flex items-center justify-center text-[#B06B7A] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-[#292929]">Operating Model</p>
                    <p className="text-[#5C5855]">{contact.serviceRegion}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#A8B5A0]/25 flex items-center justify-center text-[#7B8B72] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-[#292929]">Pakistan Mobile / WhatsApp</p>
                    {contact.phoneHref ? (
                      <a
                        href={contact.phoneHref}
                        className="text-[#5C5855] hover:text-[#C98795] transition-colors"
                      >
                        {contact.phoneDisplay}
                      </a>
                    ) : (
                      <p className="text-[#5C5855]">{contact.phoneDisplay}</p>
                    )}
                    <p className="text-xs text-[#7B8B72] mt-0.5">{contact.whatsappHint}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#F4DDE2]/65 flex items-center justify-center text-[#B06B7A] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-[#292929]">Support Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#5C5855] hover:text-[#C98795] transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#A8B5A0]/25 flex items-center justify-center text-[#7B8B72] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-[#292929]">Support Hours</p>
                    <p className="text-[#5C5855]">{contact.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl bg-[#FFFDF8] border border-[#292929]/10 shadow-sm">
              <h2 className="font-serif text-3xl font-semibold text-[#292929] mb-2">
                Send a Note to Our Team
              </h2>
              <p className="text-sm text-[#5C5855] mb-6">
                Fill out the form below for bouquet questions, delivery zone checks, or custom
                event requests.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-2xl bg-[#A8B5A0]/20 border border-[#7B8B72]/35 flex items-start gap-3 text-sm text-[#292929]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#7B8B72] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      {emailConfigured
                        ? 'Your message has been sent successfully!'
                        : 'Demo inquiry validated & received locally.'}
                    </p>
                    <p className="text-[#5C5855] text-xs mt-0.5">
                      {emailConfigured
                        ? `Thank you for reaching out. Your inquiry has been delivered to ${contact.email}.`
                        : 'Add VITE_EMAILJS_* keys in .env.local to send live emails.'}
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-2xl bg-[#F4DDE2]/55 border border-[#C98795]/40 flex items-start gap-3 text-sm text-[#292929]"
                >
                  <AlertCircle className="w-5 h-5 text-[#B06B7A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Message could not be sent</p>
                    <p className="text-xs text-[#5C5855] mt-0.5">{submitError}</p>
                  </div>
                </div>
              )}

              {Object.values(errors).some(Boolean) && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-2xl bg-[#F4DDE2]/55 border border-[#C98795]/40 flex items-center gap-3 text-sm text-[#292929]"
                >
                  <AlertCircle className="w-5 h-5 text-[#B06B7A] shrink-0" />
                  <span>Please correct the highlighted fields below and try submitting again.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.16em] font-medium text-[#292929] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g., Ayesha Siddiqui"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0] border text-sm text-[#292929] focus:outline-none ${
                        errors.name
                          ? 'border-[#B06B7A] bg-[#F4DDE2]/20'
                          : 'border-[#292929]/12 focus:border-[#C98795]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-[#B06B7A] mt-1.5">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs uppercase tracking-[0.16em] font-medium text-[#292929] mb-2"
                    >
                      Mobile Number (+92)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={handlePhoneBlur}
                      placeholder="+92 300 1234567"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0] border text-sm text-[#292929] focus:outline-none ${
                        errors.phone
                          ? 'border-[#B06B7A] bg-[#F4DDE2]/20'
                          : 'border-[#292929]/12 focus:border-[#C98795]'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-[#B06B7A] mt-1.5">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-[0.16em] font-medium text-[#292929] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="ayesha@example.com"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0] border text-sm text-[#292929] focus:outline-none ${
                        errors.email
                          ? 'border-[#B06B7A] bg-[#F4DDE2]/20'
                          : 'border-[#292929]/12 focus:border-[#C98795]'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-[#B06B7A] mt-1.5">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs uppercase tracking-[0.16em] font-medium text-[#292929] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Delivery Zone / Custom Bouquet Inquiry"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0] border text-sm text-[#292929] focus:outline-none ${
                        errors.subject
                          ? 'border-[#B06B7A] bg-[#F4DDE2]/20'
                          : 'border-[#292929]/12 focus:border-[#C98795]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-xs text-[#B06B7A] mt-1.5">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-[0.16em] font-medium text-[#292929] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share your preferred flower palette, delivery area, or occasion details..."
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FAF6F0] border text-sm text-[#292929] focus:outline-none resize-none ${
                      errors.message
                        ? 'border-[#B06B7A] bg-[#F4DDE2]/20'
                        : 'border-[#292929]/12 focus:border-[#C98795]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-[#B06B7A] mt-1.5">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium transition-colors shadow-md ${
                    isSending
                      ? 'bg-[#292929]/60 text-[#FFFDF8] cursor-wait'
                      : 'bg-[#292929] text-[#FFFDF8] hover:bg-[#C98795]'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  {isSending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
