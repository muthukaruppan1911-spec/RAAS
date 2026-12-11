import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { ModernSelect } from '../../components/ModernSelect';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';
import type { DomainType, ProductItem } from '../../types/nanvi';

const ALL_DOMAINS: ('All' | DomainType)[] = [
  'All',
  'Humanoid',
  'Quadruped',
  'Event AI',
];

export const CataloguePage: React.FC = () => {
  const { products, addToCart } = useNanviStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const domainParam = searchParams.get('domain') as 'All' | DomainType | null;
  const activeDomain: 'All' | DomainType =
    domainParam && ALL_DOMAINS.includes(domainParam) ? domainParam : 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>(['Nanvi.ai', 'Unitree']);
  const [priceFilter, setPriceFilter] = useState<'All' | 'Quote' | 'Fixed'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'payload' | 'alpha'>('featured');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleDomainChange = (dom: 'All' | DomainType) => {
    if (dom === 'All') setSearchParams({});
    else setSearchParams({ domain: dom });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setPriceFilter('All');
    setSortBy('featured');
    setSelectedBrands(['Nanvi.ai', 'Unitree']);
    handleDomainChange('All');
  };

  const handleQuoteAdd = (p: ProductItem) => {
    addToCart(p, 1);
    setAddedIds((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedIds((prev) => ({ ...prev, [p.id]: false })), 1200);
  };

  const filtered = products
    .filter((p) => {
      if (activeDomain !== 'All' && p.domain !== activeDomain) return false;
      if (!selectedBrands.includes(p.brand)) return false;
      if (priceFilter !== 'All' && p.pricing !== priceFilter) return false;
      const q = searchQuery.trim().toLowerCase();
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.subtitle.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'payload') return b.payloadKg - a.payloadKg;
      if (sortBy === 'alpha') return a.name.localeCompare(b.name);
      return 0;
    });

  const comparedProducts = products.filter((p) => compareIds.includes(p.id));

  const domainCounts = {
    All: products.length,
    Humanoid: products.filter((p) => p.domain === 'Humanoid').length,
    Quadruped: products.filter((p) => p.domain === 'Quadruped').length,
    'Event AI': products.filter((p) => p.domain === 'Event AI').length,
  };

  return (
    <PublicLayout>
      {/* Catalogue Banner */}
      <section className="bg-gradient-to-b from-[#4e7ec2] via-[#6692d0] to-[#7fa7db] dark:from-dark-surface dark:via-dark-surface-container-low dark:to-dark-surface-container text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-page-margin py-section-md flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm font-mono text-mono-sm text-white/90">
            <Link to="/" className="hover:underline">HOME</Link>
            <span>/</span>
            <span>CATALOGUE</span>
            <span>/</span>
            <span>4-ROBOT FLEET</span>
          </div>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface">
            Nanvi Robot Fleet Catalogue
          </h1>
          <p className="font-body text-body-md text-white/85 max-w-2xl">
            Explore our commercial robot lineup supplied and integrated by Nanvi Technology Solutions LLC: G1 Companion, Unitree R1, Unitree Go2, and Jennifer Photobooth.
          </p>

          {/* Domain Tabs */}
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
            {(
              [
                { id: 'All', label: `All Robots (${domainCounts.All})` },
                { id: 'Humanoid', label: `Humanoid (${domainCounts.Humanoid})` },
                { id: 'Quadruped', label: `Quadruped (${domainCounts.Quadruped})` },
                { id: 'Event AI', label: `Event Photobooth AI (${domainCounts['Event AI']})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleDomainChange(tab.id)}
                className={`px-gutter-lg py-gutter-sm rounded-[4px] font-label text-label-md transition-colors ${
                  activeDomain === tab.id
                    ? 'bg-[#1f7cff] text-white shadow-sm'
                    : 'bg-white/20 backdrop-blur-md text-white border border-white/25 hover:bg-[#1f7cff]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Filter + Product Grid */}
      <section className="max-w-7xl mx-auto px-page-margin py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg hud-glow">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Filters
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="font-label text-label-sm text-light-primary dark:text-dark-secondary hover:underline"
            >
              Reset
            </button>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Search Model or SKU
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="G1, R1, Go2, Jennifer..."
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary"
            />
          </label>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Platform Series
            </span>
            {[
              { value: 'Nanvi.ai', label: 'Nanvi Companion & Photobooth' },
              { value: 'Unitree', label: 'Unitree Robotics' },
            ].map((b) => (
              <label
                key={b.value}
                className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(b.value)}
                  onChange={() => toggleBrand(b.value)}
                  className="rounded border-light-outline-variant dark:border-dark-outline-variant text-light-primary"
                />
                <span>{b.label}</span>
              </label>
            ))}
          </div>

          <ModernSelect
            label="Procurement Model"
            value={priceFilter}
            onChange={(val) => setPriceFilter(val as 'All' | 'Quote' | 'Fixed')}
            options={[
              { value: 'All', label: 'All Pricing Types', icon: 'apps' },
              { value: 'Quote', label: 'Quote-based (Enterprise)', icon: 'request_quote' },
              { value: 'Fixed', label: 'Direct Price Available', icon: 'sell' },
            ]}
          />

          <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm flex items-center justify-center shrink-0">
                DC
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface leading-tight">
                  David &amp; Karthik
                </span>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary leading-tight">
                  Integration Engineering
                </span>
              </div>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Need help selecting between G1 Companion, Unitree R1, Go2, or Jennifer Photobooth?
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary dark:text-dark-secondary hover:underline"
            >
              <span>Launch Robot Finder</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </aside>

        {/* Right Results */}
        <div className="lg:col-span-9 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md px-gutter-lg py-gutter-md">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              Showing {filtered.length} of {products.length} robots
            </span>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Sort by:
              </span>
              <ModernSelect
                value={sortBy}
                onChange={(val) => setSortBy(val as 'featured' | 'payload' | 'alpha')}
                className="w-56"
                options={[
                  { value: 'featured', label: 'Fleet Showcase Order', icon: 'auto_awesome' },
                  { value: 'payload', label: 'Payload / Capacity', icon: 'inventory_2' },
                  { value: 'alpha', label: 'Alphabetical (A–Z)', icon: 'sort_by_alpha' },
                ]}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-gutter-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md text-center flex flex-col items-center gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No robots match your current filters. Reset filters to view all 4 models.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-xl items-stretch">
              {filtered.map((p) => {
                const isCompared = compareIds.includes(p.id);
                return (
                  <article
                    key={p.id}
                    className="group card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full hud-glow"
                  >
                    <div>
                      <Link
                        to={`/product/${p.id}`}
                        className="block relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant"
                      >
                        <RobotImageFrame
                          src={p.img}
                          alt={p.name}
                          isCutout={p.isCutout}
                          className="w-full h-52 group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 z-20 px-gutter-sm py-0.5 rounded bg-dark-surface-container-lowest/90 text-dark-secondary border border-dark-outline-variant font-mono text-mono-sm">
                          {p.badge}
                        </span>
                      </Link>
                      <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-xs">
                          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                            {p.category}
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {p.sku}
                          </span>
                        </div>
                        <Link
                          to={`/product/${p.id}`}
                          className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-secondary transition-colors"
                        >
                          {p.name}
                        </Link>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {p.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="p-gutter-lg pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                          {p.priceLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          className="font-label text-label-sm text-light-primary dark:text-dark-secondary hover:underline"
                        >
                          {isCompared ? '✓ Comparing' : '+ Compare'}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuoteAdd(p)}
                        className={`w-full py-gutter-sm rounded font-label text-label-md transition-colors ${
                          addedIds[p.id]
                            ? 'bg-success text-on-success'
                            : 'bg-light-primary-container text-light-on-primary-container hover:bg-brand-secondary'
                        }`}
                      >
                        {addedIds[p.id]
                          ? '✓ Added to Cart'
                          : p.pricing === 'Quote'
                            ? 'Request Quote'
                            : 'Add to Enquiry Cart'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Sticky Compare Bar */}
      {comparedProducts.length > 0 && (
        <div className="sticky bottom-0 z-30 bg-dark-surface-container-lowest text-dark-on-surface border-t border-dark-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-md text-dark-secondary">Compare Robots:</span>
              <span className="font-body text-body-md text-dark-on-surface">
                {comparedProducts.map((p) => p.name).join('  vs  ')}
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="px-gutter-md py-gutter-xs rounded border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-container-high"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="px-gutter-lg py-gutter-xs rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary"
              >
                Compare Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Compare Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-background/80 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg hud-glow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Side-by-Side Robot Comparison
              </h2>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="p-1 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              {comparedProducts.map((p) => (
                <div
                  key={p.id}
                  className="p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high flex flex-col gap-gutter-xs"
                >
                  <RobotImageFrame
                    src={p.img}
                    alt={p.name}
                    isCutout={p.isCutout}
                    className="w-full h-36 rounded mb-1"
                  />
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                    {p.sku}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {p.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {p.subtitle}
                  </p>
                  <div className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-0.5">
                    <span>Duty Cycle: {p.endurance}</span>
                    <span>Navigation: {p.positioning}</span>
                    <span>Rental from: ${p.rentalRateDay}/day</span>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface pt-gutter-xs tabular-nums">
                    {p.priceLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  );
};
