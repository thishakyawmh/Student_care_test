import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SchoolAdminShell } from '@/components/SchoolAdminShell';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ananda College — Student Care School Admin Portal',
  description: 'School administration, daily roll call, assessments, and parent notifications.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-[#f8f9fa] text-[#202124] font-sans antialiased">
        <SchoolAdminShell>{children}</SchoolAdminShell>
      </body>
    </html>
  );
}
