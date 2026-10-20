import React from 'react';
import type { LoveLetterConfig } from '../types';
import { Sparkles, Heart } from 'lucide-react';

interface LoveLetterProps {
  loveLetter: LoveLetterConfig;
  yourName: string;
}

export const LoveLetter: React.FC<LoveLetterProps> = ({
  loveLetter,
  yourName,
}) => {
  return (
    <section id="letter" className="relative py-28 px-6 md:px-12 max-w-5xl mx-auto">
      {/* Background radial atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-radial from-burgundy/20 via-transparent to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Section Header */}
      <div className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-champagne/10 border border-champagne/20 text-champagne text-xs font-cinzel tracking-[0.25em] uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          WORDS FROM THE SOUL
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

        <div className="relative bg-[#FBF5EE] text-[#1E1920] rounded-2xl md:rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl border border-champagne/40">
          {/* Subtle Vintage Watermark / Corner Filigree */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#D9B77E]/50" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#D9B77E]/50" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#D9B77E]/50" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#D9B77E]/50" />

          {/* Golden Wax Seal Emblem at top */}
          <div className="flex justify-center mb-10">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#801937] via-[#50152B] to-[#340C1A] border-2 border-[#D9B77E] flex items-center justify-center shadow-md shadow-black/20 group hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 text-[#FBF5EE] fill-[#FBF5EE]/90" />
            </div>
          </div>

          {/* Salutation */}
          <div className="mb-6">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#50152B] font-medium tracking-tight">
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
          <div className="mt-12 pt-6 border-t border-[#D9B77E]/30 flex flex-col items-end text-right">
            <span className="font-serif text-base text-[#50152B] italic mb-1">
              {loveLetter.closing || 'With all my love,'}
            </span>
            <span className="font-script text-3xl sm:text-4xl text-[#50152B] tracking-wide">
              {yourName || loveLetter.signature || '[YOUR NAME]'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
