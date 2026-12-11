import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useNanviStore } from '../context/NanviStoreContext';
import { IMAGES } from '../data/seedData';
import { RobotImageFrame } from './RobotImageFrame';
import { ThemeToggleBtn } from './ThemeToggleBtn';
import { VideoPreviewModal } from './VideoPreviewModal';

type MegaKey = 'robots' | 'industries' | null;

const ROBOT_NAV_CATS = [
  { id: 'all', label: 'All 4 Robots' },
  { id: 'Humanoid', label: 'Humanoid Robots' },
  { id: 'Quadruped', label: 'Quadruped Robot' },
  { id: 'Event AI', label: 'Event Photobooth AI' },
] as const;

const INDUSTRY_CARDS = [
  { label: 'Shopping Malls & Retail', to: '/industries?v=retail', img: IMAGES.slideG1 },
  { label: 'Corporate Keynotes', to: '/industries?v=keynotes', img: IMAGES.slideR1 },
  { label: 'Weddings & Celebrations', to: '/industries?v=weddings', img: IMAGES.sceneGo2Wedding },
  { label: 'Exhibitions & Brands', to: '/industries?v=exhibitions', img: IMAGES.sceneR1Expo },
  { label: 'Corporate Reception', to: '/industries?v=reception', img: IMAGES.sceneG1Lobby },
];

