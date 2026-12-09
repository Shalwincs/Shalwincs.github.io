'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useTheme } from './ThemeProvider';

const StarfieldCanvas = dynamic(() => import('./StarfieldCanvas'), {
  ssr: false,
  loading: () => null,
});

/**
 * Deep-space CSS aurora mesh fallback (immediate paint) with lazy-loaded
 * Three.js starfield on capable desktop devices when motion is allowed.
 */
export function HeroBackground() {
  const { theme } = useTheme();
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(connection?.saveData);

    if (!isDesktop || reducedMotion || cores < 4 || saveData) {
      return;
    }

    const schedule =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => setEnableWebGL(true), { timeout: 1200 })
        : window.setTimeout(() => setEnableWebGL(true), 250);

    return () => {
      if (typeof window.cancelIdleCallback === 'function' && typeof schedule === 'number') {
        window.cancelIdleCallback(schedule);
      } else {
        window.clearTimeout(schedule as number);
      }
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 aurora-mesh" />
      <div className="absolute inset-0 cosmic-grain opacity-70" />
      {enableWebGL ? <StarfieldCanvas theme={theme} /> : null}
    </div>
  );
}
