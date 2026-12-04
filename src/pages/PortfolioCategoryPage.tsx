import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type GalleryPhoto,
  type PortfolioCategory,
} from '../data/studioData';
import { EditorialImage } from '../components/EditorialImage';
import { PackageStudio } from '../components/PackageStudio';
import { Reveal } from '../components/Reveal';

interface PortfolioCategoryPageProps {
  category: PortfolioCategory;
  onNavigate: (path: string) => void;
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
  onEnquireWithContext: (eventType?: string, tier?: string, price?: string) => void;
}

export function PortfolioCategoryPage({
  category,
  onNavigate,
  onOpenLightbox,
  onEnquireWithContext,
}: PortfolioCategoryPageProps) {
  const currentIndex = PORTFOLIO_CATEGORIES.findIndex((c) => c.slug === category.slug);
  const prevCategory =
    PORTFOLIO_CATEGORIES[
      (currentIndex - 1 + PORTFOLIO_CATEGORIES.length) % PORTFOLIO_CATEGORIES.length
    ];
  const nextCategory =
    PORTFOLIO_CATEGORIES[(currentIndex + 1) % PORTFOLIO_CATEGORIES.length];

  return (
    <div className="bg-[#050505]">
      {/* Unique Full-Bleed Category Hero Banner */}
      <section className="relative flex min-h-[72vh] flex-col justify-end overflow-hidden pt-28">
        <div className="absolute inset-0">
          <EditorialImage
            src={category.heroImage}
            alt={`${category.title} photography collection by IMAGE HUNTER'S`}
            objectPosition={category.heroPosition}
            priority
            className="h-full w-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-[#050505]/45"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 lg:px-12 lg:pb-20">
          <button
            type="button"
            onClick={() => onNavigate('/portfolio')}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#D8D5CE] transition-colors hover:text-[#C9A96E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Portfolio Collections</span>
          </button>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] text-[#C9A96E]">
                <span className="tabular-nums">Collection {category.number}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D8D5CE]">{category.locationHighlight}</span>
              </div>
              <h1 className="mt-3 font-display text-5xl font-light leading-[1.04] text-[#F5F4F0] sm:text-7xl">
                {category.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D8D5CE] sm:text-base">
                {category.tagline}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onEnquireWithContext(category.title)}
              className="inline-flex items-center gap-2 self-start bg-[#C9A96E] px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap shrink-0 lg:self-end"
            >
              <span>Enquire for {category.shortTitle}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Narrative Spread */}
      <section className="mx-auto max-w-[1440px] border-b border-white/[0.08] px-6 py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.2em] text-[#C9A96E]">Editorial Approach</p>
            <p className="mt-4 text-base leading-[1.8] text-[#D8D5CE]">
              {category.editorialIntro}
            </p>
            <p className="mt-6 text-xs tracking-wide text-[#8E8B84]">
              {category.deliverableSummary}
            </p>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-12">
            <div className="hairline-gold mb-6 w-24" />
            <blockquote className="font-display text-2xl font-light italic leading-relaxed text-[#F5F4F0] sm:text-3xl">
              &ldquo;{category.directorQuote}&rdquo;
            </blockquote>
            <p className="mt-4 text-xs tracking-[0.16em] text-[#A8A59E]">
              Creative Direction · IMAGE HUNTER&apos;S Madurai
            </p>
          </div>
        </div>
      </section>

      {/* Creative Asymmetric Masonry Gallery */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#C9A96E]">Curated Monograph</p>
            <h2 className="mt-2 font-display text-3xl font-light text-[#F5F4F0] sm:text-5xl">
              {category.title} Gallery
            </h2>
          </div>
          <p className="text-xs text-[#8E8B84] tabular-nums">
            {category.gallery.length} Curated Plates · Click any frame to expand
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          {category.gallery.map((photo, index) => {
            // Dynamic magazine layout rhythm
            const colSpan =
              index === 0
                ? 'md:col-span-8'
                : index === 1
                  ? 'md:col-span-4'
                  : index === 2
                    ? 'md:col-span-5'
                    : index === 3
                      ? 'md:col-span-7'
                      : index === 4
                        ? 'md:col-span-7'
                        : 'md:col-span-5';

            const aspectClass =
              index === 0
                ? 'aspect-[16/10]'
                : index === 1
                  ? 'aspect-[3/4] md:h-full'
                  : photo.aspect === 'square'
                    ? 'aspect-[4/3]'
                    : photo.aspect === 'wide'
                      ? 'aspect-[16/10]'
                      : 'aspect-[4/5]';

            return (
              <Reveal key={photo.id} delay={index * 0.05} className={colSpan}>
                <figure
                  data-cursor="expand"
                  className="group relative flex h-full flex-col overflow-hidden border border-white/[0.08] bg-[#0B0B0B]"
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(category.gallery, index)}
                    className={`relative block w-full overflow-hidden text-left ${aspectClass}`}
                  >
                    <EditorialImage
                      src={photo.image}
                      alt={`${photo.title} — ${photo.subtitle}`}
                      objectPosition={photo.objectPosition}
                      scaleClass={photo.scaleClass}
                      treatment={photo.treatment}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"
                    />
                    <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-[#050505]/65 text-[#F5F4F0] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </button>

                  <figcaption className="flex flex-col gap-2 p-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-light text-[#F5F4F0]">
                        {photo.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#A8A59E]">{photo.story}</p>
                    </div>
                    <div className="shrink-0 text-left text-[11px] text-[#6F6C66] tabular-nums sm:text-right">
                      <p className="text-[#C9A96E]">{photo.location}</p>
                      <p className="mt-0.5">{photo.exif}</p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Category-Specific Luxury Packages OR Bespoke Product Shoot Commission */}
      <section className="border-t border-white/[0.08] bg-[#090909] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {category.packageKey ? (
            <PackageStudio
              lockedCategory={category.packageKey}
              compactHeader
              onSelectPackage={(eventType, tier, price) =>
                onEnquireWithContext(eventType, tier, price)
              }
            />
          ) : (
            <div className="grid grid-cols-1 items-center gap-12 border border-[#C9A96E]/25 bg-[#111111] p-8 sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs tracking-[0.2em] text-[#C9A96E]">Commercial Commissions</p>
                <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
                  Bespoke Campaign &amp; Lookbook Production
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A8A59E]">
                  Product shoot investments are structured per SKU count, macro retouching scope,
                  prop architecture, and commercial usage rights. Share your collection brief for a
                  tailored Madurai studio or on-location production estimate.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#D8D5CE]">
                  <span>22K Temple Jewellery Campaigns</span>
                  <span aria-hidden="true" className="text-[#C9A96E]">·</span>
                  <span>Kanjeevaram Silk Lookbooks</span>
                  <span aria-hidden="true" className="text-[#C9A96E]">·</span>
                  <span>Luxury Packaging &amp; Macro Cinema</span>
                </div>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onEnquireWithContext('Product Shoot', 'Custom Commercial Brief')}
                  className="inline-flex items-center gap-2 bg-[#C9A96E] px-7 py-4 text-xs font-medium tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap"
                >
                  <span>Request Commercial Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Previous / Next Category Editorial Navigator */}
      <section className="border-t border-white/[0.08] bg-[#050505]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <button
            type="button"
            onClick={() => onNavigate(`/portfolio/${prevCategory.slug}`)}
            className="group flex flex-col items-start px-6 py-12 text-left transition-colors hover:bg-[#0B0B0B] lg:px-12"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#8E8B84] group-hover:text-[#C9A96E]">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Collection</span>
            </span>
            <span className="mt-2 font-display text-3xl font-light text-[#F5F4F0] group-hover:text-[#C9A96E]">
              {prevCategory.number}. {prevCategory.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/portfolio/${nextCategory.slug}`)}
            className="group flex flex-col items-end px-6 py-12 text-right transition-colors hover:bg-[#0B0B0B] lg:px-12"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#8E8B84] group-hover:text-[#C9A96E]">
              <span>Next Collection</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-2 font-display text-3xl font-light text-[#F5F4F0] group-hover:text-[#C9A96E]">
              {nextCategory.number}. {nextCategory.title}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
