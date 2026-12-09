'use client';

import Link from 'next/link';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '@/data/content';
import { useTheme } from './ThemeProvider';

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#work', label: 'Case Studies' },
  { href: '/#contact', label: 'Contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-200/60 dark:border-indigo-400/15 bg-[#F5F7FF]/95 dark:bg-[#040714]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <Link
          href="/"
          className="group flex items-center gap-3 font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-violet-600 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition-transform group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.resumePath}
            download
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-cyan-600/30 dark:border-cyan-400/30 bg-cyan-600/10 dark:bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-600/20 dark:hover:bg-cyan-400/20 transition-colors"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-200 dark:border-indigo-400/20 bg-white/80 dark:bg-[#0C122B]/80 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-200 dark:border-indigo-400/20 bg-white/80 dark:bg-[#0C122B]/80 text-slate-700 dark:text-slate-200 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className="border-t border-indigo-200/60 dark:border-indigo-400/15 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-indigo-500/10"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.resumePath}
              download
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 dark:bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-950"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
