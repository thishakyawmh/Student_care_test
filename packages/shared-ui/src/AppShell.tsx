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
    <div className="h-screen w-full flex overflow-hidden bg-[#f8f9fa] text-[#202124] font-sans antialiased">
      {/* Fixed Left Sidebar */}
      <aside
        className={`h-screen sticky top-0 flex-shrink-0 bg-white border-r border-[#dadce0] flex flex-col justify-between transition-all duration-200 z-30 select-none ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Top: Brand Header */}
        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
          <div className="h-[72px] px-4 border-b border-[#dadce0] flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-[#1a73e8] flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
                SC
              </div>
              {!collapsed && (
                <div className="flex flex-col truncate">
                  <span className="font-medium text-sm text-[#202124] leading-tight truncate">
                    {appName}
                  </span>
                  <span className="text-[11px] font-medium text-[#1a73e8] tracking-wider uppercase">
                    {roleLabel}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-full text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124] transition-colors"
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
              <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-[#5f6368] block mb-2">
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
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#e8f0fe] text-[#1a73e8] font-medium shadow-none'
                      : 'text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124]'
                  } ${collapsed ? 'justify-center px-0' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className={`text-lg flex-shrink-0 ${isActive ? 'text-[#1a73e8]' : 'text-[#5f6368]'}`}>
                    {item.icon}
                  </span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Section: User context & Account actions */}
        <div className="p-3 border-t border-[#dadce0] space-y-3 flex-shrink-0">
          {!collapsed && (
            <div className="bg-[#f8f9fa] rounded-2xl p-3 border border-[#dadce0]">
              <span className="text-[10px] uppercase font-medium text-[#5f6368] tracking-wider block">
                Signed in as
              </span>
              <span className="text-xs font-medium text-[#202124] truncate block mt-0.5">
                {userName}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-1">
            {onProfileClick && (
              <button
                type="button"
                onClick={onProfileClick}
                className={`p-2 rounded-full text-xs font-medium text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124] transition-colors flex items-center gap-1.5 ${
                  collapsed ? 'w-full justify-center' : ''
                }`}
                title="Account Settings"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {!collapsed && <span>Account</span>}
              </button>
            )}

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className={`p-2 rounded-full text-xs font-medium text-[#5f6368] hover:bg-[#fce8e6] hover:text-[#c5221f] transition-colors flex items-center gap-1.5 ${
                  collapsed ? 'w-full justify-center' : ''
                }`}
                title="Sign out"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                {!collapsed && <span>Sign Out</span>}
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Header Bar */}
        <header className="h-[72px] bg-white border-b border-[#dadce0] px-6 flex items-center justify-between sticky top-0 z-20 flex-shrink-0">
          {/* Breadcrumb path */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[#5f6368]">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 && <span className="text-[#dadce0]">/</span>}
                {crumb.href ? (
                  <a href={crumb.href} className="hover:text-[#202124] transition-colors">
                    {crumb.label}
                  </a>
                ) : (
                  <span
                    className={
                      idx === breadcrumbs.length - 1
                        ? 'font-medium text-[#202124]'
                        : 'text-[#5f6368]'
                    }
                  >
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Search Bar & Actions */}
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-72 pl-9 pr-4 py-2 text-xs bg-[#f1f3f4] border border-transparent rounded-full text-[#202124] placeholder-[#5f6368] focus:bg-white focus:border-[#dadce0] focus:shadow-sm focus:outline-none transition-all"
              />
              <svg
                className="w-4 h-4 text-[#5f6368] absolute left-3 top-2.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </form>
          </div>
        </header>

        {/* Content canvas */}
        <main className="flex-1 p-6 md:p-8 max-w-[1500px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
