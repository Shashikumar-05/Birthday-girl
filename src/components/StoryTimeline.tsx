import React from 'react';
import type { StoryChapter, PhotoItem } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { Calendar, Maximize2, Sparkles, Heart } from 'lucide-react';

interface StoryTimelineProps {
  chapters: StoryChapter[];
  photos: PhotoItem[];
  onPhotoClick: (photo: PhotoItem) => void;
}

export const StoryTimeline: React.FC<StoryTimelineProps> = ({
  chapters,
  photos,
  onPhotoClick,
}) => {
  // Sort photos helper: sort by date if valid date exists, otherwise by order property
  const getChapterPhotos = (chapterId: string): PhotoItem[] => {
    const list = photos.filter((p) => p.chapterId === chapterId);
    return list.sort((a, b) => {
      if (a.date && b.date && !a.date.includes('[') && !b.date.includes('[')) {
        const timeA = new Date(a.date).getTime();
        const timeB = new Date(b.date).getTime();
        if (!isNaN(timeA) && !isNaN(timeB)) {
          return timeA - timeB;
        }
      }
      return (a.order || 0) - (b.order || 0);
    });
  };

  return (
    <section id="story" className="relative py-24 px-6 md:px-12 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-champagne/10 border border-champagne/20 text-champagne text-xs font-cinzel tracking-[0.25em] uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          CHRONICLES OF US
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory font-normal tracking-tight">
          Our Love Story Timeline
        </h2>
        <p className="font-sans text-sm md:text-base text-ivory-muted/80 max-w-xl mx-auto mt-3">
          Every chapter marked by the moments, smiles, and laughter that built our forever.
        </p>
      </div>

      {/* Vertical Spine Timeline */}
      <div className="relative">
        {/* Subtle center line for md+ screens */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-champagne/10 via-champagne/30 to-champagne/10 pointer-events-none" />

        <div className="space-y-24 md:space-y-32">
          {chapters.map((chapter, index) => {
            const chapterPhotos = getChapterPhotos(chapter.id);
            const isEven = index % 2 === 0;

            return (
              <div
                key={chapter.id}
                className="relative flex flex-col md:flex-row items-center gap-8 md:gap-16"
              >
                {/* Timeline node icon */}
                <div className="hidden md:flex absolute top-12 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-midnight-card border border-champagne/40 items-center justify-center z-10 shadow-lg shadow-black">
                  <span className="w-2.5 h-2.5 rounded-full bg-champagne animate-pulse-subtle" />
                </div>

                {/* Chapter Description & Quote Column */}
                <div
                  className={`w-full md:w-1/2 flex flex-col ${
                    isEven ? 'md:items-end md:text-right' : 'md:order-2 md:items-start md:text-left'
                  }`}
                >
                  <span className="font-cinzel text-xs tracking-[0.25em] text-champagne uppercase mb-2">
                    {chapter.number}
                  </span>

                  <h3 className="font-serif text-2xl sm:text-4xl text-ivory font-medium tracking-tight mb-3">
                    {chapter.title}
                  </h3>

                  <p className="font-sans text-sm text-champagne-light/80 italic mb-4">
                    {chapter.subtitle}
                  </p>

                  {chapter.quote && (
                    <blockquote
                      className={`font-serif text-base sm:text-lg text-ivory-muted/90 italic leading-relaxed py-3 border-champagne/30 mb-4 max-w-md ${
                        isEven ? 'md:border-r-2 md:pr-4' : 'md:border-l-2 md:pl-4'
                      }`}
                    >
                      &ldquo;{chapter.quote}&rdquo;
                    </blockquote>
                  )}

                  {chapter.description && (
                    <p className="font-sans text-xs sm:text-sm text-ivory-muted/70 leading-relaxed max-w-md mb-4">
                      {chapter.description}
                    </p>
                  )}

                  {chapter.closingText && (
                    <div className="mt-2 p-4 rounded-xl bg-burgundy/20 border border-champagne/20 max-w-md text-center">
                      <Heart className="w-4 h-4 text-rose mx-auto mb-2" />
                      <p className="font-serif text-sm text-champagne-light italic">
                        {chapter.closingText}
                      </p>
                    </div>
                  )}
                </div>

                {/* Chapter Photographs Column */}
                <div
                  className={`w-full md:w-1/2 ${
                    isEven ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  {chapterPhotos.length > 0 ? (
                    <div
                      className={`grid gap-4 ${
                        chapterPhotos.length === 1
                          ? 'grid-cols-1'
                          : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {chapterPhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="glass-card rounded-2xl overflow-hidden p-3 border-champagne/20 hover:border-champagne/40 transition-all duration-300 group"
                        >
                          <div
                            onClick={() => onPhotoClick(photo)}
                            className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                          >
                            <ImageWithFallback
                              src={photo.src}
                              alt={photo.alt}
                              chapterBadge={chapter.number}
                              caption={photo.caption}
                              className="w-full h-full"
                            />

                            {/* Hover overlay with zoom icon */}
                            <div className="absolute inset-0 bg-midnight/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <span className="p-2.5 rounded-full bg-champagne/20 text-champagne-light backdrop-blur-md border border-champagne/40 transform group-hover:scale-110 transition-transform">
                                <Maximize2 className="w-4 h-4" />
                              </span>
                            </div>
                          </div>

                          <div className="pt-3 px-1">
                            <p className="font-serif text-sm text-ivory/90 leading-snug line-clamp-2">
                              {photo.caption}
                            </p>
                            {photo.date && !photo.date.includes('[') && (
                              <div className="flex items-center gap-1.5 mt-2 text-[11px] text-champagne/70 font-sans">
                                <Calendar className="w-3 h-3" />
                                <span>{photo.date}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="glass-card rounded-2xl p-8 text-center border-dashed border-champagne/20">
                      <Sparkles className="w-6 h-6 text-champagne/50 mx-auto mb-2" />
                      <p className="font-serif text-sm text-ivory-muted/70">
                        Photographs for {chapter.title} will appear here. Add them in public/images/ or customize online.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
