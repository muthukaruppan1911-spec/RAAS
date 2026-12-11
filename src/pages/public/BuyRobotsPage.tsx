import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { ModernSelect } from '../../components/ModernSelect';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';
import type { ProductItem } from '../../types/nanvi';

export const BuyRobotsPage: React.FC = () => {
  const { products, cart, addToCart, updateCartQty, removeFromCart } = useNanviStore();
  const navigate = useNavigate();

  const [buyCat, setBuyCat] = useState<'all' | 'humanoid' | 'quadruped' | 'event-ai'>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState<Record<string, boolean>>({});

  const filtered = products
    .filter((p) => {
      if (buyCat !== 'all' && p.buyCategory !== buyCat) return false;
      if (inStockOnly && !p.inStock) return false;
      const q = searchQuery.trim().toLowerCase();
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleAdd = (p: ProductItem) => {
    addToCart(p, 1);
    setAddedFeedback((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedFeedback((prev) => ({ ...prev, [p.id]: false })), 900);
  };

  const handleBuyNow = (p: ProductItem) => {
    addToCart(p, 1);
    navigate('/enquiry');
  };

  const resetFilters = () => {
    setBuyCat('all');
    setInStockOnly(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <PublicLayout onCartClick={() => setDrawerOpen(true)} cartLabel="Cart">
      {/* Storefront Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4e7ec2] via-[#6692d0] to-[#7fa7db] dark:from-dark-surface dark:via-dark-surface-container-low dark:to-dark-surface-container text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-page-margin py-section-md flex flex-col gap-gutter-md relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-white/90">
              HOME / STORE / COMMERCIAL ROBOT PROCUREMENT
            </span>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white font-mono text-mono-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Integration Support Included · USA &amp; India
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div>
              <h1 className="font-headline text-display-md-mobile lg:text-display-md text-white text-balance">
                Buy Nanvi Intelligent Robots
              </h1>
              <p className="font-body text-body-lg text-white/85 max-w-2xl pt-gutter-xs">
                Acquire verified commercial hardware directly from Nanvi Technology Solutions LLC—with LiDAR venue mapping, branding wraps, and engineering onboarding from Plano, TX and Chennai.
              </p>
            </div>
            <Link
              to="/rent"
              className="frosted-pill px-gutter-lg py-gutter-sm rounded-[4px] border border-white/25 text-white font-label text-label-md shrink-0"
            >
              Need Event Rental? Switch to Renting →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-gutter-sm border-t border-white/20">
            {[
              { icon: 'verified_user', text: 'Manufacturer Warranty & SLA' },
              { icon: 'palette', text: 'Custom Vinyl & Branding Wraps' },
              { icon: 'receipt_long', text: 'Enterprise PO & Direct Pricing' },
              { icon: 'engineering', text: 'Setup by Plano & Chennai Leads' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-white" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-body text-body-sm text-white/85">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Storefront Body */}
      <div className="max-w-7xl mx-auto px-page-margin py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-3 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Filter Fleet
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="font-label text-label-sm text-light-primary dark:text-dark-secondary"
              >
                Reset
              </button>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ROBOT CATEGORY
              </span>
              {(
                [
                  { id: 'all', label: `All 4 Models (${products.length})` },
                  { id: 'humanoid', label: 'Humanoid (G1 & R1)' },
                  { id: 'quadruped', label: 'Quadruped Dog (Go2)' },
                  { id: 'event-ai', label: 'Event Photobooth (Jennifer)' },
                ] as const
              ).map((c) => (
                <label
                  key={c.id}
                  className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                >
                  <input
                    type="radio"
                    name="buyCat"
                    checked={buyCat === c.id}
                    onChange={() => setBuyCat(c.id)}
                    className="text-light-primary focus:ring-light-primary"
                  />
                  <span>{c.label}</span>
                </label>
              ))}
            </div>

            <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                AVAILABILITY
              </span>
              <label className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded text-light-primary focus:ring-light-primary"
                />
                <span>Ready for Deployment</span>
              </label>
            </div>
          </div>

          <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md flex items-center justify-center shrink-0">
                DC
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  David Chen
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Solutions Lead · Plano, TX
                </span>
              </div>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Planning a multi-unit mall, hotel, or corporate rollout? Request bundled pricing, branding wraps, and on-site integration support.
            </p>
            <Link
              to="/enquiry"
              className="font-label text-label-md text-light-primary dark:text-dark-secondary hover:underline"
            >
              Submit Fleet Enquiry →
            </Link>
          </div>
        </aside>

        {/* Right Storefront Grid */}
        <section className="lg:col-span-9 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md">
            <div className="flex items-center gap-gutter-sm flex-1 min-w-[220px]">
              <span className="material-symbols-outlined text-light-on-surface-variant dark:text-dark-on-surface-variant">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search G1 Companion, R1, Go2, Jennifer..."
                className="w-full border-0 bg-transparent focus:ring-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface p-0 outline-none"
              />
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {filtered.length} robots
              </span>
              <ModernSelect
                value={sortBy}
                onChange={(val) => setSortBy(val as 'featured' | 'price-asc' | 'price-desc')}
                className="w-56"
                options={[
                  { value: 'featured', label: 'Sort: Featured Fleet', icon: 'auto_awesome' },
                  { value: 'price-asc', label: 'Direct Price First', icon: 'arrow_upward' },
                  { value: 'price-desc', label: 'Price: High to Low', icon: 'arrow_downward' },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="card-lift group bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden flex flex-col justify-between hud-glow"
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
                      className="w-full h-48 group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded-full bg-dark-surface/85 text-dark-on-surface font-mono text-mono-sm">
                      {p.stock}
                    </span>
                  </Link>
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                        {p.category}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        ★ {p.rating} ({p.reviews})
                      </span>
                    </div>
                    <Link
                      to={`/product/${p.id}`}
                      className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-secondary"
                    >
                      {p.name}
                    </Link>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {p.buySpec}
                    </p>
                  </div>
                </div>

                <div className="p-gutter-lg pt-0 flex flex-col gap-gutter-sm">
                  <div className="flex items-baseline justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {p.priceLabel}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {p.sku}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-gutter-xs">
                    <button
                      type="button"
                      onClick={() => handleAdd(p)}
                      className="py-gutter-sm px-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-brand-secondary transition-transform active:scale-95"
                    >
                      {addedFeedback[p.id] ? 'Added ✓' : 'Add to Cart'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBuyNow(p)}
                      className="text-center py-gutter-sm px-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-sm transition-transform active:scale-95"
                    >
                      {p.pricing === 'Quote' ? 'Get Quote' : 'Buy Now'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Quick Hardware Cart Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/70 backdrop-blur-sm flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-l border-light-outline-variant dark:border-dark-outline-variant min-h-screen p-gutter-xl flex flex-col justify-between gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-gutter-md overflow-y-auto">
              <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Your Robotics Cart
                </h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close cart drawer"
                  className="p-gutter-xs rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              {cart.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Your cart is empty. Select any of the 4 Nanvi robots to request a quote or place an order.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center justify-between gap-gutter-sm"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                          {item.name}
                        </p>
                        <div className="flex items-center gap-gutter-sm pt-1">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.qty - 1)}
                            className="w-6 h-6 rounded border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm"
                          >
                            -
                          </button>
                          <span className="font-mono text-mono-sm tabular-nums">Qty: {item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, item.qty + 1)}
                            className="w-6 h-6 rounded border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="font-label text-label-sm text-light-error dark:text-dark-error ml-2"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <span className="font-mono text-mono-md text-light-primary dark:text-dark-secondary tabular-nums">
                        {item.price > 0
                          ? `$${(item.price * item.qty).toLocaleString()}`
                          : item.priceLabel}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Direct Hardware Subtotal
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {subtotal > 0 ? `$${subtotal.toLocaleString()}` : 'Custom Quote'}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Includes integration setup guidance &amp; official warranty coverage.
              </p>
              <Link
                to="/enquiry"
                onClick={() => setDrawerOpen(false)}
                className="w-full text-center py-gutter-md rounded bg-light-primary-container text-light-on-primary-container font-label text-label-lg transition-transform active:scale-95"
              >
                Proceed to Quote &amp; Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  );
};
