import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useNanviStore } from '../context/NanviStoreContext';
import { IMAGES } from '../data/seedData';
import { ThemeToggleBtn } from './ThemeToggleBtn';

interface AdminLayoutProps {
  title: string;
  badgeText?: string;
  badgeTone?: 'success' | 'info' | 'warning';
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  title,
  badgeText = 'API Connected',
  badgeTone = 'success',
  headerActions,
  children,
}) => {
  const { videos, enquiries, products, adminRole, adminUser, siteConfig } = useNanviStore();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();

  const newLeadCount = enquiries.filter((e) => e.status === 'New').length;
  const publishedCount = videos.filter((v) => v.status === 'Published').length;

  const badgeStyles =
    badgeTone === 'warning'
      ? 'bg-warning-container text-on-warning-container'
      : badgeTone === 'info'
        ? 'bg-info-container text-on-info-container'
        : 'bg-success-container text-on-success-container';

  const dotColor =
    badgeTone === 'warning'
      ? 'bg-warning'
      : badgeTone === 'info'
        ? 'bg-brand-secondary'
        : 'bg-success';

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
    {
      to: '/admin/videos',
      label: 'Video Management',
      icon: 'video_library',
      count: publishedCount || videos.length,
    },
    { to: '/admin/homepage', label: 'Homepage & Menus', icon: 'web' },
    {
      to: '/admin/products',
      label: 'Product Management',
      icon: 'inventory_2',
      count: products.length,
    },
    {
      to: '/admin/enquiries',
      label: 'Enquiry CRM',
      icon: 'support_agent',
      count: newLeadCount,
      warn: newLeadCount > 0,
    },
    { to: '/admin/employees', label: 'Employees & Roles', icon: 'badge' },
    { to: '/admin/settings', label: 'Media, Settings & Logs', icon: 'settings' },
  ];

  const renderNav = (onNavigate?: () => void) => (
    <nav aria-label="Admin Navigation" className="flex flex-col gap-gutter-xs">
      {navItems.map((item) => {
        const isActive =
          item.to === '/admin'
            ? location.pathname === '/admin' || location.pathname === '/admin/dashboard'
            : location.pathname.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={`flex items-center justify-between px-gutter-md py-gutter-sm rounded font-label text-label-md transition-colors ${
              isActive
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface'
            }`}
          >
            <span className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </span>
            {item.count !== undefined && (
              <span
                className={`px-1.5 py-0.5 rounded-full font-mono text-mono-sm tabular-nums ${
                  isActive
                    ? 'bg-light-surface-container-lowest text-light-primary'
                    : item.warn
                      ? 'bg-warning-container text-on-warning-container'
                      : 'bg-dark-surface-container-high text-dark-secondary'
                }`}
              >
                {item.count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body min-h-screen flex">
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 min-h-screen bg-dark-surface-container-lowest text-dark-on-surface border-r border-dark-outline-variant flex-col justify-between">
        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          <Link
            to="/admin"
            className="flex items-center gap-gutter-sm pb-gutter-md border-b border-dark-outline-variant"
          >
            <img src={IMAGES.logo} alt="Nanvi.ai logo" className="h-7 w-auto" />
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-dark-on-surface leading-none">
                {siteConfig.brandName}
              </span>
              <span className="font-mono text-mono-sm text-dark-secondary leading-none">
                HR &amp; CMS PORTAL
              </span>
            </div>
          </Link>
          {renderNav()}
        </div>

        <div className="p-gutter-lg border-t border-dark-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-on-surface">{adminUser}</span>
            <span className="px-gutter-sm py-0.5 rounded bg-dark-surface-container-high font-mono text-mono-sm text-dark-secondary">
              {adminRole}
            </span>
          </div>
          <Link
            to="/admin/login"
            className="font-label text-label-sm text-dark-on-surface-variant hover:text-dark-on-surface"
          >
            Sign Out →
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/75 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="w-72 max-w-full min-h-screen bg-dark-surface-container-lowest text-dark-on-surface border-r border-dark-outline-variant p-gutter-lg flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between pb-gutter-md border-b border-dark-outline-variant">
                <span className="font-headline text-title-md text-dark-on-surface">
                  {siteConfig.brandName} Admin
                </span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close admin menu"
                  className="w-8 h-8 rounded border border-dark-outline-variant flex items-center justify-center"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              {renderNav(() => setMobileNavOpen(false))}
            </div>
            <Link
              to="/admin/login"
              className="font-label text-label-sm text-dark-on-surface-variant hover:text-dark-on-surface pt-gutter-md border-t border-dark-outline-variant"
            >
              Sign Out →
            </Link>
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="min-h-16 py-gutter-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant px-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {title}
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-full font-mono text-mono-sm whitespace-nowrap shrink-0 ${badgeStyles}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${dotColor}`} />
              <span>{badgeText}</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <ThemeToggleBtn />
            <Link
              to="/"
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high whitespace-nowrap shrink-0"
            >
              View Public Site
            </Link>
            {headerActions}
          </div>
        </header>

        <main className="flex-1 cyber-grid p-gutter-xl flex flex-col gap-gutter-lg">{children}</main>
      </div>
    </div>
  );
};
