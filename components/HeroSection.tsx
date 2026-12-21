'use client';

import { ArrowRight, FileDown, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { m, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { profile } from '@/data/content';
import { MagneticButton } from './MagneticButton';
import { Monogram } from './Monogram';
import { ProfileAvatar } from './ProfileAvatar';

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % profile.headlineWords.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-600/30 dark:border-cyan-400/30 bg-cyan-600/10 dark:bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-800 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{profile.availabilityNote}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.08]">
            {profile.name}
            <span className="mt-2 block text-2xl font-semibold sm:text-3xl lg:text-4xl text-slate-700 dark:text-slate-200">
              Flutter Developer crafting{' '}
              <m.span
                key={profile.headlineWords[wordIndex]}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="gradient-text inline-block"
              >
                {profile.headlineWords[wordIndex]}
              </m.span>
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={profile.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 dark:border-indigo-400/30 bg-white/80 dark:bg-[#0C122B]/80 px-5 py-3 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:border-cyan-500/60 transition-colors"
              >
                <FileDown className="h-4 w-4 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                Download Resume
              </a>
            </MagneticButton>

            <div className="flex items-center gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200 dark:border-indigo-400/25 bg-white/75 dark:bg-[#0C122B]/75 text-slate-700 dark:text-slate-200 hover:border-cyan-500/60 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200 dark:border-indigo-400/25 bg-white/75 dark:bg-[#0C122B]/75 text-slate-700 dark:text-slate-200 hover:border-cyan-500/60 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
            <span>{profile.location} · Clean Architecture · DDD · SOLID</span>
          </div>
        </div>

        {/* Profile Portrait / Monogram & Architectural Focus Card */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="relative w-full max-w-xs rounded-3xl glass-card p-6 flex flex-col items-center text-center">
            {profile.avatarUrl ? (
              <ProfileAvatar
                src={profile.avatarUrl}
                alt={`${profile.name} — ${profile.title}`}
                initials={profile.initials}
                size="lg"
                priority
              />
            ) : (
              <Monogram size="lg" />
            )}
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              System Highlights
            </p>
            <ul className="mt-3 w-full space-y-2 text-left text-xs text-slate-700 dark:text-slate-300">
              {profile.focusAreas.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-lg bg-indigo-500/5 dark:bg-indigo-400/10 px-3 py-2"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600 dark:bg-cyan-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
