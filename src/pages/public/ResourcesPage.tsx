import React, { useState } from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';

type ResourceTab = 'videos' | 'flow' | 'articles' | 'faqs';

export const ResourcesPage: React.FC = () => {
  const { videos, openVideoModal } = useNanviStore();
  const [activeTab, setActiveTab] = useState<ResourceTab>('videos');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const publishedVideos = videos.filter((v) => v.status === 'Published');

  const copyPrompt = (id: string, prompt: string) => {
    navigator.clipboard?.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <PublicLayout>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4e7ec2] via-[#6692d0] to-[#7fa7db] dark:from-dark-surface dark:via-dark-surface-container-low dark:to-dark-surface-container text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-page-margin py-section-md flex flex-col gap-gutter-md relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-white/90">
              NANVI VIDEO SHOWCASE &amp; RESOURCES
            </span>
            <div className="flex items-center gap-gutter-sm">
              <div className="flex -space-x-2">
                <span className="w-7 h-7 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm flex items-center justify-center ring-2 ring-dark-surface">
                  RV
                </span>
                <span className="w-7 h-7 rounded-full bg-info-container text-on-info-container font-label text-label-sm flex items-center justify-center ring-2 ring-dark-surface">
                  DC
                </span>
              </div>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Curated by <strong className="text-dark-on-surface">Rohan Verma &amp; David Chen</strong>
              </span>
            </div>
          </div>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface">
            Showcase Videos, Google Flow Studio &amp; Guides
          </h1>
          <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm">
            {(
              [
                { id: 'videos', label: `Video Gallery (${publishedVideos.length})` },
                { id: 'flow', label: 'Google Flow Reference Kit' },
                { id: 'articles', label: 'Deployment Playbooks' },
                { id: 'faqs', label: 'FAQs' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-transform active:scale-95 ${
                  activeTab === t.id
                    ? 'bg-[#1f7cff] text-white'
                    : 'bg-white/20 backdrop-blur-md text-white hover:bg-[#1f7cff]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-page-margin py-section-md">
        {activeTab === 'videos' && (
          <section className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Published Fleet &amp; Robot Videos
              </h2>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-info-container text-on-info-container font-mono text-mono-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-light-primary animate-pulse" />
                Supports YouTube &amp; Google Flow MP4 Clips
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
              {publishedVideos.map((v) => (
                <article
                  key={v.id}
                  onClick={() =>
                    openVideoModal(v.title, v.youtubeId, v.videoUrl, v.thumbnail, v.flowPrompt)
                  }
                  className="card-lift group bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden hud-glow cursor-pointer"
                >
                  <div className="relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
                    {v.videoUrl ? (
                      <video
                        src={v.videoUrl}
                        poster={v.thumbnail || IMAGES.flowFleet}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <img
                        src={v.thumbnail || IMAGES.flowFleet}
                        alt={v.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-dark-surface/85 text-dark-on-surface font-mono text-mono-sm">
                      {v.duration || '01:00'}
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center bg-dark-surface/20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shadow-lg">
                        <span className="material-symbols-outlined">play_arrow</span>
                      </span>
                    </span>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                      {v.category}
                    </span>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {v.title}
                    </h3>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Lead · {v.coordinator || v.uploadedBy || 'Nanvi Team'}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Venue Lookbook Gallery */}
            <div className="pt-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Deployment Venue Photography
                </h2>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                  CORPORATE LOBBIES · BANQUETS · WEDDINGS · EXPOS
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {[
                  { src: IMAGES.sceneG1Lobby, title: 'G1 Companion — Corporate Lobby Welcome & Kiosk' },
                  { src: IMAGES.sceneR1Expo, title: 'Unitree R1 — Exhibition Showfloor Activation' },
                  { src: IMAGES.sceneGo2Wedding, title: 'Unitree Go2 — Wedding Aisle Ring Bearer' },
                  { src: IMAGES.sceneJenniferExpo, title: 'Jennifer Photobooth — Instant Gala Prints & Stand' },
                  { src: IMAGES.fleetShowcase, title: 'Nanvi Complete Robot Fleet Lineup' },
                ].map((scene) => (
                  <div
                    key={scene.title}
                    className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden"
                  >
                    <img src={scene.src} alt={scene.title} className="w-full h-48 object-cover" />
                    <p className="p-gutter-md font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                      {scene.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'flow' && (
          <section className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Google Flow Reference Frames &amp; Production Prompts
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Upload any 16:9 keyframe below into Google Flow as your starting frame, paste the matching prompt, and save the exported MP4 into{' '}
                  <code className="font-mono text-light-primary dark:text-dark-secondary">
                    public/assets/videos/
                  </code>{' '}
                  (or add via Admin → Video Management).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
              {videos.map((v) => (
                <div
                  key={v.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden flex flex-col hud-glow"
                >
                  <div className="relative border-b border-light-outline-variant dark:border-dark-outline-variant">
                    <img src={v.thumbnail} alt={v.title} className="w-full h-56 object-cover" />
                    <span className="absolute top-2.5 left-2.5 px-gutter-sm py-0.5 rounded bg-dark-surface/90 text-dark-secondary font-mono text-mono-sm">
                      {v.product}
                    </span>
                    <a
                      href={v.thumbnail}
                      download
                      className="absolute bottom-2.5 right-2.5 px-gutter-sm py-1 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:bg-brand-secondary"
                    >
                      Download 16:9 Frame ↓
                    </a>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {v.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyPrompt(v.id, v.flowPrompt || v.description || '')}
                        className="px-gutter-sm py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-primary dark:text-dark-secondary shrink-0"
                      >
                        {copiedId === v.id ? 'Copied ✓' : 'Copy Prompt'}
                      </button>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                      {v.flowPrompt || v.description}
                    </p>
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary pt-gutter-xs mt-auto">
                      Target Video Path: {v.videoUrl || '/assets/videos/custom.mp4'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Venue Lookbook Gallery */}
            <div className="pt-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Deployment Venue Photography
                </h2>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                  CORPORATE LOBBIES · BANQUETS · WEDDINGS · EXPOS
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {[
                  { src: IMAGES.sceneG1Lobby, title: 'G1 Companion — Corporate Lobby Welcome & Kiosk' },
                  { src: IMAGES.sceneR1Expo, title: 'Unitree R1 — Exhibition Showfloor Activation' },
                  { src: IMAGES.sceneGo2Wedding, title: 'Unitree Go2 — Wedding Aisle Ring Bearer' },
                  { src: IMAGES.sceneJenniferExpo, title: 'Jennifer Photobooth — Instant Gala Prints & Stand' },
                  { src: IMAGES.fleetShowcase, title: 'Nanvi Complete Robot Fleet Lineup' },
                ].map((scene) => (
                  <div
                    key={scene.title}
                    className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden"
                  >
                    <img src={scene.src} alt={scene.title} className="w-full h-48 object-cover" />
                    <p className="p-gutter-md font-title text-title-sm text-light-on-surface dark:text-dark-on-surface">
                      {scene.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'articles' && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {[
              {
                tag: 'RETAIL · G1 COMPANION',
                title: 'Custom Vinyl Wraps & Wayfinding UI for Mall Atrium Launches',
                desc: 'How shopping centers integrate G1 Companion for multilingual visitor welcome and sponsored activations.',
                meta: 'By Hannah Brooks · 4 min read',
              },
              {
                tag: 'EVENTS · JENNIFER & GO2',
                title: 'Running Seamless AI Photobooths & Quadruped Stunts at Weddings & Galas',
                desc: 'Turnkey staging notes for robotic camera-arm lighting, wireless dye-sub prints, and Go2 crowd performances.',
                meta: 'By David Chen · 6 min read',
              },
            ].map((art) => (
              <article
                key={art.title}
                className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                  {art.tag}
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {art.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {art.desc}
                </p>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant pt-gutter-xs mt-auto">
                  {art.meta}
                </span>
              </article>
            ))}
          </section>
        )}

        {activeTab === 'faqs' && (
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Frequently Asked Questions
            </h2>
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Which robot models does Nanvi Technology Solutions offer?
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  We supply, integrate, and support G1 Companion, Unitree R1, Unitree Go2, and Jennifer Photobooth.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Can I rent robots for weddings, keynotes, or brand activations?
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Yes! All 4 platforms are available for event rentals and monthly retainers with optional on-site integration technicians.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  How do I add our generated Google Flow MP4 videos to the website?
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Save generated `.mp4` files inside <code className="font-mono">public/assets/videos/</code> matching the filenames in the Google Flow Studio tab, or paste any YouTube / MP4 link directly inside Admin → Video Management.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </PublicLayout>
  );
};
