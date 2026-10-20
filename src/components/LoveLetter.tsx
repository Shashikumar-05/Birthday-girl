import React from 'react';
import type { LoveLetterConfig, ThemeMode } from '../types';
import { SunflowerIcon } from './SunflowerIcon';
import { Sparkles, Heart, Edit3 } from 'lucide-react';

interface LoveLetterProps {
  loveLetter: LoveLetterConfig;
  yourName: string;
  theme?: ThemeMode;
  onEditLetter?: () => void;
}

export const LoveLetter: React.FC<LoveLetterProps> = ({
  loveLetter,
  yourName,
  theme = 'sunflower',
  onEditLetter,
}) => {
  const isSunflower = theme === 'sunflower';

  return (
    <section id="letter" className="relative py-28 px-6 md:px-12 max-w-5xl mx-auto">
      {/* Background radial atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-radial from-burgundy/20 via-transparent to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Section Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-champagne/10 border border-champagne/20 text-champagne text-xs font-cinzel tracking-[0.25em] uppercase mb-4">
          {isSunflower ? <SunflowerIcon className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
          WORDS FROM THE SOUL
          {isSunflower ? <SunflowerIcon className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory font-normal tracking-tight">
          {loveLetter.title || 'A LETTER FROM MY HEART'}
        </h2>
        <p className="font-sans text-sm md:text-base text-ivory-muted/80 max-w-md mx-auto mt-3">
          A personal message written just for you on your birthday.
        </p>
      </div>

      {/* The Luxury Letter Parchment */}
      <div className="relative max-w-3xl mx-auto z-10">
        {/* Under-glow and decorative outer border */}
        <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-br from-champagne/30 via-burgundy/40 to-champagne/20 blur-lg opacity-60" />

        <div className="relative bg-ivory-paper text-[#1E1920] rounded-2xl md:rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl border border-champagne/40">
          {/* Subtle Vintage Watermark / Corner Filigree */}
          {isSunflower ? (
            <>
              <div className="absolute top-4 left-4 opacity-50"><SunflowerIcon className="w-5 h-5" /></div>
              <div className="absolute top-4 right-4 opacity-50"><SunflowerIcon className="w-5 h-5" /></div>
              <div className="absolute bottom-4 left-4 opacity-50"><SunflowerIcon className="w-5 h-5" /></div>
              <div className="absolute bottom-4 right-4 opacity-50"><SunflowerIcon className="w-5 h-5" /></div>
            </>
          ) : (
            <>
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-champagne/50" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-champagne/50" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-champagne/50" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-champagne/50" />
            </>
          )}

          {/* Golden Wax Seal Emblem at top */}
          <div className="flex justify-center mb-10">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-burgundy via-burgundy-dark to-midnight border-2 border-champagne flex items-center justify-center shadow-lg shadow-black/25 group hover:scale-110 transition-transform">
              {isSunflower ? (
                <SunflowerIcon className="w-10 h-10 filter drop-shadow-md" animate={true} />
              ) : (
                <Heart className="w-7 h-7 text-ivory fill-ivory/90" />
              )}
            </div>
          </div>

          {/* Salutation */}
          <div className="mb-6">
            <h3 className="font-serif text-2xl sm:text-3xl text-burgundy font-medium tracking-tight">
              {loveLetter.salutation || 'My love,'}
            </h3>
          </div>

          {/* Letter Body Paragraphs */}
          <div className="space-y-5 font-serif text-base sm:text-lg md:text-xl text-[#2B232E] leading-relaxed font-normal">
            {loveLetter.paragraphs.map((para, index) => (
              <p key={index} className="transition-all duration-300">
                {para}
              </p>
            ))}
          </div>

          {/* Closing & Sign-off */}
          <div className="mt-12 pt-6 border-t border-champagne/30 flex flex-col items-end text-right">
            <span className="font-serif text-base text-burgundy italic mb-1">
              {loveLetter.closing || 'With all my love,'}
            </span>
            <span className="font-script text-3xl sm:text-4xl text-burgundy tracking-wide">
              {yourName || loveLetter.signature || '[YOUR NAME]'}
            </span>
          </div>
        </div>
      </div>

      {/* Edit Love Letter Button */}
      {onEditLetter && (
        <div className="text-center mt-10 relative z-10">
          <button
            onClick={onEditLetter}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-champagne/15 hover:bg-champagne/25 text-champagne border border-champagne/35 text-xs font-cinzel tracking-wider uppercase transition-all duration-300 shadow-md hover:scale-105 group"
          >
            <Edit3 className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
            <span>Edit Love Letter</span>
          </button>
        </div>
      )}
    </section>
  );
};
