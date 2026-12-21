import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    title: 'It begins with beautiful fabrics.',
    copy: "Thoughtfully selected textiles, colours and patterns inspired by India's rich heritage.",
    image: '/images/cat-fabric.jpg',
    alt: 'Model wearing indigo and madder Ajrakh block-printed kurta beside textile bolts',
    link: '/collections/fabrics',
    cta: 'Explore Dress Fabrics',
  },
  {
    title: 'Inspired by tradition.',
    copy: 'Every collection brings together the beauty of Indian craftsmanship and contemporary elegance.',
    image: '/images/brand-story.jpg',
    alt: 'Master weaver working antique gold zari threads on a wooden pit loom',
    link: '/about',
    cta: 'Read Our Story',
  },
  {
    title: 'Details that matter.',
    copy: 'Beautiful textures, distinctive borders and thoughtfully selected designs make every piece special.',
    image: '/images/cat-dupatta.jpg',
    alt: 'Model draping a sheer champagne-ivory Banarasi organza dupatta',
    link: '/collections/dupattas',
    cta: 'Explore Dupattas',
  },
  {
    title: 'Elegance in every creation.',
    copy: 'From graceful salwar materials to exquisite dupattas and sarees, discover ethnic wear that celebrates individuality.',
    image: '/images/cat-saree.jpg',
    alt: 'South Indian model in deep maroon Kanjeevaram cotton-silk saree with gold zari pallu',
    link: '/collections/sarees',
    cta: 'Explore Sarees',
  },
];

const PINNED_LEAD_WORDS = 'At ANIYIZHAI, we celebrate the beauty of Indian textiles through thoughtfully curated collections for the modern woman.'.split(' ');

/**
 * GSAP ScrollTrigger split-pinned storytelling band:
 * Left editorial narrative stays pinned with scrubbed word reveals while
 * 4 vintage heirloom chapters animate with image curtain reveals on the right.
 */
export function VintageScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      // Scrub lead narrative words as user travels through the storytelling band
      gsap.fromTo(
        '.story-lead-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: '70% bottom',
            scrub: true,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>('.story-chapter-card', section);
      cards.forEach((card, idx) => {
        const img = card.querySelector('.story-chapter-img');
        const words = card.querySelectorAll('.story-chapter-word');
        const rule = card.querySelector('.story-chapter-rule');

        gsap.fromTo(
          card,
          { scale: 0.93, opacity: 0.5 },
          {
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              end: 'top 42%',
              scrub: 0.65,
              onEnter: () => setActiveChapter(idx),
              onEnterBack: () => setActiveChapter(idx),
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { clipPath: 'inset(7% 0% 7% 0%)', scale: 1.08 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                end: 'top 36%',
                scrub: 0.8,
              },
            }
          );
        }

        if (words.length > 0) {
          gsap.fromTo(
            words,
            { y: 12, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.04,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 74%',
                once: true,
              },
            }
          );
        }

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 74%',
                once: true,
              },
            }
          );
        }
      });
    });

    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.story-chapter-card', section);
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 26, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
              onEnter: () => setActiveChapter(idx),
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="vintage-parchment-glow relative border-t border-[#DFC3B1] bg-[#F4E4D8]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Narrative Column (CSS sticky prevents GSAP pin scroll hitching) */}
          <div ref={pinRef} className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 lg:py-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#76263A]">
              Stories from the Weave
            </p>
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-[#76263A] sm:text-5xl">
              More than a fabric,{' '}
              <span className="italic font-normal leading-[1.12] pb-1 inline-block">
                a tradition you carry.
              </span>
            </h2>
            <p className="max-w-[44ch] font-heading text-base leading-relaxed text-[#4B3A35]">
              {PINNED_LEAD_WORDS.map((word, idx) => (
                <span key={idx} className="story-lead-word inline-block mr-[0.27em]">
                  {word}
                </span>
              ))}
            </p>

            {/* Chapter Progress Indicator */}
            <div className="space-y-3 border-t border-[#DFC3B1] pt-6">
              {CHAPTERS.map((ch, idx) => (
                <div
                  key={ch.title}
                  className={`flex items-center gap-3 text-xs transition-all duration-300 ${
                    activeChapter === idx
                      ? 'translate-x-1.5 font-semibold text-[#76263A]'
                      : 'text-[#765D54]/75'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`text-[9px] transition-transform duration-300 ${
                      activeChapter === idx ? 'scale-125 rotate-45 text-[#76263A]' : 'text-[#B18A55]'
                    }`}
                  >
                    ◆
                  </span>
                  <span className="font-heading text-sm">{ch.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Scrolling Story Chapters */}
          <div className="lg:col-span-7 space-y-12">
            {CHAPTERS.map((chapter) => (
              <article
                key={chapter.title}
                className="story-chapter-card vintage-frame bg-[#F9EFE7] p-4 sm:p-6"
              >
                <div className="aspect-[16/11] w-full overflow-hidden bg-[#EAD2C1]">
                  <img
                    src={chapter.image}
                    alt={chapter.alt}
                    loading="lazy"
                    className="story-chapter-img vintage-photo h-full w-full object-cover object-top will-change-transform"
                  />
                </div>
                <div className="pt-5 space-y-3">
                  <h3 className="font-heading text-2xl font-normal text-[#76263A]">
                    {chapter.title.split(' ').map((word, idx) => (
                      <span key={idx} className="story-chapter-word inline-block mr-[0.26em]">
                        {word}
                      </span>
                    ))}
                  </h3>
                  <span className="story-chapter-rule block h-px w-12 origin-left bg-[#B18A55]" />
                  <p className="font-heading text-base leading-relaxed text-[#4B3A35]">
                    {chapter.copy}
                  </p>
                  <Link
                    to={chapter.link}
                    className="inline-flex items-center gap-2 border-b border-[#B18A55] pb-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#76263A] hover:border-[#76263A]"
                  >
                    <span>{chapter.cta}</span>
                    <ArrowRight size={13} weight="light" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
