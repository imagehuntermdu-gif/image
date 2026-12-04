import { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  STUDIO_FILMS,
  type FilmCategory,
  type FilmItem,
} from '../data/studioData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface FilmPageProps {
  onEnquireWithContext: (eventType?: string, tier?: string, price?: string) => void;
}

const FILM_CATEGORIES: FilmCategory[] = [
  'All',
  'Wedding Films',
  'Engagement Films',
  'Event Highlights',
  'Promotional',
];

export function FilmPage({ onEnquireWithContext }: FilmPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilmCategory>('All');
  const [screeningFilm, setScreeningFilm] = useState<FilmItem | null>(null);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const featuredFilm = STUDIO_FILMS[0];

  const filteredFilms =
    selectedCategory === 'All'
      ? STUDIO_FILMS
      : STUDIO_FILMS.filter((film) => film.category === selectedCategory);

  const openScreening = (film: FilmItem) => {
    setScreeningFilm(film);
    setChapterIdx(0);
    setProgress(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!screeningFilm) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setScreeningFilm(null);
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [screeningFilm]);

  // Animated cinema storyboard reel ticker inside Screening Room
  useEffect(() => {
    if (!screeningFilm || !isPlaying) return;

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIdx((curr) => (curr + 1) % screeningFilm.chapters.length);
          return 0;
        }
        return prev + 1.25;
      });
    }, 60);

    return () => window.clearInterval(interval);
  }, [screeningFilm, isPlaying]);

  return (
    <div className="bg-[#050505]">
      {/* Flagship Film Hero Banner */}
      <section className="relative flex min-h-[78vh] flex-col justify-end overflow-hidden pt-28">
        <div className="absolute inset-0">
          <EditorialImage
            src={featuredFilm.thumbnail}
            alt={featuredFilm.title}
            objectPosition={featuredFilm.objectPosition}
            priority
            className="h-full w-full"
            imgClassName="animate-cinema-drift"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/45"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 lg:px-12 lg:pb-20">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] text-[#C9A96E]">
              <span>Motion Picture Division</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#D8D5CE]">{featuredFilm.aspectBadge}</span>
            </div>

            <h1 className="mt-4 font-display text-5xl font-light leading-[1.04] text-[#F5F4F0] sm:text-7xl">
              Cinema Crafted for the Big Screen
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#D8D5CE] sm:text-base">
              {featuredFilm.directorNote}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openScreening(featuredFilm)}
                className="inline-flex items-center gap-3 bg-[#C9A96E] px-7 py-4 text-xs font-medium tracking-[0.16em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Screen Featured Film</span>
              </button>

              <button
                type="button"
                onClick={() => onEnquireWithContext('Wedding', '4K Cinema Commission')}
                className="inline-flex items-center gap-2 border border-white/25 bg-[#050505]/50 px-6 py-4 text-xs font-medium tracking-[0.16em] text-[#F5F4F0] backdrop-blur-sm transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] whitespace-nowrap"
              >
                <span>Commission a Film</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Film Showcase Grid */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#C9A96E]">Selected Reels</p>
            <h2 className="mt-3 font-display text-4xl font-light text-[#F5F4F0] sm:text-5xl">
              Wedding, Engagement &amp; Brand Films
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter films by category"
            className="flex flex-wrap gap-2"
          >
            {FILM_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C9A96E] text-[#050505] font-medium'
                      : 'bg-[#111111] text-[#A8A59E] hover:text-[#F5F4F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          {filteredFilms.map((film, idx) => (
            <Reveal key={film.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col border border-white/[0.08] bg-[#0B0B0B] gold-glow-hover">
                <button
                  type="button"
                  data-cursor="expand"
                  onClick={() => openScreening(film)}
                  aria-label={`Play ${film.title}`}
                  className="relative aspect-[16/9] w-full overflow-hidden text-left"
                >
                  <EditorialImage
                    src={film.thumbnail}
                    alt={`${film.title} — ${film.subtitle}`}
                    objectPosition={film.objectPosition}
                    treatment={film.treatment}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/25 to-transparent"
                  />

                  {/* Center Editorial Play Ring */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A96E]/80 bg-[#050505]/65 text-[#C9A96E] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#C9A96E] group-hover:text-[#050505]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>

                  {/* Bottom unboxed film telemetry */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#D8D5CE]">
                    <span>{film.category}</span>
                    <span className="tabular-nums text-[#C9A96E]">{film.duration}</span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8B84]">
                      <span>{film.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{film.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#C9A96E]">{film.aspectBadge}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-3xl font-light text-[#F5F4F0] transition-colors group-hover:text-[#C9A96E]">
                      {film.title}
                    </h3>
                    <p className="mt-1 text-xs tracking-wide text-[#A8A59E]">{film.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A8A59E]">
                      {film.directorNote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                    <span className="truncate pr-4 text-[#6F6C66]">{film.specs}</span>
                    <button
                      type="button"
                      onClick={() => openScreening(film)}
                      className="inline-flex items-center gap-1.5 text-[#C9A96E] hover:text-[#DFC798] whitespace-nowrap shrink-0"
                    >
                      <span>Watch Preview</span>
                      <Play className="h-3 w-3 fill-current" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Cinema Screening Room Modal */}
      <AnimatePresence>
        {screeningFilm && (
          <motion.div
            key="cinema-screening-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#050505]/98 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={`Screening room: ${screeningFilm.title}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4 lg:px-12">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A8A59E]">
                <span className="text-[#C9A96E]">Cinema Screening Room</span>
                <span aria-hidden="true">·</span>
                <span>{screeningFilm.title}</span>
                <span className="hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="hidden tabular-nums sm:inline">{screeningFilm.duration}</span>
              </div>
              <button
                type="button"
                onClick={() => setScreeningFilm(null)}
                aria-label="Close screening room"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Letterbox Cinema Stage */}
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-6 lg:px-12">
              <div className="relative w-full max-w-5xl overflow-hidden border border-white/10 bg-[#0A0A0A]">
                <div className="relative aspect-[21/10] w-full overflow-hidden">
                  <motion.div
                    key={`${screeningFilm.id}-${chapterIdx}`}
                    initial={{ opacity: 0.2, scale: 1.04 }}
                    animate={{ opacity: 1, scale: isPlaying ? 1.09 : 1.02 }}
                    transition={{ duration: 4.5, ease: 'easeOut' }}
                    className="h-full w-full"
                  >
                    <EditorialImage
                      src={screeningFilm.chapters[chapterIdx].image}
                      alt={screeningFilm.chapters[chapterIdx].label}
                      objectPosition={screeningFilm.chapters[chapterIdx].position}
                      treatment={screeningFilm.chapters[chapterIdx].treatment || 'color'}
                      priority
                      className="h-full w-full"
                    />
                  </motion.div>

                  {/* Cinema letterbox overlay & chapter caption */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-[#050505]/30"
                  />

                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] tracking-[0.18em] text-[#C9A96E] tabular-nums">
                        {screeningFilm.chapters[chapterIdx].time} ·{' '}
                        {screeningFilm.chapters[chapterIdx].label}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-light text-[#F5F4F0] sm:text-3xl">
                        {screeningFilm.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                      className="inline-flex h-11 w-11 items-center justify-center border border-[#C9A96E] bg-[#050505]/75 text-[#C9A96E] transition-colors hover:bg-[#C9A96E] hover:text-[#050505]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Chapter Timeline Scrubber */}
                <div className="grid grid-cols-2 gap-px bg-white/[0.06] sm:grid-cols-4">
                  {screeningFilm.chapters.map((chapter, idx) => {
                    const isCurrent = idx === chapterIdx;
                    return (
                      <button
                        key={chapter.label}
                        type="button"
                        onClick={() => {
                          setChapterIdx(idx);
                          setProgress(0);
                        }}
                        className={`relative bg-[#0B0B0B] px-4 py-3.5 text-left transition-colors hover:bg-[#141414] ${
                          isCurrent ? 'text-[#F5F4F0]' : 'text-[#8E8B84]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] tabular-nums">
                          <span className={isCurrent ? 'text-[#C9A96E]' : ''}>{chapter.time}</span>
                        </div>
                        <p className="mt-1 truncate text-xs">{chapter.label}</p>
                        {isCurrent && (
                          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
                            <div
                              className="h-full bg-[#C9A96E] transition-[width] duration-75"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer Note & Booking Action */}
            <div className="border-t border-white/[0.08] px-6 py-5 lg:px-12">
              <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-[#D8D5CE]">{screeningFilm.subtitle}</p>
                  <p className="mt-0.5 text-xs text-[#8E8B84]">{screeningFilm.specs}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const cat = screeningFilm.category.includes('Engagement')
                      ? 'Engagement'
                      : screeningFilm.category.includes('Event')
                        ? 'Corporate Event'
                        : 'Wedding';
                    setScreeningFilm(null);
                    onEnquireWithContext(cat, `Cinema Film (${screeningFilm.title})`);
                  }}
                  className="inline-flex items-center gap-2 self-start bg-[#C9A96E] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#DFC798] whitespace-nowrap shrink-0 sm:self-auto"
                >
                  <span>Book Cinema Coverage</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
