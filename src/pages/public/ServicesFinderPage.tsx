import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { ModernSelect, type ModernSelectOption } from '../../components/ModernSelect';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';

const FINDER_MODES = [
  'Retail & Reception Finder',
  'Keynote & Stage Finder',
  'Weddings & Event AI Finder',
] as const;

const MATCH_MAP: Record<string, { id: string; name: string; desc: string }> = {
  mall: {
    id: 'g1-companion',
    name: 'G1 Companion',
    desc: 'Smart touchscreen guide display · Dynamic LEDs · Multilingual voice · Custom retail vinyl wraps.',
  },
  keynote: {
    id: 'unitree-r1',
    name: 'Unitree R1',
    desc: 'Full bipedal gait control · Dynamic balance & agile motion · 3D LiDAR vision · Live stage ready.',
  },
  quadruped: {
    id: 'unitree-go2',
    name: 'Unitree Go2',
    desc: '3D LiDAR vision mapping · Dynamic tricks & flips · Wedding ring bearer & crowd activations.',
  },
  photobooth: {
    id: 'jennifer-photobooth',
    name: 'Jennifer Photobooth',
    desc: 'Robotic arm & HD camera · Animated OLED eyes · Voice interaction · Instant wireless souvenir printing.',
  },
};

const ACTIVITY_OPTIONS: ModernSelectOption[] = [
  {
    value: 'mall',
    label: 'Mall Guide, Reception & Visitor Greeting',
    hint: 'Touchscreen concierges & multilingual crowd interaction',
    icon: 'storefront',
  },
  {
    value: 'keynote',
    label: 'Corporate Keynote & Stage Demonstration',
    hint: 'Bipedal agility, live stage reveals & tech showcases',
    icon: 'podium',
  },
  {
    value: 'quadruped',
    label: 'Quadruped Stunts & Ring Bearer Walk',
    hint: 'Dynamic flips, greetings & ceremony walks',
    icon: 'pets',
  },
  {
    value: 'photobooth',
    label: 'Interactive AI Photobooth & Instant Prints',
    hint: 'Animated OLED eyes & instant guest print souvenirs',
    icon: 'photo_camera',
  },
];

const VENUE_OPTIONS: ModernSelectOption[] = [
  {
    value: 'Shopping Mall / Corporate Lobby',
    label: 'Shopping Mall / Corporate Lobby',
    hint: 'High-footfall public atriums & front-desk reception',
    icon: 'apartment',
  },
  {
    value: 'Keynote Auditorium / Exhibition Floor',
    label: 'Keynote Auditorium / Exhibition Floor',
    hint: 'Conferences, trade expo booths & stage presentations',
    icon: 'stadium',
  },
  {
    value: 'Wedding Lawn / Gala Ballroom',
    label: 'Wedding Lawn / Gala Ballroom',
    hint: 'Weddings, receptions & private evening galas',
    icon: 'celebration',
  },
];

const ENGAGEMENT_OPTIONS: ModernSelectOption[] = [
  {
    value: 'Hardware Purchase + Integration',
    label: 'Hardware Purchase + Integration',
    hint: 'Direct purchase with on-site mapping & team training',
    icon: 'shopping_bag',
  },
  {
    value: 'Event Rental + On-Site Operator',
    label: 'Event Rental + On-Site Operator',
    hint: 'Turnkey RaaS package with Nanvi field technician',
    icon: 'event_available',
  },
  {
    value: 'Custom Branding Wrap + Multi-Unit Rollout',
    label: 'Custom Branding Wrap + Multi-Unit Rollout',
    hint: 'Bespoke chassis vinyl wrap, UI branding & fleet scaling',
    icon: 'palette',
  },
];

function resolveMatch(nextGoal: string, nextVenue: string) {
  if (nextGoal === 'photobooth' || nextVenue.includes('Wedding')) {
    return nextGoal === 'quadruped' ? MATCH_MAP.quadruped : MATCH_MAP.photobooth;
  }
  if (nextVenue.includes('Auditorium') || nextGoal === 'keynote') {
    return MATCH_MAP.keynote;
  }
  return MATCH_MAP[nextGoal] ?? MATCH_MAP.mall;
}

