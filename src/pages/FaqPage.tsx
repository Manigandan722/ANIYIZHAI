import { useState } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQS } from '../data/policies';
import { buildWhatsAppLink } from '../utils/whatsapp';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'FAQs' }]} />

      <div className="mt-6 border-b border-[#EAD2C1] pb-6">
        <h1 className="font-display text-4xl font-medium text-[#4B3A35] sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-[#765D54]">
          Clear answers about WhatsApp ordering, UPI verification, fabrics, and pan-India shipping.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} data-aos="fade-up" data-aos-delay={idx * 60} className="border border-[#EAD2C1] bg-[#F9EFE7]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#765D54]">
                    {faq.category}
                  </span>
                  <span className="mt-1 block font-heading text-lg text-[#4B3A35]">
                    {faq.question}
                  </span>
                </div>
                <CaretDown
                  size={18}
                  weight="light"
                  className={`shrink-0 text-[#76263A] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#EAD2C1] px-6 py-4 text-sm leading-relaxed text-[#76263A]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 border border-[#DFC3B1] bg-[#EAD2C1]/50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading text-lg text-[#4B3A35]">Still have a question?</h2>
          <p className="text-sm text-[#765D54]">
            Message our Pollachi team directly on WhatsApp for quick help.
          </p>
        </div>
        <a
          href={buildWhatsAppLink('Namaste ANIYIZHAI, I have a question before placing my order.')}
          target="_blank"
          rel="noreferrer"
          className="inline-block bg-[#76263A] px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#F2E0D2]"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
