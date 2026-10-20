import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { PhotoItem } from '../types';
import { X, ChevronLeft, ChevronRight, Calendar, Sparkles } from 'lucide-react';

interface PhotoLightboxProps {
  photo: PhotoItem | null;
  photos: PhotoItem[];
  onClose: () => void;
  onSelectPhoto: (photo: PhotoItem) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photo,
  photos,
  onClose,
  onSelectPhoto,
}) => {
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [imgError, setImgError] = useState(false);
  const [prevPhotoId, setPrevPhotoId] = useState(photo?.id);
  const containerRef = useRef<HTMLDivElement | null>(null);

  if (photo?.id !== prevPhotoId) {
    setPrevPhotoId(photo?.id);
    setImgError(false);
  }

  // Find index of current photo
  const currentIndex = photos.findIndex((p) => p.id === photo?.id);

  const handlePrev = useCallback(() => {
    if (photos.length <= 1) return;
    const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
    setImgError(false);
    onSelectPhoto(photos[prevIndex]);
  }, [currentIndex, photos, onSelectPhoto]);

  const handleNext = useCallback(() => {
    if (photos.length <= 1) return;
    const nextIndex = (currentIndex + 1) % photos.length;
    setImgError(false);
    onSelectPhoto(photos[nextIndex]);
  }, [currentIndex, photos, onSelectPhoto]);

  // Lock background scroll and keyboard shortcuts
  useEffect(() => {
    if (!photo) return;

    // Save previous overflow style
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo, onClose, handlePrev, handleNext]);



  if (!photo) return null;

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 50) {
      // Swiped left -> next
      handleNext();
    } else if (diff < -50) {
      // Swiped right -> prev
      handlePrev();
    }
    setTouchStartX(null);
  };

  // Click outside to close (backdrop only)
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current) {
      onClose();
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 md:p-10 select-none animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Photo Lightbox"
    >
      {/* Top Bar with counter & close */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto px-3 py-1 rounded-full bg-midnight/70 border border-champagne/20 text-champagne-light text-xs font-cinzel tracking-widest">
          {currentIndex + 1} / {photos.length}
        </div>

        <button
          onClick={onClose}
          className="pointer-events-auto p-2.5 rounded-full bg-midnight-card/80 text-ivory hover:text-champagne border border-champagne/30 hover:border-champagne transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-champagne"
          aria-label="Close Lightbox (Escape)"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Prev Navigation Button */}
      {photos.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-midnight-card/80 text-champagne border border-champagne/30 hover:scale-110 hover:border-champagne transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-champagne"
          aria-label="Previous photograph (Left Arrow)"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {/* Main Image View & Caption Container */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center relative z-10"
      >
        <div className="relative max-h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden border border-champagne/25 shadow-2xl bg-midnight-card">
          {!imgError ? (
            <img
              src={photo.src}
              alt={photo.alt || photo.caption}
              onError={() => setImgError(true)}
              className="max-h-[68vh] max-w-full w-auto object-contain transition-all duration-300"
            />
          ) : (
            <div className="p-12 text-center max-w-md">
              <Sparkles className="w-8 h-8 text-champagne mx-auto mb-3" />
              <h4 className="font-serif text-xl text-ivory mb-2">Memory Placeholder</h4>
              <p className="font-sans text-xs text-ivory-muted/70 leading-relaxed">
                Image file <code className="text-champagne font-mono">{photo.src}</code> not yet placed on disk.
                Upload your picture or update the path in Personalize.
              </p>
            </div>
          )}
        </div>

        {/* Captions and Date info */}
        <div className="mt-4 text-center max-w-2xl px-4">
          {photo.chapterTitle && (
            <span className="font-cinzel text-xs tracking-[0.2em] text-champagne uppercase block mb-1">
              {photo.chapterTitle}
            </span>
          )}

          <p className="font-serif text-base sm:text-lg text-ivory/95 leading-snug">
            {photo.caption}
          </p>

          {photo.date && !photo.date.includes('[') && (
            <div className="inline-flex items-center gap-1.5 mt-2 text-xs text-champagne/70 font-sans">
              <Calendar className="w-3.5 h-3.5" />
              <span>{photo.date}</span>
            </div>
          )}
        </div>
      </div>

      {/* Next Navigation Button */}
      {photos.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-midnight-card/80 text-champagne border border-champagne/30 hover:scale-110 hover:border-champagne transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-champagne"
          aria-label="Next photograph (Right Arrow)"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};
