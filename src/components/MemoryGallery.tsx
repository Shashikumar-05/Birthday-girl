import React, { useState } from 'react';
import type { PhotoItem, StoryChapter, ThemeMode } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { SunflowerIcon } from './SunflowerIcon';
import { Maximize2, Sparkles, Calendar, Plus } from 'lucide-react';

interface MemoryGalleryProps {
  photos: PhotoItem[];
  chapters: StoryChapter[];
  theme?: ThemeMode;
  onPhotoClick: (photo: PhotoItem) => void;
  onAddPhoto?: () => void;
}

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({
  photos,
  chapters,
  theme = 'sunflower',
  onPhotoClick,
  onAddPhoto,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const isSunflower = theme === 'sunflower';

  const filteredPhotos =
    selectedFilter === 'all'
      ? photos
      : photos.filter((p) => p.chapterId === selectedFilter);

  return (
    <section id="memories" className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-champagne/10 border border-champagne/20 text-champagne text-xs font-cinzel tracking-[0.25em] uppercase mb-4">
          {isSunflower ? <SunflowerIcon className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
          GALLERY OF MOMENTS
          {isSunflower ? <SunflowerIcon className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory font-normal tracking-tight">
          Our Cherished Gallery
        </h2>
        <p className="font-sans text-sm md:text-base text-ivory-muted/80 max-w-lg mx-auto mt-3">
          Every picture tells a piece of our story. Click any image to view in full resolution.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-cinzel tracking-wider transition-all duration-300 ${
              selectedFilter === 'all'
                ? 'bg-champagne text-midnight font-medium shadow-lg shadow-champagne/20'
                : 'bg-midnight-card text-ivory-muted hover:text-champagne border border-champagne/15'
            }`}
          >
            All Moments ({photos.length})
          </button>

          {chapters.map((ch) => {
            const count = photos.filter((p) => p.chapterId === ch.id).length;
            if (count === 0) return null;
            return (
              <button
                key={ch.id}
                onClick={() => setSelectedFilter(ch.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-cinzel tracking-wider transition-all duration-300 ${
                  selectedFilter === ch.id
                    ? 'bg-champagne text-midnight font-medium shadow-lg shadow-champagne/20'
                    : 'bg-midnight-card text-ivory-muted hover:text-champagne border border-champagne/15'
                }`}
              >
                {ch.title} ({count})
              </button>
            );
          })}

          {onAddPhoto && (
            <button
              onClick={onAddPhoto}
              className="px-4 py-1.5 rounded-full text-xs font-cinzel tracking-wider transition-all duration-300 bg-champagne/15 hover:bg-champagne/25 text-champagne border border-champagne/35 inline-flex items-center gap-1.5 hover:scale-105 shadow-sm"
              title="Add a new photo to our memories"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Add Extra Photo</span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive Editorial Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => onPhotoClick(photo)}
            className="group cursor-pointer glass-card rounded-2xl overflow-hidden border-champagne/20 hover:border-champagne/50 transition-all duration-500 hover:-translate-y-1.5 shadow-xl shadow-black/40 flex flex-col"
          >
            {/* Image Container with editorial aspect */}
            <div className="relative aspect-[4/5] overflow-hidden bg-midnight-card">
              <ImageWithFallback
                src={photo.src}
                alt={photo.alt}
                chapterBadge={photo.chapterTitle}
                caption={photo.caption}
                className="w-full h-full"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <div className="flex items-center justify-between text-champagne-light">
                  <span className="font-cinzel text-xs tracking-widest uppercase">
                    View Fullscreen
                  </span>
                  <div className="p-2 rounded-full bg-champagne/20 backdrop-blur-sm border border-champagne/40">
                    <Maximize2 className="w-4 h-4 text-champagne" />
                  </div>
                </div>
              </div>
            </div>

            {/* Caption & Date Card Footer */}
            <div className="p-4 flex-1 flex flex-col justify-between bg-midnight-card/50">
              <p className="font-serif text-sm text-ivory/90 leading-snug line-clamp-2">
                {photo.caption}
              </p>

              {photo.date && !photo.date.includes('[') && (
                <div className="flex items-center gap-1.5 mt-3 text-[11px] text-champagne/70 font-sans">
                  <Calendar className="w-3 h-3" />
                  <span>{photo.date}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
