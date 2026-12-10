export const typography = {
  fontFamily: {
    sans: [
      'Google Sans',
      'Google Sans Text',
      'var(--font-sans)',
      'Plus Jakarta Sans',
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      'Segoe UI',
      'Helvetica',
      'Arial',
      'sans-serif',
    ],
    mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
  },
  fontSize: {
    display: ['32px', { lineHeight: '40px', fontWeight: '500' }],
    h1: ['28px', { lineHeight: '36px', fontWeight: '500' }],
    h2: ['22px', { lineHeight: '28px', fontWeight: '500' }],
    h3: ['18px', { lineHeight: '24px', fontWeight: '500' }],
    bodyLarge: ['16px', { lineHeight: '24px', fontWeight: '400' }],
    body: ['14px', { lineHeight: '20px', fontWeight: '400' }],
    bodySmall: ['13px', { lineHeight: '18px', fontWeight: '400' }],
    caption: ['12px', { lineHeight: '16px', fontWeight: '400' }],
    badge: ['11px', { lineHeight: '14px', fontWeight: '500', letterSpacing: '0.02em' }],
  },
} as const;
