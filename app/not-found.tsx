import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
        The route you requested does not exist on this portfolio.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400 px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950"
      >
        Return Home
      </Link>
    </div>
  );
}
