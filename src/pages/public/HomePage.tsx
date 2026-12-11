import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { ModernSelect } from '../../components/ModernSelect';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';
import type { ProductItem } from '../../types/nanvi';

interface SpotlightSlide {
  id: string;
  productId: string;
  title: string;
  subtitle: string;
  align: 'left' | 'right';
  bg: string;
  videoId: string;
}

const FLAGSHIP_SLIDES: SpotlightSlide[] = [
  {
    id: 'sl-g1',
    productId: 'g1-companion',
    title: 'G1 Companion',
    subtitle: 'Interactive Service Companion for Malls, Lobbies & Brand Activations',
    align: 'left',
    bg: IMAGES.slideG1,
    videoId: 'vid-g1',
  },
  {
    id: 'sl-r1',
    productId: 'unitree-r1',
    title: 'Unitree R1',
    subtitle: 'Full Bipedal Humanoid Engineered for Corporate Keynotes & Stages',
    align: 'left',
    bg: IMAGES.slideR1,
    videoId: 'vid-r1',
  },
  {
    id: 'sl-go2',
    productId: 'unitree-go2',
    title: 'Unitree Go2',
    subtitle: 'Agile AI Quadruped Robot Dog for Stunts, Weddings & Live Crowds',
    align: 'right',
    bg: IMAGES.slideGo2,
    videoId: 'vid-go2',
  },
  {
    id: 'sl-jennifer',
    productId: 'jennifer-photobooth',
    title: 'Jennifer Photobooth',
    subtitle: 'Roaming AI Portrait Robot with Articulated Camera Arm & Instant Prints',
    align: 'left',
    bg: IMAGES.slideJennifer,
    videoId: 'vid-jennifer',
  },
];

const INDUSTRY_TABS = [
  {
    id: 'retail',
    tab: 'Malls & Retail',
    title: 'Interactive Mall Concierge & Brand Activation Experience',
    desc: 'Smart guide touchscreen, dynamic LEDs & custom vinyl sponsor wraps.',
    img: IMAGES.slideG1,
    to: '/industries?v=retail',
  },
  {
    id: 'keynotes',
    tab: 'Corporate Keynotes',
    title: 'High-Impact Bipedal Mobility on Keynote & Expo Stages',
    desc: 'Full bipedal gait control, dynamic balance & synchronized live product reveals.',
    img: IMAGES.editorialR1,
    to: '/industries?v=keynotes',
  },
  {
    id: 'weddings',
    tab: 'Weddings & Galas',
    title: 'Memorable Ring Bearer Performances & AI Gala Portraits',
    desc: 'Quadruped ceremony walks & instant wireless printed keepsakes for guests.',
    img: IMAGES.editorialGo2,
    to: '/industries?v=weddings',
  },
  {
    id: 'exhibitions',
    tab: 'Exhibitions & Brands',
    title: 'Crowd-Stopping Trade Show Booth Activations',
    desc: 'Animated OLED eye interactions, stunts, flips & branded souvenir photography.',
    img: IMAGES.editorialJennifer,
    to: '/industries?v=exhibitions',
  },
  {
    id: 'reception',
    tab: 'Reception & Guidance',
    title: 'Turnkey Lobby Greeting & Multilingual Visitor Guidance',
    desc: 'Seamless onboarding, venue mapping & engineering support in Plano, TX & Chennai.',
    img: IMAGES.editorialG1,
    to: '/industries?v=reception',
  },
];

const MARQUEE_ROW_1 = [
  { title: 'G1 Companion', sub: 'Mall & Lobby Guide' },
  { title: 'Unitree R1', sub: 'Bipedal Humanoid' },
  { title: 'Unitree Go2', sub: 'Quadruped AI Dog' },
  { title: 'Jennifer Photobooth', sub: 'HD Arm + Prints' },
  { title: 'LiDAR Mapping', sub: '360° Navigation' },
];

const MARQUEE_ROW_2 = [
  { title: 'Plano, TX HQ', sub: 'US Integration Desk' },
  { title: 'Chennai, India', sub: 'Asia Presence' },
  { title: 'Custom Vinyl Wraps', sub: 'Retail & Event Skins' },
  { title: 'Multilingual AI', sub: 'Voice Greeting Flows' },
  { title: 'Event RaaS Rentals', sub: 'Daily & Retainer' },
  { title: 'On-Site Support', sub: 'Full Deployment SLA' },
];

