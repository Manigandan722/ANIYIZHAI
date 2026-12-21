import { useState } from 'react';
import {
  EnvelopeSimple,
  InstagramLogo,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  STORE_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppLink,
} from '../utils/whatsapp';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Product & Fabric Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before sending.');
      return;
    }
    setError('');
    const formatted = [
      `CONTACT INQUIRY | ANIYIZHAI`,
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Topic: ${subject}`,
      ``,
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    window.open(buildWhatsAppLink(formatted), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <div className="mt-6 border-b border-[#EAD2C1] pb-6">
        <h1 className="font-display text-4xl font-medium text-[#4B3A35] sm:text-5xl">
          Contact ANIYIZHAI
        </h1>
        <p className="mt-2 max-w-[58ch] text-sm text-[#765D54]">
          Reach our Pollachi studio directly on WhatsApp, phone, or email for fabric queries, bulk festive orders, or shipping support.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div data-aos="fade-right" className="space-y-6 lg:col-span-5">
          <div className="vintage-frame bg-[#F9EFE7] p-6 space-y-5">
            <h2 className="font-heading text-xl text-[#4B3A35]">Studio Details</h2>

            <div className="flex items-start gap-3 text-sm text-[#76263A]">
              <MapPin size={19} weight="light" className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#4B3A35]">Location</p>
                <p className="text-[#765D54]">Pollachi, Tamil Nadu, India</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#76263A]">
              <WhatsappLogo size={19} weight="light" className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#4B3A35]">WhatsApp Orders & Styling</p>
                <a
                  href={buildWhatsAppLink('Namaste ANIYIZHAI, I would like to connect with your team.')}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#765D54] hover:text-[#4B3A35] underline underline-offset-2"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#76263A]">
              <Phone size={19} weight="light" className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#4B3A35]">Phone Support</p>
                <a href="tel:+919156997070" className="text-[#765D54] hover:text-[#4B3A35]">
                  {PHONE_DISPLAY}
                </a>
                <p className="text-xs text-[#765D54] mt-0.5">Mon to Sat, 10:00 AM to 6:30 PM IST</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#76263A]">
              <EnvelopeSimple size={19} weight="light" className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#4B3A35]">Email</p>
                <a href={`mailto:${STORE_EMAIL}`} className="text-[#765D54] hover:text-[#4B3A35]">
                  {STORE_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#76263A]">
              <InstagramLogo size={19} weight="light" className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#4B3A35]">Instagram</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#765D54] hover:text-[#4B3A35] underline underline-offset-2"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div data-aos="fade-left" className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="vintage-frame bg-[#F9EFE7] p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-heading text-2xl text-[#4B3A35]">
              Send an Inquiry via WhatsApp
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35]">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="border border-[#DFC3B1] bg-[#F2E0D2] px-4 py-3 text-sm text-[#4B3A35] placeholder:text-[#765D54]/70 focus:border-[#76263A] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35]">
                  Phone Number (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="border border-[#DFC3B1] bg-[#F2E0D2] px-4 py-3 text-sm text-[#4B3A35] placeholder:text-[#765D54]/70 focus:border-[#76263A] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-topic" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35]">
                Topic
              </label>
              <select
                id="contact-topic"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="border border-[#DFC3B1] bg-[#F2E0D2] px-4 py-3 text-sm text-[#4B3A35] focus:border-[#76263A] focus:outline-none"
              >
                <option value="Product & Fabric Inquiry">Product & Fabric Inquiry</option>
                <option value="Existing Order / Tracking">Existing Order / Tracking</option>
                <option value="Festive or Bulk Gifting">Festive or Bulk Gifting</option>
                <option value="Return / Exchange Support">Return / Exchange Support</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-msg" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35]">
                Message *
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the product name, SKU, or question you need help with"
                className="border border-[#DFC3B1] bg-[#F2E0D2] px-4 py-3 text-sm text-[#4B3A35] placeholder:text-[#765D54]/70 focus:border-[#76263A] focus:outline-none"
              />
            </div>

            {error && <p className="text-xs text-[#8C3B38]">{error}</p>}

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#76263A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F2E0D2] hover:bg-[#4B3A35]"
            >
              <WhatsappLogo size={18} weight="light" />
              <span>Send Message on WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
