import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  Cube,
  InstagramLogo,
  Package,
  ShoppingBag,
  Sparkle,
  Tag,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductCard } from '../components/ProductCard';
import { ThreeFabricShowcase } from '../components/ThreeFabricShowcase';
import { ThreeLoomCanvas } from '../components/ThreeLoomCanvas';
import { VintageScrollStory } from '../components/VintageScrollStory';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  buildProductInquiryUrl,
  buildWhatsAppLink,
} from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

const CREST_LETTERS = 'ANIYIZHAI'.split('');
const TAGLINE_WORDS = 'ELEGANCE WOVEN IN TRADITION'.split(' ');
const CLOSING_WORDS_MAIN = 'More than a fabric,'.split(' ');
const CLOSING_WORDS_ITALIC = 'a tradition you carry.'.split(' ');

const STORY_PILLARS = [
  {
    title: 'It begins with beautiful fabrics.',
    copy: "Thoughtfully selected textiles, colours and patterns inspired by India's rich heritage.",
  },
  {
    title: 'Inspired by tradition.',
    copy: 'Every collection brings together the beauty of Indian craftsmanship and contemporary elegance.',
  },
  {
    title: 'Details that matter.',
    copy: 'Beautiful textures, distinctive borders and thoughtfully selected designs make every piece special.',
  },
  {
    title: 'Elegance in every creation.',
    copy: 'From graceful salwar materials to exquisite dupattas and sarees, discover ethnic wear that celebrates individuality.',
  },
];

const HERITAGE_RIBBON = [
  'CHANDERI SILK-COTTON',
  'BANARASI ORGANZA',
  'CHETTINAD HANDLOOM',
  'AJRAKH MODAL SILK',
  'MAHESHWARI ZARI',
  'POLLACHI STUDIO CURATION',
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
  { src: '/images/cat-salwar.jpg', alt: 'Chanderi burgundy salwar set portrait' },
  { src: '/images/prod-dupatta-1.jpg', alt: 'Champagne gold Banarasi organza dupatta' },
  { src: '/images/prod-saree-1.jpg', alt: 'Chettinad cotton-silk saree drape' },
  { src: '/images/prod-fabric-1.jpg', alt: 'Ajrakh handblock modal silk kurta' },
  { src: '/images/about-atelier.jpg', alt: 'ANIYIZHAI Pollachi studio collection' },
];

