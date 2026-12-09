import { ExternalLink, Terminal } from 'lucide-react';
import { flutterDemo } from '@/data/content';
import { Reveal } from './Reveal';

export function FlutterDemoSection() {
  return (
    <section id="flutter-demo" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Reveal>
        <div className="rounded-3xl glass-card p-6 sm:p-8 border-dashed border-cyan-600/35 dark:border-cyan-400/35">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 dark:bg-indigo-400/15 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-200">
                <Terminal className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                <span>Flutter Web Showcase</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {flutterDemo.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {flutterDemo.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {flutterDemo.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-slate-900/5 dark:bg-white/5 px-3 py-1 text-xs text-slate-700 dark:text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              {flutterDemo.liveUrl ? (
                <a
                  href={flutterDemo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-lg"
                >
                  Launch Flutter Web Demo
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div className="rounded-xl border border-cyan-600/30 dark:border-cyan-400/30 bg-cyan-600/10 dark:bg-cyan-400/10 px-4 py-3 text-xs font-mono text-cyan-800 dark:text-cyan-200">
                  {flutterDemo.statusLabel}
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
