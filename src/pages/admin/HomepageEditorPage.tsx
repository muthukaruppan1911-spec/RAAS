import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/AdminLayout';
import { useNanviStore } from '../../context/NanviStoreContext';

export const HomepageEditorPage: React.FC = () => {
  const { siteConfig, updateSiteConfig } = useNanviStore();

  const [heroHeadline, setHeroHeadline] = useState(siteConfig.heroHeadline);
  const [heroDescription, setHeroDescription] = useState(siteConfig.heroDescription);
  const [statDeployed, setStatDeployed] = useState(siteConfig.statDeployed);
  const [statCustomers, setStatCustomers] = useState(siteConfig.statCustomers);
  const [megaMenus, setMegaMenus] = useState(siteConfig.megaMenus);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const activeMegaCount = Object.values(megaMenus).filter(Boolean).length;

  const handleSaveDraft = () => {
    setStatusMsg('Draft saved locally · Ready for Priya Nair review.');
  };

  const handlePublish = () => {
    updateSiteConfig(
      {
        heroHeadline,
        heroDescription,
        statDeployed,
        statCustomers,
        megaMenus,
      },
      'Published Homepage & Navigation'
    );
    setStatusMsg('Homepage changes published to public storefront.');
  };

  return (
    <AdminLayout
      title="Homepage Content & Navigation Editor"
      badgeText="Live Sync · Priya & Rohan"
      badgeTone="info"
      headerActions={
        <>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-transform active:scale-95"
          >
            Save Draft
          </button>
          <Link
            to="/"
            className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-transform active:scale-95"
          >
            Preview
          </Link>
          <button
            type="button"
            onClick={handlePublish}
            className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary hud-glow transition-transform active:scale-95"
          >
            Publish Changes
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Hero & Statistics Editor */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow card-lift">
          <div className="flex items-center justify-between flex-wrap gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Hero Section &amp; Company Statistics
            </h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Edited by Rohan Verma
            </span>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Hero Headline
            </span>
            <input
              type="text"
              value={heroHeadline}
              onChange={(e) => setHeroHeadline(e.target.value)}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Hero Supporting Description
            </span>
            <textarea
              rows={3}
              value={heroDescription}
              onChange={(e) => setHeroDescription(e.target.value)}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
            />
          </label>

          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                Products Deployed
              </span>
              <input
                type="text"
                value={statDeployed}
                onChange={(e) => setStatDeployed(e.target.value)}
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-mono text-mono-md"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                Customers Served
              </span>
              <input
                type="text"
                value={statCustomers}
                onChange={(e) => setStatCustomers(e.target.value)}
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-mono text-mono-md"
              />
            </label>
          </div>

          {statusMsg && (
            <span className="font-body text-body-sm text-success dark:text-success-container">
              {statusMsg}
            </span>
          )}
        </section>

        {/* Navigation Menu Manager */}
        <section className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md card-lift">
          <div className="flex items-center justify-between flex-wrap gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Website Navigation &amp; Mega-Menus
            </h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeMegaCount} ACTIVE
            </span>
          </div>

          <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {(
              [
                { key: 'robots', label: '4-Robot Fleet (Mega Menu · 4 models)' },
                { key: 'industries', label: 'Industries & Venues (Mega Menu · 6 stacks)' },
                { key: 'services', label: 'Integration & Services Navigation' },
              ] as const
            ).map((item) => (
              <label
                key={item.key}
                className="py-gutter-sm flex items-center justify-between cursor-pointer"
              >
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {item.label}
                </span>
                <input
                  type="checkbox"
                  checked={megaMenus[item.key]}
                  onChange={(e) =>
                    setMegaMenus((prev) => ({ ...prev, [item.key]: e.target.checked }))
                  }
                  className="rounded text-light-primary"
                />
              </label>
            ))}
          </div>

          <div className="mt-auto pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm flex items-center justify-center shrink-0">
              PN
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Last sign-off by{' '}
              <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
                Priya Nair
              </span>{' '}
              · Synced to Buy &amp; Rent storefronts
            </p>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
};
