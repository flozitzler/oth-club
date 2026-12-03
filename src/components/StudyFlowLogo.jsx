import React, { useId } from 'react';

/**
 * Sculpted StudyFlow Brand Mark — tapered liquid-glass triple-wave ribbons
 * + radiant coral-orange momentum orb (#e8743b), unified with app & desktop icons.
 */
export function StudyFlowLogo({ size = 38, className = '' }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="StudyFlow Logo"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="10" y1="0" x2="90" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f1b33" />
          <stop offset="52%" stopColor="#081020" />
          <stop offset="100%" stopColor="#050812" />
        </linearGradient>
        <radialGradient id={`${uid}-bloom`} cx="46%" cy="50%" r="54%">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.30" />
          <stop offset="55%" stopColor="#0284c7" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#050812" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-obloom`} cx="82%" cy="49%" r="26%">
          <stop offset="0%" stopColor="#ff7a3d" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#e8743b" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#e8743b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-w1`} x1="16" y1="36" x2="72" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="52%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#d1fae5" />
        </linearGradient>
        <linearGradient id={`${uid}-w2`} x1="11" y1="56" x2="70" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="46%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#99f6e4" />
        </linearGradient>
        <linearGradient id={`${uid}-w3`} x1="17" y1="74" x2="74" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="55%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>
        <radialGradient id={`${uid}-orb`} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fff1d0" />
          <stop offset="28%" stopColor="#ff9947" />
          <stop offset="72%" stopColor="#e8743b" />
          <stop offset="100%" stopColor="#b9380b" />
        </radialGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#75c5b5" stopOpacity="0.52" />
          <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#e8743b" stopOpacity="0.42" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="96" rx="23" fill={`url(#${uid}-bg)`} />
      <rect x="2" y="2" width="96" height="96" rx="23" fill={`url(#${uid}-bloom)`} />
      <rect x="2" y="2" width="96" height="96" rx="23" fill={`url(#${uid}-obloom)`} />
      <rect x="2.75" y="2.75" width="94.5" height="94.5" rx="22.25" stroke={`url(#${uid}-rim)`} strokeWidth="1.5" />
      <path d="M 19 35.5 C 29 21.5, 45 36.5, 67.5 26.5 C 69.5 25.6, 71.2 28.1, 69.4 29.8 C 46.5 44.5, 31.5 29.5, 22.8 39.2 C 20.5 41.5, 17.2 38.2, 19 35.5 Z" fill={`url(#${uid}-w1)`} />
      <path d="M 12.5 54.8 C 25.5 36.5, 43.5 58.5, 67.2 46.2 C 69.8 44.8, 71.6 48.2, 69.2 50.4 C 44.5 67.8, 27.5 46.2, 17.4 59.4 C 14.8 62.2, 10.6 58.0, 12.5 54.8 Z" fill={`url(#${uid}-w2)`} />
      <path d="M 18.5 73.2 C 31.5 58.5, 48.5 76.5, 72.5 65.8 C 74.6 64.9, 76.2 67.6, 74.2 69.3 C 49.5 84.2, 33.5 67.0, 22.6 77.0 C 20.2 79.2, 16.6 75.8, 18.5 73.2 Z" fill={`url(#${uid}-w3)`} />
      <circle cx="82" cy="49" r="8.2" fill={`url(#${uid}-orb)`} />
    </svg>
  );
}

/**
 * Full StudyFlow wordmark + triple-wave mark lockup
 */
export function StudyFlowWordmark({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <StudyFlowLogo size={compact ? 32 : 38} className="shrink-0 drop-shadow-[0_4px_14px_rgba(117,197,181,0.22)]" />
      <div className="leading-none">
        <div className={`${compact ? 'text-[15px]' : 'text-[17px]'} font-extrabold tracking-[-0.03em] flex items-center`}>
          <span className="text-white">Study</span>
          <span className="bg-gradient-to-r from-[#7dd3fc] via-[#75c5b5] to-[#e8743b] bg-clip-text text-transparent">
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
 * Subtle decorative triple-wave ribbon for Hero banners & cards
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
      <path d="M -30 92 C 210 24, 430 164, 830 92" stroke="rgba(255,255,255,0.18)" strokeWidth="4" strokeLinecap="round" />
      <path d="M -30 132 C 210 64, 430 204, 660 132" stroke="rgba(186,244,232,0.15)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M -30 172 C 210 104, 430 244, 830 172" stroke="rgba(255,255,255,0.11)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="715" cy="132" r="9" fill="#e8743b" fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Full-app subtle ambient triple-wave backdrop woven softly behind StudyFlow
 */
export function StudyFlowGlobalBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-[0.07]"
      >
        <path d="M -80 210 C 320 70, 740 350, 1520 190" stroke="#75c5b5" strokeWidth="3" strokeLinecap="round" />
        <path d="M -80 290 C 320 150, 740 430, 1180 280" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M -80 370 C 320 230, 740 510, 1520 350" stroke="#75c5b5" strokeWidth="2" strokeLinecap="round" />
        <circle cx="1235" cy="280" r="9" fill="#e8743b" />
        <path d="M -80 740 C 380 610, 820 860, 1520 710" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
