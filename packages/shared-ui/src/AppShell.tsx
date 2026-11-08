import React, { useState } from 'react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  active?: boolean;
}

export interface AppShellProps {
  appName: string;
  roleLabel: string;
  userName: string;
  userRoleDescription?: string;
  navItems: NavItem[];
  breadcrumbs: Array<{ label: string; href?: string }>;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  children: React.ReactNode;
  onLogout?: () => void;
  onProfileClick?: () => void;
  activeNavId?: string;
  onNavClick?: (id: string, href: string) => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  appName,
  roleLabel,
  userName,
  navItems,
  breadcrumbs,
  searchPlaceholder = 'Search platform',
  onSearch,
  children,
  onLogout,
  onProfileClick,
  activeNavId,
  onNavClick,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(searchVal);
  };

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#fffbfe] text-[#1d1b20] font-sans antialiased">
      {/* Fixed Left Sidebar */}
      <aside
        className={`h-screen sticky top-0 flex-shrink-0 bg-[#f7f2fa] border-r border-[#cac4d0] flex flex-col justify-between transition-all duration-200 z-30 select-none ${
          collapsed ? 'w-20' : 'w-60'
        }`}
      >
        {/* Top: Brand Header */}
        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
          <div className="h-[72px] px-4 border-b border-[#cac4d0]/60 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-lg bg-[#6750a4] flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
                SC
              </div>
              {!collapsed && (
                <div className="flex flex-col truncate">
                  <span className="font-bold text-sm text-[#1d1b20] leading-tight truncate">
                    {appName}
                  </span>
                  <span className="text-[10px] font-bold text-[#49454f] tracking-wider uppercase">
                    {roleLabel}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-[#49454f] hover:bg-[#eaddff] hover:text-[#6750a4] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {collapsed ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                )}
              </svg>
            </button>
          </div>

          {/* Navigation Section */}
          <div className="p-3 space-y-1">
            {!collapsed && (
              <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#79747e] block mb-2">
                Workspace
              </span>
            )}
            {navItems.map((item) => {
              const isActive = activeNavId ? activeNavId === item.id : item.active;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavClick && onNavClick(item.id, item.href)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#eaddff] text-[#6750a4] font-bold shadow-xs'
                      : 'text-[#1d1b20] hover:bg-[#f3edf7] hover:text-[#6750a4]'
                  } ${collapsed ? 'justify-center px-0' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className="text-lg flex-shrink-0">{item.icon}</span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Section: User context & Account actions */}
        <div className="p-3 border-t border-[#cac4d0]/60 space-y-3 flex-shrink-0">
          {/* User Context Card */}
          {!collapsed && (
            <div className="bg-[#f3edf7] rounded-xl p-3 border border-[#cac4d0]/40">
              <span className="text-[10px] uppercase font-bold text-[#79747e] tracking-wider block">
                Signed in as
              </span>
              <span className="text-xs font-bold text-[#1d1b20] truncate block mt-0.5">
                {userName}
              </span>
            </div>
          )}

          {/* Account Actions */}
          <div className="space-y-1">
            <button
              type="button"
              onClick={onProfileClick}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[#49454f] hover:bg-[#f3edf7] hover:text-[#1d1b20] transition-colors ${
                collapsed ? 'justify-center px-0' : ''
              }`}
            >
              <span>👤</span>
              {!collapsed && <span>Profile</span>}
            </button>
            <button
              type="button"
              onClick={onLogout}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[#49454f] hover:bg-[#f9dedc] hover:text-[#b3261e] transition-colors ${
                collapsed ? 'justify-center px-0' : ''
              }`}
            >
              <span>🚪</span>
              {!collapsed && <span>Logout</span>}
            </button>
          </div>

          {!collapsed && (
            <div className="px-3 pt-1 text-[11px] text-[#79747e]">
              Student Care Platform · v2.4
            </div>
          )}
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Utility Bar (72px) */}
        <header className="h-[72px] px-8 border-b border-[#cac4d0] bg-white flex items-center justify-between sticky top-0 z-20 flex-shrink-0">
          {/* Breadcrumb Location */}
          <nav className="flex items-center gap-2 text-sm text-[#49454f]">
            {breadcrumbs.map((b, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="text-[#cac4d0]">/</span>}
                  <span className={isLast ? 'font-bold text-[#1d1b20]' : 'hover:text-[#6750a4]'}>
                    {b.label}
                  </span>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Session Controls: Search + Notification Bell */}
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#79747e]">
                🔍
              </span>
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-60 h-9 pl-9 pr-3.5 bg-[#f3edf7] border-0 rounded-full text-xs text-[#1d1b20] placeholder-[#79747e] focus:bg-white focus:ring-2 focus:ring-[#6750a4] transition-all"
              />
            </form>

            <button
              type="button"
              className="w-9 h-9 rounded-full hover:bg-[#f3edf7] text-[#49454f] hover:text-[#1d1b20] flex items-center justify-center transition-colors relative"
              title="Notifications"
            >
              <span>🔔</span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#b3261e]" />
            </button>
          </div>
        </header>

        {/* Page Content Viewport */}
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

