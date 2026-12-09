'use client';

import type { DiagramType } from '@/data/content';

interface ArchitectureDiagramProps {
  type: DiagramType;
  caption?: string;
  compact?: boolean;
}

export function ArchitectureDiagram({
  type,
  caption,
  compact = false,
}: ArchitectureDiagramProps) {
  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-indigo-200/70 dark:border-indigo-400/20 bg-slate-950/[0.03] dark:bg-[#070B1E]/90 ${
          compact ? 'p-3' : 'p-5 sm:p-7'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.12),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.12),transparent_55%)]"
        />
        <div className="relative z-10">{renderSvg(type, compact)}</div>
      </div>
      {caption && !compact ? (
        <figcaption className="mt-2.5 text-center text-xs text-slate-600 dark:text-slate-400">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function renderSvg(type: DiagramType, compact: boolean) {
  const heightClass = compact ? 'h-32 w-full' : 'h-64 sm:h-72 w-full';

  switch (type) {
    case 'cms-clean-arch':
      return (
        <svg viewBox="0 0 640 240" className={heightClass} role="img" aria-label="22-Module Clean Architecture diagram">
          <defs>
            <linearGradient id="cms-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          {/* 22 Feature Modules Shell */}
          <rect x="16" y="14" width="608" height="46" rx="10" fill="url(#cms-grad)" stroke="#22D3EE" strokeOpacity="0.55" />
          <text x="320" y="34" textAnchor="middle" fill="currentColor" className="text-[12px] font-semibold fill-slate-900 dark:fill-cyan-200">
            22 Isolated Feature Modules · Declarative Deep-Link Router
          </text>
          <text x="320" y="50" textAnchor="middle" fill="currentColor" className="text-[10px] fill-slate-600 dark:fill-slate-300">
            Menu · POS Ordering · Allergens &amp; Combos · Healthcare Dietary · Dynamic RBAC
          </text>

          {/* Presentation */}
          <rect x="24" y="80" width="180" height="140" rx="12" fill="#0EA5E9" fillOpacity="0.1" stroke="#22D3EE" strokeOpacity="0.5" />
          <text x="114" y="106" textAnchor="middle" className="text-[12px] font-semibold fill-cyan-700 dark:fill-cyan-300">
            Presentation
          </text>
          <text x="114" y="128" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            BLoC (Complex Flows)
          </text>
          <text x="114" y="146" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            Cubit (Simple State)
          </text>
          <text x="114" y="164" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            Responsive Widgets
          </text>
          <rect x="44" y="182" width="140" height="24" rx="6" fill="#22D3EE" fillOpacity="0.15" />
          <text x="114" y="198" textAnchor="middle" className="text-[9.5px] font-mono fill-cyan-800 dark:fill-cyan-200">
            flutter_bloc + DI
          </text>

          {/* Arrow 1 */}
          <path d="M208 150 L228 150" stroke="#22D3EE" strokeWidth="2" markerEnd="url(#arrow-cyan)" />

          {/* Domain */}
          <rect x="230" y="80" width="180" height="140" rx="12" fill="#6366F1" fillOpacity="0.12" stroke="#818CF8" strokeOpacity="0.6" />
          <text x="320" y="106" textAnchor="middle" className="text-[12px] font-semibold fill-indigo-700 dark:fill-indigo-300">
            Domain Core
          </text>
          <text x="320" y="128" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            Pure Dart Entities
          </text>
          <text x="320" y="146" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            Use Cases &amp; Rules
          </text>
          <text x="320" y="164" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            Repository Contracts
          </text>
          <rect x="250" y="182" width="140" height="24" rx="6" fill="#6366F1" fillOpacity="0.18" />
          <text x="320" y="198" textAnchor="middle" className="text-[9.5px] font-mono fill-indigo-800 dark:fill-indigo-200">
            Zero Framework Coupling
          </text>

          {/* Arrow 2 */}
          <path d="M434 150 L414 150" stroke="#A78BFA" strokeWidth="2" />

          {/* Data */}
          <rect x="436" y="80" width="180" height="140" rx="12" fill="#8B5CF6" fillOpacity="0.1" stroke="#A78BFA" strokeOpacity="0.55" />
          <text x="526" y="106" textAnchor="middle" className="text-[12px] font-semibold fill-violet-700 dark:fill-violet-300">
            Data Layer
          </text>
          <text x="526" y="128" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            REST / Dio Clients
          </text>
          <text x="526" y="146" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            Token Refresh Guard
          </text>
          <text x="526" y="164" textAnchor="middle" className="text-[10px] fill-slate-700 dark:fill-slate-300">
            DTO Mappers &amp; Models
          </text>
          <rect x="456" y="182" width="140" height="24" rx="6" fill="#8B5CF6" fillOpacity="0.16" />
          <text x="526" y="198" textAnchor="middle" className="text-[9.5px] font-mono fill-violet-800 dark:fill-violet-200">
            Multi-Branch REST Sync
          </text>
        </svg>
      );

    case 'procurement-viper':
      return (
        <svg viewBox="0 0 640 240" className={heightClass} role="img" aria-label="VIPER, Riverpod and Dynamic Form Engine diagram">
          {/* Top Pipeline */}
          <rect x="20" y="20" width="175" height="58" rx="10" fill="#22D3EE" fillOpacity="0.12" stroke="#22D3EE" strokeOpacity="0.55" />
          <text x="107" y="45" textAnchor="middle" className="text-[11.5px] font-semibold fill-cyan-800 dark:fill-cyan-200">1. Requisition</text>
          <text x="107" y="63" textAnchor="middle" className="text-[9.5px] fill-slate-600 dark:fill-slate-300">Dynamic Form Schema</text>

          <path d="M198 49 L228 49" stroke="#22D3EE" strokeWidth="2" />

          <rect x="232" y="20" width="175" height="58" rx="10" fill="#6366F1" fillOpacity="0.14" stroke="#818CF8" strokeOpacity="0.6" />
          <text x="319" y="45" textAnchor="middle" className="text-[11.5px] font-semibold fill-indigo-800 dark:fill-indigo-200">2. Rule Routing</text>
          <text x="319" y="63" textAnchor="middle" className="text-[9.5px] fill-slate-600 dark:fill-slate-300">Type · Value · Dept</text>

          <path d="M410 49 L440 49" stroke="#818CF8" strokeWidth="2" />

          <rect x="444" y="20" width="176" height="58" rx="10" fill="#8B5CF6" fillOpacity="0.14" stroke="#A78BFA" strokeOpacity="0.6" />
          <text x="532" y="45" textAnchor="middle" className="text-[11.5px] font-semibold fill-violet-800 dark:fill-violet-200">3. PO &amp; Approval</text>
          <text x="532" y="63" textAnchor="middle" className="text-[9.5px] fill-slate-600 dark:fill-slate-300">Multi-Level Sign-off</text>

          {/* VIPER + Riverpod Strip */}
          <rect x="20" y="98" width="600" height="56" rx="12" fill="#0F172A" fillOpacity="0.06" stroke="#6366F1" strokeOpacity="0.4" />
          <text x="320" y="121" textAnchor="middle" className="text-[11.5px] font-semibold fill-slate-900 dark:fill-slate-100">
            VIPER + DDD Bounded Context · Riverpod Compile-Safe DI
          </text>
          <text x="320" y="140" textAnchor="middle" className="text-[10px] font-mono fill-cyan-700 dark:fill-cyan-300">
            View  ·  Interactor  ·  Presenter  ·  Entity  ·  Router
          </text>

          {/* Backend Spring Microservices */}
          <rect x="110" y="172" width="420" height="48" rx="10" fill="#6DB33F" fillOpacity="0.12" stroke="#6DB33F" strokeOpacity="0.55" />
          <text x="320" y="194" textAnchor="middle" className="text-[11px] font-semibold fill-emerald-800 dark:fill-emerald-300">
            Java Spring Boot Microservices Backend
          </text>
          <text x="320" y="210" textAnchor="middle" className="text-[9.5px] fill-slate-600 dark:fill-slate-300">
            Zero-Code Business Rule &amp; Form Config Updates
          </text>
        </svg>
      );

    case 'component-libs':
      return (
        <svg viewBox="0 0 640 240" className={heightClass} role="img" aria-label="Six shared Flutter component libraries diagram">
          {[
            { x: 20, y: 18, label: 'Approval Workflows' },
            { x: 228, y: 18, label: 'Dynamic Forms' },
            { x: 436, y: 18, label: 'User Management' },
            { x: 20, y: 82, label: 'File Attachments' },
            { x: 228, y: 82, label: 'Audit Logging' },
            { x: 436, y: 82, label: 'Team Chat' },
          ].map((pkg, idx) => (
            <g key={pkg.label}>
              <rect
                x={pkg.x}
                y={pkg.y}
                width="184"
                height="48"
                rx="10"
                fill={idx % 2 === 0 ? '#22D3EE' : '#818CF8'}
                fillOpacity="0.12"
                stroke={idx % 2 === 0 ? '#22D3EE' : '#818CF8'}
                strokeOpacity="0.55"
              />
              <text
                x={pkg.x + 92}
                y={pkg.y + 29}
                textAnchor="middle"
                className="text-[11px] font-semibold fill-slate-800 dark:fill-slate-100"
              >
                {pkg.label}
              </text>
            </g>
          ))}

          {/* Azure DevOps Git Versioning */}
          <rect x="90" y="148" width="460" height="32" rx="8" fill="#0078D7" fillOpacity="0.14" stroke="#38BDF8" strokeOpacity="0.55" />
          <text x="320" y="168" textAnchor="middle" className="text-[10.5px] font-mono font-semibold fill-sky-800 dark:fill-sky-300">
            Azure DevOps Shared Git Versioning · SOLID Interfaces
          </text>

          {/* Consuming Product Apps */}
          <rect x="115" y="194" width="180" height="32" rx="8" fill="#6366F1" fillOpacity="0.16" stroke="#818CF8" strokeOpacity="0.5" />
          <text x="205" y="214" textAnchor="middle" className="text-[11px] font-semibold fill-indigo-800 dark:fill-indigo-200">
            CMS Platform
          </text>
          <rect x="345" y="194" width="180" height="32" rx="8" fill="#8B5CF6" fillOpacity="0.16" stroke="#A78BFA" strokeOpacity="0.5" />
          <text x="435" y="214" textAnchor="middle" className="text-[11px] font-semibold fill-violet-800 dark:fill-violet-200">
            RMS Procurement
          </text>
        </svg>
      );

    case 'multi-role-ecom':
      return (
        <svg viewBox="0 0 640 240" className={heightClass} role="img" aria-label="Four-app multi-role e-commerce topology diagram">
          {[
            { x: 20, title: 'Customer App', sub: 'Browse · Order · Track' },
            { x: 175, title: 'Supplier App', sub: 'Catalogue · Dispatch' },
            { x: 330, title: 'Delivery App', sub: 'Live Route · Status' },
            { x: 485, title: 'Admin App', sub: 'Ops · Oversight' },
          ].map((app, i) => (
            <g key={app.title}>
              <rect
                x={app.x}
                y="18"
                width="135"
                height="68"
                rx="10"
                fill={i % 2 === 0 ? '#22D3EE' : '#6366F1'}
                fillOpacity="0.12"
                stroke={i % 2 === 0 ? '#22D3EE' : '#818CF8'}
                strokeOpacity="0.55"
              />
              <text x={app.x + 67.5} y="46" textAnchor="middle" className="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">
                {app.title}
              </text>
              <text x={app.x + 67.5} y="66" textAnchor="middle" className="text-[9.5px] fill-slate-600 dark:fill-slate-300">
                {app.sub}
              </text>
              <line x1={app.x + 67.5} y1="86" x2={app.x + 67.5} y2="116" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="3 3" />
            </g>
          ))}

          {/* Shared Realtime + REST Layer */}
          <rect x="20" y="116" width="600" height="44" rx="10" fill="#8B5CF6" fillOpacity="0.14" stroke="#A78BFA" strokeOpacity="0.55" />
          <text x="320" y="142" textAnchor="middle" className="text-[11px] font-semibold fill-violet-800 dark:fill-violet-200">
            Unified REST APIs · Firebase Real-Time Chat · FCM Push · Cloud Storage
          </text>

          <rect x="130" y="178" width="380" height="42" rx="10" fill="#22D3EE" fillOpacity="0.1" stroke="#22D3EE" strokeOpacity="0.45" />
          <text x="320" y="203" textAnchor="middle" className="text-[11px] font-mono fill-cyan-800 dark:fill-cyan-200">
            Synchronized Live Order Tracking &amp; Notifications
          </text>
        </svg>
      );

    case 'published-pipeline':
      return (
        <svg viewBox="0 0 640 240" className={heightClass} role="img" aria-label="Production Play Store and CI/CD pipeline diagram">
          <rect x="24" y="28" width="170" height="82" rx="12" fill="#22D3EE" fillOpacity="0.12" stroke="#22D3EE" strokeOpacity="0.55" />
          <text x="109" y="56" textAnchor="middle" className="text-[12px] font-semibold fill-cyan-800 dark:fill-cyan-200">Heroscoop &amp; Cavzon</text>
          <text x="109" y="76" textAnchor="middle" className="text-[10px] fill-slate-600 dark:fill-slate-300">Flutter · REST · Pagination</text>
          <text x="109" y="93" textAnchor="middle" className="text-[10px] font-mono fill-cyan-700 dark:fill-cyan-300">Google Play Store</text>

          <rect x="235" y="28" width="170" height="82" rx="12" fill="#6366F1" fillOpacity="0.13" stroke="#818CF8" strokeOpacity="0.6" />
          <text x="320" y="56" textAnchor="middle" className="text-[12px] font-semibold fill-indigo-800 dark:fill-indigo-200">ClickoNem</text>
          <text x="320" y="76" textAnchor="middle" className="text-[10px] fill-slate-600 dark:fill-slate-300">Mobile + Web Admin</text>
          <text x="320" y="93" textAnchor="middle" className="text-[10px] font-mono fill-indigo-700 dark:fill-indigo-300">Firebase Auth &amp; Firestore</text>

          <rect x="446" y="28" width="170" height="82" rx="12" fill="#8B5CF6" fillOpacity="0.13" stroke="#A78BFA" strokeOpacity="0.6" />
          <text x="531" y="56" textAnchor="middle" className="text-[12px] font-semibold fill-violet-800 dark:fill-violet-200">CI/CD Pipeline</text>
          <text x="531" y="76" textAnchor="middle" className="text-[10px] fill-slate-600 dark:fill-slate-300">Automated Build &amp; Sign</text>
          <text x="531" y="93" textAnchor="middle" className="text-[10px] font-mono fill-violet-700 dark:fill-violet-300">Play Console Releases</text>

          <rect x="24" y="142" width="592" height="66" rx="12" fill="#0EA5E9" fillOpacity="0.08" stroke="#22D3EE" strokeOpacity="0.4" />
          <text x="320" y="170" textAnchor="middle" className="text-[11.5px] font-semibold fill-slate-900 dark:fill-slate-100">
            End-to-End Release Lifecycle · Versioning Strategy · UI Performance Optimization
          </text>
          <text x="320" y="191" textAnchor="middle" className="text-[10px] font-mono fill-cyan-700 dark:fill-cyan-300">
            Code -&gt; Automated CI Build -&gt; Real-Time Sync QA -&gt; Production Rollout
          </text>
        </svg>
      );
  }
}
