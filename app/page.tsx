import { Code2, Compass, Cpu, ShieldCheck } from 'lucide-react';
import { CaseStudyCard } from '@/components/CaseStudyCard';
import { ContactSection } from '@/components/ContactSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { FlutterDemoSection } from '@/components/FlutterDemoSection';
import { HeroSection } from '@/components/HeroSection';
import { Monogram } from '@/components/Monogram';
import { ProfileAvatar } from '@/components/ProfileAvatar';
import { Reveal } from '@/components/Reveal';
import { SkillsSection } from '@/components/SkillsSection';
import { caseStudies, profile } from '@/data/content';

const principles = [
  {
    icon: ShieldCheck,
    title: 'Clean Architecture & SOLID',
    text: 'Strict separation of data, domain, and presentation layers so modules stay testable, replaceable, and resilient to change.',
  },
  {
    icon: Compass,
    title: 'Domain-Driven Design & VIPER',
    text: 'Explicit bounded contexts and clear responsibility boundaries tailored to complex multi-level enterprise workflows.',
  },
  {
    icon: Code2,
    title: 'Predictable State Systems',
    text: 'Pragmatic selection across BLoC, Cubit, Riverpod, GetX, and Provider matched to each feature’s complexity.',
  },
  {
    icon: Cpu,
    title: 'Growing Into Solution Architecture',
    text: 'Expanding from production Flutter leadership into backend collaboration with Java Spring Boot and applied AI systems.',
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* About Section — typographic & architectural layout without photo */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <div className="rounded-3xl glass-card p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
                  About Me
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Architecture first, from greenfield to Play Store.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
                  {profile.bio}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  {profile.avatarUrl ? (
                    <ProfileAvatar
                      src={profile.avatarUrl}
                      alt={`${profile.name} — ${profile.title}`}
                      initials={profile.initials}
                      size="md"
                      className="shrink-0"
                    />
                  ) : (
                    <Monogram size="md" className="shrink-0" />
                  )}
                  <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {profile.name}
                    </p>
                    <p>{profile.title}</p>
                    <p className="mt-1 font-mono text-cyan-700 dark:text-cyan-300">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                {principles.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-indigo-200/70 dark:border-indigo-400/20 bg-white/60 dark:bg-[#070B1E]/75 p-5"
                    >
                      <Icon className="h-5 w-5 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <SkillsSection />

      {/* Case Studies Section */}
      <section id="work" className="cv-auto mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
                Selected Case Studies
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Enterprise Systems &amp; Shipped Apps
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
              Employer projects are proprietary; each case study uses safe abstract architecture diagrams without internal code or client data.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {caseStudies.map((study, idx) => (
            <Reveal
              key={study.slug}
              delay={idx * 0.06}
              className={idx === 0 ? 'md:col-span-2' : ''}
            >
              <CaseStudyCard study={study} index={idx} />
            </Reveal>
          ))}
        </div>
      </section>

      <ExperienceSection />

      <FlutterDemoSection />

      <ContactSection />
    </>
  );
}
