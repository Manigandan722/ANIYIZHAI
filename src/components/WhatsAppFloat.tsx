import { WhatsappLogo } from '@phosphor-icons/react';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink('Namaste ANIYIZHAI, I would like assistance choosing an outfit.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Order or chat with ANIYIZHAI on WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#76263A] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F9EFE7] shadow-[0_4px_18px_rgba(61,23,28,0.28)] transition-transform hover:bg-[#5E1B2C] hover:-translate-y-0.5 active:scale-95"
    >
      <WhatsappLogo size={17} weight="light" />
      <span className="hidden sm:inline">WhatsApp Studio</span>
    </a>
  );
}
