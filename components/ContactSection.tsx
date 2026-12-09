import { FileDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/content';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section id="contact" className="cv-auto mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl glass-card p-8 sm:p-12 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/15"
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              Let&apos;s Connect
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Building clean mobile &amp; enterprise systems
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              Based in {profile.location}. Reach out for Flutter architecture, enterprise mobile engineering, or backend collaboration in Spring Boot &amp; AI.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-cyan-500/20"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {profile.email}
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
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                linkedin.com/in/shalwin-cs
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                github.com/{profile.githubUsername}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
