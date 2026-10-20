import React from 'react';
import { Heart, ChevronUp } from 'lucide-react';

interface FooterProps {
  girlfriendName: string;
  yourName: string;
}

export const Footer: React.FC<FooterProps> = ({
  girlfriendName,
  yourName,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-midnight-card/80 border-t border-champagne/15 py-16 px-6 text-center overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-radial from-burgundy/30 via-transparent to-transparent blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Heart icon */}
        <div className="w-12 h-12 rounded-full bg-midnight border border-champagne/30 flex items-center justify-center mb-6 shadow-lg shadow-champagne/5">
          <Heart className="w-5 h-5 text-rose fill-rose/50" />
        </div>

        {/* Master prompt footer requirement */}
        <h4 className="font-serif text-2xl sm:text-3xl text-ivory font-light mb-2">
          Made with love. For you, always.
        </h4>

        <p className="font-script text-2xl sm:text-3xl text-champagne mb-8">
          {girlfriendName || '[HER NAME]'} & {yourName || '[YOUR NAME]'}
        </p>

        {/* Navigation Anchors */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-cinzel tracking-widest text-ivory-muted/70 mb-10">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="hover:text-champagne transition-colors">Home</a>
          <span>•</span>
          <a href="#story" onClick={(e) => handleNavClick(e, 'story')} className="hover:text-champagne transition-colors">Our Story</a>
          <span>•</span>
          <a href="#memories" onClick={(e) => handleNavClick(e, 'memories')} className="hover:text-champagne transition-colors">Memories</a>
          <span>•</span>
          <a href="#letter" onClick={(e) => handleNavClick(e, 'letter')} className="hover:text-champagne transition-colors">Love Letter</a>
          <span>•</span>
          <a href="#surprise" onClick={(e) => handleNavClick(e, 'surprise')} className="hover:text-champagne transition-colors">Surprise</a>
        </div>

        {/* Back to top text link */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-cinzel tracking-wider text-champagne bg-midnight border border-champagne/20 hover:border-champagne hover:scale-105 transition-all duration-300"
        >
          <ChevronUp className="w-4 h-4" />
          <span>Back to Beginning</span>
        </button>

        <div className="mt-12 text-[11px] text-ivory-muted/40 font-sans tracking-wider">
          An intimate cinematic celebration created with unconditional love.
        </div>
      </div>
    </footer>
  );
};
