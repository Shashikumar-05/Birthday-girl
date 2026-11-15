import React, { useState, useRef } from 'react';
import type { BirthdayWebsiteConfig, PhotoItem, StoryChapter } from '../types';
import { compressImageFile } from '../utils/imageCompressor';
import { exportVaultBackup, calculateStorageStats } from '../utils/vaultStorage';
import {
  X,
  Upload,
  Image as ImageIcon,
  Trash2,
  Download,
  RotateCcw,
  Sparkles,
  Calendar,
  CheckCircle,
  Database,
  Layers,
} from 'lucide-react';

interface InfiniteMemoryVaultProps {
  isOpen: boolean;
  onClose: () => void;
  config: BirthdayWebsiteConfig;
  onSaveConfig: (newConfig: BirthdayWebsiteConfig) => void;
  onResetDefaults: () => void;
}

export const InfiniteMemoryVault: React.FC<InfiniteMemoryVaultProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onResetDefaults,
}) => {
  const [selectedChapterFilter, setSelectedChapterFilter] = useState<string>('all');
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const batchInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const storageStats = calculateStorageStats(config);
  const chapters: StoryChapter[] = config.chapters || [];
  const photos: PhotoItem[] = config.photos || [];

  const filteredPhotos =
    selectedChapterFilter === 'all'
      ? photos
      : photos.filter((p) => p.chapterId === selectedChapterFilter);

  const showTempMessage = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3000);
  };

  // Upload single photo replace
  const handleSinglePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    photoId: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const compressed = await compressImageFile(file, 1280, 0.82);
      const updated = photos.map((p) =>
        p.id === photoId ? { ...p, src: compressed } : p
      );
      onSaveConfig({ ...config, photos: updated });
      showTempMessage('Photo successfully updated in vault!');
    } catch (err) {
      console.error('Failed to update photo', err);
      showTempMessage('Failed to update photo. Please try another image.');
    } finally {
      setIsProcessing(false);
      e.target.value = ''; // Reset input so same file can be picked again
    }
  };

  // Batch upload multiple photos at once
  const handleBatchUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      setIsProcessing(true);
      const newPhotoItems: PhotoItem[] = [];
      const defaultChapter =
        chapters.find((c) => c.id === selectedChapterFilter) ||
        chapters[chapters.length - 1] ||
        chapters[0] || {
          id: 'chapter-1',
          number: 'CHAPTER 01',
          title: 'THE BEGINNING',
        };

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const compressed = await compressImageFile(file, 1280, 0.82);
        const fileNameWithoutExt = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');

        newPhotoItems.push({
          id: `photo-vault-${Date.now()}-${i}`,
          src: compressed,
          alt: fileNameWithoutExt || 'Cherished birthday memory',
          caption: fileNameWithoutExt ? `A treasured moment: ${fileNameWithoutExt}` : 'Every memory with you is pure gold.',
          date: new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          }),
          chapterId: defaultChapter.id,
          chapterTitle: `${defaultChapter.number} — ${defaultChapter.title}`,
          order: photos.length + i + 1,
        });
      }

      const updatedPhotos = [...photos, ...newPhotoItems];
      onSaveConfig({ ...config, photos: updatedPhotos });
      showTempMessage(`Added ${newPhotoItems.length} photos to Memory Vault!`);
    } catch (err) {
      console.error('Batch upload error', err);
      showTempMessage('Error processing photos. Please try again.');
    } finally {
      setIsProcessing(false);
      if (batchInputRef.current) batchInputRef.current.value = '';
    }
  };

  // Update caption
  const handleCaptionChange = (photoId: string, newCaption: string) => {
    const updated = photos.map((p) =>
      p.id === photoId ? { ...p, caption: newCaption } : p
    );
    onSaveConfig({ ...config, photos: updated });
  };

  // Update date
  const handleDateChange = (photoId: string, newDate: string) => {
    const updated = photos.map((p) =>
      p.id === photoId ? { ...p, date: newDate } : p
    );
    onSaveConfig({ ...config, photos: updated });
  };

  // Change assigned chapter
  const handleChapterAssign = (photoId: string, newChapterId: string) => {
    const targetChapter = chapters.find((c) => c.id === newChapterId);
    const updated = photos.map((p) =>
      p.id === photoId
        ? {
            ...p,
            chapterId: newChapterId,
            chapterTitle: targetChapter
              ? `${targetChapter.number} — ${targetChapter.title}`
              : p.chapterTitle,
          }
        : p
    );
    onSaveConfig({ ...config, photos: updated });
  };

  // Delete photo
  const handleDeletePhoto = (photoId: string) => {
    if (photos.length <= 1) {
      showTempMessage('At least one photo must remain in the gallery.');
      return;
    }
    const updated = photos.filter((p) => p.id !== photoId);
    onSaveConfig({ ...config, photos: updated });
    showTempMessage('Photo removed from vault.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl bg-midnight-card border border-champagne/30 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-champagne/15 bg-midnight/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-full bg-champagne/15 border border-champagne/30 text-champagne">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl sm:text-2xl text-ivory">
                  Infinite Memory Vault
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-champagne/10 border border-champagne/20 text-champagne text-[10px] font-cinzel tracking-wider uppercase">
                  IndexedDB High-Capacity
                </span>
              </div>
              <p className="text-xs text-ivory-muted/70 font-sans">
                Store, update, and manage high-resolution photos with no 5MB storage limits.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-ivory-muted hover:text-ivory hover:bg-white/10 transition-colors"
            title="Close Vault"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status notification banner */}
        {statusMessage && (
          <div className="px-6 py-2.5 bg-champagne/20 border-b border-champagne/30 text-champagne-light text-xs font-sans flex items-center gap-2 animate-pulse">
            <CheckCircle className="w-4 h-4 text-champagne shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Control Bar: Stats & Actions */}
        <div className="px-6 py-3.5 bg-midnight/60 border-b border-champagne/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 text-ivory-muted/80">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-champagne" />
              <span>Total Photos: <strong className="text-ivory">{photos.length}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-champagne" />
              <span>Custom Uploaded: <strong className="text-ivory">{storageStats.uploadedCount}</strong></span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-champagne" />
              <span>Vault Size: <strong className="text-ivory">~{storageStats.estimatedSizeKB} KB</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Batch Upload Button */}
            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-champagne text-midnight font-cinzel text-xs tracking-wider uppercase font-semibold hover:bg-champagne-light transition-all shadow-md">
              <Upload className="w-3.5 h-3.5" />
              <span>{isProcessing ? 'Processing...' : '+ Batch Upload'}</span>
              <input
                ref={batchInputRef}
                type="file"
                accept="image/*"
                multiple
                disabled={isProcessing}
                className="hidden"
                onChange={handleBatchUpload}
              />
            </label>

            {/* Export Backup */}
            <button
              onClick={() => exportVaultBackup(config)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-midnight border border-champagne/30 text-champagne hover:bg-champagne/15 transition-colors font-cinzel text-xs"
              title="Download backup JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Backup</span>
            </button>

            {/* Reset Defaults */}
            <button
              onClick={() => {
                if (window.confirm('Reset all photos to default code images?')) {
                  onResetDefaults();
                  showTempMessage('Vault reset to defaults.');
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-rose/80 hover:text-rose hover:bg-rose/10 transition-colors text-xs font-sans"
              title="Reset vault to default photos"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="px-6 py-2 bg-midnight/30 border-b border-champagne/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-cinzel text-champagne/70 uppercase shrink-0">Filter:</span>
          <button
            onClick={() => setSelectedChapterFilter('all')}
            className={`px-3 py-1 rounded-full text-[11px] font-cinzel tracking-wider transition-colors shrink-0 ${
              selectedChapterFilter === 'all'
                ? 'bg-champagne text-midnight font-medium'
                : 'bg-midnight border border-champagne/20 text-ivory-muted hover:text-champagne'
            }`}
          >
            All ({photos.length})
          </button>
          {chapters.map((ch) => {
            const count = photos.filter((p) => p.chapterId === ch.id).length;
            return (
              <button
                key={ch.id}
                onClick={() => setSelectedChapterFilter(ch.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-cinzel tracking-wider transition-colors shrink-0 ${
                  selectedChapterFilter === ch.id
                    ? 'bg-champagne text-midnight font-medium'
                    : 'bg-midnight border border-champagne/20 text-ivory-muted hover:text-champagne'
                }`}
              >
                {ch.number} ({count})
              </button>
            );
          })}
        </div>

        {/* Photos Grid Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="p-3.5 rounded-2xl bg-midnight border border-champagne/20 flex flex-col gap-3 shadow-lg hover:border-champagne/40 transition-colors"
              >
                {/* Photo Thumbnail & Replace */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-midnight-card border border-champagne/20 group">
                  {photo.src ? (
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-champagne/40">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                  )}

                  {/* Replace overlay button */}
                  <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-champagne-light gap-1">
                    <Upload className="w-5 h-5 text-champagne" />
                    <span className="font-cinzel text-xs tracking-wider uppercase font-semibold">
                      Replace Photo
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleSinglePhotoUpload(e, photo.id)}
                    />
                  </label>

                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-sm text-[10px] font-mono text-champagne border border-champagne/20">
                    #{index + 1}
                  </div>
                </div>

                {/* Chapter Selection */}
                <div>
                  <label className="block text-[10px] font-cinzel text-champagne/80 mb-1 uppercase tracking-wider">
                    Chapter Assignment:
                  </label>
                  <select
                    value={photo.chapterId}
                    onChange={(e) => handleChapterAssign(photo.id, e.target.value)}
                    className="w-full bg-midnight-card border border-champagne/25 rounded-lg px-2.5 py-1.5 text-xs font-sans text-ivory focus:border-champagne focus:outline-none truncate"
                  >
                    {chapters.map((ch) => (
                      <option key={ch.id} value={ch.id} className="bg-midnight text-ivory">
                        {ch.number} — {ch.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Caption input */}
                <div>
                  <label className="block text-[10px] font-cinzel text-champagne/80 mb-1 uppercase tracking-wider">
                    Caption:
                  </label>
                  <input
                    type="text"
                    value={photo.caption}
                    onChange={(e) => handleCaptionChange(photo.id, e.target.value)}
                    placeholder="Enter romantic photo caption..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-midnight-card border border-champagne/20 text-xs text-ivory focus:border-champagne focus:outline-none font-sans"
                  />
                </div>

                {/* Date & Delete Row */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-champagne/10">
                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                    <Calendar className="w-3.5 h-3.5 text-champagne shrink-0" />
                    <input
                      type="text"
                      value={photo.date || ''}
                      onChange={(e) => handleDateChange(photo.id, e.target.value)}
                      placeholder="e.g. October 14, 2023"
                      className="w-full px-2 py-1 rounded bg-midnight-card border border-champagne/15 text-[11px] text-ivory focus:border-champagne focus:outline-none font-sans"
                    />
                  </div>

                  {photos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeletePhoto(photo.id)}
                      className="p-1.5 rounded-md text-ivory-muted/50 hover:text-rose hover:bg-rose/10 transition-colors shrink-0"
                      title="Delete Photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-champagne/15 bg-midnight/90 flex items-center justify-between">
          <span className="text-xs text-ivory-muted/70 font-sans">
            All photos are saved immediately in your browser's persistent database.
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-champagne text-midnight font-cinzel text-xs tracking-wider uppercase font-semibold hover:bg-champagne-light transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
