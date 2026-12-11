import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';

type PanelTab = 'media' | 'settings' | 'logs';

const MEDIA_ASSETS = [
  { label: 'fleet-showcase.jpg', src: IMAGES.fleetShowcase },
  { label: 'g1-companion.png', src: IMAGES.g1Companion },
  { label: 'unitree-r1.png', src: IMAGES.unitreeR1 },
  { label: 'unitree-go2.png', src: IMAGES.unitreeGo2 },
  { label: 'jennifer-photobooth.png', src: IMAGES.jenniferPhotobooth },
  { label: 'flow-g1-mall.jpg', src: IMAGES.flowG1 },
  { label: 'flow-r1-keynote.jpg', src: IMAGES.flowR1 },
  { label: 'flow-go2-event.jpg', src: IMAGES.flowGo2 },
  { label: 'flow-jennifer-gala.jpg', src: IMAGES.flowJennifer },
  { label: 'flow-fleet-hero.jpg', src: IMAGES.flowFleet },
  { label: 'scene-g1-lobby.jpg', src: IMAGES.sceneG1Lobby },
  { label: 'scene-unitree-r1-expo.jpg', src: IMAGES.sceneR1Expo },
  { label: 'scene-unitree-go2-wedding.jpg', src: IMAGES.sceneGo2Wedding },
  { label: 'scene-jennifer-expo.jpg', src: IMAGES.sceneJenniferExpo },
  { label: 'editorial-hero-master.jpg', src: IMAGES.editorialHero },
  { label: 'editorial-g1-lobby.jpg', src: IMAGES.editorialG1 },
  { label: 'editorial-r1-expo.jpg', src: IMAGES.editorialR1 },
  { label: 'editorial-go2-wedding.jpg', src: IMAGES.editorialGo2 },
  { label: 'editorial-jennifer-expo.jpg', src: IMAGES.editorialJennifer },
  { label: 'studio-hero-sky.jpg', src: IMAGES.studioHero },
  { label: 'studio-card-humanoid.jpg', src: IMAGES.cardHumanoid },
  { label: 'studio-card-quadruped.jpg', src: IMAGES.cardQuadruped },
  { label: 'studio-card-eventai.jpg', src: IMAGES.cardEventAi },
  { label: 'studio-prefooter-horizon.jpg', src: IMAGES.prefooterHorizon },
];

export const MediaSettingsLogsPage: React.FC = () => {
  const { siteConfig, updateSiteConfig, auditLogs } = useNanviStore();
  const [activeTab, setActiveTab] = useState<PanelTab>('media');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const [brandName, setBrandName] = useState(siteConfig.brandName);
  const [tagline, setTagline] = useState(siteConfig.tagline);
  const [supportEmail, setSupportEmail] = useState(siteConfig.supportEmail);
  const [whatsappNumber, setWhatsappNumber] = useState(siteConfig.whatsappNumber);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleCopy = (url: string) => {
    try {
      navigator.clipboard?.writeText(url);
    } catch {
      // ignore clipboard restrictions
    }
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 1500);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteConfig(
      { brandName, tagline, supportEmail, whatsappNumber },
      'Updated Website Brand Settings'
    );
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <AdminLayout
      title="Media Library, Brand Settings & Audit Logs"
      badgeText="Asset Desk · Priya Nair"
      badgeTone="info"
      headerActions={
        <div className="flex flex-wrap items-center gap-gutter-xs">
          {(
            [
              { id: 'media', label: 'Media Library' },
              { id: 'settings', label: 'Website Settings' },
              { id: 'logs', label: 'Activity Logs' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-gutter-md py-gutter-xs rounded font-label text-label-sm transition-transform active:scale-95 ${
                activeTab === t.id
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      }
    >
      {/* Media Library */}
      {activeTab === 'media' && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {MEDIA_ASSETS.map((asset, idx) => (
            <div
              key={asset.label}
              className={`group bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden card-lift ${
                idx === 0 ? 'hud-glow' : ''
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={asset.src}
                  alt={asset.label}
                  className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface break-all">
                  {asset.label}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(asset.src)}
                  className="self-start font-label text-label-sm text-light-primary dark:text-dark-secondary hover:underline transition-transform active:scale-95 shrink-0"
                >
                  {copiedUrl === asset.src ? 'Copied!' : 'Copy URL'}
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Website Settings */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSaveSettings}
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-md max-w-4xl card-lift"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Editable Brand Name
            </span>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Brand Tagline
            </span>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Support Email
            </span>
            <input
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              WhatsApp Contact
            </span>
            <input
              type="tel"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
            />
          </label>
          <div className="md:col-span-2 flex items-center justify-between pt-gutter-sm">
            <span className="font-body text-body-sm text-success dark:text-success-container">
              {savedNotice ? '✓ Brand settings saved & synced to public header/footer.' : ''}
            </span>
            <button
              type="submit"
              className="px-gutter-xl py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary"
            >
              Save Brand Settings
            </button>
          </div>
        </form>
      )}

      {/* Activity Audit Logs */}
      {activeTab === 'logs' && (
        <section className="w-full overflow-x-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md card-lift">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
              <tr>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Actor
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Action
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Target
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Timestamp
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="px-gutter-lg py-gutter-md">
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        className={`w-7 h-7 rounded-full font-label text-label-sm flex items-center justify-center shrink-0 ${
                          log.isPrimary
                            ? 'bg-light-primary-container text-light-on-primary-container'
                            : 'bg-info-container text-on-info-container'
                        }`}
                      >
                        {log.initials}
                      </span>
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        {log.actor}
                      </span>
                    </div>
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {log.action}
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                    {log.target}
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {log.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </AdminLayout>
  );
};
