import React from 'react';
import type { StoryChapter, PhotoItem, ThemeMode } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { SunflowerIcon } from './SunflowerIcon';
import { Calendar, Maximize2, Sparkles, Heart, Plus } from 'lucide-react';

interface StoryTimelineProps {
  chapters: StoryChapter[];
  photos: PhotoItem[];
  theme?: ThemeMode;
  onPhotoClick: (photo: PhotoItem) => void;
  onAddChapter?: () => void;
}

// Helper to parse human date strings like "October 14, 2023" or "Forever & Always" into calendar components
const parseChapterDate = (dateStr?: string) => {
  if (!dateStr || dateStr.trim() === '') {
    return { month: 'DATE', day: '•', year: '', full: '' };
  }

  const trimmed = dateStr.trim();
  if (trimmed.toLowerCase().includes('forever')) {
    return { month: 'ALWAYS', day: '∞', year: 'FOREVER', full: trimmed };
  }

  // Remove commas: e.g. "October 14, 2023" -> ["October", "14", "2023"]
  const parts = trimmed.replace(/,/g, '').split(/\s+/);
  if (parts.length >= 3) {
    const month = parts[0].slice(0, 3).toUpperCase();
    const day = parts[1];
    const year = parts[2];
    return { month, day, year, full: trimmed };
  } else if (parts.length === 2) {
    const month = parts[0].slice(0, 3).toUpperCase();
    const year = parts[1];
    return { month, day: '•', year, full: trimmed };
  }

  return { month: 'DATE', day: '•', year: trimmed, full: trimmed };
};