export const ServicesFinderPage: React.FC = () => {
  const { products } = useNanviStore();
  const [mode, setMode] = useState<string>('Retail & Reception Finder');
  const [goal, setGoal] = useState('mall');
  const [venue, setVenue] = useState('Shopping Mall / Corporate Lobby');
  const [deploy, setDeploy] = useState('Hardware Purchase + Integration');
  const [matched, setMatched] = useState(MATCH_MAP.mall);

  const matchedProduct = products.find((p) => p.id === matched.id);

  const handleMatch = (e: React.FormEvent) => {
    e.preventDefault();
    setMatched(resolveMatch(goal, venue));
  };

  return (
    <PublicLayout>
      {/* Interactive Robot Finder */}
      <section className="bg-gradient-to-b from-[#4e7ec2] via-[#6692d0] to-[#7fa7db] dark:from-dark-surface dark:via-dark-surface-container-low dark:to-dark-surface-container text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-page-margin py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-white/90">
              INTERACTIVE ROBOT FINDER
            </span>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-white">
              Match your venue or event to the exact Nanvi robot.
            </h1>
            <p className="font-body text-body-md text-white/85">
              Select an application focus below and match your environment to one of our 4 specialized commercial robot platforms.
            </p>
            <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm">
              {FINDER_MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    const nextGoal = m.includes('Keynote')
                        ? 'keynote'
                        : m.includes('Weddings')
                          ? 'photobooth'
                          : 'mall';
                    setGoal(nextGoal);
                    setMatched(resolveMatch(nextGoal, venue));
                  }}
                  className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors ${
                    mode === m
                      ? 'bg-[#1f7cff] text-white'
                      : 'bg-white/20 backdrop-blur-md text-white hover:bg-[#1f7cff]'
                  }`}
                >
                  {m.replace(' Finder', '')}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-gutter-sm pt-gutter-sm">
              <span className="w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm flex items-center justify-center shrink-0">
                DC
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Verified by <strong className="text-dark-on-surface">David Chen (Integration Lead)</strong> · Plano, TX &amp; Chennai
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-lg hud-glow">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {mode}
              </h2>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                4-MODEL MATCH
              </span>
            </div>

            <form onSubmit={handleMatch} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <ModernSelect
                label="1. Primary Activity"
                value={goal}
                onChange={(nextGoal) => {
                  setGoal(nextGoal);
                  setMatched(resolveMatch(nextGoal, venue));
                }}
                options={ACTIVITY_OPTIONS}
              />
              <ModernSelect
                label="2. Venue Environment"
                value={venue}
                onChange={(nextVenue) => {
                  setVenue(nextVenue);
                  setMatched(resolveMatch(goal, nextVenue));
                }}
                options={VENUE_OPTIONS}
              />
              <ModernSelect
                label="3. Preferred Engagement"
                value={deploy}
                onChange={setDeploy}
                options={ENGAGEMENT_OPTIONS}
              />
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1f7cff] hover:bg-[#1465db] text-white font-label text-label-md transition-colors shadow-sm"
                >
                  Find Recommended Robot
                </button>
              </div>
            </form>

            {/* Recommendation Result */}
            <div className="p-gutter-lg rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-4 min-w-0">
                {matchedProduct && (
                  <RobotImageFrame
                    src={matchedProduct.img}
                    alt={matched.name}
                    isCutout={matchedProduct.isCutout}
                    className="w-20 h-20 rounded-md shrink-0 border border-light-outline-variant dark:border-dark-outline-variant"
                  />
                )}
                <div className="min-w-0">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                    RECOMMENDED NANVI PLATFORM
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {matched.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {matched.desc}
                  </p>
                </div>
              </div>
              <Link
                to={`/product/${matched.id}`}
                className="px-gutter-lg py-gutter-sm rounded-lg bg-[#1f7cff] hover:bg-[#1465db] text-white font-label text-label-md transition-colors shrink-0 text-center"
              >
                Inspect {matched.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Nanvi Services */}
      <section className="max-w-7xl mx-auto px-page-margin py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
            NANVI TECHNOLOGY SOLUTIONS SERVICES
          </span>
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Integration Support &amp; Robotics Deployment Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {[
            { code: '01 · HARDWARE SUPPLY', title: 'Direct Commercial Sales', desc: 'Authentic provisioning of G1 Companion, Unitree R1, Unitree Go2, and Jennifer Photobooth.', to: '/buy' },
            { code: '02 · EVENT RENTALS', title: 'Turnkey Event & Keynote Rentals', desc: 'Daily and weekly robotics packages with staging and live technical operators.', to: '/rent' },
            { code: '04 · BRANDING & WRAPS', title: 'Custom Vinyl & Screen UI', desc: 'Bespoke corporate vinyl wraps, welcome greetings, and custom printed souvenir borders.', to: '/enquiry' },
            { code: '05 · MULTILINGUAL AI', title: 'Voice & Greeting Localization', desc: 'Tailored multilingual voice scripts and guest interaction choreography for malls & hotels.', to: '/enquiry' },
            { code: '06 · ONGOING SLA', title: 'Maintenance & Lifecycle Support', desc: 'Responsive engineering support delivered across our Plano, Texas HQ and Chennai teams.', to: '/company' },
          ].map((svc) => (
            <Link
              key={svc.code}
              to={svc.to}
              className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                {svc.code}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {svc.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {svc.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
};