const HERO_ROBOT_LINEUP = [
  {
    id: 'g1-companion',
    name: 'G1 Companion',
    src: IMAGES.g1Companion,
    heightClass: 'h-[28dvh] sm:h-[33dvh] lg:h-[44dvh] xl:h-[50dvh] max-h-[465px]',
  },
  {
    id: 'jennifer-photobooth',
    name: 'Jennifer Photobooth',
    src: IMAGES.jenniferPhotobooth,
    heightClass: 'h-[33dvh] sm:h-[38dvh] lg:h-[52dvh] xl:h-[58dvh] max-h-[545px]',
  },
  {
    id: 'unitree-r1',
    name: 'Unitree R1',
    src: IMAGES.unitreeR1,
    heightClass: 'h-[33dvh] sm:h-[38dvh] lg:h-[52dvh] xl:h-[58dvh] max-h-[545px]',
  },
  {
    id: 'unitree-go2',
    name: 'Unitree Go2',
    src: IMAGES.unitreeGo2,
    heightClass: 'h-[18dvh] sm:h-[22dvh] lg:h-[28dvh] xl:h-[32dvh] max-h-[290px]',
  },
];

export const HomePage: React.FC = () => {
  const { products, videos, addToCart, openVideoModal, submitEnquiry } = useNanviStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [indIdx, setIndIdx] = useState(0);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    notes: '',
  });
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const publishedVideos = videos.filter((v) => v.status === 'Published');
  const activeSlide = FLAGSHIP_SLIDES[slideIdx % FLAGSHIP_SLIDES.length];
  const activeIndustry = INDUSTRY_TABS[indIdx % INDUSTRY_TABS.length];

  const handleQuickAdd = (prod: ProductItem | undefined) => {
    if (!prod) return;
    addToCart(prod, 1);
    setAddedIds((prev) => ({ ...prev, [prod.id]: true }));
    setTimeout(() => setAddedIds((prev) => ({ ...prev, [prod.id]: false })), 1400);
  };

  const handleOpenSlideVideo = (videoId: string) => {
    const vid = publishedVideos.find((v) => v.id === videoId) ?? publishedVideos[0];
    if (vid) openVideoModal(vid.title, vid.youtubeId, vid.videoUrl, vid.thumbnail, vid.flowPrompt);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = submitEnquiry({
      name: formState.name,
      company: 'Direct Portal Consultation',
      email: formState.email,
      product: formState.interest || 'Robot Fleet Enquiry',
      industry: formState.interest || 'Hospitality, Retail & Events',
    });
    setFormStatus(
      `Enquiry #${ref} received. Our Plano TX / Chennai integration specialist will respond within 2 hours.`
    );
    setFormState({ name: '', email: '', phone: '', interest: '', notes: '' });
  };

  return (
    <PublicLayout transparentHeader>
      {/* 1. Full-Viewport Responsive Studio Hero (100dvh, zero overflow/crop from Mobile 320px to 5K Mac) */}
      <section className="relative w-full h-[100dvh] min-h-[620px] flex flex-col justify-end overflow-hidden bg-gradient-to-b from-[#4572b6] via-[#769fd5] to-[#b5cde9]">
        {/* Atmospheric Radial Backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[10%] h-[70%] bg-[radial-gradient(ellipse_at_68%_45%,rgba(232,243,255,0.42),transparent_62%)]"
        />

        {/* Minimalist Architectural Horizon Plinth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] sm:h-[24%] bg-gradient-to-b from-[#7a9dcc] via-[#4a6f9e] to-[#233d63] border-t border-white/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#08152c]/70 via-[#08152c]/20 to-transparent"
        />

        {/* Responsive Hero Content Grid */}
        <div className="relative z-10 max-w-[1600px] mx-auto w-full h-full px-4 sm:px-page-margin pt-16 sm:pt-20 pb-8 sm:pb-10 lg:pb-14 flex flex-col lg:grid lg:grid-cols-12 justify-between lg:items-end gap-4">
          {/* Copy Column: Centered vertically & horizontally in open middle canvas on mobile; bottom-left on lg+ */}
          <div className="flex-1 lg:flex-none lg:col-span-5 flex flex-col justify-center items-center text-center lg:items-start lg:text-left lg:justify-end gap-3 sm:gap-4 animate-enter z-20 lg:pb-4">
            <span className="font-mono text-[10px] sm:text-[12px] tracking-[0.12em] uppercase text-[#dbeaff]">
              NANVI TECHNOLOGY SOLUTIONS LLC · 4-ROBOT FLEET
            </span>
            <h1 className="font-headline text-[30px] sm:text-[38px] lg:text-[42px] xl:text-[48px] leading-[1.12] text-white font-normal text-balance drop-shadow-sm">
              Intelligent Robotics. Ready to Deploy.
            </h1>
            <p className="font-body text-[14px] sm:text-[16px] text-white/90 max-w-md mx-auto lg:mx-0">
              Turnkey hardware supply, integration support, custom branding &amp; event deployments across the USA and India.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
              <Link
                to="/catalogue"
                className="frosted-pill px-5 py-2 sm:px-6 sm:py-2.5 rounded-[4px] border border-white/30 text-white font-label text-[13px] sm:text-[14px]"
              >
                Learn More
              </Link>
              <button
                type="button"
                onClick={() => handleOpenSlideVideo('vid-g1')}
                className="frosted-pill px-4 py-2 sm:px-5 sm:py-2.5 rounded-[4px] border border-white/30 text-white font-label text-[13px] sm:text-[14px] inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  play_circle
                </span>
                <span>Watch Videos</span>
              </button>
            </div>
          </div>

          {/* Right Responsive Robot Lineup Stage: Lifted slightly higher above bottom edge on mobile */}
          <div className="lg:col-span-7 flex items-end justify-center lg:justify-end gap-1 sm:gap-2.5 xl:gap-4 w-full pb-12 sm:pb-14 lg:pb-6 pointer-events-none select-none">
            {HERO_ROBOT_LINEUP.map((robot) => (
              <Link
                key={robot.id}
                to={`/product/${robot.id}`}
                aria-label={robot.name}
                className="pointer-events-auto group relative flex flex-col items-center shrink min-w-0 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <img
                  src={robot.src}
                  alt={robot.name}
                  className={`${robot.heightClass} w-auto object-contain drop-shadow-[0_14px_16px_rgba(8,20,44,0.45)]`}
                />
                <span
                  aria-hidden="true"
                  className="w-3/4 h-2.5 -mt-1.5 rounded-full bg-[#09152a]/45 blur-[5px]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Flagship Robot Full-Viewport Carousel (.home-b) */}
      <section className="relative w-full h-[92dvh] min-h-[540px] max-h-[900px] overflow-hidden bg-[#1e2f4d] border-t border-white/10">
        {FLAGSHIP_SLIDES.map((sl, idx) => (
          <img
            key={sl.id}
            src={sl.bg}
            alt={sl.title}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061022]/85 via-[#061022]/25 to-transparent" />

        {/* Left / Right Circular Translucent Arrows */}
        <button
          type="button"
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + FLAGSHIP_SLIDES.length) % FLAGSHIP_SLIDES.length)
          }
          aria-label="Previous flagship robot"
          className="frosted-pill absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/25 text-white flex items-center justify-center"
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <button
          type="button"
          onClick={() => setSlideIdx((prev) => (prev + 1) % FLAGSHIP_SLIDES.length)}
          aria-label="Next flagship robot"
          className="frosted-pill absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/25 text-white flex items-center justify-center"
        >
          <span className="material-symbols-outlined">chevron_right</span>
        </button>

        <div className="relative z-10 max-w-[1600px] mx-auto h-full px-4 sm:px-page-margin pb-16 sm:pb-14 flex items-end justify-between">
          <div
            className={`max-w-lg flex flex-col gap-2.5 sm:gap-3 ${
              activeSlide.align === 'right' ? 'ml-auto text-right items-end' : 'items-start'
            }`}
          >
            <span className="font-mono text-[11px] sm:text-[12px] tracking-widest uppercase text-[#9cc4ff]">
              0{slideIdx + 1} / 0{FLAGSHIP_SLIDES.length} · NANVI FLAGSHIP MODEL
            </span>
            <h2 className="font-headline text-[30px] sm:text-[38px] lg:text-[42px] leading-tight text-white italic">
              {activeSlide.title}
            </h2>
            <p className="font-body text-[14px] sm:text-[17px] text-white/90">{activeSlide.subtitle}</p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <Link
                to={`/product/${activeSlide.productId}`}
                className="frosted-pill px-5 py-2 sm:px-6 sm:py-2.5 rounded-[4px] border border-white/25 text-white font-label text-[13px] sm:text-[14px]"
              >
                Learn More
              </Link>
              <button
                type="button"
                onClick={() => handleOpenSlideVideo(activeSlide.videoId)}
                className="frosted-pill px-4 py-2 sm:px-5 sm:py-2.5 rounded-[4px] border border-white/25 text-white font-label text-[13px] sm:text-[14px] inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  play_arrow
                </span>
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-4 inset-x-0 z-20 flex items-center justify-center gap-2">
          {FLAGSHIP_SLIDES.map((sl, idx) => (
            <button
              key={sl.id}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`View ${sl.title}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === slideIdx ? 'w-7 bg-[#1f7cff]' : 'w-2.5 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 3. 2x2 Cool Sky-Blue Studio Showcase Grid (.home-c) */}
      <section className="bg-white dark:bg-[#0a0f18] py-3 px-3 sm:py-4 sm:px-4">
        <div className="max-w-[1880px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {[
            {
              title: 'Humanoid Robots',
              subtitle: 'G1 Companion & Unitree R1',
              img: IMAGES.cardHumanoid,
              to: '/catalogue?domain=Humanoid',
              productId: 'g1-companion',
            },
            {
              title: 'Quadruped Robot',
              subtitle: 'Unitree Go2 AI Robot Dog',
              img: IMAGES.cardQuadruped,
              to: '/product/unitree-go2',
              productId: 'unitree-go2',
            },
            {
              title: 'Event Photobooth AI',
              subtitle: 'Jennifer Photobooth Robot',
              img: IMAGES.cardEventAi,
              to: '/product/jennifer-photobooth',
              productId: 'jennifer-photobooth',
            },
          ].map((card) => {
            const linkedProd = products.find((p) => p.id === card.productId);
            return (
              <div
                key={card.title}
                className="group relative min-h-[380px] sm:aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#6f9dd6]"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover object-bottom group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-x-0 top-5 sm:top-7 lg:top-8 flex flex-col items-center text-center px-4 z-10">
                  <h2 className="font-headline text-[24px] sm:text-[30px] lg:text-[36px] text-white leading-tight font-normal drop-shadow-sm">
                    {card.title}
                  </h2>
                  <p className="font-body text-[12px] sm:text-[14px] text-white/85 mt-0.5 mb-2.5 sm:mb-3">
                    {card.subtitle}
                  </p>
                  <Link
                    to={card.to}
                    className="frosted-pill px-5 py-1.5 sm:px-6 sm:py-2 rounded-[4px] border border-white/25 text-white font-label text-[12px] sm:text-[14px]"
                  >
                    Learn More
                  </Link>
                </div>

                {linkedProd && (
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(linkedProd)}
                    className="frosted-pill absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 px-3 py-1.5 rounded-[4px] border border-white/25 text-white font-mono text-[11px] sm:text-[12px]"
                  >
                    {addedIds[linkedProd.id] ? 'Added to Quote ✓' : '+ Request Quote'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Full-Bleed Industry Solutions Switcher with Bottom Horizontal Tabs (.home-d) */}
      <section className="relative w-full min-h-[560px] lg:h-[85dvh] lg:max-h-[820px] overflow-hidden bg-[#0e1b33]">
        {INDUSTRY_TABS.map((ind, idx) => (
          <img
            key={ind.id}
            src={ind.img}
            alt={ind.tab}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              idx === indIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/25" />

        <button
          type="button"
          onClick={() =>
            setIndIdx((prev) => (prev - 1 + INDUSTRY_TABS.length) % INDUSTRY_TABS.length)
          }
          aria-label="Previous solution"
          className="frosted-pill hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/25 text-white items-center justify-center"
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <button
          type="button"
          onClick={() => setIndIdx((prev) => (prev + 1) % INDUSTRY_TABS.length)}
          aria-label="Next solution"
          className="frosted-pill hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/25 text-white items-center justify-center"
        >
          <span className="material-symbols-outlined">chevron_right</span>
        </button>

        <div className="relative z-10 max-w-[1600px] mx-auto min-h-[560px] lg:h-full px-4 sm:px-page-margin pb-6 sm:pb-8 pt-20 flex flex-col justify-end gap-6 sm:gap-8">
          <div className="max-w-2xl flex flex-col gap-3">
            <h2 className="font-headline text-[26px] sm:text-[34px] lg:text-[38px] leading-tight text-white">
              {activeIndustry.title}
            </h2>
            <p className="font-body text-[14px] sm:text-[16px] text-white/85">{activeIndustry.desc}</p>
            <div className="pt-1">
              <Link
                to={activeIndustry.to}
                className="frosted-pill inline-block px-5 py-2 sm:px-6 rounded-[4px] border border-white/25 text-white font-label text-[13px] sm:text-[14px]"
              >
                Explore Solution
              </Link>
            </div>
          </div>

          {/* 6-Tab Bottom Docked Industry Switcher Bar (scrollable on mobile, grid on tablet/desktop) */}
          <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-2 border-t border-white/20 pt-4 overflow-x-auto">
            {INDUSTRY_TABS.map((ind, idx) => {
              const active = idx === indIdx;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setIndIdx(idx)}
                  className={`relative text-left pb-2 shrink-0 transition-all ${
                    active ? 'text-white font-medium' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <span className="font-label text-[13px] sm:text-[14px] block whitespace-nowrap truncate">
                    {ind.tab}
                  </span>
                  <span
                    className={`block h-[2px] mt-2 transition-all duration-300 bg-[#1f7cff] ${
                      active ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Soft Light-Blue Capabilities & Global Footprint Marquee (.home-e) */}
      <section className="bg-[#f2f4f7] dark:bg-[#0e1522] py-14 sm:py-20 overflow-hidden border-y border-[#e5e7eb] dark:border-dark-outline-variant">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-page-margin text-center mb-10 sm:mb-12">
          <h2 className="font-headline text-[26px] sm:text-[34px] lg:text-[38px] text-[#111827] dark:text-dark-on-surface">
            Trusted Deployment Stack &amp; Capabilities
          </h2>
          <p className="font-body text-[14px] sm:text-[15px] text-[#7a8192] dark:text-dark-on-surface-variant mt-2">
            5 Core Robot Platforms · Supported from Plano, TX HQ &amp; Chennai, India
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="overflow-hidden">
            <div className="marquee-track-left gap-3 sm:gap-4">
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="w-60 sm:w-72 h-20 sm:h-24 rounded-md bg-white/80 dark:bg-dark-surface-container-low/90 hover:bg-white dark:hover:bg-dark-surface-container-high border border-white/80 dark:border-dark-outline-variant px-5 sm:px-6 flex flex-col justify-center shrink-0 transition-colors"
                >
                  <span className="font-headline text-[16px] sm:text-[18px] text-[#111827] dark:text-dark-on-surface">
                    {item.title}
                  </span>
                  <span className="font-mono text-[11px] sm:text-[12px] text-[#1f7cff] dark:text-dark-secondary">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="marquee-track-right gap-3 sm:gap-4">
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="w-60 sm:w-72 h-20 sm:h-24 rounded-md bg-white/80 dark:bg-dark-surface-container-low/90 hover:bg-white dark:hover:bg-dark-surface-container-high border border-white/80 dark:border-dark-outline-variant px-5 sm:px-6 flex flex-col justify-center shrink-0 transition-colors"
                >
                  <span className="font-headline text-[16px] sm:text-[18px] text-[#111827] dark:text-dark-on-surface">
                    {item.title}
                  </span>
                  <span className="font-mono text-[11px] sm:text-[12px] text-[#7a8192] dark:text-dark-on-surface-variant">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Balanced Bento Video Cards Grid (.home-f on crisp #ffffff) */}
      <section className="bg-white dark:bg-dark-background py-14 sm:py-20 px-4 sm:px-page-margin">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[26px] sm:text-[34px] lg:text-[38px] text-[#111827] dark:text-dark-on-surface">
                Live Robot Video Showcases
              </h2>
              <p className="font-body text-[14px] sm:text-[15px] text-[#7a8192] dark:text-dark-on-surface-variant mt-1">
                Watch Nanvi robots welcoming guests, performing stunts &amp; taking portraits.
              </p>
            </div>
            <Link to="/resources" className="font-label text-[14px] text-[#1f7cff] hover:underline">
              Open Full Video Gallery →
            </Link>
          </div>

          {/* Symmetrical 6-col Bento: Top 3 cards (col-span-2 each) + Bottom 2 wide cards (col-span-3 each) on lg+ */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-7">
            {publishedVideos.map((v, idx) => (
              <article
                key={v.id}
                className={`group relative h-[360px] sm:h-[430px] overflow-hidden bg-[#0e1726] ${
                  idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                }`}
              >
                {v.videoUrl ? (
                  <video
                    src={v.videoUrl}
                    poster={v.thumbnail}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <img
                    src={v.thumbnail}
                    alt={v.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col gap-2.5 items-start">
                  <span className="font-mono text-[12px] sm:text-[13px] text-white/80">
                    {v.category} · {v.product}
                  </span>
                  <h3 className="font-title text-[18px] sm:text-[20px] leading-snug text-white line-clamp-2">
                    {v.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      openVideoModal(v.title, v.youtubeId, v.videoUrl, v.thumbnail, v.flowPrompt)
                    }
                    className="frosted-pill px-5 py-2 rounded-[4px] border border-white/25 text-white font-label text-[13px] inline-flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      play_arrow
                    </span>
                    <span>View details</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Responsive Pre-Footer Dusk Horizon Banner (no cropping on mobile or text overlap) */}
      <section className="relative w-full min-h-[420px] sm:min-h-[460px] flex flex-col items-center justify-between text-center overflow-hidden bg-gradient-to-b from-[#060c19] via-[#0f2347] to-[#1b417c] pt-14 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[16%] h-[45%] bg-[radial-gradient(ellipse_at_50%_75%,rgba(56,139,255,0.28),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-b from-[#13264a] to-[#040812] border-t border-[#5aa9ff]/60"
        />

        <div className="relative z-10 px-4 sm:px-6 flex flex-col items-center gap-4 sm:gap-5">
          <h2 className="font-headline text-[26px] sm:text-[36px] lg:text-[42px] text-white font-normal leading-tight">
            Taking Intelligent Robotics Further
          </h2>
          <a
            href="#contact"
            className="px-7 py-2.5 sm:py-3 rounded-[4px] bg-[#177cff] hover:bg-[#1f7cff] hover:tracking-wider text-white font-label text-[14px] transition-all shadow-lg"
          >
            Contact Us
          </a>
        </div>

        <div className="relative z-10 w-full max-w-[1300px] mx-auto px-3 pt-8 pb-5 flex items-end justify-center sm:justify-around gap-2 sm:gap-6 pointer-events-none select-none">
          <img src={IMAGES.g1Companion} alt="G1 Companion" className="h-24 sm:h-40 lg:h-48 w-auto object-contain opacity-95 drop-shadow-xl" />
          <img src={IMAGES.jenniferPhotobooth} alt="Jennifer Photobooth" className="h-32 sm:h-48 lg:h-56 w-auto object-contain opacity-95 drop-shadow-xl" />
          <img src={IMAGES.unitreeR1} alt="Unitree R1" className="h-32 sm:h-48 lg:h-56 w-auto object-contain opacity-95 drop-shadow-xl" />
          <img src={IMAGES.unitreeGo2} alt="Unitree Go2" className="h-16 sm:h-28 lg:h-32 w-auto object-contain opacity-95 drop-shadow-xl" />
        </div>
      </section>

      {/* 8. Direct Consultation & Quote Section */}
      <section
        id="contact"
        className="bg-[#f7f9fc] dark:bg-dark-surface-container-low py-14 sm:py-16 px-4 sm:px-page-margin border-t border-[#e5e7eb] dark:border-dark-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-mono text-[12px] text-[#1f7cff] uppercase tracking-wider">
              DIRECT INTEGRATION DESK
            </span>
            <h2 className="font-headline text-[26px] sm:text-[32px] text-[#111827] dark:text-dark-on-surface leading-tight">
              Book a Demo, Rental or Fleet Quote
            </h2>
            <p className="font-body text-[14px] sm:text-[15px] text-[#5c6475] dark:text-dark-on-surface-variant">
              Reach our robotics specialists for pricing on G1 Companion, Unitree R1, Unitree Go2, or Jennifer Photobooth.
            </p>
            <div className="pt-2 font-mono text-[12px] sm:text-[13px] text-[#1e1e1e] dark:text-dark-on-surface flex flex-col gap-1">
              <span>USA Office: 520 Central Parkway East, Suite 105, Plano, TX 75074</span>
              <span>India Presence: Chennai, Tamil Nadu</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-dark-surface-container border border-[#e5e7eb] dark:border-dark-outline-variant rounded-md p-5 sm:p-8 shadow-sm">
            <form onSubmit={handleConsultSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                placeholder="Full Name *"
                className="px-4 py-2.5 rounded border border-[#d9d9d9] dark:border-dark-outline-variant bg-white dark:bg-dark-surface-container-high text-[#111827] dark:text-dark-on-surface"
              />
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                placeholder="Work Email *"
                className="px-4 py-2.5 rounded border border-[#d9d9d9] dark:border-dark-outline-variant bg-white dark:bg-dark-surface-container-high text-[#111827] dark:text-dark-on-surface"
              />
              <input
                type="tel"
                required
                value={formState.phone}
                onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                placeholder="Phone Number *"
                className="px-4 py-2.5 rounded border border-[#d9d9d9] dark:border-dark-outline-variant bg-white dark:bg-dark-surface-container-high text-[#111827] dark:text-dark-on-surface"
              />
              <ModernSelect
                value={formState.interest}
                onChange={(val) => setFormState((s) => ({ ...s, interest: val }))}
                placeholder="Select Robot Model *"
                options={[
                  {
                    value: 'G1 Companion',
                    label: 'G1 Companion',
                    hint: 'Retail & mall concierge companion',
                    icon: 'storefront',
                  },
                  {
                    value: 'Unitree R1',
                    label: 'Unitree R1',
                    hint: 'Bipedal keynote & agile humanoid',
                    icon: 'podium',
                  },
                  {
                    value: 'Unitree Go2',
                    label: 'Unitree Go2',
                    hint: 'Quadruped stunts & wedding walks',
                    icon: 'pets',
                  },
                  {
                    value: 'Jennifer Photobooth',
                    label: 'Jennifer Photobooth',
                    hint: 'Interactive AI camera & instant prints',
                    icon: 'photo_camera',
                  },
                  {
                    value: 'Complete Fleet / Custom',
                    label: 'Complete Robot Fleet',
                    hint: 'Multi-unit fleet pricing & custom branding',
                    icon: 'apps',
                  },
                ]}
              />
              <textarea
                rows={3}
                value={formState.notes}
                onChange={(e) => setFormState((s) => ({ ...s, notes: e.target.value }))}
                placeholder="Venue type, custom branding needs, or rental dates..."
                className="sm:col-span-2 px-4 py-2.5 rounded border border-[#d9d9d9] dark:border-dark-outline-variant bg-white dark:bg-dark-surface-container-high text-[#111827] dark:text-dark-on-surface"
              />
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
                <span className="font-body text-[13px] text-[#1f7cff] dark:text-dark-secondary">
                  {formStatus ?? 'Response within 2 business hours.'}
                </span>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-[4px] bg-[#1f7cff] hover:bg-[#1465db] text-white font-label text-[14px] transition-colors"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
