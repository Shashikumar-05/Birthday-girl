import React, { useState } from 'react';
import type { BirthdayWebsiteConfig } from '../types';
import { X, CheckSquare, Square, Sliders, Upload, Save, RotateCcw, Sparkles } from 'lucide-react';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BirthdayWebsiteConfig;
  onSaveConfig: (newConfig: BirthdayWebsiteConfig) => void;
  onResetDefaults: () => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'photos' | 'checklist' | 'deploy'>('details');

  // Local state for editable details
  const [girlfriendName, setGirlfriendName] = useState(config.personal.girlfriendName);
  const [yourName, setYourName] = useState(config.personal.yourName);
  const [birthdayDate, setBirthdayDate] = useState(config.personal.birthdayDate);
  const [firstPhotoDate, setFirstPhotoDate] = useState(config.personal.firstPhotoDate || '');

  // Local state for checklist items
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Replace all placeholders with real names and personal messages.', done: false },
    { id: 2, text: 'Upload real photographs in chronological order.', done: false },
    { id: 3, text: 'Test the gallery and full-screen photo viewer.', done: false },
    { id: 4, text: 'Test the surprise button and replay navigation.', done: false },
    { id: 5, text: 'Check music playback after clicking play.', done: false },
    { id: 6, text: 'Preview the website on a real phone.', done: false },
    { id: 7, text: 'Publish the website and open the live URL in a private/incognito browser window.', done: false },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const toggleChecklist = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleSave = () => {
    const updated: BirthdayWebsiteConfig = {
      ...config,
      personal: {
        ...config.personal,
        girlfriendName,
        yourName,
        birthdayDate,
        firstPhotoDate,
      },
      hero: {
        ...config.hero,
      },
    };
    onSaveConfig(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, photoId: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const resultUrl = uploadEvent.target?.result as string;
        if (resultUrl) {
          const updatedPhotos = config.photos.map((p) =>
            p.id === photoId ? { ...p, src: resultUrl } : p
          );
          onSaveConfig({ ...config, photos: updatedPhotos });
          setSavedSuccess(true);
          setTimeout(() => setSavedSuccess(false), 2500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCaptionChange = (photoId: string, newCaption: string) => {
    const updatedPhotos = config.photos.map((p) =>
      p.id === photoId ? { ...p, caption: newCaption } : p
    );
    onSaveConfig({ ...config, photos: updatedPhotos });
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
            { id: 'details', label: '1. Personal Details' },
            { id: 'photos', label: '2. Photos & Captions' },
            { id: 'checklist', label: '3. Launch Checklist' },
            { id: 'deploy', label: '4. Publish Guide' },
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
              <span>Changes updated successfully in live preview!</span>
            </div>
          )}

          {/* TAB 1: Personal Details */}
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

          {/* TAB 2: Photo Manager */}
          {activeTab === 'photos' && (
            <div className="space-y-4">
              <p className="text-xs text-ivory-muted/80 leading-relaxed">
                You can upload your real photos directly below for instant live preview, or copy your files into <code className="text-champagne font-mono">public/images/</code>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[50vh] overflow-y-auto pr-1">
                {config.photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="p-3 rounded-xl bg-midnight border border-champagne/20 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-cinzel text-champagne">
                        {photo.chapterTitle?.split('—')[0] || photo.id}
                      </span>
                      <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-champagne/15 text-champagne hover:bg-champagne/25 text-[11px] font-sans">
                        <Upload className="w-3 h-3" />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handlePhotoUpload(e, photo.id)}
                        />
                      </label>
                    </div>

                    <div className="text-[10px] text-ivory-muted/60 font-mono truncate">
                      Path: {photo.src}
                    </div>

                    <input
                      type="text"
                      value={photo.caption}
                      onChange={(e) => handleCaptionChange(photo.id, e.target.value)}
                      placeholder="Photo caption..."
                      className="px-2.5 py-1.5 rounded-lg bg-midnight-card border border-white/10 text-xs text-ivory focus:border-champagne focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Launch Checklist */}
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
