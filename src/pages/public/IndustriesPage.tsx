import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';

interface VerticalInfo {
  id: string;
  label: string;
  title: string;
  desc: string;
  img: string;
  challenges: string[];
  solutions: string[];
  recommendedIds: string[];
}

const VERTICALS: VerticalInfo[] = [
  {
    id: 'retail',
    label: 'Malls & Retail',
    title: 'Interactive Mall Concierge & Brand Experience',
    desc: 'Draw foot traffic and guide shoppers across expansive retail centers with G1 Companion’s interactive touchscreen map and multilingual voice assistance.',
    img: IMAGES.flowG1,
    challenges: [
      'Visitors struggling to locate flagship storefronts, lounges, and seasonal pop-ups.',
      'Low engagement at static digital signage kiosks in busy mall concourses.',
      'Seasonal campaign refreshes requiring aligned exterior branding.',
    ],
    solutions: [
      'G1 Companion pairs animated LED greetings with a smart touchscreen directory guide.',
      'Custom vinyl branding wraps match your mall campaign or retail sponsor identity.',
      'Multilingual voice interaction welcomes international and local shoppers naturally.',
    ],
    recommendedIds: ['g1-companion', 'jennifer-photobooth', 'unitree-go2'],
  },
  {
    id: 'keynotes',
    label: 'Corporate Keynotes',
    title: 'High-Impact Stage Activations & Product Launches',
    desc: 'Command auditorium attention and energize enterprise conferences with Unitree R1 bipedal mobility and synchronized Unitree Go2 appearances.',
    img: IMAGES.flowR1,
    challenges: [
      'Keeping executive audiences engaged during multi-hour product keynotes and expos.',
      'Synchronizing live technology demos reliably under bright stage lighting.',
      'Coordinating shipping, safety setup, and rehearsal across venue schedules.',
    ],
    solutions: [
      'Unitree R1 delivers full bipedal walking, dynamic balance, and stage choreography.',
      '3D LiDAR sensing maintains smooth stage positioning during live presenter handoffs.',
      'On-site Nanvi integration technicians handle staging, testing, and live cueing.',
    ],
    recommendedIds: ['unitree-r1', 'unitree-go2', 'g1-companion'],
  },
  {
    id: 'weddings',
    label: 'Weddings & Celebrations',
    title: 'Unforgettable AI Photobooth & Ring Bearer Performances',
    desc: 'Delight wedding guests with Jennifer Photobooth’s roaming AI photography + instant prints and Unitree Go2’s ring-bearer aisle performance.',
    img: IMAGES.flowJennifer,
    challenges: [
      'Static photo corners that miss candid table guests during receptions and cocktails.',
      'Long waiting lines for instant physical keepsake photos at milestone celebrations.',
      'Finding a memorable entrance moment that captivates guests of all ages.',
    ],
    solutions: [
      'Jennifer Photobooth roams the reception with expressive OLED eyes, voice prompts, and an articulating HD camera arm.',
      'Instant wireless printing delivers custom-framed physical photo souvenirs on demand.',
      'Unitree Go2 performs playful flips, bows, and ceremony ring-bearer walks.',
    ],
    recommendedIds: ['jennifer-photobooth', 'unitree-go2'],
  },
  {
    id: 'exhibitions',
    label: 'Exhibitions & Brands',
    title: 'Traffic-Stopping Booth Activations & Trade Show Engagement',
    desc: 'Double trade-show booth dwell time by pairing interactive voice companionship, choreographed quadruped stunts, and instant branded souvenir photos.',
    img: IMAGES.flowGo2,
    challenges: [
      'Capturing attendee attention across crowded convention center aisles.',
      'Generating shareable social content and tangible takeaways for booth visitors.',
      'Deploying and branding robots cleanly for multi-day trade shows.',
    ],
    solutions: [
      'Custom vinyl wraps and digital UI skins turn G1 Companion and Jennifer Photobooth into living brand ambassadors.',
      'Unitree Go2 draws immediate crowds with autonomous obstacle tricks and greeting routines.',
      'Instant printed branded photo cards encourage social sharing and lead capture.',
    ],
    recommendedIds: ['jennifer-photobooth', 'g1-companion', 'unitree-r1'],
  },
  {
    id: 'reception',
    label: 'Corporate Reception',
    title: 'Smart Lobby Greeting & Visitor Guidance Services',
    desc: 'Modernize corporate headquarters and innovation centers with G1 Companion welcoming guests and assisting reception staff.',
    img: IMAGES.fleetShowcase,
    challenges: [
      'Managing high visitor arrival spikes during briefings and campus tours.',
      'Providing consistent multilingual directions across multi-wing facilities.',
      'Pairing human hospitality staff with engaging smart lobby automation.',
    ],
    solutions: [
      'G1 Companion greets visitors upon entry with customizable welcome scripts and dynamic LEDs.',
      'Built-in touchscreen displays meeting directories, check-in prompts, and QR badges.',
      'Backed by Nanvi Technology Solutions integration and staff onboarding support.',
    ],
    recommendedIds: ['g1-companion', 'unitree-r1'],
  },
];

