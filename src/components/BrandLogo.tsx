import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Minimalist tree-ring / mortise solid oak emblem */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="6"
          fill={isLight ? '#263B2D' : '#263B2D'}
          stroke={isLight ? '#486250' : '#263B2D'}
          strokeWidth="1"
        />
        <circle
          cx="18"
          cy="18"
          r="10.5"
          stroke="#FAF8F4"
          strokeWidth="1.25"
          strokeDasharray="56 10"
          strokeLinecap="round"
        />
        <circle
          cx="18"
          cy="18"
          r="6.2"
          stroke="#C8A47B"
          strokeWidth="1.25"
          strokeDasharray="30 9"
          strokeDashoffset="12"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="2.1" fill="#FAF8F4" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.45rem] font-semibold tracking-[-0.015em] ${
            isLight ? 'text-[#FAF8F4]' : 'text-[#1E1A16]'
          }`}
        >
          Made With Oak
        </span>
        <span
          className={`mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.22em] ${
            isLight ? 'text-[#C8A47B]' : 'text-[#7A6F62]'
          }`}
        >
          Est. British Timber Craft
        </span>
      </div>
    </div>
  );
};
