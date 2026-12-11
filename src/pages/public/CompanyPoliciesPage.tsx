import React from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { useNanviStore } from '../../context/NanviStoreContext';

export const CompanyPoliciesPage: React.FC = () => {
  const { siteConfig } = useNanviStore();

  return (
    <PublicLayout>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4e7ec2] via-[#6692d0] to-[#7fa7db] dark:from-dark-surface dark:via-dark-surface-container-low dark:to-dark-surface-container text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-page-margin py-section-md flex flex-col gap-gutter-md relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-white/90">
              ABOUT {siteConfig.legalEntity.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white font-mono text-mono-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              {siteConfig.websiteUrl}
            </span>
          </div>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-white">
            Technology expertise, integration support &amp; intelligent robotics.
          </h1>
          <p className="font-body text-body-lg text-white/85 max-w-3xl">
            {siteConfig.legalEntity} provides technology expertise, integration support, and managed deployment services to help hospitality, retail, corporate, and event organizations successfully deploy intelligent robotics solutions.
          </p>
        </div>
      </section>

      {/* Offices & Presence */}
      <section className="max-w-7xl mx-auto px-page-margin py-section-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
              USA OFFICE · HEADQUARTERS
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              CST · Mon–Sat
            </span>
          </div>
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Plano, Texas — United States
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {siteConfig.usaOffice} · Showroom demonstrations, enterprise sales, event fleet coordination, and US integration engineering.
          </p>
          <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm flex items-center justify-center shrink-0">
              DC
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              US Lead: <strong className="text-light-on-surface dark:text-dark-on-surface">David Chen</strong> · {siteConfig.supportEmail}
            </span>
          </div>
        </div>

        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
              INDIA PRESENCE
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              IST · Mon–Sat
            </span>
          </div>
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Chennai, Tamil Nadu — India
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {siteConfig.indiaOffice} · Regional integration engineering, hospitality &amp; mall robotics deployment, multilingual UI localization, and technical support.
          </p>
          <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="w-8 h-8 rounded-full bg-info-container text-on-info-container font-label text-label-sm flex items-center justify-center shrink-0">
              KS
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              India Lead: <strong className="text-light-on-surface dark:text-dark-on-surface">Karthik Subramanian</strong> · {siteConfig.supportEmail}
            </span>
          </div>
        </div>
      </section>

      {/* Core Policies */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-y border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-section-lg flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Commercial Support &amp; Deployment Policies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {[
              {
                title: 'Hardware Warranty & Support',
                desc: 'Comprehensive warranty coverage across our fleet plus responsive technical diagnostics from our Plano TX and Chennai engineers.',
              },
              {
                title: 'Custom Branding & Venue Setup',
                desc: 'Optional custom vinyl branding wraps, venue LiDAR mapping, table chime tuning, and multilingual guest voice onboarding.',
              },
              {
                title: 'Purchase, RaaS & Event Bookings',
                desc: 'Flexible acquisition options including direct purchase orders, monthly hospitality retainers, and single-day gala/keynote rentals.',
              },
            ].map((pol) => (
              <div
                key={pol.title}
                className="card-lift p-gutter-lg rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low"
              >
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {pol.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
                  {pol.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
