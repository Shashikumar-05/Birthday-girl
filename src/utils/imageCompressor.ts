/**
 * Client-side image compressor & downscaler.
 * Downscales gigantic phone camera images (12MP-48MP, 10MB-25MB) to high-quality
 * web-optimized images (max 1600px for hero, 1280px for gallery, ~90-180KB).
 *
 * Prevents memory crashes, Out Of Memory errors, and localStorage overflow
 * by reducing payload size by over 95% while keeping visual clarity crisp.
 */

export function isImageFile(file: File): boolean {
  if (file.type && file.type.startsWith('image/')) {
    return true;
  }
  // Check extension if MIME type is missing from OS/browser file picker
  const extension = file.name.split('.').pop()?.toLowerCase() || '';
  return ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'svg', 'heic', 'heif', 'avif'].includes(extension);
}

export function compressImageFile(
  file: File,
  maxDimension = 1280,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve) => {
    // If not an image, fallback to standard reader
    if (!isImageFile(file)) {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();

    // Enable cross-origin safety
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      URL.revokeObjectURL(url);

      let { width, height } = img;
      if (width <= 0 || height <= 0) {
        width = maxDimension;
        height = maxDimension;
      }

      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        // High quality rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Export as JPEG (universal compatibility across Safari, Chrome, Edge, Firefox, iOS, Android)
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(compressedDataUrl);
      } else {
        // Canvas fallback
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => resolve('');
        reader.readAsDataURL(file);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    };

    img.src = url;
  });
}
