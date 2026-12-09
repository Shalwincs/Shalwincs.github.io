import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { caseStudies, profile } from '@/data/content';

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) {
    return { title: 'Case Study Not Found' };
  }

  return {
    title: study.title,
    description: study.tagline,
    alternates: {
      canonical: `/work/${study.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `${profile.siteUrl}/work/${study.slug}`,
      title: `${study.title} — ${profile.name}`,
      description: study.tagline,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${study.title} — ${profile.name}`,
      description: study.tagline,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) {
    notFound();
  }

  const study = caseStudies[index];
  const prevStudy = index > 0 ? caseStudies[index - 1] : null;
  const nextStudy = index < caseStudies.length - 1 ? caseStudies[index + 1] : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 hover:underline dark:text-cyan-300"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to all case studies
      </Link>

      <header className="mt-6">
        <p className="font-mono text-xs uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          {study.context} · {study.period}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {study.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
          {study.tagline}
        </p>

        {study.externalLinks?.length ? (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {study.externalLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-600/30 dark:border-cyan-400/30 bg-cyan-600/10 dark:bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-600/20 dark:hover:bg-cyan-400/20 transition-colors"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <div className="mt-8">
        <ArchitectureDiagram type={study.diagramType} caption={study.diagramCaption} />
      </div>

      {/* Problem -> My role -> Architecture/Approach -> Tech -> Outcome */}
      <div className="mt-10 space-y-6">
        <section className="rounded-2xl glass-card p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            01 · Problem
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            {study.problem}
          </p>
        </section>

        <section className="rounded-2xl glass-card p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            02 · My Role
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            {study.role}
          </p>
        </section>

        <section className="rounded-2xl glass-card p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            03 · Architecture &amp; Approach
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            {study.architecture}
          </p>
        </section>

        <section className="rounded-2xl glass-card p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            04 · Tech Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {study.tech.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-indigo-200 dark:border-indigo-400/25 bg-indigo-500/10 px-3 py-1.5 text-xs font-mono font-medium text-indigo-800 dark:text-indigo-200"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-2xl glass-card p-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            05 · Outcome &amp; Key Deliverables
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            {study.outcome}
          </p>
          <ul className="mt-4 space-y-2">
            {study.modulesOrHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Next / Prev Case Study Navigation */}
      <nav
        aria-label="Case study pagination"
        className="mt-12 grid gap-4 border-t border-indigo-200/70 dark:border-indigo-400/20 pt-8 sm:grid-cols-2"
      >
        <div>
          {prevStudy ? (
            <Link
              href={`/work/${prevStudy.slug}`}
              className="flex flex-col rounded-2xl glass-card p-4 hover:border-cyan-500/50 transition-colors"
            >
              <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-400">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                {prevStudy.title}
              </span>
            </Link>
          ) : null}
        </div>
        <div>
          {nextStudy ? (
            <Link
              href={`/work/${nextStudy.slug}`}
              className="flex flex-col items-end text-right rounded-2xl glass-card p-4 hover:border-cyan-500/50 transition-colors"
            >
              <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-400">
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                {nextStudy.title}
              </span>
            </Link>
          ) : null}
        </div>
      </nav>
    </article>
  );
}
