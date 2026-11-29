import { useState, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import emailjs from '@emailjs/browser';
import SocialLinks from './SocialLinks';

const serviceOptions = [
  'Statutory/Internal Audit',
  'Investigation & Due Diligence Review',
  'Management/Financial Advisory & ERP Implementation',
  'Business Planning, Re-structuring & IT Audit',
  'Valuation & Investor Liaison',
  'Tax Planning',
  'Project, Donor Audits',
  'Feasibility Review & Research',
  'Public Financial Management',
];

export default function ContactUs() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Website Inquiry (${formData.service || 'General'}) — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nCompany: ${formData.company || 'Not specified'}\nEmail: ${formData.email}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
    );
    return `mailto:infocapna@gmail.com?subject=${subject}&body=${body}`;
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Optional: if you configure EmailJS keys, EmailJS will be used automatically.
    const SERVICE_ID = 'YOUR_SERVICE_ID';
    const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
    const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
    const hasEmailJsKeys =
      SERVICE_ID !== 'YOUR_SERVICE_ID' &&
      TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
      PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';

    try {
      if (hasEmailJsKeys) {
        await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
          publicKey: PUBLIC_KEY,
        });
      } else {
        const res = await fetch('https://formsubmit.co/ajax/infocapna@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            company: formData.company || 'Not specified',
            email: formData.email,
            service: formData.service,
            message: formData.message,
            _replyto: formData.email,
            _subject: `Website Inquiry (${formData.service}) — ${formData.name}`,
            _template: 'table',
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Automatic delivery unavailable');
        }
      }

      setSubmitted(true);
    } catch (err) {
      console.error('FAILED...', err);
      const reason = err?.message ? ` (${err.message})` : '';
      setError(
        `Could not send automatically${reason}. Click below to send directly to infocapna@gmail.com with your message pre-filled.`
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setFormData({ name: '', company: '', email: '', service: '', message: '' });
    setSubmitted(false);
    setError('');
  }

  return (
    <section className="w-full py-space-xl lg:py-24" id="contact-us">
      <Helmet>
        <title>Contact Us | Prashidhda &amp; Associates Chartered Accountants, Kathmandu</title>
        <meta
          name="description"
          content="Contact Prashidhda & Associates in Kathmandu, Nepal for audit advisory, tax consultation, and financial planning. Reach us by phone (+977-01-5354068), email (info@capna.com.np), or our online inquiry form."
        />
        <link rel="canonical" href="https://www.capna.com.np/contact" />
        <meta
          property="og:title"
          content="Contact Us | Prashidhda & Associates Chartered Accountants, Kathmandu"
        />
        <meta
          property="og:description"
          content="Contact Prashidhda & Associates in Kathmandu, Nepal for audit advisory, tax consultation, and financial planning. Reach us by phone (+977-01-5354068), email (info@capna.com.np), or our online inquiry form."
        />
        <meta property="og:url" content="https://www.capna.com.np/contact" />
      </Helmet>
      <div className="w-full max-w-[1380px] mx-auto px-margin-sm md:px-margin lg:px-margin-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-start">

          {/* ── Left: Info ─────────────────────────────────── */}
          <div className="flex flex-col gap-space-md">
            <span className="self-start px-space-md py-1 rounded-full glass-panel text-secondary font-label-md text-label-md font-medium">
              Get in touch
            </span>

            <h2 className="font-headline-xl text-[32px] lg:text-[40px] text-primary font-bold tracking-tight leading-snug">
              Let's Discuss Your Financial Goals
            </h2>

            <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
              Whether you need audit advisory, tax consultation, or strategic financial planning —
              our team is ready to help. Fill out the form and we'll get back to you within
              24 hours.
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-space-sm mt-space-md">
              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px] text-secondary">mail</span>
                </div>
                <div>
                  <div className="font-label-md text-label-md text-on-surface-variant">Email</div>
                  <a
                    href="mailto:infocapna@gmail.com"
                    className="font-title-md text-title-md text-primary font-semibold hover:text-secondary hover:underline transition-colors"
                  >
                    info@capna.com.np
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px] text-secondary">call</span>
                </div>
                <div>
                  <div className="font-label-md text-label-md text-on-surface-variant">Phone</div>
                  <span className="font-title-md text-title-md text-primary font-semibold">+977-01-5354068</span>
                </div>
              </div>

              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px] text-secondary">location_on</span>
                </div>
                <div>
                  <div className="font-label-md text-label-md text-on-surface-variant">Office</div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Arthabrikshya+Management+Nepal+Pvt.+Ltd.,Kathmandu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-title-md text-title-md text-primary font-semibold hover:text-secondary hover:underline inline-flex items-center gap-1 transition-colors"
                    title="View on Google Maps"
                  >
                    <span>Kathmandu, Nepal</span>
                    <span className="material-symbols-outlined text-[16px] text-outline">open_in_new</span>
                  </a>
                </div>
              </div>

              <div className="pt-space-xs">
                <div className="font-label-md text-label-md text-on-surface-variant mb-2">
                  Connect with us
                </div>
                <SocialLinks variant="light" showLabels />
              </div>

              {/* Embedded Google Map */}
              <div className="mt-space-sm p-2 rounded-2xl glass-panel overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7065.49322844453!2d85.29933939757309!3d27.694225321449295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb192ed11e2ea3%3A0x8a81678f89c9e148!2sArthabrikshya%20Management%20Nepal%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1795933701302!5m2!1sen!2snp"
                  title="Prashidhda & Associates Office Location"
                  className="w-full h-[260px] rounded-xl border-0 block"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>

          {/* ── Right: Form ────────────────────────────────── */}
          <div className="rounded-2xl glass-panel-strong p-space-xl">
            {submitted ? (
              /* Success state */
              <div className="flex flex-col items-center justify-center py-12 text-center gap-space-md">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[36px] text-primary">check_circle</span>
                </div>
                <h3 className="font-headline-lg text-[24px] text-primary font-semibold">
                  Thank you!
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                  Your message has been received. Our team will review your inquiry and get back to you shortly.
                </p>
                <button
                  className="mt-space-sm inline-flex items-center gap-space-xs px-space-lg py-3 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary cursor-pointer"
                  onClick={handleReset}
                  type="button"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              /* Form */
              <form ref={formRef} className="flex flex-col gap-space-md" onSubmit={handleSubmit}>
                <input type="hidden" name="to_email" value="infocapna@gmail.com" />
                <h3 className="font-headline-sm text-headline-sm text-primary font-semibold">
                  Send Us a Message
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-on-surface-variant font-semibold" htmlFor="contact-name">
                    Full Name <span className="text-error">*</span>
                  </label>
                  <input
                    className="px-space-md py-3 rounded-lg border border-outline-variant/50 bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    id="contact-name"
                    name="name"
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    type="text"
                    value={formData.name}
                  />
                </div>

                {/* Company */}
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-on-surface-variant font-semibold" htmlFor="contact-company">
                    Company / Organization
                  </label>
                  <input
                    className="px-space-md py-3 rounded-lg border border-outline-variant/50 bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    id="contact-company"
                    name="company"
                    onChange={handleChange}
                    placeholder="Your company name"
                    type="text"
                    value={formData.company}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-on-surface-variant font-semibold" htmlFor="contact-email">
                    Email Address <span className="text-error">*</span>
                  </label>
                  <input
                    className="px-space-md py-3 rounded-lg border border-outline-variant/50 bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    id="contact-email"
                    name="email"
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    type="email"
                    value={formData.email}
                  />
                </div>

                {/* Service select */}
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-on-surface-variant font-semibold" htmlFor="contact-service">
                    Service You're Interested In <span className="text-error">*</span>
                  </label>
                  <select
                    className="px-space-md py-3 rounded-lg border border-outline-variant/50 bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all appearance-none cursor-pointer"
                    id="contact-service"
                    name="service"
                    onChange={handleChange}
                    required
                    value={formData.service}
                  >
                    <option disabled value="">Select a service...</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-on-surface-variant font-semibold" htmlFor="contact-message">
                    Message <span className="text-error">*</span>
                  </label>
                  <textarea
                    className="px-space-md py-3 rounded-lg border border-outline-variant/50 bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-y min-h-[120px]"
                    id="contact-message"
                    name="message"
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    required
                    rows={5}
                    value={formData.message}
                  />
                </div>

                {/* Error Message + Direct Email Fallback */}
                {error && (
                  <div className="p-3.5 rounded-xl bg-error/10 text-error font-body-sm text-sm border border-error/20 flex flex-col gap-2.5">
                    <span>{error}</span>
                    <a
                      href={buildMailtoHref()}
                      className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-on-primary font-title-md text-xs font-semibold hover:bg-primary-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">mail</span>
                      <span>Send via Email App (infocapna@gmail.com)</span>
                    </a>
                  </div>
                )}

                {/* Submit */}
                <button
                  className="self-start inline-flex items-center gap-space-xs px-space-xl py-3.5 rounded-xl bg-secondary-container text-on-primary font-title-md text-title-md btn-3d-primary hover:bg-secondary cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!isSubmitting && <span className="material-symbols-outlined text-[20px]">send</span>}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
