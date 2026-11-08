'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ConfirmationModal } from '@student-care/shared-ui';

interface SchoolAdminShellProps {
  children: React.ReactNode;
}

export const SchoolAdminShell: React.FC<SchoolAdminShellProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navItems = [
    {
      id: 'dashboard',
      label: 'School Dashboard',
      href: '/',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
    },
    {
      id: 'students',
      label: 'Students Roster',
      href: '/students',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
    },
    {
      id: 'attendance',
      label: 'Daily Attendance',
      href: '/attendance',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 'assessments',
      label: 'Assessments & Marks',
      href: '/assessments',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      id: 'academics',
      label: 'Classes & Streams',
      href: '/academics',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      id: 'staff',
      label: 'Staff Directory',
      href: '/staff',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      id: 'guardians',
      label: 'Guardians Directory',
      href: '/guardians',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      id: 'notices',
      label: 'School Notices',
      href: '/notices',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
    },
    {
      id: 'reports',
      label: 'Reports & Analytics',
      href: '/reports',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: 'School Settings',
      href: '/settings',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/students?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const getBreadcrumbs = () => {
    if (pathname === '/') return ['Ananda College', 'Overview'];
    if (pathname?.startsWith('/students/')) return ['Ananda College', 'Students Roster', 'Student Profile'];
    if (pathname?.startsWith('/students')) return ['Ananda College', 'Students Roster'];
    if (pathname?.startsWith('/attendance/teacher')) return ['Ananda College', 'Daily Attendance', 'Teacher Roll Call'];
    if (pathname?.startsWith('/attendance')) return ['Ananda College', 'Daily Attendance Register'];
    if (pathname?.startsWith('/assessments')) return ['Ananda College', 'Assessments & Mark Entry'];
    if (pathname?.startsWith('/academics')) return ['Ananda College', 'Classes & Streams'];
    if (pathname?.startsWith('/staff')) return ['Ananda College', 'Teaching & Academic Staff'];
    if (pathname?.startsWith('/guardians')) return ['Ananda College', 'Parent & Guardian Directory'];
    if (pathname?.startsWith('/notices')) return ['Ananda College', 'Notices & Circular Broadcast'];
    if (pathname?.startsWith('/reports')) return ['Ananda College', 'Reports & Term Summaries'];
    if (pathname?.startsWith('/settings')) return ['Ananda College', 'School Configuration'];
    return ['Ananda College'];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#fffbfe] text-[#1d1b20]">
      {/* Fixed Left Sidebar */}
      <aside
        className={`h-screen sticky top-0 flex-shrink-0 bg-[#f7f2fa] border-r border-[#cac4d0] flex flex-col justify-between transition-all duration-200 z-30 select-none ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
          {/* Brand header */}
          <div className="h-[72px] px-4 border-b border-[#cac4d0]/60 flex items-center justify-between flex-shrink-0">
            <Link href="/" className="flex items-center gap-3 overflow-hidden group">
              <div className="w-10 h-10 rounded-xl bg-[#6750a4] flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:bg-[#533f85] transition-colors flex-shrink-0">
                SC
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="font-bold text-sm text-[#1d1b20] leading-tight truncate">
                    Student Care
                  </span>
                  <span className="text-[10px] font-semibold text-[#6750a4] tracking-wider uppercase">
                    School Admin
                  </span>
                </div>
              )}
            </Link>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-lg text-[#49454f] hover:bg-[#eaddff]/60 transition-colors"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isCollapsed ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                )}
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-[#eaddff] text-[#21005d] font-semibold shadow-xs'
                      : 'text-[#49454f] hover:bg-[#f3edf7] hover:text-[#1d1b20]'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <span className={isActive ? 'text-[#6750a4]' : 'text-[#49454f]'}>
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card at bottom */}
        <div className="p-3 border-t border-[#cac4d0]/60 flex-shrink-0">
          <div
            className={`p-2 rounded-xl bg-white border border-[#cac4d0]/80 flex items-center ${
              isCollapsed ? 'justify-center' : 'justify-between'
            }`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <div className="w-8 h-8 rounded-full bg-[#6750a4] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                LD
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="text-xs font-semibold text-[#1d1b20] truncate">
                    Mr. Lal Dissanayake
                  </span>
                  <span className="text-[10px] text-[#49454f] truncate">
                    Principal & Administrator
                  </span>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <button
                onClick={() => setShowLogoutModal(true)}
                title="Log out"
                className="p-1.5 text-[#49454f] hover:text-[#b3261e] hover:bg-[#f9dedc]/50 rounded-lg transition-colors flex-shrink-0"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Header */}
        <header className="h-[72px] bg-white border-b border-[#cac4d0] px-6 flex items-center justify-between sticky top-0 z-20 flex-shrink-0">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-[#49454f]">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb}>
                {idx > 0 && <span className="text-[#cac4d0]">/</span>}
                <span
                  className={
                    idx === breadcrumbs.length - 1
                      ? 'font-semibold text-[#1d1b20]'
                      : 'hover:text-[#1d1b20]'
                  }
                >
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* Search bar & utilities */}
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search students, admissions, teachers..."
                className="w-72 pl-9 pr-3 py-1.5 text-xs bg-[#f7f2fa] border border-[#cac4d0] rounded-full focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6750a4] transition-all"
              />
              <svg
                className="w-4 h-4 text-[#49454f] absolute left-3 top-2.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </form>

            {/* School Name Badge */}
            <div className="flex items-center gap-2.5 px-3 py-1.5 bg-[#f7f2fa] border border-[#cac4d0] rounded-xl flex-shrink-0">
              <div className="w-7 h-7 rounded-lg bg-[#6750a4] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                AC
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#1d1b20] leading-tight">
                  Ananda College
                </span>
                <span className="text-[10px] text-[#6750a4] font-medium leading-tight">
                  COL-ANANDA-01
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Child Page Content */}
        <main className="flex-1 p-6 md:p-8 max-w-[1500px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Logout modal */}
      <ConfirmationModal
        isOpen={showLogoutModal}
        title="Sign Out of School Portal"
        description="Are you sure you want to sign out of the Ananda College administration portal?"
        confirmLabel="Sign Out"
        cancelLabel="Stay Signed In"
        isDanger={true}
        onConfirm={() => {
          setShowLogoutModal(false);
          router.push('/');
        }}
        onClose={() => setShowLogoutModal(false)}
      />
    </div>
  );
};

