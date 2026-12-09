import Link from 'next/link';
import { FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/content';

export function Footer() {
  return (
    <footer className="border-t border-indigo-200/70 dark:border-indigo-400/15 bg-white/60 dark:bg-[#040714]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {profile.name} — {profile.title}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {profile.location} · Built with Next.js Static Export &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-700 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-700 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 text-slate-700 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email
          </a>
          <Link
            href={profile.resumePath}
            download
            className="inline-flex items-center gap-1.5 text-cyan-700 hover:underline dark:text-cyan-300"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}