export const IndustriesPage: React.FC = () => {
  const { products, submitEnquiry } = useNanviStore();
  const [searchParams] = useSearchParams();
  const paramId = searchParams.get('v');
  const activeId =
    paramId && VERTICALS.some((v) => v.id === paramId) ? paramId : 'retail';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const current = VERTICALS.find((v) => v.id === activeId) ?? VERTICALS[0];
  const recommended = products.filter((p) => current.recommendedIds.includes(p.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = submitEnquiry({
      name,
      company: company || `${current.label} Venue`,
      email,
      product: `${current.label} Robotics Package`,
      industry: current.label,
    });
    setStatusMsg(
      `✓ Request ${ref} received — Our Plano TX / Chennai integration specialist will reach out within 2 hours.`
    );
    setName('');
    setEmail('');
    setCompany('');
    setNotes('');
  };

  return (
    <PublicLayout>
      {/* Dedicated Venue Solution Hero */}
      <section className="bg-gradient-to-b from-[#4e7ec2] via-[#6692d0] to-[#7fa7db] dark:from-dark-surface dark:via-dark-surface-container-low dark:to-dark-surface-container text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-page-margin py-section-md flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-2 font-mono text-mono-sm text-white/90">
            <Link to="/" className="hover:underline">HOME</Link>
            <span>/</span>
            <span>INDUSTRIES</span>
            <span>/</span>
            <span className="uppercase">{current.label}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-gutter-sm">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <h1 className="font-headline text-display-md-mobile lg:text-display-md text-white">
                {current.title}
              </h1>
              <p className="font-body text-body-lg text-white/90">
                {current.desc}
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
                <a
                  href="#ind-enquiry"
                  className="px-gutter-xl py-gutter-md rounded-[4px] bg-[#1f7cff] hover:bg-[#1465db] text-white font-label text-label-lg transition-colors"
                >
                  Request Deployment Quote
                </a>
                <Link
                  to="/catalogue"
                  className="frosted-pill px-gutter-xl py-gutter-md rounded-[4px] border border-white/30 text-white font-label text-label-lg transition-colors"
                >
                  View All 4 Robots
                </Link>
              </div>
              <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                <div className="flex -space-x-2 shrink-0">
                  <span className="w-7 h-7 rounded-full bg-[#1f7cff] text-white border border-white/30 font-label text-label-sm flex items-center justify-center">
                    DC
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white/25 text-white border border-white/30 font-label text-label-sm flex items-center justify-center">
                    KS
                  </span>
                </div>
                <span className="font-body text-body-sm text-white/85">
                  Integrated by <strong className="text-white">David Chen &amp; Karthik Subramanian</strong> · Plano, TX &amp; Chennai
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 relative overflow-hidden rounded-md border border-dark-outline-variant hud-glow">
              <img
                src={current.img}
                alt={current.label}
                className="w-full h-72 object-cover"
              />
              <div className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-brand-secondary/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges vs Solutions */}
      <section className="max-w-7xl mx-auto px-page-margin py-section-lg grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-light-error dark:text-dark-error">
            VENUE CHALLENGES
          </span>
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Operational Friction Points
          </h2>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {current.challenges.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow">
          <span className="font-mono text-mono-sm text-success dark:text-success-container">
            NANVI ROBOTICS SOLUTION
          </span>
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Turnkey Deployment &amp; Support
          </h2>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {current.solutions.map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recommended Systems */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-y border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin py-section-lg flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Recommended Robots for {current.label}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {recommended.map((rec) => (
              <Link
                key={rec.id}
                to={`/product/${rec.id}`}
                className="group card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden flex flex-col"
              >
                <div className="overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <RobotImageFrame
                    src={rec.img}
                    alt={rec.name}
                    isCutout={rec.isCutout}
                    className="w-full h-48 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                    {rec.badge}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-secondary transition-colors">
                    {rec.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {rec.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Enquiry Form */}
      <section id="ind-enquiry" className="max-w-4xl mx-auto px-page-margin py-section-lg">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Request Venue Deployment Consultation
            </h2>
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
              RESPONSE SLA · &lt; 2 HRS
            </span>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name *"
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Work Email *"
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
            />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company, Hotel, Mall, or Event Name"
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
            />
            <input
              type="text"
              value={current.label}
              readOnly
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-mono text-mono-md"
            />
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share target dates, branding needs, and venue location..."
              className="md:col-span-2 px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
            />
            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-success dark:text-success-container">
                {statusMsg ?? ''}
              </span>
              <button
                type="submit"
                className="px-gutter-xl py-gutter-md rounded bg-light-primary-container text-light-on-primary-container font-label text-label-lg hover:bg-brand-secondary transition-colors"
              >
                Submit Venue Enquiry
              </button>
            </div>
          </form>
        </div>
      </section>
    </PublicLayout>
  );
};
