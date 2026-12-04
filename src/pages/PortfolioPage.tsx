import { useMemo, useState } from 'react';
import { ArrowUpRight, Expand } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type GalleryPhoto,
  type PortfolioSlug,
} from '../data/studioData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function PortfolioPage({ onNavigate, onOpenLightbox }: PortfolioPageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | PortfolioSlug>('all');

  const allPhotos = useMemo(() => {
    return PORTFOLIO_CATEGORIES.flatMap((cat) => cat.gallery);
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'all') return allPhotos;
    return allPhotos.filter((photo) => photo.category === activeFilter);
  }, [allPhotos, activeFilter]);

  return (
    <div className="bg-[#050505] pt-28 pb-24 lg:pt-36">
      {/* Page Header */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Selected Works</p>
          <h1 className="mt-4 font-display text-5xl font-light leading-[1.06] text-[#F5F4F0] sm:text-6xl lg:text-7xl">
            The Portfolio Archive
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A8A59E] sm:text-base">
            Six dedicated photography disciplines crafted in our signature dark-editorial language.
            Enter any collection for its complete curated gallery, story notes, and investment tiers.
          </p>
        </div>

        {/* Six Individual Category Entry Chapters */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CATEGORIES.map((category, idx) => (
            <Reveal key={category.slug} delay={idx * 0.05}>
              <article className="group flex h-full flex-col border border-white/[0.08] bg-[#0B0B0B] gold-glow-hover">
                <button
                  type="button"
                  onClick={() => onNavigate(`/portfolio/${category.slug}`)}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left"
                >
                  <EditorialImage
                    src={category.heroImage}
                    alt={`${category.title} portfolio category`}
                    objectPosition={category.heroPosition}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-baseline justify-between">
                    <span className="tabular-nums text-xs tracking-[0.18em] text-[#C9A96E]">
                      {category.number}
                    </span>
                    <span className="tabular-nums text-xs text-[#D8D5CE]">
                      {category.gallery.length} Plates
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h2 className="font-display text-3xl font-light text-[#F5F4F0] transition-colors group-hover:text-[#C9A96E]">
                      {category.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8A59E]">
                      {category.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="truncate pr-3 text-xs text-[#8E8B84]">
                      {category.locationHighlight.split(' · ')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/portfolio/${category.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#C9A96E] transition-colors hover:text-[#DFC798] whitespace-nowrap shrink-0"
                    >
                      <span>Open Collection</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Masonry Index Across All Collections */}
      <section className="mx-auto mt-28 max-w-[1440px] border-t border-white/[0.08] px-6 pt-20 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Interactive Gallery</p>
            <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
              Curated Contact Sheet
            </h2>
          </div>

          {/* Interactive Filter Controls (Functional buttons, clean rectangular states) */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-2 text-xs tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-[#C9A96E] text-[#050505] font-medium'
                  : 'bg-[#111111] text-[#A8A59E] hover:text-[#F5F4F0]'
              }`}
            >
              All ({allPhotos.length})
            </button>
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.slug}
                onClick={() => setActiveFilter(cat.slug)}
                className={`px-3.5 py-2 text-xs tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === cat.slug
                    ? 'bg-[#C9A96E] text-[#050505] font-medium'
                    : 'bg-[#111111] text-[#A8A59E] hover:text-[#F5F4F0]'
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* True Responsive Masonry Columns */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => {
            const aspectClass =
              photo.aspect === 'tall'
                ? 'aspect-[3/4]'
                : photo.aspect === 'portrait'
                  ? 'aspect-[4/5]'
                  : photo.aspect === 'square'
                    ? 'aspect-square'
                    : 'aspect-[16/10]';

            return (
              <figure
                key={photo.id}
                data-cursor="expand"
                className="group relative break-inside-avoid overflow-hidden border border-white/[0.07] bg-[#111111]"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(filteredPhotos, index)}
                  className={`relative block w-full overflow-hidden text-left ${aspectClass}`}
                >
                  <EditorialImage
                    src={photo.image}
                    alt={`${photo.title} — ${photo.subtitle}`}
                    objectPosition={photo.objectPosition}
                    scaleClass={photo.scaleClass}
                    treatment={photo.treatment}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-[#050505]/60 text-[#F5F4F0] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-center gap-2 text-[11px] text-[#C9A96E]">
                      <span>{photo.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#D8D5CE]">{photo.location}</span>
                    </div>
                    <p className="mt-1 font-display text-2xl font-light text-[#F5F4F0]">
                      {photo.title}
                    </p>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </section>
    </div>
  );
}
