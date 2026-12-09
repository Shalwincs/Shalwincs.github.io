import { ImageResponse } from 'next/og';
import { profile } from '@/data/content';

export const dynamic = 'force-static';

export const alt = `${profile.name} — ${profile.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          backgroundColor: '#040714',
          backgroundImage:
            'radial-gradient(circle at 18% 20%, rgba(99,102,241,0.35), transparent 55%), radial-gradient(circle at 85% 20%, rgba(34,211,238,0.28), transparent 50%)',
          color: '#F1F5F9',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              height: '68px',
              width: '68px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #22D3EE, #6366F1, #8B5CF6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: '22px', color: '#22D3EE', fontWeight: 600 }}>
            {profile.location}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '66px', fontWeight: 800, letterSpacing: '-0.03em' }}>
            {profile.name}
          </div>
          <div style={{ fontSize: '34px', fontWeight: 600, color: '#A5B4FC' }}>
            {profile.title}
          </div>
          <div style={{ fontSize: '22px', color: '#CBD5E1', maxWidth: '920px', lineHeight: 1.45 }}>
            22-module Clean Architecture CMS · VIPER + Riverpod Procurement Engine · 6 Shared Flutter Packages · Play Store Releases
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', color: '#94A3B8' }}>
          <span>shalwincs.github.io</span>
          <span>BLoC · Cubit · Riverpod · DDD · SOLID · Spring Boot</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
