'use client';

import { m, useReducedMotion } from 'framer-motion';

interface MonogramProps {
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Stylized animated "SC" architectural monogram replacing a traditional photo.
 */
export function Monogram({ size = 'lg', className = '' }: MonogramProps) {
  const reduceMotion = useReducedMotion();
  const dimensions = size === 'lg' ? 'h-44 w-44 sm:h-52 sm:w-52' : 'h-28 w-28 sm:h-32 sm:w-32';

  return (
    <div
      className={`relative flex items-center justify-center select-none ${dimensions} ${className}`}
      aria-label="SC stylized monogram"
      role="img"
    >
      {/* Static ambient radial aura (zero blur repaint cost) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22)_0%,rgba(99,102,241,0.16)_45%,transparent_72%)]"
      />

      {/* Outer orbital ring */}
      <svg
        viewBox="0 0 220 220"
        className={`absolute inset-0 h-full w-full ${
          reduceMotion ? '' : 'animate-[spin_40s_linear_infinite]'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sc-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <circle
          cx="110"
          cy="110"
          r="102"
          fill="none"
          stroke="url(#sc-ring-grad)"
          strokeWidth="1.5"
          strokeDasharray="10 8 3 8"
        />
        <circle cx="110" cy="8" r="3.5" fill="#22D3EE" />
        <circle cx="110" cy="212" r="3" fill="#8B5CF6" />
      </svg>

      {/* Inner hexagonal architectural core */}
      <m.div
        whileHover={reduceMotion ? undefined : { scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative z-10 flex h-[76%] w-[76%] items-center justify-center rounded-3xl glass-card shadow-xl overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/15"
        />
        <svg viewBox="0 0 120 120" className="h-[74%] w-[74%]" aria-hidden="true">
          <defs>
            <linearGradient id="sc-letter-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="55%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="108"
            height="108"
            rx="22"
            fill="none"
            stroke="currentColor"
            className="text-indigo-500/25 dark:text-cyan-300/20"
            strokeWidth="1.2"
          />
          {/* Stylized S */}
          <path
            d="M49 34 H31 C24.5 34 20 38.5 20 44.5 C20 50.5 24.5 54 31 55.5 L42 58 C48.5 59.5 52 63.5 52 70 C52 77 46.5 82 39 82 H20"
            fill="none"
            stroke="url(#sc-letter-grad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Stylized C */}
          <path
            d="M100 41 C95.5 36.2 89.2 34 82 34 C68.5 34 60 44 60 58 C60 72 68.5 82 82 82 C89.5 82 95.8 79.5 100 74.5"
            fill="none"
            stroke="url(#sc-letter-grad)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </m.div>
    </div>
  );
}
