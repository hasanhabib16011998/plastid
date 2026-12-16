'use client'

import { useId } from 'react'

/**
 * Architectural "P" monogram mark matching the official Plastid Interior & Architecture logo.
 */
export function BrandMark({ className = 'h-11 w-auto' }) {
  const uid = useId().replace(/:/g, '')
  const goldGradId = `pia-mark-gold-${uid}`

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGradId} x1="45" y1="38" x2="57" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6CA93" />
          <stop offset="50%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#9A7643" />
        </linearGradient>
      </defs>

      {/* Outer architectural "P" silhouette */}
      <path
        d="M20 88V48L30 40V9L64 14C78.5 16.5 87 28 87 43.5C87 59.5 76.5 71 62 73.5V63.5C71 61.5 77 53.5 77 43.5C77 33 71 25.2 61.5 23.6L38.5 19.6V35.2L43 38.2L29.5 49V88H20Z"
        fill="#F4F1EB"
      />

      {/* Inner warm-gold architectural pillar */}
      <path
        d="M45 39.5L56.5 46.5V75.5L45 86.5V39.5Z"
        fill={`url(#${goldGradId})`}
      />
    </svg>
  )
}

/**
 * Wide geometric "PLASTID" wordmark with the custom crossbar-less "A" + gold triangle.
 */
export function BrandWordmark({ className = 'h-4 w-auto' }) {
  const uid = useId().replace(/:/g, '')
  const goldGradId = `pia-word-gold-${uid}`

  return (
    <svg
      viewBox="0 0 290 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGradId} x1="107" y1="19" x2="107" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6CA93" />
          <stop offset="55%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#9A7643" />
        </linearGradient>
      </defs>

      <g
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      >
        {/* P */}
        <path d="M4 29.5V4H19C26.5 4 27.5 17 19 17H4" />
        {/* L */}
        <path d="M49 2.5V28H73.5" />
        {/* A (crossbar-less) */}
        <path d="M92.5 29.2L107 4.2L121.5 29.2" strokeLinejoin="bevel" />
        {/* S */}
        <path d="M166 7.5C163.2 4.6 159 4 153.5 4C146.2 4 142 6.8 142 10.5C142 14.4 146.4 15.5 154 16.2C162 17 167 18.6 167 22.5C167 26.8 162 28.5 154 28.5C148 28.5 143.5 27.2 141 24.6" />
        {/* T */}
        <path d="M185 4H213M199 4V29.5" />
        {/* I */}
        <path d="M234 2.5V29.5" />
        {/* D */}
        <path d="M258 4V28H271.5C283.5 28 286 22 286 16C286 10 283.5 4 271.5 4H258Z" />
      </g>

      {/* Gold triangle inside the "A" */}
      <path d="M107 19L113.2 29.5H100.8L107 19Z" fill={`url(#${goldGradId})`} />
    </svg>
  )
}

/**
 * Full Plastid Interior & Architecture brand lockup.
 * - variant="horizontal": compact lockup for the top navbar
 * - variant="compact": slightly smaller horizontal lockup for the mobile drawer
 * - variant="stacked": full centered vertical lockup with tagline for the footer
 */
export default function BrandLogo({ variant = 'horizontal', className = '' }) {
  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <BrandMark className="h-16 w-auto mb-2.5" />
        <BrandWordmark className="h-[22px] w-auto text-alabaster group-hover:text-brass transition-colors" />
        <span className="mt-1.5 text-[9.5px] font-light uppercase tracking-[0.26em] text-alabaster/90">
          Interior &amp; Architecture
        </span>
        <span className="w-10 h-[1.5px] bg-brass/85 my-2.5 block" aria-hidden="true" />
        <span className="text-[8.5px] font-normal uppercase tracking-[0.3em] text-brass/90">
          Modern. Elegant. Timeless.
        </span>
      </span>
    )
  }

  const isCompact = variant === 'compact'

  return (
    <span className={`inline-flex items-center ${isCompact ? 'gap-2.5' : 'gap-3'} select-none ${className}`}>
      <BrandMark className={isCompact ? 'h-9 w-auto shrink-0' : 'h-11 sm:h-12 w-auto shrink-0'} />
      <span
        className={`w-px ${isCompact ? 'h-6' : 'h-8'} bg-brass/40 block shrink-0`}
        aria-hidden="true"
      />
      <span className="flex flex-col items-start justify-center">
        <BrandWordmark
          className={`${
            isCompact ? 'h-[14px]' : 'h-[16px] sm:h-[18px]'
          } w-auto text-alabaster group-hover:text-brass transition-colors`}
        />
        <span
          className={`${
            isCompact
              ? 'text-[7px] tracking-[0.2em] mt-1'
              : 'text-[7.5px] sm:text-[8.5px] tracking-[0.23em] mt-1.5'
          } font-light uppercase text-alabaster/85 leading-none`}
        >
          Interior &amp; Architecture
        </span>
      </span>
    </span>
  )
}
