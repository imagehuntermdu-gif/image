import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_CATEGORIES, STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const MAIN_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Portfolio', path: '/portfolio', hasDropdown: true },
  { label: 'Film', path: '/film' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioDropdownOpen, setPortfolioDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setPortfolioDropdownOpen(false);
  }, [currentPath]);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/[0.08] bg-[#050505]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#050505]/80 via-[#050505]/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-8 px-6 lg:h-20 lg:px-12">
          {/* Zone 1: Single-element luxury display wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-display text-xl font-medium tracking-[0.22em] text-[#F5F4F0] transition-colors duration-200 hover:text-[#C9A96E] whitespace-nowrap shrink-0 sm:text-2xl"
          >
            {STUDIO_INFO.brandName}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {MAIN_LINKS.map((link) => {
              const active = isActive(link.path);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.path}
                    className="relative"
                    onMouseEnter={() => setPortfolioDropdownOpen(true)}
                    onMouseLeave={() => setPortfolioDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(link.path)}
                      aria-expanded={portfolioDropdownOpen}
                      className={`group inline-flex items-center gap-1.5 py-2 text-sm font-normal tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${
                        active ? 'text-[#C9A96E]' : 'text-[#F5F4F0]/85 hover:text-[#F5F4F0]'
                      }`}
                    >
                      <span className="relative">
                        {link.label}
                        <span
                          className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-[#C9A96E] transition-transform duration-200 ${
                            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          portfolioDropdownOpen ? 'rotate-180 text-[#C9A96E]' : 'text-[#A8A59E]'
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {portfolioDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3"
                        >
                          <div className="border border-white/10 bg-[#0C0C0C]/98 p-3 shadow-2xl backdrop-blur-xl">
                            <button
                              type="button"
                              onClick={() => onNavigate('/portfolio')}
                              className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-xs tracking-wide transition-colors ${
                                currentPath === '/portfolio'
                                  ? 'text-[#C9A96E]'
                                  : 'text-[#A8A59E] hover:text-[#F5F4F0]'
                              }`}
                            >
                              <span>All Collections</span>
                              <span className="tabular-nums text-[11px] text-[#6F6C66]">06</span>
                            </button>
                            <div className="my-1.5 h-px bg-white/[0.06]" />
                            <div className="flex flex-col">
                              {PORTFOLIO_CATEGORIES.map((cat) => {
                                const catPath = `/portfolio/${cat.slug}`;
                                const isCatActive = currentPath === catPath;
                                return (
                                  <button
                                    key={cat.slug}
                                    type="button"
                                    onClick={() => onNavigate(catPath)}
                                    className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors ${
                                      isCatActive
                                        ? 'bg-white/[0.04] text-[#C9A96E]'
                                        : 'text-[#F5F4F0]/85 hover:bg-white/[0.03] hover:text-[#C9A96E]'
                                    }`}
                                  >
                                    <span className="whitespace-nowrap">{cat.title}</span>
                                    <span className="tabular-nums text-xs text-[#6F6C66]">
                                      {cat.number}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={link.path}
                  href={`#${link.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.path);
                  }}
                  className={`group relative py-2 text-sm font-normal tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active ? 'text-[#C9A96E]' : 'text-[#F5F4F0]/85 hover:text-[#F5F4F0]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1 left-0 h-px w-full origin-left bg-[#C9A96E] transition-transform duration-200 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (desktop) + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/enquiry')}
              className={`hidden border px-5 py-2.5 text-xs font-medium tracking-[0.12em] transition-all duration-200 whitespace-nowrap shrink-0 md:inline-flex ${
                currentPath === '/enquiry'
                  ? 'border-[#C9A96E] bg-[#C9A96E] text-[#050505]'
                  : 'border-[#C9A96E]/70 bg-transparent text-[#F5F4F0] hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#050505]'
              }`}
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen editorial drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#050505] pt-24 pb-12 px-6 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {MAIN_LINKS.map((link) => (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => onNavigate(link.path)}
                  className={`flex items-center justify-between border-b border-white/[0.06] py-4 text-left font-display text-3xl font-light tracking-wide ${
                    isActive(link.path) ? 'text-[#C9A96E]' : 'text-[#F5F4F0]'
                  }`}
                >
                  <span>{link.label}</span>
                </button>
              ))}

              <div className="mt-6">
                <p className="mb-3 text-xs tracking-[0.16em] text-[#A8A59E]">
                  Portfolio Collections
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => onNavigate(`/portfolio/${cat.slug}`)}
                      className={`py-2 text-left text-sm transition-colors ${
                        currentPath === `/portfolio/${cat.slug}`
                          ? 'text-[#C9A96E]'
                          : 'text-[#F5F4F0]/80 hover:text-[#C9A96E]'
                      }`}
                    >
                      <span className="mr-2 tabular-nums text-xs text-[#6F6C66]">
                        {cat.number}
                      </span>
                      {cat.shortTitle}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/enquiry')}
                  className="w-full bg-[#C9A96E] px-6 py-4 text-center text-sm font-medium tracking-[0.12em] text-[#050505]"
                >
                  Book Your Date
                </button>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="w-full border border-white/15 px-6 py-3.5 text-center text-sm text-[#F5F4F0] tabular-nums"
                >
                  Call {STUDIO_INFO.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
