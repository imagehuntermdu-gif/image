import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GalleryPhoto } from '../data/studioData';
import { EditorialImage } from './EditorialImage';

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onEnquire?: (categoryLabel: string) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
  onEnquire,
}: LightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          key="editorial-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#050505]/97 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4 lg:px-12">
            <div className="flex items-center gap-3 text-xs text-[#A8A59E]">
              <span className="tabular-nums text-[#C9A96E]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePhoto.categoryLabel}</span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">{activePhoto.location}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen view"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photograph"
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#050505]/80 text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex max-h-[68vh] w-full max-w-5xl items-center justify-center"
            >
              <EditorialImage
                src={activePhoto.image}
                alt={`${activePhoto.title} — ${activePhoto.subtitle}`}
                treatment={activePhoto.treatment}
                objectPosition={activePhoto.objectPosition}
                priority
                className="max-h-[68vh] w-full aspect-[16/10] border border-white/[0.08]"
              />
            </motion.div>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#050505]/80 text-[#F5F4F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Editorial Caption Bar */}
          <div className="border-t border-white/[0.08] px-6 py-5 lg:px-12">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl font-normal text-[#F5F4F0] sm:text-3xl">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#A8A59E]">{activePhoto.story}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8E8B84] tabular-nums">
                  <span>{activePhoto.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePhoto.exif}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePhoto.year}</span>
                </div>
              </div>

              {onEnquire && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEnquire(activePhoto.categoryLabel);
                  }}
                  className="inline-flex items-center gap-2 self-start border border-[#C9A96E]/70 px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[#C9A96E] transition-colors hover:bg-[#C9A96E] hover:text-[#050505] whitespace-nowrap shrink-0 md:self-auto"
                >
                  <span>Enquire About This Collection</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
