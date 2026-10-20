import React, { useState } from 'react';
import type { SurpriseConfig, ThemeMode } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { SunflowerIcon } from './SunflowerIcon';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, Heart, RotateCcw, PartyPopper } from 'lucide-react';

interface BirthdaySurpriseProps {
  surprise: SurpriseConfig;
  theme?: ThemeMode;
  onReliveStory: () => void;
}

export const BirthdaySurprise: React.FC<BirthdaySurpriseProps> = ({
  surprise,
  theme = 'sunflower',
  onReliveStory,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const isSunflower = theme === 'sunflower';

  // Trigger celebratory confetti effect
  const triggerConfetti = () => {
    try {
      const palette = isSunflower
        ? ['#FACC15', '#FBBF24', '#F59E0B', '#D97706', '#FEF08A', '#78350F', '#A3E635']
        : ['#C98291', '#DF9FB0', '#50152B', '#D9B77E', '#F8F0E8'];

      // First burst of warm petals
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.6 },
        colors: palette,
        shapes: ['circle'],
        ticks: 200,
        gravity: 0.8,
        scalar: 1.2,
      });

      // Second gentle shower after 200ms
      setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 60,
          origin: { x: 0.2, y: 0.65 },
          colors: isSunflower ? ['#FACC15', '#FEF08A', '#F59E0B'] : ['#D9B77E', '#EBD6B0', '#C98291'],
          scalar: 0.95,
          ticks: 220,
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 60,
          origin: { x: 0.8, y: 0.65 },
          colors: isSunflower ? ['#FACC15', '#FEF08A', '#F59E0B'] : ['#D9B77E', '#EBD6B0', '#C98291'],
          scalar: 0.95,
          ticks: 220,
        });
      }, 250);
    } catch {
      // Graceful fallback if canvas-confetti is unavailable
    }
  };

  const handleOpenGift = () => {
    if (isOpen || isAnimating) return;
    setIsAnimating(true);

    // Trigger opening sequence
    setTimeout(() => {
      setIsOpen(true);
      setIsAnimating(false);
      triggerConfetti();
    }, 600);
  };

  const handleReset = () => {
    setIsOpen(false);
  };

  return (
    <section id="surprise" className="relative py-28 px-6 md:px-12 max-w-5xl mx-auto text-center">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-burgundy/30 via-transparent to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Initial Tagline */}
      <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-champagne/10 border border-champagne/25 text-champagne text-xs font-cinzel tracking-[0.25em] uppercase mb-4">
        {isSunflower ? <span className="text-xs">🌻</span> : <Sparkles className="w-3.5 h-3.5" />}
        THE GRAND FINALE
        {isSunflower ? <span className="text-xs">🌻</span> : <Sparkles className="w-3.5 h-3.5" />}
      </div>

      <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory font-normal tracking-tight mb-4">
        {surprise.initialPrompt || 'THERE IS ONE MORE THING...'}
      </h2>

      <p className="font-sans text-sm md:text-base text-ivory-muted/80 max-w-md mx-auto mb-12">
        {isOpen
          ? 'Here is my birthday wish and a gift from my soul to yours.'
          : 'A secret keepsake waiting just for you. Tap the gift to unwrap.'}
      </p>

      {/* Gift Box Container */}
      {!isOpen ? (
        <div className="flex flex-col items-center justify-center">
          <div
            onClick={handleOpenGift}
            className={`cursor-pointer group relative w-48 h-48 sm:w-56 sm:h-56 transition-transform duration-500 hover:scale-105 active:scale-95 ${
              isAnimating ? 'animate-bounce' : ''
            }`}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleOpenGift();
              }
            }}
            aria-label="Click to open birthday gift box"
          >
            {/* Soft pulsing glow behind the box */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-burgundy via-champagne/30 to-rose opacity-60 blur-2xl group-hover:opacity-100 transition-opacity" />

            {/* 3D Luxury Gift Box Styling */}
            <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-burgundy via-burgundy-dark to-midnight border-2 border-champagne/40 shadow-2xl flex flex-col items-center justify-center overflow-hidden">
              {/* Vertical Gold Ribbon */}
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-champagne-dark via-champagne to-champagne-light shadow-md" />

              {/* Horizontal Gold Ribbon */}
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-8 bg-gradient-to-b from-champagne-dark via-champagne to-champagne-light shadow-md" />

              {/* Centered Bow Accent */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-champagne-light via-champagne to-champagne-dark border-2 border-ivory shadow-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                {isSunflower ? (
                  <SunflowerIcon className="w-11 h-11 filter drop-shadow-md" animate={true} />
                ) : (
                  <Gift className="w-8 h-8 text-midnight" />
                )}
              </div>

              {/* Shimmer animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
          </div>

          <button
            onClick={handleOpenGift}
            className="mt-8 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-champagne text-midnight font-cinzel text-xs tracking-[0.2em] uppercase font-semibold shadow-xl shadow-champagne/20 hover:bg-champagne-light hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-champagne"
          >
            {isSunflower ? (
              <SunflowerIcon className="w-4 h-4" />
            ) : (
              <PartyPopper className="w-4 h-4 text-burgundy" />
            )}
            <span>Open Your Surprise</span>
          </button>
        </div>
      ) : (
        /* Revealed Content Container */
        <div className="glass-card rounded-3xl p-6 sm:p-10 md:p-12 max-w-3xl mx-auto border-champagne/40 bg-gradient-to-b from-burgundy/30 via-midnight-card to-midnight shadow-2xl animate-fadeIn">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-champagne/15 border border-champagne/30 text-champagne text-xs font-cinzel tracking-widest mb-4">
            {isSunflower ? (
              <SunflowerIcon className="w-4 h-4" />
            ) : (
              <Heart className="w-3.5 h-3.5 text-rose fill-rose" />
            )}
            <span>{isSunflower ? 'MY SUNFLOWER, UNWRAPPED WITH LOVE' : 'UNWRAPPED WITH LOVE'}</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl text-gold-gradient font-medium mb-4">
            {surprise.revealTitle || 'Happy Birthday, Beautiful'}
          </h3>

          <p className="font-sans text-sm sm:text-base md:text-lg text-ivory-muted/90 max-w-xl mx-auto mb-8 leading-relaxed">
            {surprise.message}
          </p>

          {/* Featured Real Photo Reveal */}
          <div className="max-w-md mx-auto aspect-[4/3] rounded-2xl overflow-hidden border border-champagne/40 shadow-2xl mb-8 relative group">
            <ImageWithFallback
              src={surprise.featuredPhoto || '/images/surprise-photo.jpg'}
              alt="Our special moment together"
              chapterBadge="FOREVER"
              caption="Every second with you is a gift"
              className="w-full h-full"
            />
          </div>

          {/* Master Final Quote from user requirements */}
          <blockquote className="font-serif text-lg sm:text-2xl text-champagne-light italic max-w-2xl mx-auto mb-10 leading-relaxed border-y border-champagne/20 py-6">
            &ldquo;{surprise.finalQuote ||
              'If I could choose one place to return to again and again, it would be every moment that brought me closer to you.'}&rdquo;
          </blockquote>

          {/* Action Buttons: Relive Story & Replay Surprise */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onReliveStory}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-burgundy to-burgundy-dark hover:from-burgundy-light hover:to-burgundy text-champagne-light border border-champagne/40 font-cinzel text-xs tracking-[0.2em] uppercase font-medium shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-champagne"
            >
              <RotateCcw className="w-4 h-4 text-champagne" />
              <span>{surprise.replayButtonText || 'RELIVE OUR STORY'}</span>
            </button>

            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-midnight-card text-ivory-muted hover:text-champagne border border-champagne/20 font-cinzel text-xs tracking-wider uppercase hover:border-champagne/40 transition-all duration-300"
            >
              <Gift className="w-4 h-4" />
              <span>Re-box Surprise</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
