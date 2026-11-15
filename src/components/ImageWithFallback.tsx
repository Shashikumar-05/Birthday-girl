import React, { useState } from 'react';
import { Camera, Sparkles } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  chapterBadge?: string;
  caption?: string;
  onImageClick?: () => void;
  priority?: boolean;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  chapterBadge,
  caption,
  onImageClick,
  priority = false,
}) => {
  const [prevSrc, setPrevSrc] = useState(src);
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Instant reset when src prop changes (React recommended pattern for state adjustment on prop change)
  if (src !== prevSrc) {
    setPrevSrc(src);
    setError(false);
    setLoaded(false);
  }

  // If no source is given or error occurred
  const showFallback = !src || error;

  return (
    <div
      onClick={onImageClick}
      className={`relative overflow-hidden group select-none ${
        onImageClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {!showFallback ? (
        <>
          {/* Subtle loading shimmer */}
          {!loaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-midnight-card via-midnight-surface to-midnight-card animate-pulse" />
          )}

          <img
            key={src}
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => {
              setLoaded(true);
              setError(false);
            }}
            onError={() => {
              setError(true);
              setLoaded(false);
            }}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Cinematic subtle vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-black/20 opacity-60 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />
        </>
      ) : (
        /* Agency-grade Luxury Placeholder */
        <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-burgundy-dark/60 via-midnight-card to-midnight border border-champagne/20 relative group-hover:border-champagne/40 transition-colors duration-500">
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-champagne/40" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-champagne/40" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-champagne/40" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-champagne/40" />

          {/* Central emblem */}
          <div className="w-14 h-14 rounded-full bg-burgundy/40 border border-champagne/30 flex items-center justify-center mb-4 shadow-lg shadow-champagne/5 group-hover:scale-110 transition-transform duration-500">
            <Camera className="w-6 h-6 text-champagne-light/90" />
          </div>

          {chapterBadge && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-cinzel tracking-widest text-champagne bg-champagne/10 border border-champagne/20 mb-2">
              <Sparkles className="w-3 h-3 text-champagne" />
              {chapterBadge}
            </span>
          )}

          <h4 className="font-serif text-lg text-ivory/90 mb-1 max-w-[280px] line-clamp-2">
            {caption || alt || 'Your Cherished Memory'}
          </h4>

          <p className="text-xs text-ivory-muted/60 tracking-wider max-w-[220px]">
            Upload via Personalize panel or place in <code className="text-champagne/80 font-mono text-[10px]">public/images</code>
          </p>
        </div>
      )}

      {/* Subtle border shine */}
      <div className="absolute inset-0 pointer-events-none border border-champagne/15 rounded-[inherit] transition-colors duration-500 group-hover:border-champagne/35" />
    </div>
  );
};