interface PublicLayoutProps {
  children: React.ReactNode;
  onCartClick?: () => void;
  cartLabel?: string;
  transparentHeader?: boolean;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  onCartClick,
  cartLabel,
  transparentHeader = false,
}) => {
  const { siteConfig, cartCount, products } = useNanviStore();
  const [megaOpenState, setMegaOpenState] = useState<{ key: Exclude<MegaKey, null>; path: string } | null>(null);
  const [activeRobotCat, setActiveRobotCat] = useState<string>('all');
  const [mobileMenuState, setMobileMenuState] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const currentRouteKey = location.pathname + location.search;
  const megaOpen: MegaKey =
    megaOpenState && megaOpenState.path === currentRouteKey ? megaOpenState.key : null;
  const setMegaOpen = (updater: MegaKey | ((prev: MegaKey) => MegaKey)) => {
    const next = typeof updater === 'function' ? updater(megaOpen) : updater;
    setMegaOpenState(next ? { key: next, path: currentRouteKey } : null);
  };
  const mobileMenuOpen = mobileMenuState === currentRouteKey;
  const setMobileMenuOpen = (open: boolean) => setMobileMenuState(open ? currentRouteKey : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpenState(null);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const isTransparent = transparentHeader && !scrolled && !megaOpen;

  const searchMatches = searchQuery.trim()
    ? products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : products;

  const megaRobots =
    activeRobotCat === 'all'
      ? products
      : products.filter((p) => p.domain === activeRobotCat);

  const navLinkClass = (path: string) => {
    const active = location.pathname === path;
    if (isTransparent) {
      return `relative px-2 py-2 font-label text-[15px] tracking-wide transition-colors ${active ? 'text-white font-semibold' : 'text-white/90 hover:text-white'
        }`;
    }
    return `relative px-2 py-2 font-label text-[15px] tracking-wide transition-colors ${active
      ? 'text-[#1f7cff] font-semibold'
      : 'text-[#1e1e1e] dark:text-dark-on-surface hover:text-[#1f7cff] dark:hover:text-dark-secondary'
      }`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-background text-[#1e1e1e] dark:text-dark-on-background">
      {/* Header matching DeepRobotics transparent-to-white top navigation */}
      <header
        ref={headerRef}
        className={`${transparentHeader ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
          } z-40 transition-all duration-300 ${isTransparent
            ? 'bg-transparent text-white border-b border-white/10'
            : 'bg-white/95 dark:bg-[#0d1117]/95 backdrop-blur-md text-[#1e1e1e] dark:text-dark-on-surface border-b border-[#e5e7eb] dark:border-dark-outline-variant shadow-sm'
          }`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-page-margin h-16 lg:h-20 flex items-center justify-between gap-3 sm:gap-gutter-lg">
          {/* Brand Mark */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img src={IMAGES.logo} alt="Nanvi.ai" className="h-8 w-8 lg:h-9 lg:w-9 object-contain" />
            <div className="flex flex-col">
              <span
                className={`font-headline text-[18px] lg:text-[20px] leading-none tracking-tight ${isTransparent ? 'text-white' : 'text-[#111827] dark:text-dark-on-surface'
                  }`}
              >
                {siteConfig.brandName}
              </span>
              <span
                className={`font-mono text-[9px] lg:text-[10px] tracking-wider uppercase leading-none mt-1 ${isTransparent ? 'text-white/80' : 'text-[#1f7cff] dark:text-dark-secondary'
                  }`}
              >
                Robotics
              </span>
            </div>
          </Link>

          {/* Center Clean Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
            {siteConfig.megaMenus.robots && (
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => (prev === 'robots' ? null : 'robots'))}
                className={`inline-flex items-center gap-1 py-2 font-label text-[15px] transition-colors ${megaOpen === 'robots'
                  ? 'text-[#1f7cff] font-semibold'
                  : isTransparent
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#1e1e1e] dark:text-dark-on-surface hover:text-[#1f7cff]'
                  }`}
              >
                <span>Products</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
            )}
            {siteConfig.megaMenus.industries && (
              <button
                type="button"
                onClick={() =>
                  setMegaOpen((prev) => (prev === 'industries' ? null : 'industries'))
                }
                className={`inline-flex items-center gap-1 py-2 font-label text-[15px] transition-colors ${megaOpen === 'industries'
                  ? 'text-[#1f7cff] font-semibold'
                  : isTransparent
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#1e1e1e] dark:text-dark-on-surface hover:text-[#1f7cff]'
                  }`}
              >
                <span>Industries</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
            )}
            <Link to="/buy" className={navLinkClass('/buy')}>
              Buy Robots
            </Link>
            <Link to="/rent" className={navLinkClass('/rent')}>
              Rent (RaaS)
            </Link>
            <Link to="/services" className={navLinkClass('/services')}>
              Services
            </Link>
            <Link to="/resources" className={navLinkClass('/resources')}>
              Videos &amp; Stories
            </Link>
            <Link to="/company" className={navLinkClass('/company')}>
              About
            </Link>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggleBtn />

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search robots"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${isTransparent
                ? 'border-white/30 bg-white/10 text-white hover:bg-white/25'
                : 'border-[#d9d9d9] dark:border-dark-outline-variant bg-white dark:bg-dark-surface-container-high text-[#1e1e1e] dark:text-dark-on-surface hover:border-[#1f7cff]'
                }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                search
              </span>
            </button>

            <button
              type="button"
              onClick={() => (onCartClick ? onCartClick() : navigate('/enquiry'))}
              aria-label="Open enquiry cart"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-label text-[13px] transition-colors ${isTransparent
                ? 'border-white/30 bg-white/10 text-white hover:bg-white/25'
                : 'border-[#d9d9d9] dark:border-dark-outline-variant bg-[#f5f7fa] dark:bg-dark-surface-container-high text-[#1e1e1e] dark:text-dark-on-surface hover:border-[#1f7cff]'
                }`}
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                shopping_bag
              </span>
              <span className="hidden sm:inline">{cartLabel ?? 'Cart'}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#1f7cff] text-white font-mono text-[11px] tabular-nums leading-none">
                {cartCount}
              </span>
            </button>

            <Link
              to="/enquiry"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#1f7cff] hover:bg-[#1465db] text-white font-label text-[13px] transition-colors shadow-sm"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className={`xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border ${isTransparent
                ? 'border-white/30 bg-white/10 text-white'
                : 'border-[#d9d9d9] dark:border-dark-outline-variant bg-white dark:bg-dark-surface-container-high text-[#1e1e1e] dark:text-dark-on-surface'
                }`}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>

        {/* Full-Width White Mega Menus (with dim backdrop) */}
        {megaOpen && (
          <>
            <div
              className="fixed inset-0 top-16 lg:top-20 bg-black/25 backdrop-blur-[2px] z-30"
              onClick={() => setMegaOpen(null)}
            />
            <div className="absolute left-0 right-0 top-16 lg:top-20 max-h-[calc(100vh-5rem)] overflow-y-auto bg-white dark:bg-[#0d1117] text-[#1e1e1e] dark:text-dark-on-surface border-b border-[#d9d9d9] dark:border-dark-outline-variant z-50 shadow-xl">
              <div className="max-w-[1600px] mx-auto px-page-margin py-8 relative">
                <button
                  type="button"
                  onClick={() => setMegaOpen(null)}
                  aria-label="Close mega menu"
                  className="absolute top-5 right-page-margin w-8 h-8 rounded-full border border-[#d9d9d9] dark:border-dark-outline-variant flex items-center justify-center text-[#7a8192] hover:text-[#1e1e1e] dark:hover:text-white"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>

                {megaOpen === 'robots' && (
                  <div className="grid grid-cols-12 gap-8">
                    {/* Left Category Sidebar */}
                    <div className="col-span-3 border-r border-[#d9d9d9] dark:border-dark-outline-variant pr-6 flex flex-col gap-1">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#7a8192] mb-2">
                        NANVI FLEET CATEGORIES
                      </span>
                      {ROBOT_NAV_CATS.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onMouseEnter={() => setActiveRobotCat(cat.id)}
                          onClick={() => setActiveRobotCat(cat.id)}
                          className={`text-left px-3 py-2.5 rounded font-label text-[15px] transition-colors flex items-center justify-between ${activeRobotCat === cat.id
                            ? 'bg-[#f0f6ff] dark:bg-dark-surface-container-high text-[#1f7cff] font-semibold'
                            : 'text-[#1e1e1e] dark:text-dark-on-surface hover:bg-[#f5f5f5] dark:hover:bg-dark-surface-container'
                            }`}
                        >
                          <span>{cat.label}</span>
                          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                        </button>
                      ))}
                      <Link
                        to="/catalogue"
                        className="mt-4 px-3 py-2 font-label text-[14px] text-[#1f7cff] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Open Full Specification Catalogue</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </Link>
                    </div>

                    {/* Right Product Preview Cards */}
                    <div className="col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pr-8">
                      {megaRobots.map((prod) => (
                        <Link
                          key={prod.id}
                          to={`/product/${prod.id}`}
                          className="group bg-[#f5f7fa] dark:bg-dark-surface-container-high hover:bg-[#eef4ff] dark:hover:bg-dark-surface-bright rounded-md p-4 flex items-center gap-4 border border-transparent hover:border-[#1f7cff]/40 transition-all"
                        >
                          <RobotImageFrame
                            src={prod.img}
                            alt={prod.name}
                            isCutout={prod.isCutout}
                            className="w-20 h-20 rounded shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="font-mono text-[11px] text-[#1f7cff] uppercase block">
                              {prod.category}
                            </span>
                            <h4 className="font-title text-[16px] text-[#111827] dark:text-dark-on-surface group-hover:text-[#1f7cff] truncate">
                              {prod.name}
                            </h4>
                            <p className="font-body text-[12px] text-[#7a8192] dark:text-dark-on-surface-variant line-clamp-2 mt-0.5">
                              {prod.subtitle}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {megaOpen === 'industries' && (
                  <div className="flex flex-col gap-4 pr-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#7a8192]">
                        VENUES &amp; INDUSTRY SOLUTIONS
                      </span>
                      <Link to="/industries" className="font-label text-[13px] text-[#1f7cff] hover:underline">
                        View All Solution Stacks →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {INDUSTRY_CARDS.map((card) => (
                        <Link
                          key={card.label}
                          to={card.to}
                          className="group relative h-36 rounded-md overflow-hidden border border-[#e5e7eb] dark:border-dark-outline-variant"
                        >
                          <img
                            src={card.img}
                            alt={card.label}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-4">
                            <span className="font-title text-[16px] text-white group-hover:text-[#bdd7ff]">
                              {card.label}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-80 max-w-full min-h-screen bg-white dark:bg-dark-surface-container-low p-6 flex flex-col gap-6 border-r border-[#e5e7eb] dark:border-dark-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#e5e7eb] dark:border-dark-outline-variant">
              <span className="font-headline text-title-lg text-[#111827] dark:text-dark-on-surface">
                {siteConfig.brandName} Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full border border-[#d9d9d9] dark:border-dark-outline-variant flex items-center justify-center"
              >
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>
            <nav className="flex flex-col gap-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'Robot Catalogue', to: '/catalogue' },
                { label: 'Buy Robots', to: '/buy' },
                { label: 'Rent Robots (RaaS)', to: '/rent' },
                { label: 'Industries & Venues', to: '/industries' },
                { label: 'Services & Robot Finder', to: '/services' },
                { label: 'Videos & Lookbook', to: '/resources' },
                { label: 'About & Offices', to: '/company' },
                { label: 'Enquiry Cart & Orders', to: '/enquiry' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="py-2 font-label text-[15px] text-[#1e1e1e] dark:text-dark-on-surface hover:text-[#1f7cff]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/admin/login"
                className="mt-4 pt-4 border-t border-[#e5e7eb] dark:border-dark-outline-variant font-mono text-[13px] text-[#1f7cff]"
              >
                Admin CMS Portal →
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Quick Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-24 p-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-dark-surface-container-low border border-[#d9d9d9] dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#e5e7eb] dark:border-dark-outline-variant flex items-center gap-3">
              <span className="material-symbols-outlined text-[#7a8192]">search</span>
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search G1 Companion, Unitree R1, Go2, Jennifer..."
                className="w-full border-0 bg-transparent focus:ring-0 font-body text-[15px] text-[#111827] dark:text-dark-on-surface outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="px-2.5 py-1 rounded border border-[#d9d9d9] dark:border-dark-outline-variant font-mono text-[12px] text-[#7a8192]"
              >
                ESC
              </button>
            </div>
            <div className="divide-y divide-[#e5e7eb] dark:divide-dark-outline-variant max-h-80 overflow-y-auto">
              {searchMatches.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  onClick={() => setSearchOpen(false)}
                  className="p-4 flex items-center justify-between gap-4 hover:bg-[#f5f7fa] dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <RobotImageFrame
                      src={item.img}
                      alt={item.name}
                      isCutout={item.isCutout}
                      className="w-12 h-12 rounded border border-[#e5e7eb] dark:border-dark-outline-variant shrink-0"
                    />
                    <div>
                      <p className="font-title text-[16px] text-[#111827] dark:text-dark-on-surface">
                        {item.name}
                      </p>
                      <span className="font-mono text-[12px] text-[#7a8192] dark:text-dark-on-surface-variant">
                        {item.sku} · {item.category}
                      </span>
                    </div>
                  </div>
                  <span className="font-label text-[13px] text-[#1f7cff] dark:text-dark-secondary">
                    {item.priceLabel} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Page Body */}
      <main className="flex-1">{children}</main>

      {/* Pure Black Enterprise Footer matching deeprobotics.cn/en/ */}
      <footer className="bg-black text-white border-t border-white/10">
        {/* Top Logo + Presence Bar */}
        <div className="max-w-[1440px] mx-auto px-page-margin py-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15">
          <div className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="Nanvi.ai logo" className="h-7 w-auto" />
            <span className="font-headline text-[19px] tracking-tight text-white">
              {siteConfig.legalEntity}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] text-[#9aa0a6]">
            <span>{siteConfig.websiteUrl}</span>
            <span>·</span>
            <span>Plano, Texas HQ</span>
            <span>·</span>
            <span>Chennai, India</span>
          </div>
        </div>

        {/* Sitemap Columns + Contact Block */}
        <div className="max-w-[1440px] mx-auto px-page-margin py-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="flex flex-col gap-2.5">
            <h4 className="font-label text-[14px] text-white mb-1">Products</h4>
            <Link to="/product/g1-companion" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              G1 Companion
            </Link>
            <Link to="/product/unitree-r1" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Unitree R1
            </Link>
            <Link to="/product/unitree-go2" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Unitree Go2
            </Link>
            <Link to="/product/jennifer-photobooth" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Jennifer Photobooth
            </Link>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="font-label text-[14px] text-white mb-1">Industries</h4>
            <Link to="/industries?v=hospitality" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Restaurants &amp; Hotels
            </Link>
            <Link to="/industries?v=retail" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Malls &amp; Retail
            </Link>
            <Link to="/industries?v=keynotes" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Corporate Keynotes
            </Link>
            <Link to="/industries?v=weddings" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Weddings &amp; Galas
            </Link>
            <Link to="/industries?v=exhibitions" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Exhibitions &amp; Expos
            </Link>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="font-label text-[14px] text-white mb-1">Acquisition</h4>
            <Link to="/buy" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Buy Robotics Direct
            </Link>
            <Link to="/rent" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Rent for Events (RaaS)
            </Link>
            <Link to="/catalogue" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Compare Spec Sheet
            </Link>
            <Link to="/enquiry" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Enquiry Cart &amp; Orders
            </Link>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="font-label text-[14px] text-white mb-1">Services &amp; Media</h4>
            <Link to="/services" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Interactive Robot Finder
            </Link>
            <Link to="/resources" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Video Demonstrations
            </Link>
            <Link to="/company" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Custom Vinyl Branding
            </Link>
            <Link to="/company" className="font-body text-[13px] text-[#808080] hover:text-[#1f7cff]">
              Warranty &amp; Support
            </Link>
          </div>

          <div className="col-span-2 flex flex-col gap-3">
            <h4 className="font-label text-[14px] text-white">Contact &amp; Integration Desk</h4>
            <p className="font-headline text-[20px] text-[#1f7cff] tracking-tight">
              {siteConfig.supportEmail}
            </p>
            <p className="font-body text-[13px] text-[#808080]">
              USA HQ: {siteConfig.usaOffice}
            </p>
            <p className="font-body text-[13px] text-[#808080]">
              India Presence: {siteConfig.indiaOffice}
            </p>
            <div className="pt-2">
              <Link
                to="/admin/login"
                className="font-mono text-[12px] text-[#1f7cff] hover:underline"
              >
                Admin CMS &amp; Media Portal →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-page-margin py-5 flex flex-wrap items-center justify-between gap-4">
            <span className="font-body text-[12px] text-[#808080]">
              © 2026 {siteConfig.legalEntity} · {siteConfig.websiteUrl} · All rights reserved.
            </span>
            <span className="font-mono text-[11px] text-[#808080]">
              INTELLIGENT ROBOTICS · INTEGRATION SUPPORT · CUSTOM BRANDING
            </span>
          </div>
        </div>
      </footer>

      <VideoPreviewModal />
    </div>
  );
};
