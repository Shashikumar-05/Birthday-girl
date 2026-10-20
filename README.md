# Cinematic Birthday Website for My Girlfriend ✨🌹

A luxury, editorial-grade birthday website crafted with romantic cinematic design, interactive timeline chapters, full-screen memory gallery, love letter parchment, animated surprise gift box, live birthday countdown, and background music player.

---

## 🎨 Luxury Cinematic Visual Identity

- **Midnight Black (`#0B0A10`)**: Deep cosmic backdrop with floating champagne dust particles
- **Deep Burgundy (`#50152B`)**: Romantic cinematic accents, wax seals, and buttons
- **Champagne Gold (`#D9B77E`)**: Regal borders, typography gradients, and illuminated glows
- **Warm Ivory (`#F8F0E8` / `#FBF5EE`)**: Letter parchment and typography
- **Muted Rose (`#C98291`)**: Delicate floral touches and script accents
- **Typography**: Cormorant Garamond, Cinzel, Great Vibes (cursive), and Outfit

---

## 📁 How to Customize Your Real Photos & Personal Information

### 1. The Central Data File
Open [`src/config/birthdayData.ts`](file:///k:/A%20my%20all%20files/shetty%20program/brithday%20girl/src/config/birthdayData.ts). Here you can edit:
- **`girlfriendName`**: Replace `"[HER NAME]"` with her real name.
- **`yourName`**: Replace `"[YOUR NAME]"` with your real name.
- **`birthdayDate`**: Set her birthday date in `YYYY-MM-DD` format (e.g. `2026-10-25`).
- **`firstPhotoDate`**: Set the date of your very first photo together (e.g. `"October 14, 2023"`).
- **`loveLetter`**: Personalize paragraphs, salutation, and signature.
- **`surprise`**: Personalize the secret message and quotes revealed inside the gift box.

### 2. Adding Real Photographs
Drop your high-resolution photos into [`public/images/`](file:///k:/A%20my%20all%20files/shetty%20program/brithday%20girl/public/images/):
- `hero-photo.jpg` — Her favourite photograph featured in the Hero section.
- `first-photo.jpg` — Chapter 01: The Beginning.
- `early-memory-01.jpg` & `early-memory-02.jpg` — Chapter 02: Our Early Days.
- `memory-01.jpg` & `memory-02.jpg` — Chapter 03: Little Things, Big Memories.
- `journey-01.jpg` — Chapter 04: Our Journey.
- `latest-photo.jpg` — Chapter 05: Us, Today.
- `favourite-recent-photo.jpg` — Chapter 06: To Be Continued.
- `surprise-photo.jpg` — Unwrapped inside the animated 3D birthday gift box.

*Note: If any photograph is missing, an editorial champagne gold placeholder with ornamental corners is displayed so the layout never breaks.*

### 3. In-Browser Live Personalization & Photo Uploader
You can also click the **"Personalize"** button in the top navigation bar to:
- Instantly update names, dates, and captions right in your browser.
- Upload photo files directly from your computer to preview them immediately.
- Review the 7-step launch checklist.

### 4. Background Romantic Music
- Place an audio file named `romantic-melody.mp3` in [`public/audio/`](file:///k:/A%20my%20all%20files/shetty%20program/brithday%20girl/public/audio/).
- If no file is provided, clicking **Play** activates an acoustic Web Audio API synthesizer that plays a soothing pentatonic romantic piano chime melody with full volume controls.

---

## 🚀 Running Locally

```bash
# Install dependencies (already completed)
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📋 The 7-Step Final Launch Checklist

- [ ] **1. Replace Placeholders**: Replace `[HER NAME]`, `[YOUR NAME]`, and dates in [`src/config/birthdayData.ts`](file:///k:/A%20my%20all%20files/shetty%20program/brithday%20girl/src/config/birthdayData.ts) or the Personalize menu.
- [ ] **2. Upload Real Photos**: Place your photographs into `public/images/` in chronological order.
- [ ] **3. Test Gallery & Lightbox**: Click photos to verify full-screen view, `<` / `>` navigation, and mobile swipe.
- [ ] **4. Test Surprise Gift Box**: Click the gift box, enjoy the petal reveal, and test the **"RELIVE OUR STORY"** button.
- [ ] **5. Test Music Playback**: Click Play on the floating player at the bottom left to ensure audio plays with volume control.
- [ ] **6. Mobile Device Preview**: Open the local/deployed URL on a smartphone or inspect in Chrome DevTools mobile view.
- [ ] **7. Incognito Verification**: Open the published URL in a private/incognito browser window to experience the site as a clean visitor.

---

## 🔒 Privacy & Publishing

- **Zero Trackers**: No third-party analytics, ads, or tracking cookies are included.
- **Direct Asset Serving**: All images and music remain within your static assets.
- **Publishing**: You can deploy this build via Vercel, Netlify, GitHub Pages, or Lovable by uploading the project or running `npm run build` and serving the `dist/` folder.
