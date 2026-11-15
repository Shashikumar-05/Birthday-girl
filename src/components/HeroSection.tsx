import React from 'react';
import { ArrowDown, Heart, Sparkles, Camera, Edit3 } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { SunflowerIcon } from './SunflowerIcon';
import type { ThemeMode } from '../types';

interface HeroSectionProps {
  girlfriendName: string;
  badge: string;
  heading: string;
  supportingMessage: string;
  ctaText: string;
  heroPhotoSrc: string;
  theme?: ThemeMode;
  onEnterStory: () => void;
  onEditHero?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  girlfriendName,
  badge,
  heading,
  supportingMessage,
  ctaText,
  heroPhotoSrc,
  theme = 'sunflower',
  onEnterStory,
  onEditHero,
}) => {
  const isSunflower = theme === 'sunflower';

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
    >
      {/* Cinematic Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-burgundy/30 via-burgundy-dark/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-2/3 right-1/4 w-[450px] h-[450px] bg-radial from-champagne/10 via-transparent to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Subtle Luxury Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-champagne/10 border border-champagne/25 backdrop-blur-md mb-6 animate-pulse-subtle">
          {isSunflower ? (
            <SunflowerIcon className="w-4 h-4" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-champagne" />
          )}
          <span className="font-cinzel text-xs tracking-[0.25em] text-champagne-light uppercase">
            {badge || (isSunflower ? 'YOU ARE MY SUNSHINE' : 'MADE WITH LOVE, JUST FOR YOU')}
          </span>
          {isSunflower ? (
            <SunflowerIcon className="w-4 h-4" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-champagne" />
          )}
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-ivory tracking-tight mb-4 leading-[1.1]">
          {heading.includes('My Love') ? (
            <>
              Happy Birthday, <br className="hidden sm:inline" />
              <span className="text-gold-gradient italic font-serif">My Love.</span>
            </>
          ) : (
            heading
          )}
        </h1>

        {/* Girlfriend's Name in Elegant Script Typography */}
        <div className="my-2">
          <span className="font-script text-4xl sm:text-5xl md:text-6xl text-rose block filter drop-shadow-[0_2px_14px_rgba(var(--color-champagne),0.45)]">
            {girlfriendName || '[HER NAME]'}
          </span>
        </div>

        {/* Supporting Message */}
        <p className="font-sans text-base sm:text-lg md:text-xl text-ivory-muted/90 max-w-2xl mx-auto mt-4 mb-10 font-light leading-relaxed">
          &ldquo;{supportingMessage}&rdquo;
        </p>

        {/* Hero Photo Card - Framed Elegantly */}
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg mb-10 relative group">
          {/* Decorative Blooming Full Sunflowers on Frame */}
          {isSunflower && (
            <>
              <div className="absolute -top-3.5 -right-3.5 z-20 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12 filter drop-shadow-md">
                <SunflowerIcon className="w-9 h-9" />
              </div>
              <div className="absolute -bottom-3.5 -left-3.5 z-20 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12 filter drop-shadow-md">
                <SunflowerIcon className="w-9 h-9" />
              </div>
            </>
          )}

          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-champagne/30 bg-midnight-card">
            {/* Soft decorative inner border */}
            <div className="absolute inset-2 border border-champagne/20 rounded-xl pointer-events-none z-10" />

            <div className="aspect-[4/5] sm:aspect-[3/4] w-full">
              <ImageWithFallback
                src={heroPhotoSrc}
                alt={`A cherished photograph of ${girlfriendName}`}
                chapterBadge="OUR FAVOURITE"
                caption="The warmth of your smile makes my world complete"
                priority={true}
                className="w-full h-full"
              />
            </div>

            {/* Quick Action Overlay: Edit Hero Photo & Text */}
            {onEditHero && (
              <button
                type="button"
                onClick={onEditHero}
                className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-midnight/90 hover:bg-midnight text-champagne hover:text-champagne-light border border-champagne/40 backdrop-blur-md shadow-xl text-xs font-cinzel tracking-wider uppercase transition-all duration-300 hover:scale-105 hover:border-champagne focus:outline-none focus:ring-2 focus:ring-champagne group"
                title="Edit Hero Photo, Names & Message"
                aria-label="Edit Hero Photo and Message"
              >
                <Camera className="w-3.5 h-3.5 text-champagne group-hover:scale-110 transition-transform" />
                <span>Edit Photo</span>
              </button>
            )}
          </div>

          {/* Under-glow */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-burgundy/40 via-champagne/20 to-burgundy/40 opacity-50 blur-xl -z-10 group-hover:opacity-75 transition-opacity duration-700" />
        </div>

        {/* Buttons Row: Enter Story & Edit Hero Section */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={onEnterStory}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-burgundy to-burgundy-dark hover:from-burgundy-light hover:to-burgundy text-champagne-light border border-champagne/40 shadow-xl shadow-burgundy/40 font-cinzel text-xs md:text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:scale-105 hover:border-champagne focus:outline-none focus:ring-2 focus:ring-champagne"
          >
            <Heart className="w-4 h-4 text-rose fill-rose/30 group-hover:fill-rose transition-colors duration-300" />
            <span>{ctaText || 'ENTER OUR STORY'}</span>
            <ArrowDown className="w-4 h-4 text-champagne group-hover:translate-y-1 transition-transform duration-300" />
          </button>

          {onEditHero && (
            <button
              onClick={onEditHero}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-midnight-card/90 hover:bg-midnight-card text-champagne hover:text-champagne-light border border-champagne/30 hover:border-champagne/60 backdrop-blur-md font-cinzel text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-champagne shadow-lg"
              title="Edit Her Name, Heading, Message & Photo"
              aria-label="Edit Hero Section"
            >
              <Edit3 className="w-4 h-4 text-champagne" />
              <span>Edit Hero Section</span>
            </button>
          )}
        </div>

        {/* Elegant Scroll Indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
          <span className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-champagne/70">
            Scroll To Explore
          </span>
          <div className="w-4 h-8 rounded-full border border-champagne/30 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-champagne animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};