export function HomePage() {
  const { addToCart, showToast } = useStore();
  const rootRef = useRef<HTMLDivElement>(null);
  const [mailingEmail, setMailingEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featured3DProducts = [
    PRODUCTS.find((p) => p.id === 'sal-001'),
    PRODUCTS.find((p) => p.id === 'dup-001'),
    PRODUCTS.find((p) => p.id === 'sar-001'),
    PRODUCTS.find((p) => p.id === 'fab-001'),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [selected3DIndex, setSelected3DIndex] = useState(0);
  const active3DProduct = featured3DProducts[selected3DIndex] ?? PRODUCTS[0];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Kinetic 3D letterpress crest & word-by-word tagline timeline
      const crestTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      crestTl
        .from('.hero-letter', {
          y: 34,
          rotationX: -32,
          opacity: 0,
          duration: 0.78,
          stagger: 0.048,
          transformOrigin: '50% 100%',
        })
        .from(
          '.hero-divider-line',
          {
            scaleX: 0,
            duration: 0.65,
            ease: 'power2.inOut',
          },
          '-=0.35'
        )
        .from(
          '.hero-divider-diamond',
          {
            scale: 0,
            rotation: -90,
            duration: 0.5,
          },
          '-=0.45'
        )
        .from(
          '.hero-tagline-word',
          {
            y: 12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.09,
          },
          '-=0.35'
        )
        .from(
          '.panorama-artwork',
          {
            clipPath: 'inset(4% 3% 4% 3%)',
            scale: 1.05,
            duration: 1.1,
            ease: 'power2.out',
          },
          '-=0.45'
        )
        .from(
          '.callout-word',
          {
            y: 10,
            opacity: 0,
            duration: 0.42,
            stagger: 0.018,
          },
          '-=0.6'
        )
        .from(
          '.callout-rule',
          {
            scaleX: 0,
            duration: 0.55,
            stagger: 0.1,
          },
          '-=0.55'
        );

      // 2. Hero scroll behavior: crest gentle lift + panorama depth & progress hairline
      gsap.to('.hero-crest-group', {
        y: -26,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-panorama-section',
          start: 'top 80px',
          end: '55% top',
          scrub: true,
        },
      });

      gsap.fromTo(
        '.panorama-artwork',
        { scale: 1, yPercent: 0 },
        {
          scale: 1.06,
          yPercent: -3,
          ease: 'none',
          scrollTrigger: {
            trigger: '.panorama-stage',
            start: 'top 25%',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.hero-scroll-progress',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-panorama-section',
            start: 'top 80px',
            end: 'bottom 45%',
            scrub: true,
          },
        }
      );

      // Differential scroll parallax on desktop story callouts
      gsap.utils.toArray<HTMLElement>('.panorama-callout').forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -18 : -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '.panorama-stage',
            start: 'top 20%',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Scrubbed word-by-word reveal on closing heritage statement
      gsap.fromTo(
        '.closing-word',
        { opacity: 0.2, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.closing-statement',
            start: 'top 86%',
            end: 'top 50%',
            scrub: true,
          },
        }
      );

      // GSAP image clip-path curtain reveals on Collection cards
      gsap.utils.toArray<HTMLElement>('.gsap-curtain-img').forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(8% 0% 8% 0%)', scale: 1.09 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);

  const handleMailingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = mailingEmail.trim();
    if (!cleaned) return;
    try {
      const existing = JSON.parse(
        localStorage.getItem('aniyizhai_subscribers_v1') || '[]'
      ) as string[];
      if (!existing.includes(cleaned)) {
        localStorage.setItem(
          'aniyizhai_subscribers_v1',
          JSON.stringify([...existing, cleaned])
        );
      }
    } catch {
      // Ignore storage errors
    }
    setSubscribed(true);
    setMailingEmail('');
    showToast('Welcome to the ANIYIZHAI launch list');
  };

  return (
    <div ref={rootRef} className="relative bg-[#F2E0D2] text-[#4B3A35]">
      {/* 1. VINTAGE ILLUSTRATED HERITAGE TAPESTRY HERO + THREE.JS ZARI MOTES */}
      <section className="hero-panorama-section vintage-parchment-glow relative overflow-hidden border-b border-[#D5B7A5] bg-[#F2E0D2]">
        <ThreeLoomCanvas className="absolute inset-0 z-0 opacity-90" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-8">
          {/* Top Kinetic Letterpress Brand Crest */}
          <div className="hero-crest-group text-center will-change-transform [perspective:700px]">
            <h1
              aria-label="ANIYIZHAI"
              className="font-display text-3xl font-medium tracking-[0.22em] text-[#76263A] sm:text-5xl lg:text-6xl overflow-hidden"
            >
              {CREST_LETTERS.map((char, idx) => (
                <span key={idx} className="hero-letter inline-block will-change-transform">
                  {char}
                </span>
              ))}
            </h1>
            <div className="mx-auto mt-2 flex max-w-[260px] sm:max-w-xs items-center justify-center gap-3 text-[#B18A55]">
              <span className="hero-divider-line h-px flex-1 origin-right bg-[#B18A55]/75" />
              <span
                aria-hidden="true"
                className="hero-divider-diamond text-[10px] leading-none text-[#76263A] inline-block"
              >
                ◆
              </span>
              <span className="hero-divider-line h-px flex-1 origin-left bg-[#B18A55]/75" />
            </div>
            <p className="mt-2 text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#76263A] sm:text-[11px] sm:tracking-[0.32em]">
              {TAGLINE_WORDS.map((word, idx) => (
                <span key={idx} className="hero-tagline-word inline-block mr-[0.42em]">
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Responsive Panoramic Tapestry + Floating Story Vignettes */}
          <div className="panorama-stage relative mt-5 lg:mt-4">
            <div className="vintage-frame relative mx-auto aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] overflow-hidden bg-[#F2E0D2] p-1">
              <div className="relative h-full w-full overflow-hidden">
                <img
                  src="/images/heritage-panorama.jpg"
                  alt="Hand-drawn heritage panorama depicting cotton blooms, traditional dyeing, handloom weaving, and a South Indian woman draped in an heirloom wine-and-gold saree"
                  className="panorama-artwork block h-full w-full object-cover object-[66%_center] sm:object-center will-change-transform"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F2E0D2] via-[#F2E0D2]/40 to-transparent"
                />

                <div
                  aria-hidden="true"
                  className="hero-scroll-progress absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#76263A]"
                />

                <div className="panorama-callout hidden lg:block absolute top-[6%] left-[2.5%] lg:max-w-[205px] xl:max-w-[245px] bg-[#F2E0D2]/78 px-2.5 py-1.5 backdrop-blur-[1px]">
                  <h2 className="font-heading lg:text-[15px] xl:text-lg font-medium leading-snug text-[#76263A]">
                    {STORY_PILLARS[0].title.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.26em]">
                        {w}
                      </span>
                    ))}
                  </h2>
                  <span className="callout-rule my-1.5 block h-px w-8 origin-left bg-[#B18A55]" />
                  <p className="font-heading lg:text-[11.5px] xl:text-[13px] leading-relaxed text-[#4B3A35]">
                    {STORY_PILLARS[0].copy.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.24em]">
                        {w}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="panorama-callout hidden lg:block absolute top-[6%] left-[42%] lg:max-w-[210px] xl:max-w-[248px] bg-[#F2E0D2]/78 px-2.5 py-1.5 backdrop-blur-[1px]">
                  <h2 className="font-heading lg:text-[15px] xl:text-lg font-medium leading-snug text-[#76263A]">
                    {STORY_PILLARS[1].title.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.26em]">
                        {w}
                      </span>
                    ))}
                  </h2>
                  <span className="callout-rule my-1.5 block h-px w-8 origin-left bg-[#B18A55]" />
                  <p className="font-heading lg:text-[11.5px] xl:text-[13px] leading-relaxed text-[#4B3A35]">
                    {STORY_PILLARS[1].copy.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.24em]">
                        {w}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="panorama-callout hidden lg:block absolute bottom-[10%] left-[22%] lg:max-w-[210px] xl:max-w-[245px] border border-[#DFC3B1]/70 bg-[#F2E0D2]/90 px-3 py-2 backdrop-blur-[2px]">
                  <h2 className="font-heading lg:text-[15px] xl:text-lg font-medium leading-snug text-[#76263A]">
                    {STORY_PILLARS[2].title.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.26em]">
                        {w}
                      </span>
                    ))}
                  </h2>
                  <span className="callout-rule my-1.5 block h-px w-8 origin-left bg-[#B18A55]" />
                  <p className="font-heading lg:text-[11.5px] xl:text-[13px] leading-relaxed text-[#4B3A35]">
                    {STORY_PILLARS[2].copy.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.24em]">
                        {w}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="panorama-callout hidden lg:block absolute bottom-[10%] left-[47%] lg:max-w-[215px] xl:max-w-[250px] border border-[#DFC3B1]/70 bg-[#F2E0D2]/92 px-3 py-2 backdrop-blur-[2px]">
                  <h2 className="font-heading lg:text-[15px] xl:text-lg font-medium leading-snug text-[#76263A]">
                    {STORY_PILLARS[3].title.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.26em]">
                        {w}
                      </span>
                    ))}
                  </h2>
                  <span className="callout-rule my-1.5 block h-px w-8 origin-left bg-[#B18A55]" />
                  <p className="font-heading lg:text-[11.5px] xl:text-[13px] leading-relaxed text-[#4B3A35]">
                    {STORY_PILLARS[3].copy.split(' ').map((w, i) => (
                      <span key={i} className="callout-word inline-block mr-[0.24em]">
                        {w}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Responsive Story Pillars (AOS staggered) */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
            {STORY_PILLARS.map((item, idx) => (
              <div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="vintage-frame bg-[#F9EFE7]/95 p-5"
              >
                <h2 className="font-heading text-lg font-medium text-[#76263A]">
                  {item.title}
                </h2>
                <span className="my-2 block h-px w-8 bg-[#B18A55]" />
                <p className="font-heading text-sm leading-relaxed text-[#4B3A35]">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Heritage Statement & BE THE FIRST TO DISCOVER */}
          <div className="closing-statement mx-auto max-w-3xl pt-9 pb-6 text-center">
            <h2 className="font-display text-3xl font-medium leading-tight text-[#76263A] sm:text-5xl">
              {CLOSING_WORDS_MAIN.map((word, idx) => (
                <span key={idx} className="closing-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
              <span className="italic font-normal leading-[1.12] pb-1 inline-block">
                {CLOSING_WORDS_ITALIC.map((word, idx) => (
                  <span key={idx} className="closing-word inline-block mr-[0.24em]">
                    {word}
                  </span>
                ))}
              </span>
            </h2>

            <div className="mx-auto my-4 flex max-w-sm items-center justify-center gap-3 text-[#B18A55]">
              <span className="h-px flex-1 bg-[#B18A55]/70" />
              <span aria-hidden="true" className="text-[10px] text-[#76263A]">
                ◆
              </span>
              <span className="h-px flex-1 bg-[#B18A55]/70" />
            </div>

            <p
              data-aos="fade-up"
              className="mx-auto max-w-[58ch] font-heading text-base leading-relaxed text-[#4B3A35] sm:text-lg"
            >
              At ANIYIZHAI, we celebrate the beauty of Indian textiles through
              thoughtfully curated collections for the modern woman.
            </p>

            {/* BE THE FIRST TO DISCOVER Mailing List Ribbon */}
            <div data-aos="zoom-in-up" data-aos-delay="100" className="mt-8">
              <div className="mx-auto flex max-w-md items-center justify-center gap-3">
                <span className="hidden h-px flex-1 bg-[#B18A55] sm:block" />
                <span className="text-[10px] text-[#76263A]">◆</span>
                <span className="bg-[#E5C1B4]/80 px-5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#76263A]">
                  BE THE FIRST TO DISCOVER
                </span>
                <span className="text-[10px] text-[#76263A]">◆</span>
                <span className="hidden h-px flex-1 bg-[#B18A55] sm:block" />
              </div>

              <p className="mx-auto mt-3.5 max-w-md font-heading text-sm text-[#765D54]">
                Join our mailing list for new collections, exclusive launches and
                stories from ANIYIZHAI.
              </p>

              <form
                onSubmit={handleMailingSubmit}
                className="mx-auto mt-5 flex max-w-md items-stretch border border-[#DFC3B1] bg-[#F9EFE7] shadow-xs"
              >
                <label htmlFor="discover-email" className="sr-only">
                  Enter your email address
                </label>
                <input
                  id="discover-email"
                  type="email"
                  required
                  value={mailingEmail}
                  onChange={(e) => setMailingEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-[#4B3A35] placeholder:text-[#765D54]/75 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Join ANIYIZHAI mailing list"
                  className="flex w-12 items-center justify-center bg-[#76263A] text-[#F9EFE7] transition-colors hover:bg-[#5E1B2C]"
                >
                  <ArrowRight size={17} weight="light" />
                </button>
              </form>

              {subscribed && (
                <p className="mt-2.5 text-xs font-semibold text-[#76263A]">
                  Thank you for joining. You will hear from us before our next weave release.
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2 bg-[#76263A] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F9EFE7] transition-colors hover:bg-[#5E1B2C]"
                >
                  <span>SHOP COLLECTION</span>
                  <ArrowRight size={14} weight="light" />
                </Link>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#76263A] bg-[#F9EFE7] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#76263A] transition-colors hover:bg-[#EAD2C1]"
                >
                  <InstagramLogo size={15} weight="light" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VINTAGE HERITAGE TEXTILE RIBBON */}
      <div className="overflow-hidden border-b border-[#D5B7A5] bg-[#EAD2C1]/70 py-3.5 text-[#76263A]">
        <div className="animate-marquee-slow items-center text-[10px] font-semibold uppercase tracking-[0.26em]">
          {[...HERITAGE_RIBBON, ...HERITAGE_RIBBON].map((label, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 px-6 whitespace-nowrap">
              <span>{label}</span>
              <span aria-hidden="true" className="text-[8px] text-[#B18A55]">
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. SHOP BY COLLECTION (AOS + GSAP Image Curtain Reveals) */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div data-aos="fade-up" className="mb-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#76263A]">
            Curated Categories
          </p>
          <h2 className="mt-2 font-heading text-3xl font-normal text-[#76263A] sm:text-4xl">
            Shop by Collection
          </h2>
          <div className="mx-auto mt-3 flex max-w-[180px] items-center justify-center gap-2 text-[#B18A55]">
            <span className="h-px flex-1 bg-[#B18A55]/70" />
            <span aria-hidden="true" className="text-[9px] text-[#76263A]">◆</span>
            <span className="h-px flex-1 bg-[#B18A55]/70" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, idx) => (
            <div key={category.slug} data-aos="fade-up" data-aos-delay={idx * 90}>
              <Link
                to={`/collections/${category.slug}`}
                className="vintage-frame group block bg-[#F9EFE7] p-2.5 transition-colors hover:border-[#76263A]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAD2C1]">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="gsap-curtain-img vintage-photo h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#3A1C1B]/82 via-[#3A1C1B]/18 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#F9EFE7]">
                    <h3 className="font-heading text-2xl font-normal leading-tight">
                      {category.shortName}
                    </h3>
                    <span className="mt-1.5 block text-[9px] uppercase tracking-[0.18em] text-[#F2E0D2]">
                      {category.featuredNote}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL HERITAGE STATEMENT */}
      <section className="border-t border-[#DFC3B1] bg-[#F4E4D8]/70 px-4 py-12 text-center sm:px-6 lg:py-14">
        <div data-aos="fade-up" className="mx-auto max-w-4xl space-y-3">
          <p className="font-display text-3xl font-normal leading-snug text-[#76263A] sm:text-5xl">
            Woven for Timeless Grace &amp;{' '}
            <span className="italic">Everyday Rituals.</span>
          </p>
          <div className="mx-auto flex max-w-[180px] items-center justify-center gap-3 text-[#B18A55]">
            <span className="h-px flex-1 bg-[#B18A55]/70" />
            <span aria-hidden="true" className="text-[9px] text-[#76263A]">◆</span>
            <span className="h-px flex-1 bg-[#B18A55]/70" />
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE THREE.JS 3D SILK & ZARI DRAPE SHOWCASE */}
      <section className="border-t border-[#DFC3B1] bg-[#F9EFE7]">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div data-aos="fade-right" className="lg:col-span-5">
              <ThreeFabricShowcase
                imageSrc={active3DProduct.images[0]}
                title={active3DProduct.name}
                subtitle="Interactive 3D Silk Drape"
              />
            </div>

            <div data-aos="fade-left" className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#76263A]">
                <Cube size={15} weight="light" />
                <span>3D Textile Atelier</span>
              </div>

              <h2 className="font-display text-3xl font-medium leading-tight text-[#76263A] sm:text-5xl">
                Feel the Drape Before{' '}
                <span className="italic font-normal leading-[1.12] pb-1 inline-block">
                  You Wear It.
                </span>
              </h2>

              <p className="max-w-[54ch] font-heading text-base leading-relaxed text-[#4B3A35]">
                Drag or move across our live 3D silk drape canvas to inspect how
                zari borders, weaves, and colours catch warm golden-hour light.
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {featured3DProducts.map((item, idx) => {
                  const active = idx === selected3DIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelected3DIndex(idx)}
                      className={`border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#76263A] bg-[#F2E0D2] shadow-xs'
                          : 'border-[#DFC3B1] bg-[#F9EFE7] hover:border-[#B18A55]'
                      }`}
                    >
                      <p className="text-[10px] uppercase tracking-[0.15em] text-[#765D54]">
                        {item.fabric}
                      </p>
                      <p className="mt-1 font-heading text-base text-[#76263A]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#4B3A35]">
                        {formatINR(item.sellingPrice)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => addToCart(active3DProduct.id, 1, true)}
                  className="inline-flex items-center gap-2 bg-[#76263A] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F9EFE7] transition-colors hover:bg-[#5E1B2C]"
                >
                  <ShoppingBag size={16} weight="light" />
                  <span>Add to Bag</span>
                </button>
                <a
                  href={buildProductInquiryUrl(active3DProduct, 1)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#76263A] bg-[#F2E0D2] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#76263A] transition-colors hover:bg-[#EAD2C1]"
                >
                  <WhatsappLogo size={16} weight="light" />
                  <span>Order via WhatsApp</span>
                </a>
                <Link
                  to={`/product/${active3DProduct.slug}`}
                  className="border-b border-[#B18A55] pb-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#76263A] hover:border-[#76263A]"
                >
                  Full Specifications
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GSAP SCROLLTRIGGER PINNED STORYTELLING BAND */}
      <VintageScrollStory />

      {/* 5. NEW ARRIVALS */}
      <section className="border-t border-b border-[#DFC3B1] bg-[#F9EFE7]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div data-aos="fade-up" className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-heading text-3xl font-normal text-[#76263A] sm:text-4xl">
              New Arrivals
            </h2>
            <Link
              to="/new-arrivals"
              className="mt-3 inline-block border-b border-[#B18A55] pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#76263A] hover:border-[#76263A]"
            >
              View All New Arrivals
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product, idx) => (
              <div key={product.id} data-aos="zoom-in-up" data-aos-delay={idx * 90}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BEST SELLERS ARCHIVE */}
      <section className="bg-[#F4E4D8]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div data-aos="fade-up" className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-heading text-3xl font-normal text-[#76263A] sm:text-4xl">
              Most Loved Weaves
            </h2>
            <Link
              to="/best-sellers"
              className="mt-3 inline-block border-b border-[#B18A55] pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#76263A] hover:border-[#76263A]"
            >
              Explore Best Sellers
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((product, idx) => (
              <div key={product.id} data-aos="fade-up" data-aos-delay={(idx % 3) * 90}>
                <Link
                  to={`/product/${product.slug}`}
                  className="vintage-frame group flex items-center gap-4 bg-[#F9EFE7] p-3 transition-colors hover:border-[#76263A]"
                >
                  <div className="h-32 w-24 shrink-0 overflow-hidden border border-[#DFC3B1] bg-[#EAD2C1]">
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
                    <h3 className="font-heading text-lg leading-snug text-[#76263A] group-hover:underline">
                      {product.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#4B3A35]">
                      {formatINR(product.sellingPrice)}
                    </p>
                    <span className="inline-block pt-1 text-[9px] uppercase tracking-[0.16em] text-[#76263A] border-b border-[#B18A55]">
                      View Piece
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY SHOP WITH ANIYIZHAI */}
      <section className="border-t border-[#DFC3B1] bg-[#F2E0D2]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
          <h2
            data-aos="fade-up"
            className="mb-10 text-center font-heading text-3xl font-normal text-[#76263A]"
          >
            Why Shop with ANIYIZHAI
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-aos="flip-up"
                  data-aos-delay={idx * 80}
                  className="border-t border-[#B18A55] pt-5 text-center sm:text-left"
                >
                  <Icon size={21} weight="light" className="mx-auto sm:mx-0 text-[#76263A]" />
                  <h3 className="mt-3 font-heading text-lg font-normal text-[#76263A]">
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

      {/* 8. INSTAGRAM JOURNAL + WHATSAPP CONCIERGE */}
      <section className="border-t border-[#DFC3B1] bg-[#EBD2C1]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div data-aos="fade-up" className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-normal text-[#76263A] sm:text-4xl">
              Worn & Styled
            </h2>
            <p className="mt-2 font-heading text-base text-[#765D54]">
              Explore daily drapes on {INSTAGRAM_HANDLE}
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 border border-[#76263A] bg-[#F9EFE7]/60 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#76263A] transition-colors hover:bg-[#76263A] hover:text-[#F9EFE7]"
            >
              <InstagramLogo size={15} weight="light" />
              <span>Follow {INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {IG_GALLERY.map((item, idx) => (
              <a
                key={item.src + idx}
                data-aos="zoom-in"
                data-aos-delay={idx * 70}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`View on Instagram: ${item.alt}`}
                className="vintage-frame group relative aspect-[3/4] overflow-hidden bg-[#F9EFE7] p-1.5"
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

          <div data-aos="fade-up" className="mt-12 text-center">
            <a
              href={buildWhatsAppLink(
                'Namaste ANIYIZHAI, I would love styling suggestions from your latest weaves.'
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#76263A] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F9EFE7] transition-colors hover:bg-[#5E1B2C]"
            >
              <WhatsappLogo size={17} weight="light" />
              <span>Message Our Pollachi Studio on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
