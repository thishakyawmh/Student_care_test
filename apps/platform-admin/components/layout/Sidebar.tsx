import React from 'react';
import Link from 'next/link';

interface NavItem {
  name: string;
  href: string;
  icon: string;
}

const navItems: NavItem[] = [
  { name: 'Dashboard Overview', href: '/dashboard', icon: '📊' },
  { name: 'Students', href: '/dashboard', icon: '🎓' },
  { name: 'Attendance', href: '/dashboard', icon: '📅' },
  { name: 'Health & Well-being', href: '/dashboard', icon: '❤️' },
  { name: 'Caregiver Portal', href: '/dashboard', icon: '👨‍👩‍👧' },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r border-surface-200 bg-white min-h-[calc(100vh-65px)] p-4 flex flex-col justify-between">
      <div className="space-y-1">
        <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Navigation
        </div>
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-surface-100 hover:text-brand-600 transition"
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </div>

      <div className="rounded-lg bg-surface-50 p-3 border border-surface-200 text-xs text-slate-500">
        <p className="font-semibold text-slate-700 mb-1">Figma Ready UI</p>
        <p>Prepared for tokenized design system imports.</p>
      </div>
    </aside>
  );
};

