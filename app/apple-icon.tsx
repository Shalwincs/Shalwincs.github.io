import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '36px',
          background: 'linear-gradient(135deg, #06B6D4, #6366F1, #8B5CF6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontSize: '82px',
          fontWeight: 800,
          fontFamily: 'sans-serif',
        }}
      >
        SC
      </div>
    ),
    { ...size }
  );
}
