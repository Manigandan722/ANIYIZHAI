import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E5250]">
            Pollachi, Tamil Nadu
          </p>
          <h1 className="font-display text-4xl font-medium leading-[1.08] text-[#2C1B1A] sm:text-5xl">
            Elegance Woven{' '}
            <span className="italic font-normal leading-[1.12] pb-1 inline-block">
              in Tradition.
            </span>
          </h1>
          <p className="text-base leading-relaxed text-[#442C2B]">
            ANIYIZHAI began in Pollachi with a simple conviction: thoughtful Indian
            textiles should feel personal, breathable, and attainable. Rather than
            mass-produced synthetics, we focus on handloom salwar sets, tissue and
            organza dupattas, Chettinad and Kora sarees, and fine dress fabrics
            priced honestly between ₹500 and ₹2,000.
          </p>
          <p className="text-base leading-relaxed text-[#6E5250]">
            Every piece is curated in small batches, photographed in natural
            daylight so colour and texture remain true, and dispatched directly
            from our studio to homes across India.
          </p>
          <div className="pt-2">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 bg-[#442C2B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F4EFE6] hover:bg-[#2C1B1A]"
            >
              <span>Explore Collections</span>
              <ArrowRight size={15} weight="light" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E0D6]">
            <img
              src="/images/about-atelier.jpg"
              alt="ANIYIZHAI sunlit textile studio in Pollachi"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E8E0D6] pt-12 md:grid-cols-3">
        <div>
          <h2 className="font-heading text-xl text-[#2C1B1A]">Honest Craft</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6E5250]">
            We work closely with regional weavers and textile studios across Tamil
            Nadu, Madhya Pradesh, Gujarat, and Varanasi.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-xl text-[#2C1B1A]">Personal Styling</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6E5250]">
            Prefer a closer look at a border or fabric fall before buying? Our
            WhatsApp desk shares natural-light photos and pairing guidance.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-xl text-[#2C1B1A]">Pan-India Care</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#6E5250]">
            Every parcel is folded in protective packaging and dispatched within 48
            hours with verified courier tracking.
          </p>
        </div>
      </div>
    </div>
  );
}
