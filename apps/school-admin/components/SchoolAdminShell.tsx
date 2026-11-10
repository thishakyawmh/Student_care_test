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
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      href: '/',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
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
      id: 'academics',
      label: 'Manage Classes',
      href: '/academics',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      id: 'students',
      label: 'Student Directory',
      href: '/students',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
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
      label: 'Guardian Directory',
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
      label: 'Reports and Analytics',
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

  const getBreadcrumbs = () => {
    if (pathname === '/') return ['Dashboard'];
    if (pathname?.startsWith('/students/')) return ['Student Directory', 'Student Profile'];
    if (pathname?.startsWith('/students')) return ['Student Directory'];
    if (pathname?.startsWith('/attendance/teacher')) return ['Daily Attendance', 'Teacher Roll Call'];
    if (pathname?.startsWith('/attendance')) return ['Daily Attendance Register'];
    if (pathname?.startsWith('/assessments')) return ['Assessments & Mark Entry'];
    if (pathname?.startsWith('/academics')) return ['Manage Classes'];
    if (pathname?.startsWith('/staff')) return ['Staff Directory'];
    if (pathname?.startsWith('/guardians')) return ['Guardian Directory'];
    if (pathname?.startsWith('/notices')) return ['School Notices'];
    if (pathname?.startsWith('/reports')) return ['Reports and Analytics'];
    if (pathname?.startsWith('/settings')) return ['School Settings'];
    return ['Dashboard'];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#f8f9fa] text-[#202124]">
      {/* Fixed Left Sidebar */}
      <aside
        className={`h-screen sticky top-0 flex-shrink-0 bg-white border-r border-[#dadce0] flex flex-col justify-between transition-all duration-200 z-30 select-none ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
          {/* Brand header */}
          <div className="h-[72px] px-4 border-b border-[#dadce0] flex items-center justify-between flex-shrink-0">
            <Link href="/" className="flex items-center gap-3 overflow-hidden group">
              <div className="w-10 h-10 rounded-xl bg-[#1a73e8] flex items-center justify-center text-white font-medium text-base shadow-none group-hover:bg-[#1557b0] transition-colors flex-shrink-0">
                SC
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="font-medium text-sm text-[#202124] leading-tight truncate">
                    Student Care
                  </span>
                  <span className="text-[10px] font-medium text-[#1a73e8] tracking-wider uppercase">
                    School Admin
                  </span>
                </div>
              )}
            </Link>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-full text-[#5f6368] hover:bg-[#f1f3f4] transition-colors"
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
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-full font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-[#e8f0fe] text-[#1a73e8]'
                      : 'text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124]'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <span className={isActive ? 'text-[#1a73e8]' : 'text-[#5f6368]'}>
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card at bottom */}
        <div className="p-3 border-t border-[#dadce0] flex-shrink-0">
          <div
            className={`p-2.5 rounded-2xl bg-[#f8f9fa] border border-[#dadce0] flex items-center ${
              isCollapsed ? 'justify-center' : 'justify-between'
            }`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <div className="w-8 h-8 rounded-full bg-[#1a73e8] text-white flex items-center justify-center font-medium text-xs flex-shrink-0">
                LD
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="text-xs font-medium text-[#202124] truncate">
                    Mr. Lal Dissanayake
                  </span>
                  <span className="text-[10px] text-[#5f6368] truncate">
                    Principal & Administrator
                  </span>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <button
                onClick={() => setShowLogoutModal(true)}
                title="Log out"
                className="p-1.5 text-[#5f6368] hover:text-[#c5221f] hover:bg-[#fce8e6] rounded-full transition-colors flex-shrink-0"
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
        <header className="h-[72px] bg-white border-b border-[#dadce0] px-6 flex items-center justify-between sticky top-0 z-20 flex-shrink-0">
          {/* Breadcrumbs / Page Title */}
          <div className="flex items-center gap-2 text-sm text-[#5f6368]">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb}>
                {idx > 0 && <span className="text-[#dadce0]">/</span>}
                <span
                  className={
                    idx === breadcrumbs.length - 1
                      ? 'text-lg font-semibold text-[#202124] tracking-tight'
                      : 'hover:text-[#202124]'
                  }
                >
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </div>

          {/* School Identity & Separate Code in Corner */}
          <div className="flex items-center gap-2.5 select-none">
            {/* School Code (Separate Chip) */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f8f9fa] border border-[#dadce0] rounded-full text-xs font-mono font-medium text-[#5f6368]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#137333]" title="Portal Active" />
              <span>COL-ANANDA-01</span>
            </div>

            {/* School Profile Card (Logo Vertically Centered + Name & District) */}
            <div className="flex items-center gap-2.5 px-3 py-1.5 bg-white border border-[#dadce0] rounded-full hover:border-[#c6c8cc] transition-colors">
              <div className="w-8 h-8 rounded-full bg-[#1a73e8] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                AC
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-xs font-semibold text-[#202124] leading-tight">
                  Ananda College
                </span>
                <span className="text-[11px] text-[#5f6368] leading-tight mt-0.5">
                  Colombo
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

