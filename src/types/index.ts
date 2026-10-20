export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date?: string; // Optional: ISO date string or formatted date
  chapterId: string;
  chapterTitle?: string;
  order: number;
  isFavorite?: boolean;
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  date?: string; // Formatted date or milestone, e.g. "October 14, 2023" or "Forever & Always"
  calendarDate?: string; // Optional YYYY-MM-DD date for date pickers
  description?: string;
  quote?: string;
  closingText?: string;
}

export interface PersonalDetails {
  girlfriendName: string;
  yourName: string;
  birthdayDate: string; // YYYY-MM-DD or ISO string
  firstPhotoDate?: string;
}

export interface LoveLetterConfig {
  title: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export interface SurpriseConfig {
  initialPrompt: string;
  revealTitle: string;
  message: string;
  finalQuote: string;
  featuredPhoto?: string;
  replayButtonText: string;
}

export interface MusicConfig {
  audioSrc: string;
  title: string;
  artist: string;
}

export type ThemeMode = 'sunflower' | 'classic';

export interface BirthdayWebsiteConfig {
  theme?: ThemeMode;
  personal: PersonalDetails;
  hero: {
    badge: string;
    heading: string;
    supportingMessage: string;
    ctaText: string;
    heroPhotoSrc: string;
  };
  chapters: StoryChapter[];
  photos: PhotoItem[];
  loveLetter: LoveLetterConfig;
  surprise: SurpriseConfig;
  music: MusicConfig;
}

