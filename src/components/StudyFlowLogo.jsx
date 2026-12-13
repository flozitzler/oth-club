import React from 'react';

/**
 * Brand-New StudyFlow Sculpted Liquid-Glass "S"-Wave Logo
 * Unified across in-app wordmark, browser tab favicon, PWA & macOS Desktop App.
 */
export function StudyFlowLogo({ size = 38, className = '' }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}studyflow-logo.png?v=sf4`}
      alt="StudyFlow Logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`rounded-[22%] object-cover select-none ${className}`}
      draggable={false}
    />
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
          <span className="sf-wordmark-flow bg-gradient-to-r from-[#7dd3fc] via-[#75c5b5] to-[#e8743b] bg-clip-text text-transparent">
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
