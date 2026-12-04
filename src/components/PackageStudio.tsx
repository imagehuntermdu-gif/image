import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Pencil, RotateCcw } from 'lucide-react';
import {
  LUXURY_PACKAGES,
  type PackageCategoryKey,
  type PackageTier,
} from '../data/studioData';

const STORAGE_KEY = 'image_hunters_custom_package_prices_v1';

interface PackageStudioProps {
  initialCategory?: PackageCategoryKey;
  lockedCategory?: PackageCategoryKey;
  onSelectPackage: (eventType: string, tierLabel: string, price: string) => void;
  compactHeader?: boolean;
}

export function PackageStudio({
  initialCategory = 'wedding',
  lockedCategory,
  onSelectPackage,
  compactHeader = false,
}: PackageStudioProps) {
  const [selectedCategory, setSelectedCategory] = useState<PackageCategoryKey>(
    lockedCategory || initialCategory
  );
  const [isEditingPrices, setIsEditingPrices] = useState(false);
  const [customPrices, setCustomPrices] = useState<Record<string, string>>({});

  useEffect(() => {
    if (lockedCategory) {
      setSelectedCategory(lockedCategory);
    }
  }, [lockedCategory]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setCustomPrices(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const updatePrice = (tierId: string, nextValue: string) => {
    setCustomPrices((prev) => {
      const updated = { ...prev, [tierId]: nextValue };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  const resetPrices = () => {
    setCustomPrices({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const activeConfig =
    LUXURY_PACKAGES.find((p) => p.key === selectedCategory) || LUXURY_PACKAGES[0];

  const getDisplayPrice = (tier: PackageTier) => {
    const custom = customPrices[tier.id];
    return custom !== undefined && custom.trim() !== '' ? custom : tier.defaultPrice;
  };

  const hasCustomPrices = Object.keys(customPrices).length > 0;

  return (
    <section className="relative">
      {/* Header Row */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.2em] text-[#C9A96E]">
            {compactHeader ? `${activeConfig.label} Investment` : 'Curated Commissions'}
          </p>
          <h2 className="mt-3 font-display text-4xl font-light tracking-tight text-[#F5F4F0] sm:text-5xl">
            {compactHeader
              ? `${activeConfig.label} Packages`
              : 'Luxury Packages Tailored to Your Celebration'}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A8A59E] sm:text-[15px]">
            {activeConfig.subtitle}
          </p>
        </div>

        {/* Editable placeholder price toggle */}
        <div className="flex flex-wrap items-center gap-3">
          {hasCustomPrices && isEditingPrices && (
            <button
              type="button"
              onClick={resetPrices}
              className="inline-flex items-center gap-1.5 border border-white/15 px-3.5 py-2 text-xs text-[#A8A59E] transition-colors hover:border-[#C9A96E]/60 hover:text-[#F5F4F0] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsEditingPrices((prev) => !prev)}
            className={`inline-flex items-center gap-2 border px-4 py-2 text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 ${
              isEditingPrices
                ? 'border-[#C9A96E] bg-[#C9A96E]/15 text-[#C9A96E]'
                : 'border-white/15 text-[#A8A59E] hover:border-[#C9A96E]/60 hover:text-[#F5F4F0]'
            }`}
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>{isEditingPrices ? 'Done Editing Prices' : 'Edit Placeholder Prices'}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Tabs (only when not locked to a single portfolio category) */}
      {!lockedCategory && (
        <div
          role="tablist"
          aria-label="Package categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4"
        >
          {LUXURY_PACKAGES.map((pkg) => {
            const active = pkg.key === selectedCategory;
            return (
              <button
                key={pkg.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(pkg.key)}
                className={`px-4 py-2.5 text-xs font-medium tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#C9A96E] text-[#050505]'
                    : 'bg-[#111111] text-[#A8A59E] hover:bg-[#191919] hover:text-[#F5F4F0]'
                }`}
              >
                {pkg.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Three-Tier Editorial Luxury Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {activeConfig.tiers.map((tier, idx) => {
          const price = getDisplayPrice(tier);
          const isSignature = Boolean(tier.recommended);

          return (
            <article
              key={tier.id}
              className={`gold-glow-hover relative flex flex-col justify-between border p-8 sm:p-9 ${
                isSignature
                  ? 'border-[#C9A96E]/45 bg-[#111111]'
                  : 'border-white/[0.08] bg-[#0B0B0B]'
              }`}
            >
              <div>
                {/* Tier Header */}
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] text-[#A8A59E]">
                    <span className="tabular-nums text-[#C9A96E]">0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeConfig.label}</span>
                  </div>
                  {isSignature && (
                    <span className="text-xs tracking-[0.14em] text-[#C9A96E]">
                      Signature Choice
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-3xl font-normal text-[#F5F4F0]">
                  {tier.tier}
                </h3>
                <p className="mt-2 min-h-[40px] text-sm leading-relaxed text-[#A8A59E]">
                  {tier.tagline}
                </p>

                {/* Editable Placeholder Price */}
                <div className="mt-7 border-y border-white/[0.08] py-6">
                  {isEditingPrices ? (
                    <div>
                      <label
                        htmlFor={`price-input-${tier.id}`}
                        className="block text-[11px] tracking-[0.14em] text-[#C9A96E]"
                      >
                        Editable Starting Price
                      </label>
                      <input
                        id={`price-input-${tier.id}`}
                        type="text"
                        value={customPrices[tier.id] ?? tier.defaultPrice}
                        onChange={(e) => updatePrice(tier.id, e.target.value)}
                        className="mt-2 w-full border-b border-[#C9A96E]/60 bg-transparent pb-1 font-display text-3xl text-[#F5F4F0] tabular-nums focus:border-[#C9A96E] focus:outline-none"
                      />
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-4xl font-light tracking-tight text-[#F5F4F0] tabular-nums">
                        {price}
                      </span>
                      <span className="text-xs text-[#8E8B84]">Starting Estimate</span>
                    </div>
                  )}

                  <div className="mt-4 flex flex-col gap-1.5 text-xs text-[#A8A59E]">
                    <p>{tier.coverage}</p>
                    <p className="text-[#8E8B84]">{tier.team}</p>
                  </div>
                </div>

                {/* Deliverables */}
                <ul className="mt-6 space-y-3.5">
                  {tier.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#D8D5CE]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Action */}
              <div className="mt-9 pt-6 border-t border-white/[0.06]">
                <p className="mb-4 text-xs text-[#8E8B84] tabular-nums">{tier.turnaround}</p>
                <button
                  type="button"
                  onClick={() => onSelectPackage(activeConfig.label, tier.tier, price)}
                  className={`group flex w-full items-center justify-between px-5 py-3.5 text-xs font-medium tracking-[0.14em] transition-colors whitespace-nowrap ${
                    isSignature
                      ? 'bg-[#C9A96E] text-[#050505] hover:bg-[#DFC798]'
                      : 'border border-[#C9A96E]/50 text-[#F5F4F0] hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#050505]'
                  }`}
                >
                  <span>Enquire for {tier.tier}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-6 text-xs text-[#8E8B84]">
        All packages are customizable based on multi-day rituals, destination travel across Tamil
        Nadu, and bespoke archival print preferences. Prices shown are editable studio estimates.
      </p>
    </section>
  );
}
