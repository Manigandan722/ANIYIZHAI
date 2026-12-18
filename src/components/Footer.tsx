import { Link } from 'react-router-dom';
import {
  EnvelopeSimple,
  InstagramLogo,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  STORE_EMAIL,
  WHATSAPP_DISPLAY,
  buildWhatsAppLink,
} from '../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-[#D6CBBF] bg-[#E8E0D6] text-[#442C2B]">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-2xl font-medium tracking-[0.22em] text-[#2C1B1A]"
            >
              ANIYIZHAI
            </Link>
            <p className="font-heading italic text-base text-[#442C2B] leading-[1.2] pb-0.5">
              Elegance Woven in Tradition.
            </p>
            <p className="text-sm leading-relaxed text-[#6E5250] max-w-xs">
              Curated salwar materials, handwoven dupattas, traditional sarees,
              and fine dress fabrics delivered across India from Pollachi.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#2C1B1A] hover:text-[#6E5250] transition-colors pt-1"
            >
              <InstagramLogo size={18} weight="light" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          {/* Collections Column */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#2C1B1A] mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#442C2B]">
              <li>
                <Link to="/collections/salwar-materials" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Premium Salwar Materials
                </Link>
              </li>
              <li>
                <Link to="/collections/dupattas" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Designer Dupattas
                </Link>
              </li>
              <li>
                <Link to="/collections/sarees" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Traditional Sarees
                </Link>
              </li>
              <li>
                <Link to="/collections/fabrics" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Exclusive Dress Fabrics
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/best-sellers" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#2C1B1A] mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#442C2B]">
              <li>
                <Link to="/about" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/policies/shipping-policy" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/return-policy" className="hover:text-[#2C1B1A] hover:underline underline-offset-4">
                  Return & Exchange Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#2C1B1A] mb-4">
              Reach Our Studio
            </h3>
            <ul className="space-y-3 text-sm text-[#442C2B]">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} weight="light" className="mt-0.5 shrink-0 text-[#442C2B]" />
                <span>Pollachi, Tamil Nadu, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={17} weight="light" className="shrink-0 text-[#442C2B]" />
                <a href="tel:+919156997070" className="hover:underline underline-offset-4">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsappLogo size={17} weight="light" className="shrink-0 text-[#442C2B]" />
                <a
                  href={buildWhatsAppLink('Namaste ANIYIZHAI, I have a question regarding your collection.')}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <EnvelopeSimple size={17} weight="light" className="shrink-0 text-[#442C2B]" />
                <a href={`mailto:${STORE_EMAIL}`} className="hover:underline underline-offset-4">
                  {STORE_EMAIL}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#6E5250]">
              <Link to="/policies/cancellation-policy" className="hover:text-[#2C1B1A]">
                Cancellation
              </Link>
              <Link to="/policies/refund-policy" className="hover:text-[#2C1B1A]">
                Refunds
              </Link>
              <Link to="/policies/privacy-policy" className="hover:text-[#2C1B1A]">
                Privacy
              </Link>
              <Link to="/policies/terms-and-conditions" className="hover:text-[#2C1B1A]">
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#D6CBBF] pt-6 text-xs text-[#6E5250] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} ANIYIZHAI, Pollachi. All rights reserved.</p>
          <p>Direct WhatsApp Ordering | UPI Verified | Pan-India Shipping</p>
        </div>
      </div>
    </footer>
  );
}
