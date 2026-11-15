import type { BirthdayWebsiteConfig } from '../types';
import { INITIAL_BIRTHDAY_DATA } from '../config/birthdayData';

const DB_NAME = 'CinematicBirthdayVault';
const STORE_NAME = 'vault_data';
const DB_VERSION = 1;
const LOCAL_STORAGE_KEY = 'cinematic_birthday_config';

/**
 * Open or create IndexedDB instance for high-capacity photo storage.
 * IndexedDB bypasses the strict 5MB quota of localStorage, allowing
 * dozens or hundreds of high-res photos without crashing or failing silently.
 */
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error || new Error('Failed to open IndexedDB'));
    };
  });
}

/**
 * Save birthday configuration with photos directly to IndexedDB
 * and mirror safely to localStorage (with large photos stripped if quota exceeded).
 */
export async function saveVaultConfig(config: BirthdayWebsiteConfig): Promise<boolean> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const req = store.put(config, 'current_config');

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });

    // Also mirror to localStorage safely
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // If full config exceeds 5MB localStorage quota, save config with lightweight photo placeholders in localStorage
      try {
        const lightweightConfig: BirthdayWebsiteConfig = {
          ...config,
          photos: config.photos.map((p) => ({
            ...p,
            src: p.src.startsWith('data:') ? '/images/hero-photo.jpg' : p.src,
          })),
          hero: {
            ...config.hero,
            heroPhotoSrc: config.hero.heroPhotoSrc.startsWith('data:')
              ? '/images/hero-photo.jpg'
              : config.hero.heroPhotoSrc,
          },
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(lightweightConfig));
      } catch {
        // Safe to ignore localStorage if IndexedDB has the true full data
      }
    }

    return true;
  } catch (err) {
    console.warn('[VaultStorage] IndexedDB save failed, falling back to localStorage only', err);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
      return true;
    } catch (localErr) {
      console.error('[VaultStorage] Fatal: Both IndexedDB and localStorage save failed', localErr);
      return false;
    }
  }
}

/**
 * Load saved birthday configuration from IndexedDB, falling back to localStorage
 * and finally to INITIAL_BIRTHDAY_DATA.
 */
export async function loadVaultConfig(): Promise<BirthdayWebsiteConfig | null> {
  try {
    const db = await openDB();
    const stored = await new Promise<BirthdayWebsiteConfig | undefined>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const req = store.get('current_config');

      req.onsuccess = () => resolve(req.result as BirthdayWebsiteConfig | undefined);
      req.onerror = () => reject(req.error);
    });

    if (stored) {
      return mergeWithDefaults(stored);
    }
  } catch (err) {
    console.info('[VaultStorage] Reading from localStorage fallback', err);
  }

  // Fallback to localStorage
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return mergeWithDefaults(parsed);
    }
  } catch {
    // Return null to use defaults
  }

  return null;
}

/**
 * Helper to ensure saved data retains default fields if any are missing
 */
export function mergeWithDefaults(saved: Partial<BirthdayWebsiteConfig>): BirthdayWebsiteConfig {
  return {
    ...INITIAL_BIRTHDAY_DATA,
    ...saved,
    personal: {
      ...INITIAL_BIRTHDAY_DATA.personal,
      ...(saved.personal || {}),
    },
    hero: {
      ...INITIAL_BIRTHDAY_DATA.hero,
      ...(saved.hero || {}),
    },
    chapters: saved.chapters && saved.chapters.length > 0 ? saved.chapters : INITIAL_BIRTHDAY_DATA.chapters,
    photos: saved.photos && saved.photos.length > 0 ? saved.photos : INITIAL_BIRTHDAY_DATA.photos,
    loveLetter: {
      ...INITIAL_BIRTHDAY_DATA.loveLetter,
      ...(saved.loveLetter || {}),
    },
    surprise: {
      ...INITIAL_BIRTHDAY_DATA.surprise,
      ...(saved.surprise || {}),
    },
    music: {
      ...INITIAL_BIRTHDAY_DATA.music,
      ...(saved.music || {}),
    },
    theme: saved.theme || INITIAL_BIRTHDAY_DATA.theme || 'sunflower',
  };
}

/**
 * Clear vault storage and reset website to original codebase defaults.
 */
export async function clearVaultConfig(): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const req = store.delete('current_config');

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn('[VaultStorage] Failed to clear IndexedDB', err);
  }

  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

/**
 * Export full configuration with all photos and text as a downloadable JSON backup.
 */
export function exportVaultBackup(config: BirthdayWebsiteConfig, filename = 'birthday-website-vault-backup.json') {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(config, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', filename);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/**
 * Import configuration from an exported JSON backup file.
 */
export function importVaultBackup(file: File): Promise<BirthdayWebsiteConfig> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const parsed = JSON.parse(text);
        const merged = mergeWithDefaults(parsed);
        resolve(merged);
      } catch {
        reject(new Error('Invalid backup file format. Please upload a valid JSON backup.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsText(file);
  });
}

/**
 * Calculate total photos count and estimated storage usage.
 */
export function calculateStorageStats(config: BirthdayWebsiteConfig): {
  photoCount: number;
  uploadedCount: number;
  estimatedSizeKB: number;
} {
  const photos = config.photos || [];
  const heroIsUploaded = config.hero?.heroPhotoSrc?.startsWith('data:') ? 1 : 0;
  const uploadedPhotosCount = photos.filter((p) => p.src.startsWith('data:')).length + heroIsUploaded;

  let totalChars = 0;
  if (config.hero?.heroPhotoSrc) totalChars += config.hero.heroPhotoSrc.length;
  photos.forEach((p) => {
    if (p.src) totalChars += p.src.length;
  });

  const estimatedSizeKB = Math.round(totalChars / 1024);

  return {
    photoCount: photos.length + (config.hero?.heroPhotoSrc ? 1 : 0),
    uploadedCount: uploadedPhotosCount,
    estimatedSizeKB,
  };
}
