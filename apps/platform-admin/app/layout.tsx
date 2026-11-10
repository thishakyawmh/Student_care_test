import type { Metadata } from 'next';
import './globals.css';
import { PlatformAdminShell } from '@/components/PlatformAdminShell';

export const metadata: Metadata = {
  title: 'Student Care — Platform Administrator Portal',
  description: 'National school governance and platform administration portal for Sri Lankan schools.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f8f9fa] text-[#202124] font-sans antialiased">
        <PlatformAdminShell>{children}</PlatformAdminShell>
      </body>
    </html>
  );
}
