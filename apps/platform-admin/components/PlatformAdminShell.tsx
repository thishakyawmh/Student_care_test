'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ConfirmationModal } from '@student-care/shared-ui';

interface PlatformAdminShellProps {
  children: React.ReactNode;
}

export const PlatformAdminShell: React.FC<PlatformAdminShellProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // If on the public activation page, do not render the admin shell
  if (pathname?.startsWith('/activate')) {
    return <>{children}</>;
  }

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
      id: 'schools',
      label: 'Schools Directory',
      href: '/schools',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      id: 'register',
      label: 'Register School',
      href: '/schools/register',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'users',
      label: 'Platform Users',
      href: '/users',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      id: 'parents',
      label: 'Parent Accounts',
      href: '/parents',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      id: 'settings',
      label: 'System Settings',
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
      router.push(`/schools?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const getBreadcrumbs = () => {
    if (pathname === '/') return ['Platform Admin', 'Dashboard'];
    if (pathname?.startsWith('/schools/register')) return ['Platform Admin', 'Schools Directory', 'Register New School'];
    if (pathname?.startsWith('/schools/')) return ['Platform Admin', 'Schools Directory', 'School Profile'];
    if (pathname?.startsWith('/schools')) return ['Platform Admin', 'Schools Directory'];
    if (pathname?.startsWith('/users')) return ['Platform Admin', 'Platform Users & Roles'];
    if (pathname?.startsWith('/parents')) return ['Platform Admin', 'Parent Accounts Verification'];
    if (pathname?.startsWith('/settings')) return ['Platform Admin', 'System Settings & Profile'];
    return ['Platform Admin'];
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
                    Platform Admin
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
                KP
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="text-xs font-semibold text-[#1d1b20] truncate">
                    Kasun Perera
                  </span>
                  <span className="text-[10px] text-[#49454f] truncate">
                    k.perera@studentcare.lk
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
                placeholder="Search schools, codes, parents..."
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

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-[#49454f] hover:text-[#1d1b20] hover:bg-[#f3edf7] rounded-full transition-colors relative"
                title="Notifications"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#b3261e] rounded-full ring-2 ring-white" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#cac4d0] rounded-xl shadow-lg p-3 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-[#cac4d0]/50 mb-2">
                    <span className="text-xs font-bold text-[#1d1b20]">System Alerts</span>
                    <span className="text-[10px] text-[#6750a4] font-semibold cursor-pointer">Mark all read</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2 bg-[#f9dedc]/40 rounded-lg border border-[#f9dedc]">
                      <p className="font-semibold text-[#b3261e]">Suspension Audit Required</p>
                      <p className="text-[#49454f] text-[11px]">Royal College (Colombo 07) audit pending review.</p>
                    </div>
                    <div className="p-2 bg-[#fff4d6]/60 rounded-lg border border-[#fff4d6]">
                      <p className="font-semibold text-[#8a5300]">School Verification</p>
                      <p className="text-[#49454f] text-[11px]">Maliyadeva College submitted accreditation documents.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick action button */}
            <Link
              href="/schools/register"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#6750a4] hover:bg-[#533f85] text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Register School</span>
            </Link>
          </div>
        </header>

        {/* Child Page Content */}
        <main className="flex-1 p-6 md:p-8 max-w-[1500px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Logout confirmation modal */}
      <ConfirmationModal
        isOpen={showLogoutModal}
        title="Sign Out of Platform Admin"
        description="Are you sure you want to sign out of the Student Care Platform Administration portal?"
        confirmLabel="Sign Out"
        cancelLabel="Stay Signed In"
        isDanger={true}
        onConfirm={() => {
          setShowLogoutModal(false);
          router.push('/activate');
        }}
        onClose={() => setShowLogoutModal(false)}
      />
    </div>
  );
};

