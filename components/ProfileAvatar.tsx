'use client';

import { m, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

interface ProfileAvatarProps {
  src: string;
  alt: string;
  initials?: string;
  size?: 'md' | 'lg';
  priority?: boolean;
  className?: string;
}

export function ProfileAvatar({
  src,
  alt,
  initials = 'SC',
  size = 'lg',
  priority = false,
  className = '',
}: ProfileAvatarProps) {
  const reduceMotion = useReducedMotion();
  const dimensions = size === 'lg' ? 'h-44 w-44 sm:h-52 sm:w-52' : 'h-28 w-28 sm:h-32 sm:w-32';
  const px = size === 'lg' ? 208 : 128;

  return (
    <div
      className={`relative flex items-center justify-center select-none ${dimensions} ${className}`}
    >
      {/* Ambient cosmic glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.24)_0%,rgba(99,102,241,0.18)_48%,transparent_72%)]"
      />

      {/* Orbital architectural ring */}
      <svg
        viewBox="0 0 220 220"
        className={`absolute inset-0 h-full w-full ${
          reduceMotion ? '' : 'animate-[spin_40s_linear_infinite]'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="avatar-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <circle
          cx="110"
          cy="110"
          r="102"
          fill="none"
          stroke="url(#avatar-ring-grad)"
          strokeWidth="1.5"
          strokeDasharray="10 8 3 8"
        />
        <circle cx="110" cy="8" r="3.5" fill="#22D3EE" />
        <circle cx="110" cy="212" r="3" fill="#8B5CF6" />
      </svg>

      {/* Portrait frame */}
      <m.div
        whileHover={reduceMotion ? undefined : { scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="relative z-10 h-[78%] w-[78%] overflow-hidden rounded-3xl border border-cyan-400/35 dark:border-cyan-300/30 bg-[#0B1128] shadow-xl shadow-cyan-500/15"
      >
        <Image
          src={src}
          alt={alt}
          width={px}
          height={px}
          priority={priority}
          fetchPriority={priority ? 'high' : 'auto'}
          className="h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/15 rounded-3xl"
        />
      </m.div>

      {/* Compact SC corner badge */}
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-violet-600 text-[11px] font-display font-bold text-white shadow-lg ring-2 ring-[#F5F7FF] dark:ring-[#0B1128]"
      >
        {initials}
      </span>
    </div>
  );
}
