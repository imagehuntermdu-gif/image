import { ArrowUpRight, Check } from 'lucide-react';
import { STUDIO_SERVICES } from '../data/studioData';
import { EditorialImage } from '../components/EditorialImage';
import { PackageStudio } from '../components/PackageStudio';
import { Reveal } from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onEnquireWithContext: (eventType?: string, tier?: string, price?: string) => void;
}

const BESPOKE_ADDONS = [
  {
    title: 'Licensed Aerial Drone Cinema',
    detail: '4K architectural estate, temple-courtyard, and coastal procession cinematography.',
    estimate: 'From ₹18,000 / session',
  },
  {
    title: 'Same-Day Reception Edit',
    detail: 'A 3-minute theatrical highlight screened live during your evening banquet.',
    estimate: 'From ₹35,000',
  },
  {
    title: 'Handbound Italian Heirloom Album',
    detail: 'Archival cotton-rag lay-flat spreads encased in custom debossed linen or leatherette.',
    estimate: 'From ₹24,000 / volume',
  },
  {
    title: 'Destination Pre-Wedding Direction',
    detail: 'Full styling moodboard, location scouting, and full-day shoot across Tamil Nadu.',
    estimate: 'From ₹45,000',
  },
];

export function ServicesPage({ onNavigate, onEnquireWithContext }: ServicesPageProps) {
  return (
    <div className="bg-[#050505] pt-28 pb-24 lg:pt-36">
      {/* Editorial Intro */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Services &amp; Commissions</p>
          <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] text-[#F5F4F0] sm:text-6xl lg:text-7xl">
            Photography &amp; Cinema Engineered for Permanence
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A8A59E] sm:text-base">
            From sacred dawn wedding rituals and serene newborn portraiture to high-contrast
            commercial campaigns, every IMAGE HUNTER&apos;S production combines editorial direction,
            flagship cinema optics, and archival post-production.
          </p>
        </div>

        {/* Alternating Editorial Service Spreads */}
        <div className="mt-20 space-y-24">
          {STUDIO_SERVICES.map((service, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <Reveal key={service.number}>
                <article className="grid grid-cols-1 items-center gap-10 border-t border-white/[0.08] pt-14 lg:grid-cols-12 lg:gap-16">
                  <div
                    className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="overflow-hidden border border-white/[0.08]">
                      <div className="aspect-[16/10] w-full">
                        <EditorialImage
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="flex items-center gap-3 text-xs tracking-[0.18em] text-[#C9A96E]">
                      <span className="tabular-nums">{service.number}.</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#A8A59E]">{service.subtitle}</span>
                    </div>

                    <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
                      {service.title}
                    </h2>

                    <p className="mt-5 text-[15px] leading-[1.75] text-[#B8B4AC]">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                      {service.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-[#D8D5CE]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/portfolio/${service.portfolioSlug}`)}
                        className="inline-flex items-center gap-2 border-b border-[#C9A96E] pb-1 text-xs font-medium tracking-[0.14em] text-[#F5F4F0] transition-colors hover:text-[#C9A96E]"
                      >
                        <span>Explore Gallery</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEnquireWithContext(service.title)}
                        className="text-xs tracking-[0.14em] text-[#A8A59E] transition-colors hover:text-[#C9A96E]"
                      >
                        Request Availability
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Full Interactive Luxury Packages Studio (5 Categories × Basic / Standard / Premium) */}
      <section
        id="packages"
        className="mt-28 border-y border-white/[0.08] bg-[#090909] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <PackageStudio
            onSelectPackage={(eventType, tier, price) =>
              onEnquireWithContext(eventType, tier, price)
            }
          />
        </div>
      </section>

      {/* Bespoke Enhancements */}
      <section className="mx-auto max-w-[1440px] px-6 pt-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Bespoke Enhancements</p>
          <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
            Curated Add-Ons &amp; Heirloom Editions
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BESPOKE_ADDONS.map((addon) => (
            <div
              key={addon.title}
              className="flex flex-col justify-between border border-white/[0.08] bg-[#0B0B0B] p-7"
            >
              <div>
                <h3 className="font-display text-2xl font-light text-[#F5F4F0]">
                  {addon.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A8A59E]">{addon.detail}</p>
              </div>
              <p className="mt-6 border-t border-white/[0.06] pt-4 text-xs tracking-wide text-[#C9A96E] tabular-nums">
                {addon.estimate}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
