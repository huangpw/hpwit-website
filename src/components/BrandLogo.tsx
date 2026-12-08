import React, { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-8 h-8' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `zg-bg-${uid}`;
  const hexId = `zg-hex-${uid}`;
  const orbitAId = `zg-orbA-${uid}`;
  const orbitBId = `zg-orbB-${uid}`;
  const starMainId = `zg-starM-${uid}`;
  const starFacetId = `zg-starF-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="55%" stopColor="#BFDBFE" />
          <stop offset="100%" stopColor="#C7D2FE" />
        </linearGradient>
        <linearGradient id={hexId} x1="8" y1="7" x2="36" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#1E40AF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#4338CA" stopOpacity="0.48" />
        </linearGradient>
        <linearGradient id={orbitAId} x1="7" y1="30" x2="37" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#3730A3" />
        </linearGradient>
        <linearGradient id={orbitBId} x1="11" y1="10" x2="33" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4338CA" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={starMainId} x1="15" y1="12" x2="29" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="52%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#3730A3" />
        </linearGradient>
        <linearGradient id={starFacetId} x1="22" y1="14" x2="22" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.24" />
        </linearGradient>
      </defs>

      {/* Deeper Cool-Blue Squircle Background */}
      <rect width="44" height="44" rx="11" fill={`url(#${bgId})`} />
      <rect
        x="0.75"
        y="0.75"
        width="42.5"
        height="42.5"
        rx="10.25"
        stroke="#60A5FA"
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />

      {/* Precision Hexagonal Domain Frame */}
      <path
        d="M22 6.8L35.1 14.4V29.6L22 37.2L8.9 29.6V14.4L22 6.8Z"
        stroke={`url(#${hexId})`}
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeDasharray="11.5 3"
      />

      {/* Primary Tilted Galaxy Orbit */}
      <ellipse
        cx="22"
        cy="22"
        rx="14.6"
        ry="6.4"
        transform="rotate(-30 22 22)"
        stroke={`url(#${orbitAId})`}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Secondary Counter-Tilted Orbit */}
      <ellipse
        cx="22"
        cy="22"
        rx="13.4"
        ry="5.8"
        transform="rotate(34 22 22)"
        stroke={`url(#${orbitBId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Sculpted 4-Point North Star */}
      <path
        d="M22 12.2C22.55 18 24.45 19.9 30.2 20.45C24.45 21 22.55 22.9 22 28.7C21.45 22.9 19.55 21 13.8 20.45C19.55 19.9 21.45 18 22 12.2Z"
        fill={`url(#${starMainId})`}
        transform="translate(0 1.55)"
      />

      {/* Inner Star Light Facet */}
      <path
        d="M22 15.2C22.3 18.9 23.5 20.1 27.2 20.45C23.5 20.8 22.3 22 22 25.7C21.7 22 20.5 20.8 16.8 20.45C20.5 20.1 21.7 18.9 22 15.2Z"
        fill={`url(#${starFacetId})`}
        transform="translate(0 1.55)"
      />

      {/* Bright Star Core */}
      <circle cx="22" cy="22" r="2" fill="#FFFFFF" />
      <circle cx="22" cy="22" r="1" fill="#1D4ED8" />

      {/* Constellation Nodes along Orbits */}
      <circle cx="33.5" cy="14.8" r="2.1" fill="#1D4ED8" />
      <circle cx="33.5" cy="14.8" r="0.85" fill="#FFFFFF" />
      <circle cx="11.2" cy="29.3" r="1.75" fill="#3730A3" />
      <circle cx="31.8" cy="29.8" r="1.3" fill="#2563EB" />
    </svg>
  );
};
