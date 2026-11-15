import React, { useState, useEffect } from 'react';
import { Menu, X, Heart, Sliders, ChevronUp, Sparkles, Camera } from 'lucide-react';
import { SunflowerIcon } from './SunflowerIcon';
import type { ThemeMode } from '../types';

interface NavigationProps {
  girlfriendName: string;
  theme: ThemeMode;
  onOpenCustomizer: () => void;
  onToggleTheme: () => void;
  onOpenVault?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  girlfriendName,
  theme,
  onOpenCustomizer,
  onToggleTheme,
  onOpenVault,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Story', href: '#story' },
    { name: 'Memories', href: '#memories' },
    { name: 'Love Letter', href: '#letter' },
    { name: 'Surprise', href: '#surprise' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSunflower = theme === 'sunflower';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-midnight/90 backdrop-blur-md border-b border-champagne/15 py-3 shadow-lg shadow-black/50'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-1 focus:ring-champagne rounded-lg px-2 py-1"
            aria-label="Return to top of page"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-burgundy to-midnight border border-champagne/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-sm shadow-champagne/10">
              {isSunflower ? (
                <SunflowerIcon className="w-5 h-5" animate={true} />
              ) : (
                <Heart className="w-4 h-4 text-champagne fill-champagne/20 group-hover:fill-champagne transition-colors" />
              )}
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel text-xs md:text-sm tracking-[0.2em] text-champagne-light uppercase">
                {isSunflower ? 'My Sunflower' : 'Forever Yours'}
              </span>
              <span className="font-script text-base md:text-lg text-rose leading-none -mt-1">
                {girlfriendName || 'My Love'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-cinzel text-xs tracking-[0.18em] text-ivory-muted hover:text-champagne transition-colors duration-200 relative py-1 focus:outline-none focus:text-champagne group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-champagne to-rose transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* Quick Theme Switcher Pill */}
            <button
              onClick={onToggleTheme}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-cinzel tracking-wider border transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-champagne ${
                isSunflower
                  ? 'bg-amber-500/15 text-amber-300 border-amber-400/40 hover:bg-amber-500/25'
                  : 'bg-champagne/15 text-champagne-light border-champagne/35 hover:bg-champagne/25'
              }`}
              title={isSunflower ? 'Switch to Classic Midnight Theme' : 'Switch to Golden Sunflower Theme'}
              aria-label={`Current theme: ${theme}. Click to switch theme.`}
            >
              {isSunflower ? (
                <SunflowerIcon className="w-3.5 h-3.5" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span className="capitalize">{isSunflower ? 'Sunflower' : 'Classic'}</span>
            </button>

            {/* Quick Personalize / Checklist Button */}
            <button
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-cinzel tracking-wider text-champagne bg-champagne/10 hover:bg-champagne/20 border border-champagne/30 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-champagne"
              title="Personalize details and review checklist"
              aria-label="Open Personalization and Launch Checklist"
            >
              <Sliders className="w-3.5 h-3.5 text-champagne" />
              <span>Personalize</span>
            </button>

            {/* Quick Photo Vault Button */}
            {onOpenVault && (
              <button
                onClick={onOpenVault}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-cinzel tracking-wider text-champagne-light bg-champagne/15 hover:bg-champagne/25 border border-champagne/40 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-champagne shadow-sm"
                title="Open Infinite Memory Vault to upload or manage photos"
                aria-label="Open Memory Vault"
              >
                <Camera className="w-3.5 h-3.5 text-champagne" />
                <span>Photo Vault</span>
              </button>
            )}
          </nav>

          {/* Mobile Menu & Quick Settings Buttons */}
          <div className="flex items-center gap-2.5 md:hidden">
            {/* Mobile Photo Vault */}
            {onOpenVault && (
              <button
                onClick={onOpenVault}
                className="p-2 rounded-full text-champagne bg-midnight-card border border-champagne/25 focus:outline-none focus:ring-1 focus:ring-champagne"
                title="Open Memory Vault"
                aria-label="Open Photo Vault"
              >
                <Camera className="w-4 h-4" />
              </button>
            )}
            {/* Mobile Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full text-champagne bg-midnight-card border border-champagne/25 focus:outline-none focus:ring-1 focus:ring-champagne"
              title="Toggle Sunflower / Classic Theme"
              aria-label="Toggle theme"
            >
              {isSunflower ? (
                <SunflowerIcon className="w-4 h-4" />
              ) : (
                <Sparkles className="w-4 h-4 text-champagne" />
              )}
            </button>

            <button
              onClick={onOpenCustomizer}
              className="p-2 rounded-full text-champagne bg-midnight-card border border-champagne/25 focus:outline-none focus:ring-1 focus:ring-champagne"
              aria-label="Open Personalization and Launch Checklist"
            >
              <Sliders className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-ivory bg-midnight-card/80 border border-champagne/20 focus:outline-none focus:ring-2 focus:ring-champagne"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden bg-midnight/95 backdrop-blur-xl border-b border-champagne/20 px-6 py-6 transition-all animate-fadeIn"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-cinzel text-sm tracking-[0.2em] text-ivory py-2 border-b border-white/5 hover:text-champagne transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => {
                    onToggleTheme();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel tracking-wider text-champagne bg-champagne/10 border border-champagne/30"
                >
                  {isSunflower ? (
                    <>
                      <SunflowerIcon className="w-4 h-4" />
                      <span>Active: Sunflower Gold Theme</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Active: Classic Midnight Theme</span>
                    </>
                  )}
                  <span className="text-[10px] text-ivory-muted opacity-80">(Tap to switch)</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCustomizer();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel tracking-wider text-champagne bg-champagne/10 border border-champagne/30"
                >
                  <Sliders className="w-4 h-4" />
                  <span>Personalize & Launch Checklist</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-30 p-3 rounded-full bg-midnight-card/90 text-champagne border border-champagne/30 backdrop-blur-md shadow-xl hover:scale-110 hover:border-champagne hover:bg-midnight transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-champagne"
          aria-label="Scroll back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
};
