// src/components/BrandLogo.jsx
// OnboardAI brand mark.
//
// Rendered INLINE (no network request, crisp at any size, zero layout shift)
// with a fixed square viewBox so the mark is never stretched or distorted —
// always pass equal w-*/h-* utility classes (e.g. `w-8 h-8`).
//
// The gradient + white glyph reads correctly on both the light theme
// (white sidebar) and the dark Midnight Navy theme.
//
// NOTE: this is the interim vector mark. When the official OnboardAI logo
// file is finalised, replace the artwork here AND in `client/public/icon.svg`
// (the favicon) — no other file needs to change.
import React from 'react';

// Module-level counter: unique, stable gradient id per instance without
// useId()'s colon characters, which some browsers mishandle inside
// SVG url(#id) fragment references.
let instanceCount = 0;

export function BrandLogo({ className = 'w-8 h-8', title = 'OnboardAI' }) {
  const gradientId = React.useRef(`oai-grad-${++instanceCount}`).current;
  return (
    <svg
      viewBox="0 0 48 48"
      className={`${className} shrink-0`}
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366F1" />
          <stop offset="0.55" stopColor="#4F46E5" />
          <stop offset="1" stopColor="#312E81" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill={`url(#${gradientId})`} />
      {/* Four-point spark — echoes the assistant motif used across the app */}
      <path
        fill="#ffffff"
        d="M24 8.5c1.1 8 5 11.9 13 13-8 1.1-11.9 5-13 13-1.1-8-5-11.9-13-13 8-1.1 11.9-5 13-13Z"
      />
      <path
        fill="#ffffff"
        opacity="0.92"
        d="M35.5 9c.45 3.2 2 4.75 5.2 5.2-3.2.45-4.75 2-5.2 5.2-.45-3.2-2-4.75-5.2-5.2 3.2-.45 4.75-2 5.2-5.2Z"
      />
    </svg>
  );
}
