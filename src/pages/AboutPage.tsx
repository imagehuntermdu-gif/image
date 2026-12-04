import { ArrowUpRight } from 'lucide-react';
import {
  STUDIO_IMAGES,
  STUDIO_INFO,
  STUDIO_METRICS,
  TAMIL_NADU_CITIES,
} from '../data/studioData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const CREATIVE_PILLARS = [
  {
    number: '01',
    title: 'Editorial Restraint',
    body: 'We reject garish filters and staged cliches. Our color palette honors obsidian shadows, warm architectural candlelight, and the authentic gold lustre of South Indian silk.',
  },
  {
    number: '02',
    title: 'Invisible Presence',
    body: 'Sacred ceremonies belong to your family—not to blinding lights or intrusive crews. Our photographers move quietly through the room, preserving unscripted emotion.',
  },
  {
    number: '03',
    title: 'Cinema-Grade Craft',
    body: 'Every wedding and corporate production is captured with full-frame cinema primes, dual-slot redundant backup storage, and calibrated studio monitoring.',
  },
];

const WORKFLOW_STAGES = [
  {
    step: '01.',
    title: 'Private Discovery',
    desc: 'We meet at our Madurai studio or over video call to understand your traditions, venues, lighting conditions, and aesthetic vision.',
  },
  {
    step: '02.',
    title: 'Visual Direction & Planning',
    desc: 'We craft a thoughtful photography timeline aligned with muhurtham timings, wardrobe palettes, and golden-hour portrait windows.',
  },
  {
    step: '03.',
    title: 'Composed Production Day',
    desc: 'Our dedicated in-house Madurai team arrives early, coordinates smoothly with planners and priests, and documents every fleeting detail.',
  },
  {
    step: '04.',
    title: 'Archival Grading & Heirlooms',
    desc: 'Every photograph is hand-retouched and color-graded in-house before being delivered in private online galleries and handcrafted Italian albums.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#050505] pt-28 pb-24 lg:pt-36">
      {/* Editorial Header Split */}
      <section className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex items-center gap-3 text-xs tracking-[0.22em] text-[#C9A96E]">
              <span>About {STUDIO_INFO.brandName}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A8A59E]">Madurai, Tamil Nadu</span>
            </div>

            <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] text-[#F5F4F0] sm:text-6xl lg:text-7xl">
              Crafted in Madurai. Celebrated Across Tamil Nadu.
            </h1>

            <p className="mt-6 text-[15px] leading-[1.8] text-[#B8B4AC]">
              IMAGE HUNTER&apos;S was born from a singular conviction: South Indian weddings,
              family milestones, and regional luxury brands deserve the same photographic poise
              seen in the world&apos;s finest editorial publications.
            </p>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#8E8B84]">
              Rooted in the timeless temple city of Madurai, our collective of visual storytellers,
              portrait artists, and 4K cinema directors brings deep cultural fluency to every ritual—
              translating fleeting moments into enduring family heirlooms.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[380px] overflow-hidden border border-white/[0.08]">
              <EditorialImage
                src={STUDIO_IMAGES.wedding}
                alt="IMAGE HUNTER'S Madurai luxury wedding photography craft"
                objectPosition="center 26%"
                priority
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* Full-width Studio Metrics Band */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-y border-white/[0.08] py-10 sm:grid-cols-4">
          {STUDIO_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-display text-4xl font-light text-[#C9A96E] tabular-nums sm:text-5xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs text-[#A8A59E]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Creative Vision & Style */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Creative Vision</p>
          <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
            Our Signature Visual Philosophy
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {CREATIVE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={idx * 0.06}>
              <div className="h-full border border-white/[0.08] bg-[#0B0B0B] p-8 sm:p-9">
                <span className="tabular-nums text-xs tracking-[0.2em] text-[#C9A96E]">
                  {pillar.number}.
                </span>
                <h3 className="mt-4 font-display text-3xl font-light text-[#F5F4F0]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-[#A8A59E]">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Editorial Visual Interlude + Process */}
      <section className="border-y border-white/[0.08] bg-[#090909] py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Professional Commitment</p>
              <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
                From First Conversation to Heirloom Delivery
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A8A59E]">
                We accept a limited number of commissions each month so every family receives
                undivided creative attention, zero-compromise data redundancy, and punctual delivery.
              </p>

              <div className="mt-8 overflow-hidden border border-white/[0.08]">
                <div className="aspect-[4/3] w-full">
                  <EditorialImage
                    src={STUDIO_IMAGES.product}
                    alt="Precision studio craftsmanship at IMAGE HUNTER'S"
                    treatment="noir-gold"
                    className="h-full w-full"
                  />
                </div>
              </div>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
              {WORKFLOW_STAGES.map((stage) => (
                <div key={stage.step} className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12">
                  <div className="sm:col-span-2">
                    <span className="tabular-nums text-xs tracking-[0.2em] text-[#C9A96E]">
                      {stage.step}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-3xl font-light text-[#F5F4F0]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8A59E]">{stage.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tamil Nadu Coverage */}
      <section className="mx-auto max-w-[1440px] px-6 pt-24 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Service Coverage</p>
            <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
              Based in Madurai, Travelling All Across Tamil Nadu
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A8A59E]">
              Our mobile cinema and lighting studio travels effortlessly across heritage towns,
              coastal resorts, misty hill estates, and metropolitan convention venues.
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/enquiry')}
              className="inline-flex items-center gap-2 bg-[#C9A96E] px-7 py-4 text-xs font-medium tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap"
            >
              <span>Schedule a Studio Visit</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-y-4 gap-x-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3 md:grid-cols-4">
          {TAMIL_NADU_CITIES.map((city) => (
            <div key={city} className="text-sm text-[#D8D5CE]">
              {city}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
