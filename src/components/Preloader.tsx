import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="studio-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6"
          role="status"
          aria-label="Loading IMAGE HUNTER'S studio experience"
        >
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 h-px w-20 origin-center bg-[#C9A96E]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl font-light tracking-[0.26em] text-[#F5F4F0] sm:text-5xl"
            >
              IMAGE HUNTER&apos;S
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex items-center gap-3 text-xs tracking-[0.18em] text-[#C9A96E]"
            >
              <span>Madurai</span>
              <span aria-hidden="true">·</span>
              <span>Tamil Nadu</span>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 h-px w-44 origin-left bg-[#C9A96E]/60"
            />
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-8 text-xs tracking-wider text-[#A8A59E] transition-colors hover:text-[#C9A96E]"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
