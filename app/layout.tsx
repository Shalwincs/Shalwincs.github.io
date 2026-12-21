import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { CustomCursor } from '@/components/CustomCursor';
import { Footer } from '@/components/Footer';
import { HeroBackground } from '@/components/HeroBackground';
import { MotionProvider } from '@/components/MotionProvider';
import { Navbar } from '@/components/Navbar';
import { ThemeProvider } from '@/components/ThemeProvider';
import { education, profile } from '@/data/content';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#040714' },
    { media: '(prefers-color-scheme: light)', color: '#F5F7FF' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.bio,
  keywords: [
    'Shalwin CS',
    'Flutter Developer',
    'Clean Architecture',
    'Domain-Driven Design',
    'DDD',
    'BLoC',
    'Riverpod',
    'VIPER',
    'Kochi Flutter Developer',
    'Enterprise Mobile Architecture',
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: profile.siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} — ${profile.title}`,
    description: profile.bio,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} — ${profile.title}`,
    description: profile.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    var isLight = t === 'light';
    document.documentElement.classList.toggle('dark', !isLight);
    document.documentElement.classList.toggle('light', isLight);
  } catch(e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  description: profile.bio,
  url: profile.siteUrl,
  image: profile.avatarUrl ? `${profile.siteUrl}${profile.avatarUrl}` : undefined,
  email: `mailto:${profile.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kochi',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: `${education.institution}, ${education.location}`,
  },
  knowsAbout: [
    'Flutter',
    'Dart',
    'Clean Architecture',
    'Domain-Driven Design',
    'SOLID Principles',
    'BLoC',
    'Riverpod',
    'VIPER',
    'Java Spring Boot',
  ],
  sameAs: [profile.githubUrl, profile.linkedinUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans flex flex-col">
        <ThemeProvider>
          <MotionProvider>
            <HeroBackground />
            <CustomCursor />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
