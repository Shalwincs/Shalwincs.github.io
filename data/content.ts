export type DiagramType =
  | 'cms-clean-arch'
  | 'procurement-viper'
  | 'component-libs'
  | 'multi-role-ecom'
  | 'published-pipeline';

export interface SkillGroup {
  id: string;
  category: string;
  tagline: string;
  items: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  context: string;
  period: string;
  tagline: string;
  diagramType: DiagramType;
  diagramCaption: string;
  problem: string;
  role: string;
  architecture: string;
  tech: string[];
  outcome: string;
  modulesOrHighlights: string[];
  /** Optional external links (e.g. Play Store listings) */
  externalLinks?: { label: string; url: string }[];
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  headlineWords: string[];
  location: string;
  email: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  siteUrl: string;
  avatarUrl?: string;
  resumePath: string;
  bio: string;
  availabilityNote: string;
  focusAreas: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface FlutterDemoConfig {
  title: string;
  description: string;
  /** TODO: Replace empty string with your live Flutter Web demo URL when deployed */
  liveUrl: string | null;
  statusLabel: string;
  highlights: string[];
}

export const profile: ProfileData = {
  name: 'Shalwin CS',
  initials: 'SC',
  title: 'Flutter Developer | Clean Architecture & DDD',
  headlineWords: [
    'Clean Architecture',
    'Domain-Driven Design',
    'Enterprise Flutter',
    'Solution Architecture',
  ],
  location: 'Kochi, Kerala, India',
  email: 'shalwincs7@gmail.com',
  githubUsername: 'Shalwincs',
  githubUrl: 'https://github.com/Shalwincs',
  linkedinUrl: 'https://www.linkedin.com/in/shalwin-cs',
  siteUrl: 'https://shalwincs.github.io',
  avatarUrl: '/profile.webp',
  resumePath: '/resume.pdf',
  bio: "I'm a Flutter developer from Kochi with 3 years of experience building production apps and enterprise systems. I care about clean, maintainable architecture: Clean Architecture, DDD and SOLID are how I think, not just buzzwords. I've architected a 22-module canteen management platform from scratch, built a configurable procurement and approval engine, and shipped apps to the Google Play Store. I'm now growing towards solution architecture, backend (Spring Boot) and AI.",
  availabilityNote: '3 Years Experience · Kochi, Kerala · Open to Architecture & Senior Flutter Roles',
  focusAreas: [
    '22-Module Greenfield CMS Architecture',
    'VIPER + Riverpod + DDD Procurement Engine',
    '6 Shared Enterprise Flutter Packages',
    'Google Play Store Production Releases',
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'architecture',
    category: 'Architecture & Design',
    tagline: 'Maintainable boundaries and domain modeling at enterprise scale',
    items: ['Clean Architecture', 'DDD', 'VIPER', 'SOLID', 'OOD'],
    featured: true,
  },
  {
    id: 'mobile',
    category: 'Mobile & Languages',
    tagline: 'Production cross-platform apps built with Dart & Flutter',
    items: ['Dart (Primary)', 'Flutter', 'Cross-Platform', 'Responsive UI', 'JavaScript'],
    featured: true,
  },
  {
    id: 'state',
    category: 'State Management',
    tagline: 'Right pattern per complexity tier — from Cubit to compile-safe Riverpod',
    items: ['BLoC / Cubit', 'Riverpod', 'GetX', 'Provider'],
  },
  {
    id: 'backend',
    category: 'Backend & APIs',
    tagline: 'REST integration, real-time cloud backends & Spring Boot collaboration',
    items: [
      'REST APIs',
      'Dio',
      'Firebase',
      'Java Spring Boot (Collaboration)',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
  {
    id: 'tools',
    category: 'Tools & DevOps',
    tagline: 'Agile delivery, automated pipelines and store release management',
    items: ['Azure DevOps', 'Git', 'GitHub', 'GitLab', 'CI/CD', 'Jira', 'Play Console'],
  },
  {
    id: 'platform',
    category: 'Cloud & Platform SDKs',
    tagline: 'Messaging, auth, location and dependency injection',
    items: [
      'FCM',
      'Firebase Auth',
      'Firebase Storage',
      'Cloud Firestore',
      'Google Maps API',
      'Dependency Injection',
    ],
  },
];

export const marqueeSkills: string[] = [
  'Flutter',
  'Dart',
  'Clean Architecture',
  'Domain-Driven Design',
  'BLoC / Cubit',
  'Riverpod',
  'VIPER',
  'SOLID Principles',
  'REST / Dio',
  'Java Spring Boot',
  'Firebase & Firestore',
  'Azure DevOps',
  'CI/CD',
  'Google Play Console',
  'GetX',
  'Provider',
];

export const experience: ExperienceItem[] = [
  {
    id: 'sinrorobotics',
    role: 'Flutter Developer',
    company: 'Sinrorobotics Pvt Ltd',
    location: 'Kochi',
    period: 'Aug 2025 – Dec 2026',
    summary:
      'Contributed to a large-scale enterprise ERP suite for hospitality and food service across two core product streams: Canteen Management System (CMS) and Procurement & Restaurant Management System (RMS).',
    highlights: [
      'Architected the 22-module greenfield CMS Flutter application using strict Clean Architecture (data / domain / presentation) and BLoC / Cubit.',
      'Built the Procurement & Approval Engine in VIPER + Riverpod + DDD, integrating with a Java Spring microservices backend and a dynamic form engine.',
      'Authored 6 independently versioned reusable Flutter component packages shared across product apps via Azure DevOps Git versioning.',
    ],
    stack: ['Flutter', 'Clean Architecture', 'DDD', 'VIPER', 'BLoC/Cubit', 'Riverpod', 'Azure DevOps'],
  },
  {
    id: 'weberfox',
    role: 'Flutter Developer',
    company: 'WeberFox Technologies',
    location: 'Kochi',
    period: 'Nov 2023 – Jun 2025',
    summary:
      'Delivered end-to-end production mobile apps to the Google Play Store, built a four-app multi-role e-commerce suite, and maintained ClickoNem with automated CI/CD.',
    highlights: [
      'Published Heroscoop and Cavzon to Google Play, owning development through Play Console release management and maintenance.',
      'Built a 4-app Multi-Role E-Commerce Suite (Customer, Supplier, Delivery, Admin) with real-time Firebase chat, FCM push notifications, and live tracking.',
      'Built and maintained ClickoNem mobile app and admin panel with Firebase Auth, Firestore real-time sync, and automated CI/CD build pipelines.',
    ],
    stack: ['Flutter', 'Firebase', 'Firestore', 'FCM', 'REST APIs', 'CI/CD', 'Play Console'],
  },
  {
    id: 'luminar',
    role: 'Flutter Developer Intern',
    company: 'Luminar TechnoLab',
    location: 'Kakkanad, Kochi',
    period: 'Jul 2023 – Oct 2023',
    summary:
      'Completed an intensive Flutter engineering programme focused on Dart fundamentals, widget architecture, state management, REST integration, and app lifecycle.',
    highlights: [
      'Designed and built multiple Flutter applications covering responsive UI, navigation, and API integration.',
      'Earned industry placement at WeberFox Technologies upon completing the programme.',
    ],
    stack: ['Dart', 'Flutter', 'State Management', 'REST APIs', 'UI Design'],
  },
];

export const education: EducationItem = {
  degree: 'B.Voc Software Development',
  institution: 'St. Alberts College',
  location: 'Ernakulam',
  period: '2020 – 2023',
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'canteen-management-system',
    title: 'Canteen Management System (CMS)',
    shortTitle: '22-Module Canteen ERP',
    context: 'Sinrorobotics Pvt Ltd · Enterprise Hospitality & Food Service',
    period: '2025 – 2026',
    tagline:
      'Greenfield 22-module multi-branch canteen platform architected from scratch with strict Clean Architecture, BLoC/Cubit, and healthcare dietary workflows.',
    diagramType: 'cms-clean-arch',
    diagramCaption:
      'Abstract layer & module isolation diagram — 22 independent feature modules organized into Presentation (BLoC/Cubit), Domain (Use Cases & Entities), and Data (REST/Dio & Session Refresh).',
    problem:
      'Enterprise and healthcare canteens needed a unified multi-branch platform to manage complex menus (ingredients, allergens, modifiers, combos, location-specific price overrides), run Point-of-Sale ordering, handle patient dietary menus, and enforce granular staff permissions across locations without feature regressions.',
    role:
      'Architected and built the Flutter application from the ground up across all 22 feature modules, establishing the modular structure, navigation strategy, session lifecycle, and state management conventions.',
    architecture:
      'Applied strict Clean Architecture separating data, domain, and presentation layers per module so every feature can be tested and evolved independently. Paired Cubit for simple UI state with BLoC for complex event-driven flows, added declarative navigation with deep linking, implemented dynamic RBAC permission assignment with token-refresh session handling, and consumed shared packages from Azure DevOps.',
    tech: ['Flutter', 'Dart', 'Clean Architecture', 'DDD', 'BLoC', 'Cubit', 'REST APIs', 'Dio', 'RBAC', 'Deep Linking'],
    outcome:
      'Delivered a scalable 22-module greenfield platform supporting multi-branch menu visibility, POS ordering, healthcare patient dietary management, and consumer segmentation where new modules plug in without impacting existing workflows.',
    modulesOrHighlights: [
      'Menu suite: item CRUD, ingredients, allergens, modifiers, combos & location-based price overrides',
      'Multi-branch visibility & time-based item availability',
      'Point-of-Sale (POS) ordering flow over REST APIs',
      'Healthcare Patient & Dietary Management with restriction enforcement',
      'Dynamic RBAC, staff administration & automatic token-refresh session security',
    ],
  },
  {
    slug: 'procurement-approval-engine',
    title: 'Procurement & Approval Engine',
    shortTitle: 'Configurable Procurement & Approvals',
    context: 'Sinrorobotics Pvt Ltd · RMS Enterprise Suite',
    period: '2025 – 2026',
    tagline:
      'End-to-end requisition-to-purchase-order workflow with rule-based multi-level approvals and a backend-driven dynamic form engine.',
    diagramType: 'procurement-viper',
    diagramCaption:
      'Abstract VIPER + DDD + Dynamic Form pipeline — Backend business rules drive dynamic UI schemas through Riverpod state providers and Java Spring microservices.',
    problem:
      'Enterprise procurement spans shifting item categories, departmental budgets, and multi-tier sign-off chains. Hard-coded Flutter forms and static approval flows required frequent client releases whenever business rules changed.',
    role:
      'Designed and implemented the Flutter Procurement module within the RMS suite, integrating directly with a Java Spring microservices backend in a SAFe Agile sprint cadence.',
    architecture:
      'Structured the frontend using VIPER (View, Interactor, Presenter, Entity, Router) combined with Domain-Driven Design (DDD) bounded contexts and SOLID contracts. Used Riverpod for reactive, compile-safe dependency injection and state management. Built a dynamic form engine and rule-based routing layer (by item type, value, and department) so approval chains and form fields adapt from backend configuration without code changes.',
    tech: ['Flutter', 'VIPER', 'Riverpod', 'DDD', 'SOLID', 'Java Spring Boot (Backend)', 'REST APIs', 'Azure DevOps'],
    outcome:
      'Enabled end-to-end requisition -> purchase order -> multi-level approval workflows where business teams can adjust routing rules and form definitions dynamically without shipping mobile code changes.',
    modulesOrHighlights: [
      'End-to-end Requisition -> Purchase Order -> Multi-Level Approval pipeline',
      'Rule-based approval routing by item type, value threshold, and department',
      'Backend-driven Dynamic Form Engine eliminating hard-coded field schemas',
      'VIPER + DDD bounded context separation with SOLID repository contracts',
    ],
  },
  {
    slug: 'enterprise-component-libraries',
    title: 'Reusable Enterprise Component Libraries',
    shortTitle: '6 Shared Flutter Packages',
    context: 'Sinrorobotics Pvt Ltd · Shared Platform Architecture',
    period: '2025 – 2026',
    tagline:
      'Six independently versioned Flutter packages unifying approvals, dynamic forms, user management, attachments, audit logs, and team chat across products.',
    diagramType: 'component-libs',
    diagramCaption:
      'Abstract multi-package dependency topology — Six independently versioned packages hosted on Azure DevOps Git and consumed across CMS and RMS apps.',
    problem:
      'Multiple enterprise product apps (CMS, RMS, and sibling modules) needed identical core capabilities—approvals, dynamic forms, file attachments, user administration, audit trails, and team chat—risking duplicated UI logic and inconsistent behavior.',
    role:
      'Designed, built, and maintained a suite of six standalone, reusable Flutter component packages distributed via Git versioning on Azure DevOps.',
    architecture:
      'Extracted each cross-cutting capability into a self-contained Dart/Flutter package with explicit public interfaces, Riverpod-compatible bindings, and SOLID dependency inversion so host applications supply environment-specific API clients while sharing battle-tested UI and workflow logic.',
    tech: ['Flutter', 'Dart Packages', 'Riverpod', 'Modular Architecture', 'SOLID', 'Azure DevOps Git'],
    outcome:
      'Standardized six core enterprise workflows across multiple product applications with independent semantic versioning and zero code duplication.',
    modulesOrHighlights: [
      'Approval Workflows package',
      'Dynamic Forms rendering package',
      'User Management module',
      'File Attachments handler',
      'Audit Logging viewer & tracker',
      'Team Chat collaboration package',
    ],
  },
  {
    slug: 'multi-role-ecommerce-suite',
    title: 'Multi-Role E-Commerce Suite',
    shortTitle: '4-App E-Commerce Ecosystem',
    context: 'WeberFox Technologies · Production Commerce Platform',
    period: '2023 – 2025',
    tagline:
      'Four synchronized Flutter applications (Customer, Supplier, Delivery, Admin) powered by a shared backend, real-time Firebase chat, FCM, and live tracking.',
    diagramType: 'multi-role-ecom',
    diagramCaption:
      'Abstract 4-app topology — Customer, Supplier, Delivery, and Admin clients connected to shared REST APIs, Firebase real-time chat, and FCM.',
    problem:
      'A multi-sided commerce workflow required distinct, distraction-free mobile experiences for customers placing orders, suppliers managing inventory, delivery agents fulfilling routes, and administrators overseeing operations—all synchronized in real time.',
    role:
      'Built and integrated the four role-specific Flutter applications against a single unified backend, implementing real-time messaging, push notifications, and order-tracking flows.',
    architecture:
      'Designed dedicated role-tailored UIs sharing consistent REST API contracts for product catalogues, authentication, and order state transitions, augmented with Firebase real-time chat, Firebase Cloud Messaging (FCM) for instant status alerts, cloud file storage, and live delivery tracking.',
    tech: ['Flutter', 'REST APIs', 'Firebase', 'Cloud Firestore', 'FCM', 'Firebase Storage', 'Google Maps API'],
    outcome:
      'Delivered a cohesive four-app ecosystem enabling real-time coordination between customers, suppliers, delivery personnel, and platform administrators.',
    modulesOrHighlights: [
      'Customer App: browsing, ordering, live tracking & support chat',
      'Supplier App: catalogue & incoming order fulfillment',
      'Delivery App: route status updates & live location tracking',
      'Admin App: operational oversight across users and orders',
    ],
  },
  {
    slug: 'published-mobile-apps',
    title: 'Published Apps: Heroscoop, Cavzon & ClickoNem',
    shortTitle: 'Play Store & CI/CD Production Apps',
    context: 'WeberFox Technologies · Google Play Store',
    period: '2023 – 2025',
    tagline:
      'End-to-end production apps shipped to the Google Play Store (Heroscoop, Cavzon) plus ClickoNem featuring Firebase Auth, Firestore sync, and automated CI/CD.',
    diagramType: 'published-pipeline',
    diagramCaption:
      'Abstract build-to-production pipeline — Automated CI/CD, Firebase Auth/Firestore real-time sync, and Google Play Console release management.',
    problem:
      'Shipping consumer-facing Android apps reliably requires more than UI code: pagination performance, real-time sync, authentication security, consistent versioning, and repeatable store release pipelines.',
    role:
      'Managed the full production release lifecycle for Heroscoop and Cavzon on the Google Play Store, and built and maintained the ClickoNem mobile app and admin panel.',
    architecture:
      'Integrated REST APIs with paginated feeds, Firebase Authentication, real-time Cloud Firestore synchronization, and FCM notifications. Set up automated CI/CD build and release pipelines alongside structured Play Console versioning and UI performance optimizations.',
    tech: ['Flutter', 'Google Play Console', 'Firebase Auth', 'Cloud Firestore', 'FCM', 'REST APIs', 'CI/CD'],
    outcome:
      'Successfully published Heroscoop and Cavzon to the Google Play Store and reduced manual deployment effort across releases through automated CI/CD pipelines.',
    modulesOrHighlights: [
      'Heroscoop & Cavzon published and maintained on Google Play Store',
      'ClickoNem mobile app + web admin panel with real-time Firestore sync',
      'Automated CI/CD build & release pipelines reducing deployment time',
    ],
    externalLinks: [
      {
        label: 'Heroscoop on Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.heroscoop.app',
      },
      {
        label: 'Cavzon on Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.cavzon.app',
      },
      {
        label: 'ClickoNem on Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.nesasoftware.phoneticslab',
      },
    ],
  },
];

export const flutterDemo: FlutterDemoConfig = {
  title: 'Interactive Flutter Web Demo',
  description:
    'A dedicated Flutter Web sandbox demonstrating Clean Architecture + BLoC/Riverpod patterns in live compiled Dart—hosted separately to keep this portfolio’s static SEO and Core Web Vitals pristine.',
  // Optional: Set your deployed Flutter Web demo URL (e.g. 'https://shalwincs.github.io/flutter-demo')
  liveUrl: null,
  statusLabel: 'Flutter Web Sandbox · Coming Soon',
  highlights: [
    'Clean Architecture module isolation in live Dart',
    'Interactive BLoC vs Riverpod state transition visualizer',
    'Zero performance impact on the Next.js static shell',
  ],
};
