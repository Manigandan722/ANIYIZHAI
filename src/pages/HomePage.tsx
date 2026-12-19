import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  InstagramLogo,
  Package,
  Sparkle,
  Tag,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, buildWhatsAppLink } from '../utils/whatsapp';

const HERO_SLIDES = [
  {
    image: '/images/hero-banner.jpg',
    alt: 'Woman draped in warm ivory and burgundy handloom saree',
    position: 'object-top',
  },
  {
    image: '/images/about-atelier.jpg',
    alt: 'Sunlit ANIYIZHAI handloom studio interior in Pollachi',
    position: 'object-[center_22%]',
  },
];

const WHY_PILLARS = [
  {
    icon: Sparkle,
    title: 'Carefully Curated',
    detail: 'Small-batch weaves selected directly from regional handloom clusters.',
  },
  {
    icon: CheckCircle,
    title: 'Quality First',
    detail: 'Natural cottons, silk blends, and breathable drapes inspected by hand.',
  },
  {
    icon: Tag,
    title: 'Accessible Luxury',
    detail: 'Honest boutique pricing between ₹500 and ₹2,000 across all collections.',
  },
  {
    icon: Package,
    title: 'Pan-India Delivery',
    detail: 'Dispatched from Pollachi within 48 hours with free shipping from ₹1,499.',
  },
  {
    icon: WhatsappLogo,
    title: 'WhatsApp Support',
    detail: 'Direct styling guidance, weave close-ups, and instant order confirmation.',
  },
];

const IG_GALLERY = [
  { src: '/images/hero-banner.jpg', alt: 'Ivory and burgundy handloom saree styling' },
  { src: '/images/cat-salwar.jpg', alt: 'Chanderi burgundy salwar set flat-lay' },
  { src: '/images/prod-dupatta-1.jpg', alt: 'Champagne gold Banarasi organza dupatta' },
  { src: '/images/prod-saree-1.jpg', alt: 'Chettinad cotton-silk saree drape' },
  { src: '/images/prod-fabric-1.jpg', alt: 'Ajrakh handblock modal silk fabric' },
  { src: '/images/about-atelier.jpg', alt: 'ANIYIZHAI Pollachi studio shelf' },
];