export const StoryTimeline: React.FC<StoryTimelineProps> = ({
  chapters,
  photos,
  theme = 'sunflower',
  onPhotoClick,
  onAddChapter,
}) => {
  const isSunflower = theme === 'sunflower';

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
    <section id="story" className="relative py-24 px-6 md:px-12 max-w-6xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-champagne/10 border border-champagne/20 text-champagne text-xs font-cinzel tracking-[0.25em] uppercase mb-4">
          {isSunflower ? <SunflowerIcon className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
          CHRONICLES OF US
          {isSunflower ? <SunflowerIcon className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory font-normal tracking-tight">
          Our Love Story Timeline
        </h2>
        <p className="font-sans text-sm md:text-base text-ivory-muted/80 max-w-xl mx-auto mt-3">
          Ten beautiful chapters marked by the dates, moments, smiles, and laughter that built our forever.
        </p>
      </div>

      {/* Interactive Calendar Milestones Ribbon / Date Scrubber */}
      <div className="mb-20">
        <div className="flex items-center justify-center gap-2 mb-3.5 text-xs font-cinzel tracking-[0.2em] text-champagne/80 uppercase">
          <Calendar className="w-3.5 h-3.5 text-champagne" />
          <span>Chapter Milestones & Dates</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 px-2 no-scrollbar justify-start md:justify-center">
          {chapters.map((ch) => {
            const parsed = parseChapterDate(ch.date);
            return (
              <button
                key={ch.id}
                onClick={() => {
                  const el = document.getElementById(ch.id);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="flex-shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-midnight-card/80 hover:bg-champagne/20 border border-champagne/20 hover:border-champagne/50 text-xs font-sans text-ivory-muted hover:text-ivory transition-all duration-300 shadow-sm shadow-black/40 group focus:outline-none focus:ring-1 focus:ring-champagne"
                title={`Jump to ${ch.title} (${ch.date || 'Milestone'})`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-champagne group-hover:scale-125 transition-transform" />
                <span className="font-cinzel text-[11px] text-champagne font-semibold">
                  {ch.number.replace('CHAPTER ', 'CH ')}
                </span>
                <span className="text-ivory/80 text-[11px] font-sans">
                  {parsed.month} {parsed.year && parsed.year !== 'FOREVER' ? `'${parsed.year.slice(-2)}` : '∞'}
                </span>
              </button>
            );
          })}

          {onAddChapter && (
            <button
              onClick={onAddChapter}
              className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-champagne/15 hover:bg-champagne/25 border border-champagne/35 text-champagne text-xs font-cinzel tracking-wider uppercase transition-all shadow-sm hover:scale-105"
              title="Add a new chapter & date"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Add Chapter</span>
            </button>
          )}
        </div>
      </div>

      {/* Vertical Spine Timeline */}
      <div className="relative">
        {/* Subtle center line for md+ screens */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-champagne/10 via-champagne/30 to-champagne/10 pointer-events-none" />

        <div className="space-y-24 md:space-y-32">
          {chapters.map((chapter, index) => {
            const chapterPhotos = getChapterPhotos(chapter.id);
            const isEven = index % 2 === 0;
            const dateInfo = parseChapterDate(chapter.date);

            return (
              <div
                key={chapter.id}
                id={chapter.id}
                className="relative flex flex-col md:flex-row items-center gap-8 md:gap-16 scroll-mt-28"
              >
                {/* Timeline node icon */}
                <div className="hidden md:flex absolute top-12 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-midnight-card border border-champagne/40 items-center justify-center z-10 shadow-lg shadow-black group">
                  {isSunflower ? (
                    <SunflowerIcon className="w-6 h-6 group-hover:rotate-45 transition-transform duration-500" />
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full bg-champagne animate-pulse-subtle" />
                  )}
                </div>

                {/* Chapter Description & Quote Column */}
                <div
                  className={`w-full md:w-1/2 flex flex-col ${
                    isEven ? 'md:items-end md:text-right' : 'md:order-2 md:items-start md:text-left'
                  }`}
                >
                  {/* Chapter Header with Luxury Calendar Tear-Sheet Tile & Date Badge */}
                  <div
                    className={`flex items-center gap-3.5 mb-3 flex-wrap ${
                      isEven ? 'md:flex-row-reverse md:justify-end' : 'md:flex-row md:justify-start'
                    }`}
                  >
                    {/* Tear-Sheet Calendar Stamp */}
                    <div className="flex flex-col items-center justify-center rounded-xl overflow-hidden border border-champagne/35 bg-midnight-card/90 shadow-md shadow-black/50 w-[54px] flex-shrink-0 group hover:scale-105 transition-all">
                      <div className="w-full bg-gradient-to-r from-amber-500/20 via-champagne/30 to-amber-500/20 py-0.5 text-center text-[9px] font-cinzel font-bold tracking-widest text-champagne uppercase border-b border-champagne/20">
                        {dateInfo.month}
                      </div>
                      <div className="py-1 px-1 text-center bg-midnight/80 w-full flex flex-col items-center justify-center">
                        <span className="font-serif text-lg font-bold text-ivory leading-none">
                          {dateInfo.day}
                        </span>
                        <span className="text-[8px] font-cinzel text-champagne-light/75 tracking-wider uppercase mt-0.5 leading-none">
                          {dateInfo.year}
                        </span>
                      </div>
                    </div>

                    {/* Chapter Number & Full Date Tag */}
                    <div className={`flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                      <span className="font-cinzel text-[11px] tracking-[0.25em] text-champagne uppercase font-semibold">
                        {chapter.number}
                      </span>
                      {chapter.date && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mt-1 rounded-full bg-champagne/10 border border-champagne/25 text-champagne-light text-xs font-sans tracking-wide">
                          <Calendar className="w-3 h-3 text-champagne flex-shrink-0" />
                          <span>{chapter.date}</span>
                        </div>
                      )}
                    </div>
                  </div>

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

        {/* Bottom Add Next Chapter Call-to-Action Button */}
        {onAddChapter && (
          <div className="text-center pt-16">
            <button
              onClick={onAddChapter}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/15 via-champagne/20 to-amber-500/15 hover:from-amber-500/25 hover:to-champagne/30 text-champagne border border-champagne/40 text-xs font-cinzel tracking-widest uppercase transition-all duration-300 shadow-xl shadow-black/40 hover:scale-105 group"
            >
              <Plus className="w-4 h-4 text-champagne group-hover:scale-125 transition-transform" />
              <span>+ Add New Story Chapter & Date</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
