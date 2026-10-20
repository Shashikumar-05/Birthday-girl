import type { BirthdayWebsiteConfig } from '../types';

/**
 * =========================================================================
 * MASTER CONFIGURATION MODULE
 * =========================================================================
 * Replace any placeholder values with your girlfriend's real name,
 * your name, your anniversary/first photo dates, and your photos!
 *
 * To add real photos:
 * 1. Place your JPG/PNG files inside the `public/images/` folder
 * 2. Update the `src` paths in the `photos` array below, OR
 * 3. Use the in-app "Edit / Personalize" button to preview and customize live!
 * =========================================================================
 */

export const INITIAL_BIRTHDAY_DATA: BirthdayWebsiteConfig = {
  personal: {
    girlfriendName: "[HER NAME]",
    yourName: "[YOUR NAME]",
    birthdayDate: "2026-10-25", // Format: YYYY-MM-DD or customize as needed
    firstPhotoDate: "[FIRST PHOTO DATE, IF KNOWN]",
  },

  hero: {
    badge: "MADE WITH LOVE, JUST FOR YOU",
    heading: "Happy Birthday, My Love.",
    supportingMessage: "Of all the stories in this world, ours will always be my favourite.",
    ctaText: "ENTER OUR STORY",
    heroPhotoSrc: "/images/hero-photo.jpg",
  },

  chapters: [
    {
      id: "chapter-1",
      number: "CHAPTER 01",
      title: "THE BEGINNING",
      subtitle: "Where our journey started",
      quote: "Some moments seem ordinary when they happen. Later, they become the beginning of everything.",
      description: "The very first time our worlds crossed paths. A single photograph that started the most meaningful story of my life.",
    },
    {
      id: "chapter-2",
      number: "CHAPTER 02",
      title: "OUR EARLY DAYS",
      subtitle: "First smiles, quiet conversations, and late-night calls",
      quote: "Before I knew it, every passing day was better just because you were in it.",
      description: "Our early selfies, our first outings, and the quiet moments that gently brought our hearts closer together.",
    },
    {
      id: "chapter-3",
      number: "CHAPTER 03",
      title: "LITTLE THINGS, BIG MEMORIES",
      subtitle: "Unplanned laughter & everyday magic",
      quote: "It was never just about the places we went, but the way you made every ordinary place feel magical.",
      description: "Funny candid moments, everyday walks, shared meals, spontaneous laughs, and little celebrations that mean the world.",
    },
    {
      id: "chapter-4",
      number: "CHAPTER 04",
      title: "OUR JOURNEY",
      subtitle: "Walking side by side through life",
      quote: "With you, every adventure feels warmer, every challenge feels lighter, and every dream feels closer.",
      description: "The milestones, travels, quiet victories, and beautiful days that represent how much we have grown together.",
    },
    {
      id: "chapter-5",
      number: "CHAPTER 05",
      title: "US, TODAY",
      subtitle: "Grateful for every second with you",
      quote: "Loving you is the easiest, most natural, and most beautiful choice I get to make every single day.",
      description: "Our latest photographs, capturing the depth, comfort, and joy of who we are right now.",
    },
    {
      id: "chapter-6",
      number: "CHAPTER 06",
      title: "TO BE CONTINUED",
      subtitle: "The promise of tomorrow",
      quote: "We have made so many memories, and there are still so many beautiful chapters waiting for us.",
      closingText: "We have made so many memories, and there are still so many beautiful chapters waiting for us.",
      description: "This is not the end of a story—it is simply the promise of a lifetime of adventures yet to be written.",
    },
  ],

  photos: [
    {
      id: "photo-01",
      src: "/images/first-photo.jpg",
      alt: "Our very first photograph together",
      caption: "Some moments seem ordinary when they happen. Later, they become the beginning of everything.",
      date: "[FIRST PHOTO DATE, IF KNOWN]",
      chapterId: "chapter-1",
      chapterTitle: "CHAPTER 01 — THE BEGINNING",
      order: 1,
      isFavorite: true,
    },
    {
      id: "photo-02",
      src: "/images/early-memory-01.jpg",
      alt: "One of our earliest memories and shared smiles",
      caption: "Those first few dates where time seemed to stop whenever we talked.",
      date: "",
      chapterId: "chapter-2",
      chapterTitle: "CHAPTER 02 — OUR EARLY DAYS",
      order: 2,
    },
    {
      id: "photo-03",
      src: "/images/early-memory-02.jpg",
      alt: "An early outing full of warmth and laughter",
      caption: "Learning all your favorite songs, your favorite places, and your brightest smiles.",
      date: "",
      chapterId: "chapter-2",
      chapterTitle: "CHAPTER 02 — OUR EARLY DAYS",
      order: 3,
    },
    {
      id: "photo-04",
      src: "/images/memory-01.jpg",
      alt: "A candid, funny everyday moment",
      caption: "The spontaneous, unscripted moments that remind me why I fell in love with you.",
      date: "",
      chapterId: "chapter-3",
      chapterTitle: "CHAPTER 03 — LITTLE THINGS, BIG MEMORIES",
      order: 4,
    },
    {
      id: "photo-05",
      src: "/images/memory-02.jpg",
      alt: "A sweet celebration together",
      caption: "Every celebration is better with you by my side.",
      date: "",
      chapterId: "chapter-3",
      chapterTitle: "CHAPTER 03 — LITTLE THINGS, BIG MEMORIES",
      order: 5,
    },
    {
      id: "photo-06",
      src: "/images/journey-01.jpg",
      alt: "Our journey together",
      caption: "Hand in hand, building a life and dreams side by side.",
      date: "",
      chapterId: "chapter-4",
      chapterTitle: "CHAPTER 04 — OUR JOURNEY",
      order: 6,
    },
    {
      id: "photo-07",
      src: "/images/latest-photo.jpg",
      alt: "Us today, our latest memories",
      caption: "Right here, right now, loving you more with each passing day.",
      date: "",
      chapterId: "chapter-5",
      chapterTitle: "CHAPTER 05 — US, TODAY",
      order: 7,
      isFavorite: true,
    },
    {
      id: "photo-08",
      src: "/images/favourite-recent-photo.jpg",
      alt: "Our favourite recent photograph looking toward the future",
      caption: "We have made so many memories, and there are still so many beautiful chapters waiting for us.",
      date: "",
      chapterId: "chapter-6",
      chapterTitle: "CHAPTER 06 — TO BE CONTINUED",
      order: 8,
      isFavorite: true,
    },
  ],

  loveLetter: {
    title: "A LETTER FROM MY HEART",
    salutation: "My love,",
    paragraphs: [
      "Happy Birthday to the person who makes my world feel more beautiful.",
      "When I look at our first photograph and compare it with the memories we have made since then, I realize how much every little moment means to me.",
      "Every smile, every conversation, every photograph, and every moment we have shared has become a part of a story I will always treasure.",
      "Today, I wish you happiness beyond your imagination, courage to follow your dreams, and strength to overcome every challenge.",
      "I hope you always remember how special you are and how much your happiness matters.",
      "If I could give you one gift, it would be the ability to see yourself through my eyes. Then you would understand how precious you are to me.",
      "Happy Birthday, my love. Thank you for being part of my story.",
      "And whatever beautiful chapters life brings next, I hope they are filled with reasons for us to smile.",
    ],
    closing: "With all my love,",
    signature: "[YOUR NAME]",
  },

  surprise: {
    initialPrompt: "THERE IS ONE MORE THING...",
    revealTitle: "Happy Birthday, Beautiful",
    message: "You are the brightest light in my life, and today is all about celebrating the incredible person you are.",
    finalQuote: "If I could choose one place to return to again and again, it would be every moment that brought me closer to you.",
    featuredPhoto: "/images/surprise-photo.jpg",
    replayButtonText: "RELIVE OUR STORY",
  },

  music: {
    audioSrc: "/audio/romantic-melody.mp3",
    title: "Our Melody (Romantic Cinematic)",
    artist: "Acoustic Piano & Strings",
  },
};
