'use client';

import { useEffect, useState } from 'react';

/**
 * Subtle glowing ring cursor on desktop fine-pointer devices; hidden on touch & reduced-motion.
 */
export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isHoverable = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      );
      setInteractive(isHoverable);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - (interactive ? 20 : 12)}px, ${pos.y - (interactive ? 20 : 12)}px, 0)`,
      }}
    >
      <div
        className={`rounded-full border transition-all duration-150 ${
          interactive
            ? 'h-10 w-10 border-cyan-400/80 bg-cyan-400/10 shadow-[0_0_18px_rgba(34,211,238,0.35)]'
            : 'h-6 w-6 border-indigo-400/50 bg-indigo-400/5'
        }`}
      />
    </div>
  );
}
