import { Briefcase, GraduationCap } from 'lucide-react';
import { education, experience } from '@/data/content';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="cv-auto mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
          Career &amp; Foundation
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Experience Timeline
        </h2>
      </Reveal>

      <div className="mt-10 relative pl-6 sm:pl-8 border-l-2 border-indigo-300/70 dark:border-indigo-400/25 space-y-8">
        {experience.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.08}>
            <article className="relative rounded-2xl glass-card p-6 sm:p-7">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-600 dark:border-cyan-400 bg-[#F5F7FF] dark:bg-[#040714]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              </span>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-cyan-700 dark:text-cyan-300 shrink-0" aria-hidden="true" />
                    <span>{item.role}</span>
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                    {item.company} · {item.location}
                  </p>
                </div>
                <span className="inline-flex w-fit rounded-full border border-cyan-600/25 dark:border-cyan-400/25 bg-cyan-600/10 dark:bg-cyan-400/10 px-3 py-1 font-mono text-xs font-medium text-cyan-800 dark:text-cyan-200">
                  {item.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-cyan-400" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-indigo-500/10 dark:bg-indigo-400/10 px-2.5 py-1 text-[11px] font-mono font-medium text-indigo-800 dark:text-indigo-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <Reveal delay={0.12}>
        <div id="education" className="mt-10 rounded-2xl glass-card p-6 sm:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-700 dark:text-cyan-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  Education
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {education.degree}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {education.institution}, {education.location}
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit rounded-full border border-indigo-300 dark:border-indigo-400/25 px-3 py-1 font-mono text-xs text-slate-700 dark:text-slate-300">
              {education.period}
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
