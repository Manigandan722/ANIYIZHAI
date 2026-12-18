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
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../utils/whatsapp';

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
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);
  const spotlightSeller = bestSellers[0];
  const gridSellers = bestSellers.slice(1, 5);

  return (
    <div>
      {/* SECTION 2: HERO BANNER */}
      <section className="mx-auto max-w-[1400px] px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-10 lg:pb-16">
        <div className="grid min-h-[76dvh] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-5 space-y-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6E5250]">
              Pollachi Handloom Boutique
            </p>
            <h1 className="font-display text-4xl font-medium leading-[1.06] tracking-tight text-[#2C1B1A] sm:text-5xl xl:text-6xl">
              Tradition, Woven{' '}
              <span className="italic font-normal leading-[1.12] pb-1 inline-block">
                with Grace.
              </span>
            </h1>
            <p className="max-w-[44ch] text-base leading-relaxed text-[#442C2B]/90">
              Discover curated salwar materials, handwoven dupattas, traditional
              sarees, and exquisite dress fabrics crafted across India.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center bg-[#442C2B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4EFE6] transition-all hover:bg-[#2C1B1A] active:scale-[0.98]"
              >
                SHOP COLLECTION
              </Link>
              <Link
                to="/new-arrivals"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#442C2B] border-b border-[#D3B991] pb-1 transition-colors hover:border-[#442C2B] hover:text-[#2C1B1A]"
              >
                <span>New Arrivals</span>
                <ArrowRight size={14} weight="light" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8E0D6] lg:aspect-[16/11]">
              <img
                src="/images/hero-banner.jpg"
                alt="Woman draped in warm ivory and deep burgundy ANIYIZHAI handloom saree"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: SHOP BY COLLECTION */}
      <section className="mx-auto max-w-[1400px] border-t border-[#E8E0D6] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-normal text-[#2C1B1A] sm:text-4xl">
            Shop by Collection
          </h2>
          <Link
            to="/collections"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#442C2B] hover:text-[#2C1B1A]"
          >
            <span>Explore All</span>
            <ArrowRight size={14} weight="light" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <Link to={`/collections/${category.slug}`} className="group block">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#E8E0D6]">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pt-4 flex items-baseline justify-between gap-2 border-b border-[#E8E0D6] pb-3">
                  <div>
                    <h3 className="font-heading text-lg font-medium text-[#2C1B1A]">
                      {category.shortName}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6E5250]">
                      {category.featuredNote}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    weight="light"
                    className="shrink-0 text-[#442C2B] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: NEW ARRIVALS */}
      <section className="mx-auto max-w-[1400px] border-t border-[#E8E0D6] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-normal text-[#2C1B1A] sm:text-4xl">
            New Arrivals
          </h2>
          <Link
            to="/new-arrivals"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#442C2B] border-b border-[#D3B991] pb-0.5 hover:border-[#442C2B]"
          >
            <span>View All</span>
            <ArrowRight size={14} weight="light" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 5: BEST SELLERS (Asymmetric Editorial Spotlight) */}
      <section className="border-t border-[#E8E0D6] bg-[#FAF7F2]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="font-heading text-3xl font-normal text-[#2C1B1A] sm:text-4xl">
              Best Sellers
            </h2>
            <Link
              to="/best-sellers"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#442C2B] border-b border-[#D3B991] pb-0.5 hover:border-[#442C2B]"
            >
              <span>Shop Most Loved</span>
              <ArrowRight size={14} weight="light" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Lead Highlight */}
            {spotlightSeller && (
              <div className="lg:col-span-5">
                <Link
                  to={`/product/${spotlightSeller.slug}`}
                  className="group flex h-full flex-col border border-[#E8E0D6] bg-[#F4EFE6]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#E8E0D6]">
                    <img
                      src={spotlightSeller.images[0]}
                      alt={spotlightSeller.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#6E5250]">
                        {spotlightSeller.fabric}
                      </p>
                      <h3 className="mt-1.5 font-heading text-2xl font-normal text-[#2C1B1A]">
                        {spotlightSeller.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6E5250] line-clamp-2">
                        {spotlightSeller.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E8E0D6] pt-4">
                      <span className="text-base font-semibold text-[#2C1B1A]">
                        {formatINR(spotlightSeller.sellingPrice)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#442C2B]">
                        <span>View Piece</span>
                        <ArrowRight size={14} weight="light" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {/* Right 2x2 Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {gridSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: BRAND STORY */}
      <section className="border-t border-[#D6CBBF] bg-[#E8E0D6]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#D6CBBF]">
                <img
                  src="/images/brand-story.jpg"
                  alt="Artisan hands weaving antique gold zari threads on a traditional wooden loom"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E5250]">
                Our Heritage
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.1] text-[#2C1B1A] sm:text-4xl lg:text-5xl">
                The Beauty of Indian{' '}
                <span className="italic font-normal leading-[1.12] pb-1 inline-block">
                  Craftsmanship.
                </span>
              </h2>
              <p className="max-w-[56ch] text-base leading-relaxed text-[#442C2B]">
                Rooted in Pollachi, Tamil Nadu, ANIYIZHAI brings together timeless
                regional weaves and contemporary minimalism. Every salwar set,
                dupatta, saree, and dress fabric is selected for tactile comfort,
                refined zari detail, and enduring everyday grace.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-[#442C2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#442C2B] transition-colors hover:bg-[#442C2B] hover:text-[#F4EFE6]"
                >
                  <span>Read Our Story</span>
                  <ArrowRight size={15} weight="light" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY SHOP WITH ANIYIZHAI */}
      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-heading text-3xl font-normal text-[#2C1B1A] sm:text-4xl mb-10">
          Why Shop with ANIYIZHAI
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="border-t border-[#D3B991] pt-5">
                <Icon size={22} weight="light" className="text-[#442C2B]" />
                <h3 className="mt-3 font-heading text-lg font-medium text-[#2C1B1A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E5250]">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 8: INSTAGRAM GALLERY */}
      <section className="border-t border-[#E8E0D6] bg-[#FAF7F2]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-3xl font-normal text-[#2C1B1A] sm:text-4xl">
                Worn & Styled
              </h2>
              <p className="mt-2 text-sm text-[#6E5250]">
                Follow daily drape notes and new arrivals on {INSTAGRAM_HANDLE}.
              </p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[#442C2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#442C2B] transition-colors hover:bg-[#442C2B] hover:text-[#F4EFE6]"
            >
              <InstagramLogo size={17} weight="light" />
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
                className="group relative aspect-[3/4] overflow-hidden bg-[#E8E0D6]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
