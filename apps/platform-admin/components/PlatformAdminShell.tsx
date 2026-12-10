'use client';

import React, { useState, useEffect } from 'react';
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [alertsRead, setAlertsRead] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!showNotifications && !mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotifications(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showNotifications, mobileOpen]);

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
    <div className="h-screen w-full flex overflow-hidden bg-[#f0f4f9] text-[#1f1f1f] font-sans antialiased">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Responsive Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 lg:static h-screen flex-shrink-0 bg-[#f0f4f9] border-r border-[#e2e7ee] lg:border-r-0 flex flex-col justify-between transition-all duration-200 z-50 lg:z-30 select-none ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'w-20' : 'w-64'}`}
      >
        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
          {/* Brand header */}
          <div className="h-[72px] px-4 flex items-center justify-between flex-shrink-0">
            <Link href="/" className="flex items-center gap-3 overflow-hidden group">
              <div className="w-10 h-10 rounded-2xl bg-[#0b57d0] flex items-center justify-center text-white font-semibold text-sm shadow-sm group-hover:bg-[#0842a0] transition-colors flex-shrink-0">
                SC
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="font-medium text-sm text-[#1f1f1f] leading-tight truncate">
                    Student Care
                  </span>
                  <span className="text-[10px] font-semibold text-[#0b57d0] tracking-wider uppercase">
                    Platform Admin
                  </span>
                </div>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:inline-flex p-2 rounded-full text-[#444746] hover:bg-[#e1e6ed] hover:text-[#1f1f1f] transition-colors"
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
          <nav className="px-3 py-2 space-y-1">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-[#d3e3fd] text-[#041e49] font-semibold'
                      : 'text-[#444746] hover:bg-[#e2e7ee]/80 hover:text-[#1f1f1f]'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <span className={isActive ? 'text-[#041e49]' : 'text-[#444746]'}>
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card at bottom */}
        <div className="p-3 flex-shrink-0">
          <div
            className={`p-2.5 rounded-2xl bg-white border border-[#e2e7ee] shadow-[0_1px_2px_rgba(60,64,67,0.06)] flex items-center ${
              isCollapsed ? 'justify-center' : 'justify-between'
            }`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <div className="w-8 h-8 rounded-full bg-[#0b57d0] text-white flex items-center justify-center font-medium text-xs flex-shrink-0">
                KP
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="text-xs font-medium text-[#1f1f1f] truncate">
                    Kasun Perera
                  </span>
                  <span className="text-[11px] text-[#444746] truncate">
                    k.perera@studentcare.lk
                  </span>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <button
                onClick={() => setShowLogoutModal(true)}
                title="Log out"
                className="p-1.5 text-[#444746] hover:text-[#b3261e] hover:bg-[#fce8e6] rounded-full transition-colors flex-shrink-0"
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
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto bg-[#f8fafd] lg:rounded-tl-[28px] lg:border-l lg:border-t lg:border-[#e2e7ee]">
        {/* Header */}
        <header className="h-[72px] bg-[#f8fafd]/90 backdrop-blur-md border-b border-[#e2e7ee] px-4 sm:px-6 flex items-center justify-between gap-3 sticky top-0 z-20 flex-shrink-0">
          {/* Mobile menu button + Breadcrumbs */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-full text-[#444746] hover:bg-[#e2e7ee] hover:text-[#1f1f1f] transition-colors flex-shrink-0"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-2 text-sm text-[#444746] truncate">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb}>
                {idx > 0 && <span className="text-[#c4c7c5]">/</span>}
                <span
                  className={
                    idx === breadcrumbs.length - 1
                      ? 'text-lg font-medium text-[#1f1f1f] tracking-tight'
                      : 'hover:text-[#1f1f1f] transition-colors'
                  }
                >
                  {crumb}
                </span>
              </React.Fragment>
            ))}
            </div>
          </div>

          {/* Search bar & utilities */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <form onSubmit={handleSearch} className="relative hidden sm:block">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search schools, codes, parents..."
                aria-label="Search schools, codes, or parents"
                className="w-48 md:w-72 pl-10 pr-4 py-2 text-xs bg-white border border-[#e2e7ee] rounded-full text-[#1f1f1f] placeholder-[#747775] shadow-[0_1px_2px_rgba(60,64,67,0.06)] focus:border-[#0b57d0] focus:ring-2 focus:ring-[#0b57d0]/15 focus:outline-none transition-all font-sans"
              />
              <svg
                className="w-4 h-4 text-[#444746] absolute left-3.5 top-2.5"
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
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label="Notifications"
                aria-expanded={showNotifications}
                className="p-2 text-[#444746] hover:text-[#1f1f1f] hover:bg-[#e2e7ee] rounded-full transition-colors relative"
                title="Notifications"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {!alertsRead && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#b3261e] rounded-full ring-2 ring-[#f8fafd]" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#e2e7ee] rounded-3xl shadow-google-hover p-4 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-[#eff3f8] mb-2.5">
                    <span className="text-xs font-medium text-[#1f1f1f]">System Alerts</span>
                    <button
                      type="button"
                      onClick={() => setAlertsRead(true)}
                      className="text-[11px] text-[#0b57d0] font-medium hover:underline cursor-pointer"
                    >
                      {alertsRead ? 'All read' : 'Mark all read'}
                    </button>
                  </div>
                  <div className={`space-y-2 text-xs transition-opacity ${alertsRead ? 'opacity-65' : ''}`}>
                    <div className="p-3 bg-[#fce8e6] rounded-2xl border border-[#fad2cf]">
                      <p className="font-medium text-[#c5221f]">Suspension Audit Required</p>
                      <p className="text-[#444746] text-[11px] mt-0.5">Royal College (Colombo 07) audit pending review.</p>
                    </div>
                    <div className="p-3 bg-[#fef7e0] rounded-2xl border border-[#feefc3]">
                      <p className="font-medium text-[#b06000]">School Verification</p>
                      <p className="text-[#444746] text-[11px] mt-0.5">Maliyadeva College submitted accreditation documents.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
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
