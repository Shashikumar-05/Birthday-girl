import React from 'react';

interface SunflowerIconProps {
  className?: string;
  size?: number;
  animate?: boolean;
}

export const SunflowerIcon: React.FC<SunflowerIconProps> = ({
  className = 'w-6 h-6',
  size,
  animate = false,
}) => {
  const petalCount = 16;
  const angles = Array.from({ length: petalCount }).map((_, i) => (i * 360) / petalCount);

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} ${animate ? 'hover:rotate-45 transition-transform duration-500' : ''}`}
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="sunflower-center-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="65%" stopColor="#451A03" />
          <stop offset="100%" stopColor="#230D02" />
        </radialGradient>
        <linearGradient id="sunflower-outer-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="sunflower-inner-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <filter id="sunflower-subtle-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#F59E0B" floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter="url(#sunflower-subtle-glow)">
        {/* Layer 1: Outer Radiating Petals */}
        {angles.map((angle, i) => (
          <path
            key={`outer-${i}`}
            d="M 50 28 C 45 16 46 5 50 2 C 54 5 55 16 50 28 Z"
            fill="url(#sunflower-outer-grad)"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}

        {/* Layer 2: Inner Staggered Petals */}
        {angles.map((angle, i) => (
          <path
            key={`inner-${i}`}
            d="M 50 30 C 46 20 47 10 50 6 C 53 10 54 20 50 30 Z"
            fill="url(#sunflower-inner-grad)"
            transform={`rotate(${angle + 11.25} 50 50)`}
          />
        ))}

        {/* Center Seed Disk */}
        <circle cx="50" cy="50" r="21" fill="url(#sunflower-center-grad)" stroke="#D97706" strokeWidth="1.5" />

        {/* Textured Seed Ring Pattern */}
        <circle cx="50" cy="50" r="16" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2.5 2.5" opacity="0.6" />
        <circle cx="50" cy="50" r="11" fill="none" stroke="#FBBF24" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
        <circle cx="50" cy="50" r="6" fill="none" stroke="#FDE047" strokeWidth="1" strokeDasharray="1.5 1.5" opacity="0.85" />
        <circle cx="50" cy="50" r="2.5" fill="#FEF08A" opacity="0.95" />
      </g>
    </svg>
  );
};
