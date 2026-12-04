import { ArrowUpRight, Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PORTFOLIO_CATEGORIES,
  STUDIO_INFO,
} from '../data/studioData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    "Hello IMAGE HUNTER'S, I would like to enquire about booking photography & cinematography services in Tamil Nadu."
  );

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] text-[#F5F4F0]">
      {/* Final Editorial CTA Band */}
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-end gap-10 border-b border-white/[0.08] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.22em] text-[#C9A96E]">
              2026 &amp; 2027 Commissions Open
            </p>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.08] text-[#F5F4F0] sm:text-6xl">
              Let Us Craft Your Timeless Visual Legacy
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/enquiry')}
              className="inline-flex items-center justify-center gap-2 bg-[#C9A96E] px-7 py-4 text-xs font-medium tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap"
            >
              <span>Reserve Your Date</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/20 px-6 py-4 text-xs font-medium tracking-[0.14em] text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Studio</span>
            </a>
          </div>
        </div>

        {/* Multi-column Luxury Directory */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-display text-2xl font-medium tracking-[0.22em] text-[#F5F4F0] transition-colors hover:text-[#C9A96E]"
            >
              {STUDIO_INFO.brandName}
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8A59E]">
              Luxury wedding photography, 4K theatrical cinematography, and bespoke portrait
              craftsmanship rooted in Madurai—travelling seamlessly across Tamil Nadu.
            </p>
            <div className="mt-6 space-y-1.5 text-sm text-[#D8D5CE]">
              <p>{STUDIO_INFO.addressLine}</p>
              <p className="text-xs text-[#A8A59E]">{STUDIO_INFO.coverage}</p>
            </div>
          </div>

          {/* Studio Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-sans font-medium tracking-[0.18em] text-[#C9A96E]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A8A59E]">
              {[
                { label: 'Home', path: '/' },
                { label: 'Portfolio', path: '/portfolio' },
                { label: 'Film Showcase', path: '/film' },
                { label: 'Services & Packages', path: '/services' },
                { label: 'About Us', path: '/about' },
                { label: 'Enquiry', path: '/enquiry' },
              ].map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.path)}
                    className="transition-colors hover:text-[#F5F4F0]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 6 Portfolio Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-sans font-medium tracking-[0.18em] text-[#C9A96E]">
              Collections
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A8A59E]">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/portfolio/${cat.slug}`)}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-[#F5F4F0]"
                  >
                    <span className="tabular-nums text-xs text-[#6F6C66] group-hover:text-[#C9A96E]">
                      {cat.number}
                    </span>
                    <span>{cat.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-sans font-medium tracking-[0.18em] text-[#C9A96E]">
              Direct Concierge
            </h3>
            <div className="mt-5 space-y-4 text-sm">
              <a
                href={STUDIO_INFO.phoneHref}
                className="flex items-center gap-3 text-[#F5F4F0] transition-colors hover:text-[#C9A96E] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#C9A96E]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#A8A59E] transition-colors hover:text-[#C9A96E]"
              >
                <MessageCircle className="h-4 w-4 text-[#C9A96E]" />
                <span>WhatsApp · {STUDIO_INFO.phoneRaw}</span>
              </a>

              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#A8A59E] transition-colors hover:text-[#C9A96E]"
              >
                <Instagram className="h-4 w-4 text-[#C9A96E]" />
                <span>{STUDIO_INFO.instagramHandle}</span>
              </a>

              <p className="pt-2 text-xs leading-relaxed text-[#6F6C66]">
                {STUDIO_INFO.hours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Line */}
        <div className="flex flex-col gap-3 border-t border-white/[0.06] pt-8 text-xs text-[#6F6C66] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {STUDIO_INFO.brandName} Photography &amp; Cinema. All
            rights reserved.
          </p>
          <p>Madurai · Chennai · Coimbatore · Chettinad · Across Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
