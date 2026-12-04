import { useState } from 'react';
import type { ImageTreatment } from '../data/studioData';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  scaleClass?: string;
  treatment?: ImageTreatment;
  priority?: boolean;
  fallbackLabel?: string;
}

const TREATMENT_FILTER: Record<ImageTreatment, string> = {
  color: 'contrast-[1.03] saturate-[0.98]',
  monochrome: 'grayscale contrast-[1.18] brightness-[0.96]',
  'warm-cinema': 'sepia-[0.14] contrast-[1.08] saturate-[0.94] brightness-[0.96]',
  'noir-gold': 'contrast-[1.14] saturate-[0.88] brightness-[0.92]',
};

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  scaleClass = '',
  treatment = 'color',
  priority = false,
  fallbackLabel,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#111111] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            TREATMENT_FILTER[treatment]
          } ${scaleClass} ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141311] via-[#0B0B0B] to-[#050505] p-6 text-center">
          <div className="h-px w-10 bg-[#C9A96E]/50 mb-4" />
          <p className="font-display text-lg tracking-wide text-[#F5F4F0]/90">
            {fallbackLabel || alt}
          </p>
          <p className="mt-1 text-xs text-[#A8A59E]">IMAGE HUNTER&apos;S · Madurai</p>
        </div>
      )}

      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#141311] via-[#0D0D0D] to-[#080808]"
        />
      )}
    </div>
  );
}
