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
    <footer className="bg-[#5E1B2C] text-[#F9E9DF]">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-3xl font-normal tracking-[0.16em] text-[#F9E9DF]"
            >
              ANIYIZHAI
            </Link>
            <p className="font-heading italic text-base text-[#E4C9BC] leading-[1.25] pb-0.5">
              Elegance Woven in Tradition.
            </p>
            <p className="font-heading text-sm leading-relaxed text-[#E4C9BC] max-w-[260px]">
              Curated salwar materials, handwoven dupattas, traditional sarees,
              and fine dress fabrics delivered across India from Pollachi.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#F9E9DF] hover:text-[#B18A55] transition-colors pt-1"
            >
              <InstagramLogo size={17} weight="light" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          {/* Collections Column */}
          <div>
            <h3 className="text-[10px] font-normal uppercase tracking-[0.22em] text-[#F9E9DF] mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E8D3C8]">
              <li>
                <Link to="/collections/salwar-materials" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Premium Salwar Materials
                </Link>
              </li>
              <li>
                <Link to="/collections/dupattas" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Designer Dupattas
                </Link>
              </li>
              <li>
                <Link to="/collections/sarees" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Traditional Sarees
                </Link>
              </li>
              <li>
                <Link to="/collections/fabrics" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Exclusive Dress Fabrics
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/best-sellers" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-[10px] font-normal uppercase tracking-[0.22em] text-[#F9E9DF] mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E8D3C8]">
              <li>
                <Link to="/about" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/policies/shipping-policy" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/return-policy" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  Return & Exchange Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="text-[10px] font-normal uppercase tracking-[0.22em] text-[#F9E9DF] mb-4">
              Reach Our Studio
            </h3>
            <ul className="space-y-3 text-xs text-[#E8D3C8]">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} weight="light" className="mt-0.5 shrink-0 text-[#B18A55]" />
                <span>Pollachi, Tamil Nadu, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} weight="light" className="shrink-0 text-[#B18A55]" />
                <a href="tel:+919156997070" className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsappLogo size={16} weight="light" className="shrink-0 text-[#B18A55]" />
                <a
                  href={buildWhatsAppLink('Namaste ANIYIZHAI, I have a question regarding your collection.')}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F9E9DF] hover:underline underline-offset-4"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <EnvelopeSimple size={16} weight="light" className="shrink-0 text-[#B18A55]" />
                <a href={`mailto:${STORE_EMAIL}`} className="hover:text-[#F9E9DF] hover:underline underline-offset-4">
                  {STORE_EMAIL}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-[#E0C2B8]">
              <Link to="/policies/cancellation-policy" className="hover:text-[#F9E9DF]">
                Cancellation
              </Link>
              <Link to="/policies/refund-policy" className="hover:text-[#F9E9DF]">
                Refunds
              </Link>
              <Link to="/policies/privacy-policy" className="hover:text-[#F9E9DF]">
                Privacy
              </Link>
              <Link to="/policies/terms-and-conditions" className="hover:text-[#F9E9DF]">
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#A36D72] pt-5 text-[10px] uppercase tracking-[0.14em] text-[#E0C2B8] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} ANIYIZHAI, Pollachi. All rights reserved.</p>
          <p>Direct WhatsApp Ordering | UPI Verified | Pan-India Shipping</p>
        </div>
      </div>
    </footer>
  );
}
