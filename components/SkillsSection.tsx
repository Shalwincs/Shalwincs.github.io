import { Layers } from 'lucide-react';
import { marqueeSkills, skillGroups } from '@/data/content';
import { Reveal } from './Reveal';

export function SkillsSection() {
  return (
    <section id="skills" className="cv-auto mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              Engineering Toolkit
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Skills &amp; Architecture Bento
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Production-tested across 22-module greenfield platforms, dynamic VIPER workflows, and Play Store releases.
          </p>
        </div>
      </Reveal>

      {/* Dual-track animated skill marquee */}
      <div
        aria-hidden="true"
        className="mt-8 overflow-hidden rounded-2xl border border-indigo-200/70 dark:border-indigo-400/20 bg-white/60 dark:bg-[#070B1E]/75 py-3.5"
      >
        <div className="flex w-max animate-marquee will-change-transform gap-3 whitespace-nowrap">
          {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-600/20 dark:border-cyan-400/20 bg-cyan-600/10 dark:bg-cyan-400/10 px-3.5 py-1 text-xs font-mono font-medium text-cyan-900 dark:text-cyan-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="mt-8 grid gap-4 md:grid-cols-6">
        {skillGroups.map((group, idx) => {
          const colSpan = group.featured ? 'md:col-span-3' : 'md:col-span-2';
          return (
            <Reveal key={group.id} delay={idx * 0.05} className={colSpan}>
              <article className="h-full rounded-2xl glass-card p-6 transition-colors hover:border-cyan-500/45 dark:hover:border-cyan-400/45">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                  <Layers className="h-4 w-4 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-indigo-200/80 dark:border-indigo-400/20 bg-indigo-500/5 dark:bg-indigo-400/10 px-2.5 py-1 text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
