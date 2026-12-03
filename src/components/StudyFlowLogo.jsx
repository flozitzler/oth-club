import React from 'react';

/**
 * Custom StudyFlow Brand Mark — crisp geometric double flow-wave ribbon
 * matching the emblem on Max & Lea's StudyFlow hoodies.
 */
export function StudyFlowLogo({ size = 38, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="StudyFlow Logo"
    >
      <defs>
        <linearGradient id="sf-bg" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1d63ff" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#3ba896" />
        </linearGradient>
        <linearGradient id="sf-wave-top" x1="12" y1="22" x2="52" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#baf4e8" />
        </linearGradient>
        <linearGradient id="sf-wave-bot" x1="12" y1="38" x2="52" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      {/* Clean rounded squircle container */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#sf-bg)" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="15.25" stroke="white" strokeOpacity="0.24" strokeWidth="1.5" />
      {/* Primary flowing S-wave */}
      <path
        d="M13 28C18 18 26 18 32 26C38 34 46 34 51 24"
        stroke="url(#sf-wave-top)"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Secondary harmonic flow wave */}
      <path
        d="M13 40C18 30 26 30 32 38C38 46 46 46 51 36"
        stroke="url(#sf-wave-bot)"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.92"
      />
      {/* Spark focus node at crest */}
      <circle cx="51" cy="24" r="3" fill="#ffd43b" />
    </svg>
  );
}

/**
 * Full StudyFlow wordmark + wave icon lockup
 */
export function StudyFlowWordmark({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <StudyFlowLogo size={compact ? 32 : 38} className="shrink-0 drop-shadow-[0_4px_12px_rgba(29,99,255,0.35)]" />
      <div className="leading-none">
        <div className={`${compact ? 'text-[15px]' : 'text-[17px]'} font-extrabold tracking-[-0.03em] flex items-center gap-1.5`}>
          <span className="text-white">Study</span>
          <span className="bg-gradient-to-r from-[#38bdf8] via-[#75c5b5] to-[#a7f3d0] bg-clip-text text-transparent -ml-1.5">
            Flow
          </span>
        </div>
        {!compact && (
          <div className="text-[10.5px] font-medium text-[#98a2b3] mt-0.5 tracking-tight">
            7. Semester · OTH Regensburg
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Subtle decorative flowing wave ribbon for the Hero card & section banners
 */
export function StudyFlowWaveBg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 800 220"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M-40 155 C 120 65, 250 220, 420 120 C 570 30, 690 155, 840 75"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M-40 185 C 130 100, 265 245, 435 148 C 585 62, 705 182, 840 108"
        stroke="rgba(186,244,232,0.16)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M-40 195 C 150 115, 280 250, 450 155 C 600 70, 710 190, 840 120 L 840 240 L -40 240 Z"
        fill="rgba(255,255,255,0.06)"
      />
    </svg>
  );
}
