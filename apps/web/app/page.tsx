import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 w-full space-y-10">
      {/* Hero Section */}
      <section className="rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-900 p-8 sm:p-12 text-white shadow-lg">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
            <span>🚀 Project Isolation Active</span>
            <span className="text-white/60">&bull;</span>
            <span>Independent Monorepo MVP</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Student Care Development Platform
          </h1>
          <p className="text-base sm:text-lg text-brand-100 leading-relaxed">
            A modular school health, attendance, and caregiver communication platform.
            Configured with Next.js 14, Tailwind CSS, Express TypeScript backend, and Expo mobile architecture.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/dashboard"
              className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow hover:bg-brand-50 transition"
            >
              Open Dashboard Placeholder &rarr;
            </Link>
            <a
              href="http://localhost:4000/health"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition backdrop-blur"
            >
              Verify API Health (Port 4000)
            </a>
          </div>
        </div>
      </section>

      {/* Architecture Highlights & Status */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          title="Web Application"
          subtitle="Next.js 14 App Router"
          action={<StatusBadge status="online" label="Ready" />}
        >
          <p className="text-sm text-slate-600 leading-relaxed">
            TypeScript + Tailwind CSS with modular component hierarchy, custom design tokens, and prepared layout slots for future Figma designs.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Port: 3000</span>
            <span className="font-mono text-slate-400">apps/web</span>
          </div>
        </Card>

        <Card
          title="Backend REST API"
          subtitle="Express + TypeScript"
          action={<StatusBadge status="online" label="Ready" />}
        >
          <p className="text-sm text-slate-600 leading-relaxed">
            Centralized error handling, request logging, environment configuration, and structured health inspection endpoint at <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">/health</code>.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Port: 4000</span>
            <span className="font-mono text-slate-400">services/api</span>
          </div>
        </Card>

        <Card
          title="Mobile Application"
          subtitle="Expo SDK 52 + React Native"
          action={<StatusBadge status="online" label="Ready" />}
        >
          <p className="text-sm text-slate-600 leading-relaxed">
            Cross-platform iOS and Android foundation with TypeScript, welcome experience, and shared domain models across both apps.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Expo Dev Server</span>
            <span className="font-mono text-slate-400">apps/mobile</span>
          </div>
        </Card>
      </section>

      {/* Figma Ready Notification Box */}
      <section className="rounded-xl border border-dashed border-brand-300 bg-brand-50/60 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-brand-900">
              🎨 Design System &amp; Figma Integration Ready
            </h3>
            <p className="text-sm text-brand-700 mt-1">
              Color scales, surface tokens, reusable headers, sidebars, cards, and status indicators are modularly organized for one-click design-to-code synchronizations.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="whitespace-nowrap rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 transition"
          >
            Explore Dashboard View
          </Link>
        </div>
      </section>
    </div>
  );
}

