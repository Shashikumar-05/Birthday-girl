import React, { useEffect, useRef } from 'react';

interface StarfieldCanvasProps {
  theme?: 'sunflower' | 'classic';
}

export const StarfieldCanvas: React.FC<StarfieldCanvasProps> = ({
  theme = 'sunflower',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const isSunflower = theme === 'sunflower';

    // ==============================================================
    // HIGH-PERFORMANCE PRE-RENDERED SUNFLOWER SPRITE (OFFSCREEN CANVAS)
    // Avoids generating 640 gradients & Bezier curves per frame at 60fps!
    // ==============================================================
    const spriteSize = 120;
    const offscreenCanvas = document.createElement('canvas');
    offscreenCanvas.width = spriteSize;
    offscreenCanvas.height = spriteSize;
    const offCtx = offscreenCanvas.getContext('2d');

    if (offCtx) {
      const cx = spriteSize / 2;
      const cy = spriteSize / 2;
      const radius = spriteSize * 0.44;
      const centerRadius = radius * 0.42;
      const petalLength = radius * 0.62;
      const petalCount = 16;
      const petalWidth = ((2 * Math.PI * centerRadius) / petalCount) * 1.05;

      // Outer Layer of Petals
      for (let i = 0; i < petalCount; i++) {
        const angle = (i * 2 * Math.PI) / petalCount;
        offCtx.save();
        offCtx.translate(cx, cy);
        offCtx.rotate(angle);
        offCtx.translate(0, centerRadius * 0.95);

        offCtx.beginPath();
        offCtx.moveTo(0, 0);
        offCtx.bezierCurveTo(petalWidth * 0.75, petalLength * 0.35, petalWidth * 0.65, petalLength * 0.8, 0, petalLength);
        offCtx.bezierCurveTo(-petalWidth * 0.65, petalLength * 0.8, -petalWidth * 0.75, petalLength * 0.35, 0, 0);
        offCtx.closePath();

        const grad = offCtx.createLinearGradient(0, 0, 0, petalLength);
        grad.addColorStop(0, '#f59e0b');
        grad.addColorStop(0.5, '#facc15');
        grad.addColorStop(1, '#fef08a');
        offCtx.fillStyle = grad;
        offCtx.fill();
        offCtx.restore();
      }

      // Inner Staggered Layer of Petals
      for (let i = 0; i < petalCount; i++) {
        const angle = ((i + 0.5) * 2 * Math.PI) / petalCount;
        offCtx.save();
        offCtx.translate(cx, cy);
        offCtx.rotate(angle);
        offCtx.translate(0, centerRadius * 0.85);

        offCtx.beginPath();
        offCtx.moveTo(0, 0);
        offCtx.bezierCurveTo(petalWidth * 0.65, petalLength * 0.28, petalWidth * 0.55, petalLength * 0.72, 0, petalLength * 0.9);
        offCtx.bezierCurveTo(-petalWidth * 0.55, petalLength * 0.72, -petalWidth * 0.65, petalLength * 0.28, 0, 0);
        offCtx.closePath();

        const grad = offCtx.createLinearGradient(0, 0, 0, petalLength * 0.9);
        grad.addColorStop(0, '#d97706');
        grad.addColorStop(0.5, '#fbbf24');
        grad.addColorStop(1, '#fef08a');
        offCtx.fillStyle = grad;
        offCtx.fill();
        offCtx.restore();
      }

      // Center Seed Disk
      offCtx.beginPath();
      offCtx.arc(cx, cy, centerRadius, 0, Math.PI * 2);
      const centerGrad = offCtx.createRadialGradient(cx, cy, centerRadius * 0.1, cx, cy, centerRadius);
      centerGrad.addColorStop(0, '#78350f');
      centerGrad.addColorStop(0.65, '#451a03');
      centerGrad.addColorStop(1, '#200c02');
      offCtx.fillStyle = centerGrad;
      offCtx.fill();

      // Seed Texture Rings
      offCtx.fillStyle = 'rgba(245, 158, 11, 0.6)';
      const ringSteps = [centerRadius * 0.4, centerRadius * 0.68, centerRadius * 0.88];
      ringSteps.forEach((r, idx) => {
        const dotCount = 8 + idx * 5;
        for (let d = 0; d < dotCount; d++) {
          const a = (d * 2 * Math.PI) / dotCount + idx * 0.5;
          offCtx.beginPath();
          offCtx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.2, 0, Math.PI * 2);
          offCtx.fill();
        }
      });
    }

    // 1. Full Blooming Sunflowers Pool (Optimized count for 60fps)
    const sunflowerCount = isSunflower ? (width > 768 ? 16 : 8) : 0;
    const sunflowers = Array.from({ length: sunflowerCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 32 + 24, // 24px to 56px
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.008,
      tilt: Math.random() * Math.PI * 2,
      tiltSpeed: Math.random() * 0.012 + 0.006,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.01 + 0.005,
      speedY: Math.random() * 0.45 + 0.2, // gentle drift downward
      speedX: Math.random() * 0.25 - 0.05,
      opacity: Math.random() * 0.3 + 0.55,
    }));

    // 2. Ambient Particles Pool (Fast rendering, no expensive shadowBlur)
    const sparkCount = isSunflower ? (width > 768 ? 32 : 16) : (width > 768 ? 36 : 18);
    const sparks = Array.from({ length: sparkCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.7,
      speedX: (Math.random() - 0.5) * 0.25,
      speedY: -Math.random() * 0.3 - 0.08,
      opacity: Math.random() * 0.5 + 0.2,
      pulseSpeed: Math.random() * 0.012 + 0.004,
      pulseDir: 1,
      color: isSunflower
        ? Math.random() > 0.3
          ? 'rgba(250, 204, 21,'
          : 'rgba(245, 158, 11,'
        : Math.random() > 0.4
          ? 'rgba(217, 183, 126,'
          : 'rgba(201, 130, 145,',
    }));

    let lastTime = performance.now();

    const render = (time: number) => {
      // Throttle if page is not active or huge frame gap
      const delta = Math.min(time - lastTime, 50);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      // Render Floating FULL SUNFLOWERS with 1-line GPU drawImage
      if (isSunflower) {
        sunflowers.forEach((flower) => {
          flower.sway += flower.swaySpeed * (delta / 16.6);
          flower.tilt += flower.tiltSpeed * (delta / 16.6);
          flower.rotation += flower.rotationSpeed * (delta / 16.6);

          flower.y += flower.speedY * (delta / 16.6);
          flower.x += (flower.speedX + Math.sin(flower.sway) * 0.35) * (delta / 16.6);

          // Wrap around edges
          if (flower.y > height + 60) {
            flower.y = -60;
            flower.x = Math.random() * width;
          }
          if (flower.x > width + 60) flower.x = -60;
          if (flower.x < -60) flower.x = width + 60;

          ctx.save();
          ctx.globalAlpha = flower.opacity;
          ctx.translate(flower.x, flower.y);
          ctx.rotate(flower.rotation);
          // 3D subtle tilt scale
          ctx.scale(Math.cos(flower.tilt) * 0.2 + 0.8, 1);
          const half = flower.size / 2;
          ctx.drawImage(offscreenCanvas, -half, -half, flower.size, flower.size);
          ctx.restore();
        });
      }

      // Render Ambient Sparks / Pollen without heavy shadowBlur
      sparks.forEach((p) => {
        p.opacity += p.pulseSpeed * p.pulseDir * (delta / 16.6);
        if (p.opacity > 0.75) {
          p.opacity = 0.75;
          p.pulseDir = -1;
        } else if (p.opacity < 0.15) {
          p.opacity = 0.15;
          p.pulseDir = 1;
        }

        p.x += p.speedX * (delta / 16.6);
        p.y += p.speedY * (delta / 16.6);

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.opacity})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      style={{ willChange: 'transform' }}
      aria-hidden="true"
    />
  );
};
