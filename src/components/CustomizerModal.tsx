import React, { useState } from 'react';
import type { BirthdayWebsiteConfig, ThemeMode, StoryChapter, PhotoItem, LoveLetterConfig, MusicConfig } from '../types';
import { SunflowerIcon } from './SunflowerIcon';
import { compressImageFile } from '../utils/imageCompressor';
import {
  X,
  CheckSquare,
  Square,
  Sliders,
  Upload,
  Save,
  RotateCcw,
  Sparkles,
  Calendar,
  Plus,
  Trash2,
  Tag,
  Image as ImageIcon,
  Music,
  Database,
} from 'lucide-react';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BirthdayWebsiteConfig;
  initialTab?: 'theme' | 'hero' | 'details' | 'chapters' | 'photos' | 'letter' | 'music' | 'checklist' | 'deploy';
  onSaveConfig: (newConfig: BirthdayWebsiteConfig) => void;
  onResetDefaults: () => void;
  onOpenVault?: () => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  isOpen,
  onClose,
  config,
  initialTab = 'theme',
  onSaveConfig,
  onResetDefaults,
  onOpenVault,
}) => {
  const [activeTab, setActiveTab] = useState<'theme' | 'hero' | 'details' | 'chapters' | 'photos' | 'letter' | 'music' | 'checklist' | 'deploy'>(initialTab);

  // Local state for theme
  const [theme, setTheme] = useState<ThemeMode>(config.theme || 'sunflower');

  // Local state for hero section
  const [heroBadge, setHeroBadge] = useState(config.hero?.badge || 'MADE WITH LOVE, JUST FOR YOU');
  const [heroHeading, setHeroHeading] = useState(config.hero?.heading || 'Happy Birthday, My Love.');
  const [heroSupportingMessage, setHeroSupportingMessage] = useState(
    config.hero?.supportingMessage || 'Of all the stories in this world, ours will always be my favourite.'
  );
  const [heroCtaText, setHeroCtaText] = useState(config.hero?.ctaText || 'ENTER OUR STORY');
  const [heroPhotoSrc, setHeroPhotoSrc] = useState(config.hero?.heroPhotoSrc || '/images/hero-photo.jpg');

  // Local state for editable details
  const [girlfriendName, setGirlfriendName] = useState(config.personal.girlfriendName);
  const [yourName, setYourName] = useState(config.personal.yourName);
  const [birthdayDate, setBirthdayDate] = useState(config.personal.birthdayDate);
  const [firstPhotoDate, setFirstPhotoDate] = useState(config.personal.firstPhotoDate || '');
  const [chapters, setChapters] = useState<StoryChapter[]>(config.chapters);
  const [loveLetter, setLoveLetter] = useState<LoveLetterConfig>(config.loveLetter);
  const [music, setMusic] = useState<MusicConfig>(config.music || {
    audioSrc: '/audio/romantic-melody.mp3',
    title: 'Our Melody (Romantic Cinematic)',
    artist: 'Acoustic Piano & Strings',
  });




  // Local state for checklist items
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Select your preferred visual atmosphere (Sunflower or Classic theme).', done: false },
    { id: 2, text: 'Replace all placeholders with real names and personal messages.', done: false },
    { id: 3, text: 'Upload real photographs in chronological order.', done: false },
    { id: 4, text: 'Test the gallery and full-screen photo viewer.', done: false },
    { id: 5, text: 'Test the surprise button and replay navigation.', done: false },
    { id: 6, text: 'Check music playback after clicking play.', done: false },
    { id: 7, text: 'Preview the website on a real phone.', done: false },
    { id: 8, text: 'Publish the website and open the live URL in a private/incognito browser window.', done: false },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const toggleChecklist = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleSelectTheme = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    onSaveConfig({ ...config, theme: newTheme });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleHeroPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedUrl = await compressImageFile(file, 1600, 0.85);
        setHeroPhotoSrc(compressedUrl);
        const updatedHero = {
          badge: heroBadge,
          heading: heroHeading,
          supportingMessage: heroSupportingMessage,
          ctaText: heroCtaText,
          heroPhotoSrc: compressedUrl,
        };
        onSaveConfig({
          ...config,
          personal: {
            ...config.personal,
            girlfriendName,
            yourName,
            birthdayDate,
            firstPhotoDate,
          },
          hero: updatedHero,
          chapters,
          loveLetter,
          music,
        });
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 2500);
      } catch (err) {
        console.warn('Hero photo compression failed', err);
      } finally {
        e.target.value = '';
      }
    }
  };

  const handleSaveHero = () => {
    const updatedHero = {
      badge: heroBadge,
      heading: heroHeading,
      supportingMessage: heroSupportingMessage,
      ctaText: heroCtaText,
      heroPhotoSrc,
    };
    onSaveConfig({
      ...config,
      personal: {
        ...config.personal,
        girlfriendName,
        yourName,
        birthdayDate,
        firstPhotoDate,
      },
      hero: updatedHero,
      chapters,
      loveLetter,
      music,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSave = () => {
    const updated: BirthdayWebsiteConfig = {
      ...config,
      theme,
      personal: {
        ...config.personal,
        girlfriendName,
        yourName,
        birthdayDate,
        firstPhotoDate,
      },
      hero: {
        badge: heroBadge,
        heading: heroHeading,
        supportingMessage: heroSupportingMessage,
        ctaText: heroCtaText,
        heroPhotoSrc,
      },
      chapters,
      loveLetter,
      music,
    };
    onSaveConfig(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>, photoId: string) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedUrl = await compressImageFile(file, 1280, 0.82);
        const updatedPhotos = config.photos.map((p) =>
          p.id === photoId ? { ...p, src: compressedUrl } : p
        );
        onSaveConfig({ ...config, photos: updatedPhotos });
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 2500);
      } catch (err) {
        console.warn('Image compression failed', err);
      } finally {
        e.target.value = '';
      }
    }
  };

  const handleSurprisePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedUrl = await compressImageFile(file, 1280, 0.82);
        onSaveConfig({
          ...config,
          surprise: {
            ...config.surprise,
            featuredPhoto: compressedUrl,
          },
        });
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 2500);
      } catch (err) {
        console.warn('Surprise photo upload error', err);
      } finally {
        e.target.value = '';
      }
    }
  };

  const handleCaptionChange = (photoId: string, newCaption: string) => {
    const updatedPhotos = config.photos.map((p) =>
      p.id === photoId ? { ...p, caption: newCaption } : p
    );
    onSaveConfig({ ...config, photos: updatedPhotos });
  };

  const handleChapterChange = (chapterId: string, field: keyof StoryChapter, value: string) => {
    const updated = chapters.map((c) =>
      c.id === chapterId ? { ...c, [field]: value } : c
    );
    setChapters(updated);
    onSaveConfig({ ...config, chapters: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleAddNewChapter = () => {
    const newCount = chapters.length + 1;
    const padNum = String(newCount).padStart(2, '0');
    const newId = `chapter-${Date.now()}`;
    const todayFormatted = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const newChapter: StoryChapter = {
      id: newId,
      number: `CHAPTER ${padNum}`,
      title: `NEW MILESTONE ${padNum}`,
      subtitle: 'Another cherished moment together',
      date: todayFormatted,
      calendarDate: new Date().toISOString().split('T')[0],
      description: 'Write your special memory, trip, or milestone for this chapter here...',
      quote: 'Every chapter with you is my favourite.',
    };

    const updated = [...chapters, newChapter];
    setChapters(updated);
    onSaveConfig({ ...config, chapters: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);

    // Auto-scroll chapter container to bottom
    setTimeout(() => {
      const el = document.getElementById('chapters-list-container');
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  const handleDeleteChapter = (chapterId: string) => {
    if (chapters.length <= 1) return;
    const updated = chapters.filter((c) => c.id !== chapterId);
    setChapters(updated);
    onSaveConfig({ ...config, chapters: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleAddNewPhoto = () => {
    const newIndex = config.photos.length + 1;
    const defaultChapter = chapters[chapters.length - 1] || chapters[0] || {
      id: 'chapter-1',
      title: 'THE BEGINNING',
      number: 'CHAPTER 01',
    };
    const todayFormatted = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const newPhoto: PhotoItem = {
      id: `photo-${Date.now()}`,
      src: '/images/hero-photo.jpg',
      alt: 'Our beautiful memory together',
      caption: 'A wonderful moment that made us smile.',
      date: todayFormatted,
      chapterId: defaultChapter.id,
      chapterTitle: `${defaultChapter.number} — ${defaultChapter.title}`,
      order: newIndex,
    };

    const updatedPhotos = [...config.photos, newPhoto];
    onSaveConfig({ ...config, photos: updatedPhotos });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);

    // Auto-scroll photos container to bottom
    setTimeout(() => {
      const el = document.getElementById('photos-list-container');
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  const handleDeletePhoto = (photoId: string) => {
    if (config.photos.length <= 1) return;
    const updatedPhotos = config.photos.filter((p) => p.id !== photoId);
    onSaveConfig({ ...config, photos: updatedPhotos });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handlePhotoChapterChange = (photoId: string, chapterId: string) => {
    const ch = chapters.find((c) => c.id === chapterId);
    const updatedPhotos = config.photos.map((p) =>
      p.id === photoId
        ? {
            ...p,
            chapterId,
            chapterTitle: ch ? `${ch.number} — ${ch.title}` : p.chapterTitle,
          }
        : p
    );
    onSaveConfig({ ...config, photos: updatedPhotos });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 1500);
  };

  const handlePhotoDateChange = (photoId: string, date: string) => {
    const updatedPhotos = config.photos.map((p) =>
      p.id === photoId ? { ...p, date } : p
    );
    onSaveConfig({ ...config, photos: updatedPhotos });
  };

  const handleLoveLetterFieldChange = (
    field: 'title' | 'salutation' | 'closing' | 'signature',
    value: string
  ) => {
    const updated = { ...loveLetter, [field]: value };
    setLoveLetter(updated);
    onSaveConfig({ ...config, loveLetter: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleParagraphChange = (index: number, value: string) => {
    const updatedParagraphs = [...loveLetter.paragraphs];
    updatedParagraphs[index] = value;
    const updated = { ...loveLetter, paragraphs: updatedParagraphs };
    setLoveLetter(updated);
    onSaveConfig({ ...config, loveLetter: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleAddParagraph = () => {
    const updatedParagraphs = [
      ...loveLetter.paragraphs,
      'Write your next heartfelt thought or memory here...',
    ];
    const updated = { ...loveLetter, paragraphs: updatedParagraphs };
    setLoveLetter(updated);
    onSaveConfig({ ...config, loveLetter: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleDeleteParagraph = (index: number) => {
    if (loveLetter.paragraphs.length <= 1) return;
    const updatedParagraphs = loveLetter.paragraphs.filter((_, i) => i !== index);
    const updated = { ...loveLetter, paragraphs: updatedParagraphs };
    setLoveLetter(updated);
    onSaveConfig({ ...config, loveLetter: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleMusicFieldChange = (field: keyof MusicConfig, value: string) => {
    const updated = { ...music, [field]: value };
    setMusic(updated);
    onSaveConfig({ ...config, music: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleMusicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const resultUrl = uploadEvent.target?.result as string;
        if (resultUrl) {
          const songName = file.name.replace(/\.[^/.]+$/, '');
          const updated: MusicConfig = {
            audioSrc: resultUrl,
            title: songName,
            artist: music.artist || 'Custom Upload',
          };
          setMusic(updated);
          onSaveConfig({ ...config, music: updated });
          setSavedSuccess(true);
          setTimeout(() => setSavedSuccess(false), 2500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSetPresetSong = () => {
    const updated: MusicConfig = {
      audioSrc: "/audio/song.m4a",
      title: "Raataan Lambiyan",
      artist: "Tanishk Bagchi, Jubin Nautiyal, Asees Kaur",
    };
    setMusic(updated);
    onSaveConfig({ ...config, music: updated });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Personalization and Checklist Drawer"
    >
      <div className="bg-midnight-card border border-champagne/30 rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-champagne/15 bg-midnight/80">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-champagne" />
            <h3 className="font-cinzel text-base tracking-wider text-ivory">
              Personalize & Launch Center
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-ivory-muted hover:text-champagne hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-champagne/15 px-6 gap-2 bg-midnight/40 overflow-x-auto">
          {[
            { id: 'theme', label: '🌻 Atmosphere & Theme' },
            { id: 'hero', label: '✨ 1. Hero & Main Photo' },
            { id: 'details', label: '2. Personal Details' },
            { id: 'chapters', label: '3. Story Chapters & Dates' },
            { id: 'photos', label: '4. Photos & Captions' },
            { id: 'letter', label: '5. Love Letter' },
            { id: 'music', label: '6. Background Music' },
            { id: 'checklist', label: '7. Launch Checklist' },
            { id: 'deploy', label: '8. Publish Guide' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`py-3 px-4 font-cinzel text-xs tracking-wider border-b-2 whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'border-champagne text-champagne font-medium'
                  : 'border-transparent text-ivory-muted/70 hover:text-ivory'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {savedSuccess && (
            <div className="p-3 rounded-xl bg-champagne/20 border border-champagne/40 text-champagne-light text-xs font-sans flex items-center gap-2 animate-fadeIn">
              <Sparkles className="w-4 h-4 text-champagne" />
              <span>Theme and settings updated successfully in live preview!</span>
            </div>
          )}

          {/* TAB 0: Theme Selection */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-xl text-ivory mb-1">Choose Aesthetic Theme</h4>
                <p className="text-xs text-ivory-muted/80 leading-relaxed">
                  Switch the overall atmosphere of the website instantly. Changes update immediately with floating particles and matching luxury accents.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Sunflower Theme Card */}
                <div
                  onClick={() => handleSelectTheme('sunflower')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    theme === 'sunflower'
                      ? 'bg-amber-950/40 border-amber-400 shadow-xl shadow-amber-500/10 scale-[1.02]'
                      : 'bg-midnight/70 border-white/10 hover:border-amber-400/40 hover:bg-amber-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <SunflowerIcon className="w-7 h-7" animate={true} />
                      <span className="font-cinzel text-sm font-semibold tracking-wider text-amber-300">
                        Sunflower Gold
                      </span>
                    </div>
                    {theme === 'sunflower' && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-cinzel tracking-wider uppercase bg-amber-400 text-midnight font-bold">
                        Active
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-ivory-muted/90 mb-4 leading-relaxed font-sans">
                    Vibrant golden sunshine, warm roasted espresso earth, velvety honey amber, sunlit cream parchment, and floating full blooming sunflowers.
                  </p>

                  {/* Swatches */}
                  <div className="flex items-center gap-2 pt-2 border-t border-amber-400/20">
                    <span className="text-[10px] text-ivory-muted/60 font-cinzel">Palette:</span>
                    <div className="w-5 h-5 rounded-full bg-[#FACC15] border border-black/40 shadow-sm" title="Sunflower Petal Gold" />
                    <div className="w-5 h-5 rounded-full bg-[#B45309] border border-black/40 shadow-sm" title="Honey Amber" />
                    <div className="w-5 h-5 rounded-full bg-[#100C08] border border-amber-400/30 shadow-sm" title="Roasted Espresso" />
                    <div className="w-5 h-5 rounded-full bg-[#FFFDF5] border border-black/40 shadow-sm" title="Sunlit Ivory" />
                  </div>
                </div>

                {/* 2. Classic Theme Card */}
                <div
                  onClick={() => handleSelectTheme('classic')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                    theme === 'classic'
                      ? 'bg-purple-950/30 border-champagne shadow-xl shadow-champagne/10 scale-[1.02]'
                      : 'bg-midnight/70 border-white/10 hover:border-champagne/40 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl" role="img" aria-label="Stars">✨</span>
                      <span className="font-cinzel text-sm font-semibold tracking-wider text-champagne-light">
                        Midnight Burgundy
                      </span>
                    </div>
                    {theme === 'classic' && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-cinzel tracking-wider uppercase bg-champagne text-midnight font-bold">
                        Active
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-ivory-muted/90 mb-4 leading-relaxed font-sans">
                    Intimate starry midnight sky, rich wine burgundy, warm champagne gold, delicate dusky rose accents, and drifting stardust particles.
                  </p>

                  {/* Swatches */}
                  <div className="flex items-center gap-2 pt-2 border-t border-champagne/20">
                    <span className="text-[10px] text-ivory-muted/60 font-cinzel">Palette:</span>
                    <div className="w-5 h-5 rounded-full bg-[#D9B77E] border border-black/40 shadow-sm" title="Champagne Gold" />
                    <div className="w-5 h-5 rounded-full bg-[#50152B] border border-black/40 shadow-sm" title="Wine Burgundy" />
                    <div className="w-5 h-5 rounded-full bg-[#0B0A10] border border-champagne/30 shadow-sm" title="Deep Midnight" />
                    <div className="w-5 h-5 rounded-full bg-[#C98291] border border-black/40 shadow-sm" title="Soft Rose" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 1: Hero Section & Main Photo */}
          {activeTab === 'hero' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h4 className="font-serif text-xl text-ivory mb-1">Hero Section & Main Photograph</h4>
                <p className="text-xs text-ivory-muted/80 leading-relaxed font-sans">
                  Personalize the first impression your girlfriend sees: her cherished main photograph, her name in cursive script, the top badge, and the heartfelt opening message.
                </p>
              </div>

              {/* Main Photo Card & Uploader */}
              <div className="p-4 sm:p-5 rounded-2xl bg-midnight border border-champagne/25 space-y-4 shadow-lg">
                <span className="font-cinzel text-xs text-champagne tracking-wider uppercase font-semibold block">
                  Featured Hero Photograph
                </span>

                <div className="flex flex-col sm:flex-row items-center gap-5">
                  {/* Photo Preview Thumbnail */}
                  <div className="relative w-32 h-40 sm:w-36 sm:h-44 rounded-xl overflow-hidden border-2 border-champagne/40 bg-midnight-card shrink-0 shadow-xl group">
                    <img
                      key={heroPhotoSrc}
                      src={heroPhotoSrc}
                      alt="Hero preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/hero-photo.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 to-transparent pointer-events-none" />
                    <span className="absolute bottom-2 left-2 right-2 text-[10px] font-cinzel text-champagne text-center truncate">
                      Main Photo
                    </span>
                  </div>

                  {/* Upload Controls & Inputs */}
                  <div className="flex-1 space-y-3 w-full">
                    <div>
                      <label className="block text-xs font-sans text-ivory-muted/90 mb-1.5 font-medium">
                        Option A: Upload High-Resolution Photo From Your Device
                      </label>
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-champagne text-midnight hover:bg-champagne-light text-xs font-cinzel tracking-wider uppercase font-semibold transition-all shadow-md shadow-champagne/20 hover:scale-105">
                        <Upload className="w-4 h-4" />
                        <span>Upload Photo From Computer / Phone</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
                          onChange={handleHeroPhotoUpload}
                        />
                      </label>
                      <span className="text-[10px] text-ivory-muted/60 block mt-1">
                        Instantly optimized and saved directly to your browser persistent vault.
                      </span>
                    </div>

                    <div className="border-t border-white/10 pt-3">
                      <label className="block text-xs font-sans text-ivory-muted/90 mb-1 font-medium">
                        Option B: Local Image Path
                      </label>
                      <input
                        type="text"
                        value={heroPhotoSrc}
                        onChange={(e) => setHeroPhotoSrc(e.target.value)}
                        placeholder="e.g. /images/hero-photo.jpg"
                        className="w-full px-3 py-2 rounded-lg bg-midnight-card border border-champagne/20 text-xs text-ivory focus:border-champagne focus:outline-none font-mono"
                      />
                    </div>

                    {/* Quick Presets */}
                    <div className="pt-1">
                      <span className="text-[10px] font-cinzel text-champagne/70 block mb-1.5">
                        Quick Preset Photos in public/images/:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: '🌻 Sunflower Sunset', path: '/images/sunflower-hero.jpg' },
                          { label: '📸 Hero Photo', path: '/images/hero-photo.jpg' },
                          { label: '✨ First Memory', path: '/images/first-photo.jpg' },
                          { label: '💛 Milestone Photo', path: '/images/milestone-01.jpg' },
                        ].map((preset) => (
                          <button
                            key={preset.path}
                            type="button"
                            onClick={() => setHeroPhotoSrc(preset.path)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-sans transition-all border ${
                              heroPhotoSrc === preset.path
                                ? 'bg-champagne/20 border-champagne text-champagne-light font-medium'
                                : 'bg-midnight-card border-white/10 text-ivory-muted/80 hover:border-champagne/30'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Fields */}
              <div className="space-y-4">
                {/* Girlfriend's Name with Script Preview */}
                <div className="p-4 rounded-xl bg-midnight border border-champagne/20">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-cinzel tracking-wider text-champagne">
                      Her Name / Nickname (Featured in Cursive Typography):
                    </label>
                  </div>
                  <input
                    type="text"
                    value={girlfriendName}
                    onChange={(e) => setGirlfriendName(e.target.value)}
                    placeholder="e.g. Keerthana, Maya, etc."
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight-card border border-champagne/25 text-ivory focus:border-champagne focus:outline-none font-serif text-base"
                  />
                  <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center gap-3">
                    <span className="text-[11px] font-cinzel text-ivory-muted/60">Live Script Preview:</span>
                    <span className="font-script text-2xl sm:text-3xl text-rose leading-none">
                      {girlfriendName || '[HER NAME]'}
                    </span>
                  </div>
                </div>

                {/* Top Badge Text */}
                <div className="p-4 rounded-xl bg-midnight border border-champagne/20">
                  <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                    Top Floating Badge:
                  </label>
                  <input
                    type="text"
                    value={heroBadge}
                    onChange={(e) => setHeroBadge(e.target.value)}
                    placeholder="e.g. MADE WITH LOVE, JUST FOR YOU or YOU ARE MY SUNSHINE"
                    className="w-full px-4 py-2 rounded-xl bg-midnight-card border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-cinzel text-xs tracking-wider"
                  />
                  <span className="text-[10px] text-ivory-muted/60 block mt-1">
                    Displays in the glowing pill badge at the very top of the hero section.
                  </span>
                </div>

                {/* Main Heading */}
                <div className="p-4 rounded-xl bg-midnight border border-champagne/20">
                  <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                    Main Birthday Heading:
                  </label>
                  <input
                    type="text"
                    value={heroHeading}
                    onChange={(e) => setHeroHeading(e.target.value)}
                    placeholder="e.g. Happy Birthday, My Love."
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight-card border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-serif text-lg"
                  />
                </div>

                {/* Supporting Romantic Message */}
                <div className="p-4 rounded-xl bg-midnight border border-champagne/20">
                  <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                    Romantic Supporting Quote / Message:
                  </label>
                  <textarea
                    rows={3}
                    value={heroSupportingMessage}
                    onChange={(e) => setHeroSupportingMessage(e.target.value)}
                    placeholder="e.g. Of all the stories in this world, ours will always be my favourite."
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight-card border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-sans text-sm leading-relaxed resize-none"
                  />
                  <span className="text-[10px] text-ivory-muted/60 block mt-1">
                    Displays in quotes directly above her photograph.
                  </span>
                </div>

                {/* Button CTA Text */}
                <div className="p-4 rounded-xl bg-midnight border border-champagne/20">
                  <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                    CTA Button Text:
                  </label>
                  <input
                    type="text"
                    value={heroCtaText}
                    onChange={(e) => setHeroCtaText(e.target.value)}
                    placeholder="e.g. ENTER OUR STORY"
                    className="w-full px-4 py-2 rounded-xl bg-midnight-card border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-cinzel text-xs tracking-wider"
                  />
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onResetDefaults}
                  className="inline-flex items-center gap-1.5 text-xs text-rose hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Defaults</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveHero}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne text-midnight font-cinzel text-xs tracking-wider uppercase font-semibold hover:bg-champagne-light shadow-lg shadow-champagne/20 hover:scale-105 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Hero Section</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Personal Details */}
          {activeTab === 'details' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                  Girlfriend's Name:
                </label>
                <input
                  type="text"
                  value={girlfriendName}
                  onChange={(e) => setGirlfriendName(e.target.value)}
                  placeholder="e.g. Maya, Elena, etc."
                  className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-serif text-base"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                  Your Name:
                </label>
                <input
                  type="text"
                  value={yourName}
                  onChange={(e) => setYourName(e.target.value)}
                  placeholder="e.g. Liam, Alexander, etc."
                  className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-serif text-base"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                    Birthday Date:
                  </label>
                  <input
                    type="date"
                    value={birthdayDate}
                    onChange={(e) => setBirthdayDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-sans text-sm"
                  />
                  <span className="text-[10px] text-ivory-muted/60 mt-1 block">
                    Powers the real-time countdown.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-cinzel tracking-wider text-champagne mb-1.5">
                    First Photo Date (Optional):
                  </label>
                  <input
                    type="text"
                    value={firstPhotoDate}
                    onChange={(e) => setFirstPhotoDate(e.target.value)}
                    placeholder="e.g. October 12, 2023"
                    className="w-full px-4 py-2.5 rounded-xl bg-midnight border border-champagne/20 text-ivory focus:border-champagne focus:outline-none font-sans text-sm"
                  />
                  <span className="text-[10px] text-ivory-muted/60 mt-1 block">
                    Displayed with Chapter 01 photo.
                  </span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={onResetDefaults}
                  className="inline-flex items-center gap-1.5 text-xs text-rose hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Defaults</span>
                </button>

                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-champagne text-midnight font-cinzel text-xs tracking-wider uppercase font-semibold hover:bg-champagne-light shadow-lg shadow-champagne/20"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Details</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Story Chapters & Dates */}
          {activeTab === 'chapters' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-xl text-ivory mb-1">Story Chapters & Calendar Dates</h4>
                <p className="text-xs text-ivory-muted/80 leading-relaxed font-sans">
                  Personalize the story chapters, set key milestone dates (e.g., anniversary, first date, trips, or &ldquo;Forever & Always&rdquo;), or add brand new chapters anytime.
                </p>
              </div>

              <div id="chapters-list-container" className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                {chapters.map((ch) => (
                  <div
                    key={ch.id}
                    className="p-4 rounded-xl bg-midnight border border-champagne/20 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
                      <span className="font-cinzel text-xs font-semibold tracking-wider text-champagne">
                        {ch.number}
                      </span>

                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-champagne shrink-0" />
                        <span className="text-[11px] text-ivory-muted/70 font-sans">Date:</span>
                        <input
                          type="text"
                          value={ch.date || ''}
                          onChange={(e) => handleChapterChange(ch.id, 'date', e.target.value)}
                          placeholder="e.g. October 14, 2023"
                          className="px-2.5 py-1 rounded-md bg-midnight-card border border-champagne/25 text-xs text-ivory focus:border-champagne focus:outline-none font-sans"
                        />
                        {chapters.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteChapter(ch.id)}
                            title="Delete this chapter"
                            className="p-1 rounded-md text-ivory-muted/40 hover:text-rose hover:bg-rose/10 transition-colors ml-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                          Chapter Title:
                        </label>
                        <input
                          type="text"
                          value={ch.title}
                          onChange={(e) => handleChapterChange(ch.id, 'title', e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-serif"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                          Subtitle:
                        </label>
                        <input
                          type="text"
                          value={ch.subtitle}
                          onChange={(e) => handleChapterChange(ch.id, 'subtitle', e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                        Featured Romantic Quote (Italicized Quote on Timeline):
                      </label>
                      <input
                        type="text"
                        value={ch.quote || ''}
                        onChange={(e) => handleChapterChange(ch.id, 'quote', e.target.value)}
                        placeholder="e.g. Some moments seem ordinary when they happen. Later, they become the beginning of everything."
                        className="w-full px-3 py-1.5 rounded-lg bg-midnight-card border border-champagne/30 text-xs text-champagne-light focus:border-champagne focus:outline-none font-serif italic"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                        Description / Story Memory:
                      </label>
                      <textarea
                        rows={2}
                        value={ch.description || ''}
                        onChange={(e) => handleChapterChange(ch.id, 'description', e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-sans resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                        Closing Heart Note / Special Line (Optional):
                      </label>
                      <input
                        type="text"
                        value={ch.closingText || ''}
                        onChange={(e) => handleChapterChange(ch.id, 'closingText', e.target.value)}
                        placeholder="e.g. The spark that started our galaxy."
                        className="w-full px-3 py-1.5 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory-muted/90 focus:border-champagne focus:outline-none font-sans"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Chapter & Date Button */}
              <div className="pt-2 border-t border-champagne/15">
                <button
                  type="button"
                  onClick={handleAddNewChapter}
                  className="w-full py-3.5 px-4 rounded-xl border-2 border-dashed border-champagne/40 hover:border-champagne bg-champagne/10 hover:bg-champagne/20 text-champagne-light hover:text-champagne font-cinzel text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-black/30"
                >
                  <Plus className="w-4 h-4 text-champagne group-hover:scale-125 transition-transform" />
                  <span className="font-semibold">+ Add New Story Chapter & Date</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Photo Manager */}
          {activeTab === 'photos' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-xl text-ivory mb-1">Photos & Captions</h4>
                  <p className="text-xs text-ivory-muted/80 leading-relaxed font-sans">
                    Upload real photos, assign them to chapters, customize captions and dates, or add extra photos anytime.
                  </p>
                </div>

                {onOpenVault && (
                  <button
                    type="button"
                    onClick={onOpenVault}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-champagne text-midnight text-xs font-cinzel tracking-wider uppercase font-semibold hover:bg-champagne-light transition-all shadow-md self-start sm:self-auto"
                  >
                    <Database className="w-3.5 h-3.5" />
                    <span>Open Memory Vault</span>
                  </button>
                )}
              </div>

              <div id="photos-list-container" className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[50vh] overflow-y-auto pr-1">
                {config.photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="p-3.5 rounded-xl bg-midnight border border-champagne/20 flex flex-col gap-2.5 shadow-md"
                  >
                    {/* Header: Chapter selector and delete button */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-1 min-w-0">
                        <Tag className="w-3 h-3 text-champagne shrink-0" />
                        <select
                          value={photo.chapterId}
                          onChange={(e) => handlePhotoChapterChange(photo.id, e.target.value)}
                          className="w-full bg-midnight-card border border-champagne/25 rounded-md px-2 py-1 text-[11px] font-cinzel text-champagne focus:border-champagne focus:outline-none truncate"
                        >
                          {chapters.map((ch) => (
                            <option key={ch.id} value={ch.id} className="bg-midnight text-ivory">
                              {ch.number} — {ch.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {config.photos.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeletePhoto(photo.id)}
                          title="Delete photo"
                          className="p-1 rounded-md text-ivory-muted/40 hover:text-rose hover:bg-rose/10 transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Thumbnail & Upload */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-12 h-12 rounded-lg bg-midnight-card border border-champagne/20 overflow-hidden shrink-0 relative flex items-center justify-center">
                        {photo.src ? (
                          <img
                            key={photo.src}
                            src={photo.src}
                            alt={photo.caption}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/hero-photo.jpg';
                            }}
                          />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-champagne/40" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-champagne/15 text-champagne hover:bg-champagne/25 text-[11px] font-sans transition-colors">
                          <Upload className="w-3 h-3" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
                            onChange={(e) => handlePhotoUpload(e, photo.id)}
                          />
                        </label>
                        <div className="text-[10px] text-ivory-muted/60 font-mono truncate mt-1">
                          {photo.src.startsWith('data:') ? 'Custom Uploaded Photo (Saved in Vault)' : photo.src}
                        </div>
                      </div>
                    </div>

                    {/* Caption input */}
                    <div>
                      <label className="block text-[10px] font-cinzel text-champagne/70 mb-1">
                        Caption:
                      </label>
                      <input
                        type="text"
                        value={photo.caption}
                        onChange={(e) => handleCaptionChange(photo.id, e.target.value)}
                        placeholder="Photo caption..."
                        className="w-full px-2.5 py-1.5 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-sans"
                      />
                    </div>

                    {/* Date input */}
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-champagne shrink-0" />
                      <input
                        type="text"
                        value={photo.date || ''}
                        onChange={(e) => handlePhotoDateChange(photo.id, e.target.value)}
                        placeholder="Photo date (e.g. October 14, 2023)..."
                        className="w-full px-2.5 py-1 rounded-md bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-sans"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Surprise Box Featured Photo Card */}
              <div className="p-4 rounded-xl bg-midnight border border-champagne/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-midnight-card border border-champagne/25 overflow-hidden shrink-0 flex items-center justify-center">
                    {config.surprise?.featuredPhoto ? (
                      <img
                        key={config.surprise.featuredPhoto}
                        src={config.surprise.featuredPhoto}
                        alt="Surprise reveal photo"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/surprise-photo.jpg';
                        }}
                      />
                    ) : (
                      <Sparkles className="w-6 h-6 text-champagne" />
                    )}
                  </div>
                  <div>
                    <h5 className="font-cinzel text-xs text-champagne tracking-wider uppercase font-semibold">
                      Grand Finale Surprise Photo
                    </h5>
                    <p className="text-[11px] text-ivory-muted/70 font-sans">
                      The emotional climax photo revealed when she unwraps the birthday gift box.
                    </p>
                  </div>
                </div>

                <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-champagne text-midnight text-xs font-cinzel tracking-wider uppercase font-semibold hover:bg-champagne-light transition-all shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Update Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
                    onChange={handleSurprisePhotoUpload}
                  />
                </label>
              </div>

              {/* Add Extra Photo Button */}
              <div className="pt-2 border-t border-champagne/15">
                <button
                  type="button"
                  onClick={handleAddNewPhoto}
                  className="w-full py-3.5 px-4 rounded-xl border-2 border-dashed border-champagne/40 hover:border-champagne bg-champagne/10 hover:bg-champagne/20 text-champagne-light hover:text-champagne font-cinzel text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-black/30"
                >
                  <Plus className="w-4 h-4 text-champagne group-hover:scale-125 transition-transform" />
                  <span className="font-semibold">+ Add Extra Photo</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: Love Letter */}
          {activeTab === 'letter' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-xl text-ivory mb-1">Personal Love Letter</h4>
                <p className="text-xs text-ivory-muted/80 leading-relaxed font-sans">
                  Customize the title, salutation, paragraphs, closing, and signature. Changes appear immediately on the parchment letter with live preview.
                </p>
              </div>

              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                      Letter Title:
                    </label>
                    <input
                      type="text"
                      value={loveLetter.title}
                      onChange={(e) => handleLoveLetterFieldChange('title', e.target.value)}
                      placeholder="e.g. A LETTER FROM MY HEART"
                      className="w-full px-3 py-1.5 rounded-lg bg-midnight border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-serif"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                      Salutation / Greeting:
                    </label>
                    <input
                      type="text"
                      value={loveLetter.salutation}
                      onChange={(e) => handleLoveLetterFieldChange('salutation', e.target.value)}
                      placeholder="e.g. My love,"
                      className="w-full px-3 py-1.5 rounded-lg bg-midnight border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-serif"
                    />
                  </div>
                </div>

                {/* Paragraphs */}
                <div className="space-y-3">
                  <label className="block text-[11px] font-cinzel text-champagne/80">
                    Letter Paragraphs ({loveLetter.paragraphs.length}):
                  </label>
                  {loveLetter.paragraphs.map((para, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-midnight border border-champagne/15 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-cinzel text-champagne">
                        <span>Paragraph {idx + 1}</span>
                        {loveLetter.paragraphs.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteParagraph(idx)}
                            className="p-1 text-ivory-muted/40 hover:text-rose hover:bg-rose/10 rounded transition-colors"
                            title="Delete paragraph"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={3}
                        value={para}
                        onChange={(e) => handleParagraphChange(idx, e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-serif resize-none leading-relaxed"
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={handleAddParagraph}
                    className="w-full py-2.5 px-3 rounded-xl border border-dashed border-champagne/40 hover:border-champagne bg-champagne/10 hover:bg-champagne/20 text-champagne-light text-xs font-cinzel uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5 text-champagne" />
                    <span>+ Add Paragraph</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-champagne/15">
                  <div>
                    <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                      Closing Phrase:
                    </label>
                    <input
                      type="text"
                      value={loveLetter.closing}
                      onChange={(e) => handleLoveLetterFieldChange('closing', e.target.value)}
                      placeholder="e.g. With all my love,"
                      className="w-full px-3 py-1.5 rounded-lg bg-midnight border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-serif"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-cinzel text-champagne/80 mb-1">
                      Signature Name:
                    </label>
                    <input
                      type="text"
                      value={loveLetter.signature}
                      onChange={(e) => handleLoveLetterFieldChange('signature', e.target.value)}
                      placeholder="e.g. Liam, Alexander, etc."
                      className="w-full px-3 py-1.5 rounded-lg bg-midnight border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-script text-base text-rose"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Background Music */}
          {activeTab === 'music' && (
            <div className="space-y-5">
              <div>
                <h4 className="font-serif text-xl text-ivory mb-1">Background Song & Melody</h4>
                <p className="text-xs text-ivory-muted/80 leading-relaxed font-sans">
                  Choose the romantic song that plays in the background. You can upload an audio file directly from your computer, link to any local file, or use the detected song.
                </p>
              </div>

              {/* Detected Song Quick-Select Banner */}
              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                    <Music className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-cinzel text-xs font-semibold text-amber-300 block">
                      Detected Song in public/audio/
                    </span>
                    <span className="text-xs text-ivory font-serif block truncate max-w-[280px]">
                      Raataan Lambiyan (Shershaah)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSetPresetSong}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-midnight font-cinzel text-xs font-bold uppercase tracking-wider transition-all shadow-md shrink-0"
                >
                  Apply This Song
                </button>
              </div>

              {/* Audio Upload & Path Card */}
              <div className="p-4 rounded-xl bg-midnight border border-champagne/20 space-y-4">
                <div>
                  <label className="block text-xs font-cinzel text-champagne mb-1.5">
                    Option A: Upload Audio File (MP3, M4A, WAV):
                  </label>
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-champagne/15 hover:bg-champagne/25 text-champagne border border-champagne/30 text-xs font-sans transition-all">
                    <Upload className="w-4 h-4" />
                    <span>Upload Song From Device</span>
                    <input
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={handleMusicUpload}
                    />
                  </label>
                  <span className="text-[10px] text-ivory-muted/60 block mt-1.5">
                    Uploads directly into browser memory for immediate playback.
                  </span>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <label className="block text-xs font-cinzel text-champagne mb-1.5">
                    Option B: Audio File Path in Project:
                  </label>
                  <input
                    type="text"
                    value={music.audioSrc}
                    onChange={(e) => handleMusicFieldChange('audioSrc', e.target.value)}
                    placeholder="e.g. /audio/my-song.mp3"
                    className="w-full px-3 py-2 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-mono"
                  />
                  <span className="text-[10px] text-ivory-muted/60 block mt-1">
                    Drop your audio file into <code className="text-champagne font-mono">public/audio/</code> and enter the path here.
                  </span>
                </div>
              </div>

              {/* Song Meta Card */}
              <div className="p-4 rounded-xl bg-midnight border border-champagne/20 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-cinzel text-champagne mb-1">
                      Song Title:
                    </label>
                    <input
                      type="text"
                      value={music.title}
                      onChange={(e) => handleMusicFieldChange('title', e.target.value)}
                      placeholder="e.g. Raataan Lambiyan / Perfect"
                      className="w-full px-3 py-2 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-serif"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-cinzel text-champagne mb-1">
                      Artist / Singer Name:
                    </label>
                    <input
                      type="text"
                      value={music.artist}
                      onChange={(e) => handleMusicFieldChange('artist', e.target.value)}
                      placeholder="e.g. Jubin Nautiyal & Asees Kaur"
                      className="w-full px-3 py-2 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none font-sans"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Launch Checklist */}
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-burgundy/30 border border-champagne/20 text-xs text-ivory-muted">
                Review and complete these 7 mandatory tasks before unveiling the website to your girlfriend.
              </div>

              <div className="space-y-2.5">
                {checklist.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => toggleChecklist(item.id)}
                    className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                      item.done
                        ? 'bg-champagne/10 border-champagne/40 text-ivory'
                        : 'bg-midnight border-white/10 text-ivory-muted hover:border-champagne/30'
                    }`}
                  >
                    {item.done ? (
                      <CheckSquare className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-ivory-muted/60 shrink-0 mt-0.5" />
                    )}
                    <span className={`text-xs sm:text-sm font-sans ${item.done ? 'line-through text-champagne-light/70' : ''}`}>
                      {item.id}. {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Publishing & Privacy Guide */}
          {activeTab === 'deploy' && (
            <div className="space-y-4 text-xs sm:text-sm font-sans text-ivory-muted/90 leading-relaxed">
              <h4 className="font-cinzel text-champagne text-sm uppercase">
                Publishing & Privacy Instructions
              </h4>
              <p>
                1. <strong>Local Photo Placement:</strong> Place your JPG/PNG files in <code className="text-champagne font-mono">public/images/</code> and your romantic audio in <code className="text-champagne font-mono">public/audio/</code>.
              </p>
              <p>
                2. <strong>Testing in Incognito:</strong> Once published, open the live link in an incognito/private browser window to experience the site exactly as your girlfriend will.
              </p>
              <p>
                3. <strong>Privacy Note:</strong> This site contains no third-party trackers, public uploads, or analytics. Treat your girlfriend's photos and words with absolute privacy.
              </p>
              <p>
                4. <strong>Republishing:</strong> Any updates made to code or photos can be redeployed at any time.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-champagne/15 bg-midnight/80 flex items-center justify-between">
          <span className="text-[11px] text-ivory-muted/60 font-sans">
            Personalization changes sync immediately with the preview.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-champagne/15 hover:bg-champagne/25 text-champagne text-xs font-cinzel tracking-wider uppercase border border-champagne/30"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
};
