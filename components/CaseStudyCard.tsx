'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { CaseStudy } from '@/data/content';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: reduceMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 180ms ease-out',
      }}
      className="h-full"
    >
      <Link
        href={`/work/${study.slug}`}
        className="group flex h-full flex-col justify-between rounded-2xl glass-card p-5 sm:p-6 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 transition-colors"
      >
        <div>
          <div className="mb-4 flex items-center justify-between gap-2 text-xs font-mono text-cyan-700 dark:text-cyan-300">
            <span>0{index + 1} · {study.period}</span>
            <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
              Read Case Study
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>

          <ArchitectureDiagram type={study.diagramType} compact />

          <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
            {study.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
            {study.context}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {study.tagline}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 pt-3 border-t border-indigo-200/60 dark:border-indigo-400/15">
          {study.tech.slice(0, 5).map((item) => (
            <span
              key={item}
              className="rounded-lg bg-indigo-500/10 dark:bg-indigo-400/10 px-2.5 py-1 text-[11px] font-medium text-indigo-800 dark:text-indigo-200"
            >
              {item}
            </span>
          ))}
        </div>
      </Link>
    </div>
  );
}