export function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [conciergeNote, setConciergeNote] = useState('');

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = conciergeNote.trim()
      ? `Namaste ANIYIZHAI, I am looking for: ${conciergeNote.trim()}`
      : 'Namaste ANIYIZHAI, I would like styling recommendations from your latest weaves.';
    window.open(buildWhatsAppLink(text), '_blank', 'noopener,noreferrer');
    setConciergeNote('');
  };

  return (
    <div className="bg-[#F7E2D5] text-[#422B26]">
      {/* 1. VINTAGE FULL-BLEED EDITORIAL HERO BANNER */}
      <section className="relative h-[clamp(380px,54vw,590px)] w-full overflow-hidden bg-[#F3D9CB]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === heroIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className={`vintage-photo h-full w-full object-cover ${slide.position}`}
            />
          </div>
        ))}

        {/* Warm vintage wine vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#3A1C1B]/80 via-[#3A1C1B]/28 to-transparent"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-xl space-y-3"
          >
            <h1 className="font-display text-4xl font-normal leading-[1.05] text-[#FBECE3] sm:text-5xl lg:text-6xl">
              Tradition, Woven{' '}
              <span className="italic leading-[1.12] pb-1 inline-block">
                with Grace.
              </span>
            </h1>
            <p className="max-w-[44ch] font-heading text-sm leading-relaxed text-[#F5DFD3] sm:text-base">
              Handcrafted salwar materials, designer dupattas, traditional sarees,
              and fine dress fabrics curated across India.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center border border-[#FBECE3]/40 bg-[#7A1F32] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FBECE3] transition-colors hover:bg-[#641829] active:scale-[0.98]"
              >
                SHOP COLLECTION
              </Link>
              <Link
                to="/new-arrivals"
                className="inline-flex items-center gap-1.5 border-b border-[#B18A55] pb-1 text-[11px] uppercase tracking-[0.16em] text-[#FBECE3] hover:text-[#F0D5C7]"
              >
                <span>New Arrivals</span>
                <ArrowRight size={13} weight="light" />
              </Link>
            </div>
          </motion.div>

          {/* Subtle slide switcher */}
          <div className="absolute right-6 bottom-6 flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.image}
                type="button"
                aria-label={`Show banner slide ${idx + 1}`}
                onClick={() => setHeroIndex(idx)}
                className={`h-2 transition-all ${
                  idx === heroIndex ? 'w-6 bg-[#FBECE3]' : 'w-2 bg-[#FBECE3]/45'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. VINTAGE CENTERED BRAND INTRO STATEMENT */}
      <section className="mx-auto max-w-4xl px-5 py-14 text-center sm:py-16">
        <p className="text-[10px] uppercase tracking-[0.26em] text-[#7A1F32]">
          Elegance Woven in Tradition
        </p>
        <h2 className="mt-4 font-display text-3xl font-normal leading-tight text-[#7A1F32] sm:text-5xl">
          Heirloom Weaves for Everyday Grace
        </h2>
        <p className="mx-auto mt-4 max-w-[660px] font-heading text-base leading-[1.75] text-[#765D54] sm:text-[17px]">
          Every ANIYIZHAI textile carries the quiet warmth of South Indian craft,
          paired with breathable natural fibres and honest pricing from ₹500 to ₹2,000.
        </p>
      </section>

      {/* 3. SHOP BY COLLECTION (Vintage Gradient Overlay Cards) */}
      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-9 text-center">
          <h2 className="font-heading text-3xl font-normal text-[#7A1F32] sm:text-4xl">
            Shop by Collection
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <Link
                to={`/collections/${category.slug}`}
                className="group relative flex aspect-[4/5] w-full items-end overflow-hidden border border-[#D9B8A8] bg-[#F3D9CB]"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="vintage-photo absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#3A1C1B]/85 via-[#3A1C1B]/20 to-transparent"
                />
                <div className="relative z-10 w-full p-5 text-[#FBECE3]">
                  <h3 className="font-heading text-2xl font-normal leading-tight text-[#FBECE3]">
                    {category.shortName}
                  </h3>
                  <span className="mt-1.5 block text-[9px] uppercase tracking-[0.18em] text-[#F5DFD3]">
                    {category.featuredNote}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. NEW ARRIVALS (Soft Vintage Paper Band) */}
      <section className="border-t border-b border-[#DFBFAE] bg-[#FBECE3]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-heading text-3xl font-normal text-[#7A1F32] sm:text-4xl">
              New Arrivals
            </h2>
            <Link
              to="/new-arrivals"
              className="mt-3 inline-block border-b border-[#B18A55] pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A1F32] hover:border-[#7A1F32]"
            >
              View All New Arrivals
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. STORIES FROM THE WEAVE / BRAND STORY */}
      <section className="bg-[#F5DFD3]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="border border-[#D9B8A8] bg-[#FBECE3] p-3">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3D9CB]">
                  <img
                    src="/images/brand-story.jpg"
                    alt="Artisan hands weaving antique gold zari threads on a wooden pit loom"
                    loading="lazy"
                    className="vintage-photo h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 text-center lg:text-left space-y-5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#7A1F32]">
                Stories from the Loom
              </p>
              <h2 className="font-display text-3xl font-normal leading-[1.1] text-[#7A1F32] sm:text-5xl">
                The Beauty of Indian{' '}
                <span className="italic leading-[1.12] pb-1 inline-block">
                  Craftsmanship.
                </span>
              </h2>
              <p className="font-heading text-base leading-[1.8] text-[#765D54] max-w-[54ch] mx-auto lg:mx-0">
                Rooted in Pollachi, Tamil Nadu, ANIYIZHAI partners with regional
                weavers across South and Central India to bring soulful textures,
                delicate zari borders, and comfortable everyday drapes to your wardrobe.
              </p>
              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-block border-b border-[#B18A55] py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A1F32] transition-colors hover:border-[#7A1F32]"
                >
                  Read Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BEST SELLERS CURATED ARCHIVE */}
      <section className="border-t border-[#DFBFAE] bg-[#FBECE3]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-heading text-3xl font-normal text-[#7A1F32] sm:text-4xl">
              Most Loved Weaves
            </h2>
            <Link
              to="/best-sellers"
              className="mt-3 inline-block border-b border-[#B18A55] pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A1F32] hover:border-[#7A1F32]"
            >
              Explore Best Sellers
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                className="group flex items-center gap-4 border border-[#D9B8A8] bg-[#F7E2D5] p-3 transition-colors hover:border-[#7A1F32]"
              >
                <div className="h-32 w-24 shrink-0 overflow-hidden border border-[#DFBFAE] bg-[#F3D9CB]">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    loading="lazy"
                    className="vintage-photo h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="text-[9.5px] uppercase tracking-[0.16em] text-[#765D54]">
                    {product.fabric}
                  </p>
                  <h3 className="font-heading text-lg leading-snug text-[#7A1F32] group-hover:underline">
                    {product.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#422B26]">
                    {formatINR(product.sellingPrice)}
                  </p>
                  <span className="inline-block pt-1 text-[9px] uppercase tracking-[0.16em] text-[#7A1F32] border-b border-[#B18A55]">
                    View Piece
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY SHOP WITH ANIYIZHAI */}
      <section className="border-t border-[#DFBFAE] bg-[#F7E2D5]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center font-heading text-3xl font-normal text-[#7A1F32]">
            Why Shop with ANIYIZHAI
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="border-t border-[#B18A55] pt-5 text-center sm:text-left">
                  <Icon size={21} weight="light" className="mx-auto sm:mx-0 text-[#7A1F32]" />
                  <h3 className="mt-3 font-heading text-lg font-normal text-[#7A1F32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#765D54]">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM JOURNAL + WHATSAPP CONCIERGE STRIP */}
      <section className="border-t border-[#DFBFAE] bg-[#F0D5C7]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-normal text-[#7A1F32] sm:text-4xl">
              Worn & Styled
            </h2>
            <p className="mt-2 font-heading text-base text-[#765D54]">
              Explore daily drapes on {INSTAGRAM_HANDLE}
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 border border-[#7A1F32] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A1F32] transition-colors hover:bg-[#7A1F32] hover:text-[#FBECE3]"
            >
              <InstagramLogo size={15} weight="light" />
              <span>Follow {INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {IG_GALLERY.map((item, idx) => (
              <a
                key={item.src + idx}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`View on Instagram: ${item.alt}`}
                className="group relative aspect-[3/4] overflow-hidden border border-[#D9B8A8] bg-[#FBECE3] p-1.5"
              >
                <div className="h-full w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="vintage-photo h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Direct WhatsApp Concierge Input */}
          <div className="mt-14 mx-auto max-w-xl text-center">
            <h3 className="font-display text-3xl font-normal text-[#7A1F32]">
              Personal Styling Desk
            </h3>
            <p className="mt-2 font-heading text-sm text-[#765D54]">
              Looking for a specific colour, fabric length, or festive drape? Message our Pollachi studio directly.
            </p>
            <form
              onSubmit={handleConciergeSubmit}
              className="mt-6 flex items-center border-b border-[#7A1F32]"
            >
              <label htmlFor="whatsapp-concierge-input" className="sr-only">
                Ask for styling or fabric recommendation
              </label>
              <input
                id="whatsapp-concierge-input"
                type="text"
                value={conciergeNote}
                onChange={(e) => setConciergeNote(e.target.value)}
                placeholder="e.g. Burgundy Chanderi salwar under ₹1,900..."
                className="flex-1 bg-transparent py-3 px-2 text-sm text-[#422B26] placeholder:text-[#765D54] focus:outline-none"
              />
              <button
                type="submit"
                className="px-3 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A1F32] hover:text-[#422B26]"
              >
                Send on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
