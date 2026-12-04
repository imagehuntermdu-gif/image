import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Expand, Play } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLIENT_TESTIMONIALS,
  PORTFOLIO_CATEGORIES,
  STUDIO_IMAGES,
  STUDIO_INFO,
  STUDIO_METRICS,
  STUDIO_SERVICES,
  type GalleryPhoto,
} from '../data/studioData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
  onEnquireWithContext: (eventType?: string, tier?: string, price?: string) => void;
}

const FEATURED_PLATES: GalleryPhoto[] = [
  PORTFOLIO_CATEGORIES[0].gallery[0],
  PORTFOLIO_CATEGORIES[1].gallery[0],
  PORTFOLIO_CATEGORIES[2].gallery[0],
  PORTFOLIO_CATEGORIES[3].gallery[0],
  PORTFOLIO_CATEGORIES[4].gallery[0],
  PORTFOLIO_CATEGORIES[5].gallery[0],
];

const MARQUEE_ITEMS = [
  'Luxury Wedding Photography',
  '4K Theatrical Cinema',
  'Engagement Editorials',
  'Valaikaappu & Fine-Art Newborn',
  'Executive Corporate Galas',
  '22K Jewellery & Product Campaigns',
  'Madurai · Across Tamil Nadu',
];

export function HomePage({
  onNavigate,
  onOpenLightbox,
  onEnquireWithContext,
}: HomePageProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  return (
    <div className="bg-[#050505]">
      {/* 1. CINEMATIC FULL-SCREEN HERO */}
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-28">
        {/* Background Luxury Photograph */}
        <div className="absolute inset-0">
          <EditorialImage
            src={STUDIO_IMAGES.wedding}
            alt="Luxury South Indian wedding couple portrait in Madurai heritage courtyard by IMAGE HUNTER'S"
            objectPosition="center 24%"
            priority
            className="h-full w-full"
            imgClassName="animate-cinema-drift"
          />
          {/* Measured dark luxury contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-[#050505]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 via-[#050505]/25 to-transparent"
          />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-12 pt-16 lg:px-12 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.22em] text-[#C9A96E]">
              <span>{STUDIO_INFO.brandName}</span>
              <span aria-hidden="true">·</span>
              <span>Madurai, Tamil Nadu</span>
            </div>

            <h1 className="mt-5 font-display text-5xl font-light leading-[1.03] tracking-tight text-[#F5F4F0] sm:text-7xl lg:text-[5.25rem]">
              Where Sacred Rituals Become Timeless Cinema
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#D8D5CE] sm:text-base">
              An international-caliber wedding photography and cinematography house rooted in
              Madurai—crafting heirloom stills and 4K theatrical films for discerning celebrations
              all across Tamil Nadu.
            </p>

            {/* Primary & Secondary CTAs (Single dominant focal anchor) */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/enquiry')}
                className="inline-flex items-center gap-2.5 bg-[#C9A96E] px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap"
              >
                <span>Book Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/portfolio')}
                className="inline-flex items-center gap-2.5 border border-white/25 bg-[#050505]/45 px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#F5F4F0] backdrop-blur-sm transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] whitespace-nowrap"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Full-width Studio Credentials Strip below Hero */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/[0.12] pt-8 sm:grid-cols-4 lg:mt-20">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-3xl font-light text-[#C9A96E] tabular-nums sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-[#A8A59E]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/[0.06] bg-[#090909] py-4"
      >
        <div className="animate-editorial-marquee items-center gap-8 text-xs tracking-[0.22em] text-[#8E8B84]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#C9A96E]/60">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. ASYMMETRIC STUDIO INTRODUCTION (Editorial Magazine Spread) */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* Overlapping Photography Composition */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative pr-0 sm:pr-14 pb-0 sm:pb-16">
              <div className="aspect-[4/3] w-full overflow-hidden border border-white/[0.08]">
                <EditorialImage
                  src={STUDIO_IMAGES.engagement}
                  alt="Editorial engagement couple walking beneath stone arches"
                  objectPosition="center 32%"
                  className="h-full w-full"
                />
              </div>

              {/* Overlapping secondary monochrome detail frame */}
              <div className="mt-6 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 sm:w-[48%] aspect-[3/4] border border-[#C9A96E]/30 bg-[#050505] p-2 shadow-2xl">
                <EditorialImage
                  src={STUDIO_IMAGES.babyShower}
                  alt="Fine-art South Indian silk portrait in natural window light"
                  objectPosition="54% 25%"
                  treatment="noir-gold"
                  className="h-full w-full"
                />
              </div>
            </div>
          </Reveal>

          {/* Editorial Manifesto */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-8">
            <p className="text-xs tracking-[0.22em] text-[#C9A96E]">The Studio</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.1] text-[#F5F4F0] sm:text-5xl lg:text-6xl">
              Madurai Heritage Meets International Visual Poetry
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#B8B4AC]">
              Founded in the cultural heart of Madurai, {STUDIO_INFO.brandName} approaches every
              celebration with the discipline of an editorial house and the sensitivity of an
              intimate guest. From dawn temple-town muhurthams and Chettinad mansions to Chennai
              black-tie galas and mist-wrapped Kodaikanal engagements, we craft visual heirlooms
              designed to outlive trends.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#8E8B84]">
              Every frame is color-calibrated for true Kanjeevaram silk richness, natural skin
              luminosity, and museum-grade archival printing.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="group inline-flex items-center gap-2.5 border-b border-[#C9A96E] pb-1.5 text-xs font-medium tracking-[0.16em] text-[#F5F4F0] transition-colors hover:text-[#C9A96E]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/film')}
                className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#A8A59E] transition-colors hover:text-[#C9A96E]"
              >
                <Play className="h-3.5 w-3.5 text-[#C9A96E]" />
                <span>Watch Cinema Showcase</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. FEATURED PHOTOGRAPHS & 6 PORTFOLIO COLLECTIONS (Asymmetric Editorial Grid) */}
      <section className="border-t border-white/[0.06] bg-[#090909] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Curated Monographs</p>
              <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
                Six Distinct Worlds of Visual Storytelling
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="group inline-flex items-center gap-2 self-start text-xs font-medium tracking-[0.16em] text-[#C9A96E] transition-colors hover:text-[#DFC798] whitespace-nowrap md:self-auto"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Asymmetric 12-column Luxury Magazine Grid */}
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12">
            {PORTFOLIO_CATEGORIES.map((category, idx) => {
              const spanClasses = [
                'md:col-span-7',
                'md:col-span-5 md:mt-12',
                'md:col-span-5',
                'md:col-span-7 md:-mt-8',
                'md:col-span-7',
                'md:col-span-5 md:mt-8',
              ][idx];

              const aspectClasses = [
                'aspect-[16/10]',
                'aspect-[4/5]',
                'aspect-[4/3]',
                'aspect-[16/10]',
                'aspect-[16/10]',
                'aspect-[4/3]',
              ][idx];

              return (
                <Reveal key={category.slug} delay={idx * 0.05} className={spanClasses}>
                  <article className="group relative flex flex-col">
                    <div
                      data-cursor="expand"
                      className={`relative overflow-hidden border border-white/[0.08] bg-[#111111] ${aspectClasses}`}
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate(`/portfolio/${category.slug}`)}
                        aria-label={`Open ${category.title} collection`}
                        className="block h-full w-full text-left"
                      >
                        <EditorialImage
                          src={category.heroImage}
                          alt={`${category.title} photography by IMAGE HUNTER'S`}
                          objectPosition={category.heroPosition}
                          className="h-full w-full"
                          imgClassName="group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-[#050505]/15 to-transparent transition-opacity duration-300 group-hover:opacity-90"
                        />
                      </button>

                      {/* Lightbox quick inspect icon button */}
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(FEATURED_PLATES, idx)}
                        aria-label={`Inspect ${category.title} featured photograph`}
                        className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-[#050505]/65 text-[#F5F4F0] opacity-90 backdrop-blur-sm transition-all hover:border-[#C9A96E] hover:text-[#C9A96E] sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </button>

                      {/* Bottom Overlay Metadata (Unboxed typography, zero pills) */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-7">
                        <div className="flex items-center gap-2.5 text-xs text-[#C9A96E]">
                          <span className="tabular-nums">{category.number}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#D8D5CE]">{category.locationHighlight.split(' · ')[0]}</span>
                        </div>
                        <div className="mt-1.5 flex items-end justify-between gap-4">
                          <h3 className="font-display text-3xl font-light text-[#F5F4F0] sm:text-4xl">
                            {category.title}
                          </h3>
                          <ArrowUpRight className="h-5 w-5 shrink-0 text-[#C9A96E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A8A59E]">
                      {category.tagline}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SERVICES EDITORIAL INDEX */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Craft &amp; Services</p>
            <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
              End-to-End Editorial Production
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A8A59E]">
              Every commission is executed by our dedicated in-house Madurai photographers, cinema
              directors, and colorists—never outsourced.
            </p>

            {/* Live Preview Plate */}
            <div className="mt-8 overflow-hidden border border-white/[0.08]">
              <div className="aspect-[4/3] w-full">
                <EditorialImage
                  src={STUDIO_SERVICES[activeServiceIdx].image}
                  alt={STUDIO_SERVICES[activeServiceIdx].title}
                  className="h-full w-full"
                />
              </div>
              <div className="bg-[#111111] p-5">
                <p className="text-xs text-[#C9A96E]">
                  {STUDIO_SERVICES[activeServiceIdx].number}.{' '}
                  {STUDIO_SERVICES[activeServiceIdx].subtitle}
                </p>
                <p className="mt-2 text-sm text-[#D8D5CE]">
                  {STUDIO_SERVICES[activeServiceIdx].description}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-6">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {STUDIO_SERVICES.map((service, idx) => {
                const isSelected = idx === activeServiceIdx;
                return (
                  <div
                    key={service.number}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    className="group py-6 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      className="flex w-full items-start justify-between gap-6 text-left"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`tabular-nums text-xs transition-colors ${
                            isSelected ? 'text-[#C9A96E]' : 'text-[#6F6C66]'
                          }`}
                        >
                          {service.number}.
                        </span>
                        <div>
                          <h3
                            className={`font-display text-2xl font-light transition-colors sm:text-3xl ${
                              isSelected
                                ? 'text-[#C9A96E]'
                                : 'text-[#F5F4F0] group-hover:text-[#DFC798]'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#8E8B84]">{service.subtitle}</p>
                        </div>
                      </div>

                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate(`/portfolio/${service.portfolioSlug}`);
                        }}
                        className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#A8A59E] transition-colors hover:text-[#C9A96E] whitespace-nowrap shrink-0"
                      >
                        <span>View Work</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#A8A59E]">
                Explore tailored Basic, Standard &amp; Premium packages for every celebration.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 border border-[#C9A96E]/70 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#C9A96E] transition-colors hover:bg-[#C9A96E] hover:text-[#050505] whitespace-nowrap"
              >
                <span>Services &amp; Luxury Packages</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS */}
      <section className="border-t border-white/[0.06] bg-[#0B0B0B] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Client Reflections</p>
            <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
              Trusted by Families &amp; Brands Across Tamil Nadu
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <blockquote className="flex h-full flex-col justify-between border border-white/[0.07] bg-[#111111]/80 p-8 sm:p-10">
                  <p className="font-display text-xl font-light italic leading-relaxed text-[#F5F4F0]/95 sm:text-2xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <footer className="mt-8 border-t border-white/[0.08] pt-5">
                    <p className="text-sm font-medium text-[#F5F4F0]">{item.author}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#A8A59E]">
                      <span>{item.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C9A96E]">{item.event}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>

          {/* Inline Conversion Strip */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#C9A96E]/25 bg-[#111111] p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#C9A96E]">Private Consultation</p>
              <h3 className="mt-2 font-display text-3xl font-light text-[#F5F4F0]">
                Planning a Wedding or Luxury Event in Tamil Nadu?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onEnquireWithContext('Wedding')}
              className="inline-flex items-center gap-2 bg-[#C9A96E] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap shrink-0"
            >
              <span>Check Date Availability</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
