import React, { useState } from 'react';
import { INITIAL_BIRTHDAY_DATA } from './config/birthdayData';
import type { BirthdayWebsiteConfig, PhotoItem } from './types';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { BirthdayCountdown } from './components/BirthdayCountdown';
import { StoryTimeline } from './components/StoryTimeline';
import { MemoryGallery } from './components/MemoryGallery';
import { LoveLetter } from './components/LoveLetter';
import { BirthdaySurprise } from './components/BirthdaySurprise';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';
import { PhotoLightbox } from './components/PhotoLightbox';
import { CustomizerModal } from './components/CustomizerModal';

export const App: React.FC = () => {
  // Load configuration with persistent local storage
  const [config, setConfig] = useState<BirthdayWebsiteConfig>(() => {
    try {
      const saved = localStorage.getItem('cinematic_birthday_config');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Use initial defaults
    }
    return INITIAL_BIRTHDAY_DATA;
  });

  const [activeLightboxPhoto, setActiveLightboxPhoto] = useState<PhotoItem | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  // Sync state changes with localStorage
  const handleSaveConfig = (newConfig: BirthdayWebsiteConfig) => {
    setConfig(newConfig);
    try {
      localStorage.setItem('cinematic_birthday_config', JSON.stringify(newConfig));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetDefaults = () => {
    setConfig(INITIAL_BIRTHDAY_DATA);
    try {
      localStorage.removeItem('cinematic_birthday_config');
    } catch {
      // Ignore
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-midnight text-ivory font-sans selection:bg-champagne/30 selection:text-champagne-light">
      {/* Background Stardust & Particle Canvas */}
      <StarfieldCanvas />

      {/* Luxury Sticky Navigation */}
      <Navigation
        girlfriendName={config.personal.girlfriendName}
        onOpenCustomizer={() => setCustomizerOpen(true)}
      />

      <main className="relative z-10">
        {/* Full-screen Opening Cinematic Hero */}
        <HeroSection
          girlfriendName={config.personal.girlfriendName}
          badge={config.hero.badge}
          heading={config.hero.heading}
          supportingMessage={config.hero.supportingMessage}
          ctaText={config.hero.ctaText}
          heroPhotoSrc={config.hero.heroPhotoSrc}
          onEnterStory={() => scrollToSection('story')}
        />

        {/* Live Birthday Countdown / Celebration Banner */}
        <BirthdayCountdown
          birthdayDate={config.personal.birthdayDate}
          girlfriendName={config.personal.girlfriendName}
        />

        {/* Complete Love Story Timeline (Chapters 01 - 06) */}
        <StoryTimeline
          chapters={config.chapters}
          photos={config.photos}
          onPhotoClick={(photo) => setActiveLightboxPhoto(photo)}
        />

        {/* Editorial Responsive Memory Gallery */}
        <MemoryGallery
          photos={config.photos}
          chapters={config.chapters}
          onPhotoClick={(photo) => setActiveLightboxPhoto(photo)}
        />

        {/* Personal Love Letter */}
        <LoveLetter
          loveLetter={config.loveLetter}
          yourName={config.personal.yourName}
        />

        {/* Interactive Birthday Surprise Gift Box */}
        <BirthdaySurprise
          surprise={config.surprise}
          onReliveStory={() => scrollToSection('story')}
        />
      </main>

      {/* Footer */}
      <Footer
        girlfriendName={config.personal.girlfriendName}
        yourName={config.personal.yourName}
      />

      {/* Floating Music Player */}
      <MusicPlayer music={config.music} />

      {/* Full-screen Photo Lightbox Modal */}
      {activeLightboxPhoto && (
        <PhotoLightbox
          photo={activeLightboxPhoto}
          photos={config.photos}
          onClose={() => setActiveLightboxPhoto(null)}
          onSelectPhoto={(photo) => setActiveLightboxPhoto(photo)}
        />
      )}

      {/* Personalization and Launch Checklist Modal */}
      <CustomizerModal
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        config={config}
        onSaveConfig={handleSaveConfig}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
};

export default App;
