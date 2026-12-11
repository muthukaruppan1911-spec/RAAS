import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { ModernSelect } from '../../components/ModernSelect';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';

interface RentalUnit {
  id: string;
  name: string;
  cat: string;
  daily: number;
  weekly: number;
  monthly: number;
  deposit: number;
  spec: string;
  img: string;
  isCutout?: boolean;
}

const RENTAL_FLEET: RentalUnit[] = [
  {
    id: 'g1-companion',
    name: 'G1 Companion',
    cat: 'RaaS · Mall & Reception Guide',
    daily: 650,
    weekly: 3100,
    monthly: 8900,
    deposit: 1200,
    spec: 'Touchscreen Guide · Multilingual Voice · Custom Branding Wraps',
    img: IMAGES.g1Companion,
    isCutout: true,
  },
  {
    id: 'unitree-r1',
    name: 'Unitree R1',
    cat: 'Stage · Corporate Keynotes',
    daily: 1200,
    weekly: 5800,
    monthly: 14500,
    deposit: 2000,
    spec: 'Full Bipedal Gait · Dynamic Balance · 3D LiDAR Vision',
    img: IMAGES.unitreeR1,
    isCutout: true,
  },
  {
    id: 'unitree-go2',
    name: 'Unitree Go2',
    cat: 'Events · Weddings & Brand Stunts',
    daily: 420,
    weekly: 1950,
    monthly: 4900,
    deposit: 800,
    spec: '3D LiDAR · Dynamic Flips & Tricks · Ring Bearer Mode',
    img: IMAGES.unitreeGo2,
    isCutout: true,
  },
  {
    id: 'jennifer-photobooth',
    name: 'Jennifer Photobooth',
    cat: 'Event AI · Gala & Exhibitions',
    daily: 790,
    weekly: 3750,
    monthly: 9800,
    deposit: 1400,
    spec: 'Robotic Camera Arm · OLED Eyes · Instant Wireless Printing',
    img: IMAGES.jenniferPhotobooth,
    isCutout: true,
  },
];

export const RentRobotsPage: React.FC = () => {
  const { submitEnquiry, addOrder } = useNanviStore();

  const [hub, setHub] = useState('Plano, TX HQ');
  const [plan, setPlan] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [qty, setQty] = useState(2);
  const [withOperator, setWithOperator] = useState(true);
  const [selectedId, setSelectedId] = useState('jennifer-photobooth');
  const [bookName, setBookName] = useState('Elena Vance-White');
  const [bookEmail, setBookEmail] = useState('events@enterprise.com');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const selectedUnit = RENTAL_FLEET.find((f) => f.id === selectedId) ?? RENTAL_FLEET[0];
  const rate =
    plan === 'daily'
      ? selectedUnit.daily
      : plan === 'monthly'
        ? selectedUnit.monthly
        : selectedUnit.weekly;
  const planDays = plan === 'daily' ? 1 : plan === 'monthly' ? 30 : 7;
  const baseCost = rate * qty;
  const operatorCost = withOperator ? 180 * planDays * qty : 0;
  const totalCost = baseCost + operatorCost + selectedUnit.deposit;

  const planWord = plan === 'daily' ? 'Day(s)' : plan === 'monthly' ? 'Month(s)' : 'Week(s)';
  const unitLabel = plan === 'daily' ? '/day' : plan === 'monthly' ? '/mo' : '/wk';

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = addOrder(`${selectedUnit.name} (${qty} ${planWord} · ${hub})`);
    submitEnquiry({
      name: bookName,
      company: hub,
      email: bookEmail,
      product: `Event/Monthly Rental: ${selectedUnit.name} (${qty} ${planWord})`,
      industry: 'Events, Hospitality & Retail Rental',
    });
    setBookingCode(orderId);
  };

  return (
    <PublicLayout>
      {/* Rental Hero + Live Booking Configurator */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4e7ec2] via-[#6692d0] to-[#7fa7db] dark:from-dark-surface dark:via-dark-surface-container-low dark:to-dark-surface-container text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-page-margin py-section-md flex flex-col gap-gutter-lg relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-white/90">
              HOME / RENTALS / EVENT &amp; HOSPITALITY RAAS
            </span>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white font-mono text-mono-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Weddings · Keynotes · Malls · Restaurants
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div>
              <h1 className="font-headline text-display-md-mobile lg:text-display-md text-white text-balance">
                Rent Any of Our 4 Robots On Demand
              </h1>
              <p className="font-body text-body-lg text-white/85 max-w-2xl pt-gutter-xs">
                Book G1 Companion, Unitree R1, Unitree Go2, or Jennifer Photobooth by the event day, week, or monthly retainer—with optional on-site integration technicians.
              </p>
            </div>
            <Link
              to="/buy"
              className="frosted-pill px-gutter-lg py-gutter-sm rounded-[4px] border border-white/25 text-white font-label text-label-md shrink-0"
            >
              Looking to Purchase? Buy Hardware →
            </Link>
          </div>

          {/* Interactive Configurator Bar */}
          <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md hud-glow">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-dark-secondary">
                DISPATCH REGION
              </span>
              <ModernSelect
                darkSurface
                value={hub}
                onChange={setHub}
                options={[
                  {
                    value: 'Plano, TX HQ',
                    label: 'Plano, TX HQ (US Nationwide)',
                    icon: 'location_on',
                  },
                  {
                    value: 'Dallas / Austin, TX',
                    label: 'Dallas & Austin Events',
                    icon: 'local_shipping',
                  },
                  {
                    value: 'Chennai, India Presence',
                    label: 'Chennai, Tamil Nadu (India)',
                    icon: 'public',
                  },
                  {
                    value: 'Custom Event Touring',
                    label: 'Custom Multi-City Exhibition',
                    icon: 'flight_takeoff',
                  },
                ]}
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-dark-secondary">
                RENTAL DURATION TIER
              </span>
              <ModernSelect
                darkSurface
                value={plan}
                onChange={(val) => setPlan(val as 'daily' | 'weekly' | 'monthly')}
                options={[
                  { value: 'daily', label: 'Daily / Single Event', icon: 'today' },
                  {
                    value: 'weekly',
                    label: 'Weekly Exhibition (Save 18%)',
                    icon: 'date_range',
                  },
                  {
                    value: 'monthly',
                    label: 'Monthly Retainer (Save 35%)',
                    icon: 'calendar_month',
                  },
                ]}
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="rentQty" className="font-mono text-mono-sm text-dark-secondary">
                DURATION ({planWord.toUpperCase()})
              </label>
              <input
                id="rentQty"
                type="number"
                min={1}
                max={12}
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value || '1', 10)))}
                className="px-gutter-md py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-high font-mono text-mono-md text-dark-on-surface tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs justify-end">
              <label className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-high cursor-pointer">
                <input
                  type="checkbox"
                  checked={withOperator}
                  onChange={(e) => setWithOperator(e.target.checked)}
                  className="rounded text-light-primary focus:ring-light-primary"
                />
                <span className="font-label text-label-sm text-dark-on-surface">
                  + On-Site Operator ($180/day)
                </span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Rental Fleet + Live Booking Summary */}
      <div className="max-w-7xl mx-auto px-page-margin py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <section className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Available 4-Robot Rental Fleet
            </h2>
            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
              Includes Custom Branding Setup &amp; Charger
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {RENTAL_FLEET.map((item) => {
              const isSel = item.id === selectedId;
              const unitRate =
                plan === 'daily'
                  ? item.daily
                  : plan === 'monthly'
                    ? item.monthly
                    : item.weekly;
              return (
                <article
                  key={item.id}
                  className={`card-lift group bg-light-surface-container-lowest dark:bg-dark-surface-container-low border rounded-md overflow-hidden flex flex-col justify-between hud-glow ${
                    isSel
                      ? 'border-brand-secondary ring-1 ring-brand-secondary'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <div>
                    <div className="relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
                      <RobotImageFrame
                        src={item.img}
                        alt={item.name}
                        isCutout={item.isCutout}
                        className="w-full h-48 group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded-full bg-dark-surface/85 text-dark-on-surface font-mono text-mono-sm">
                        Deposit ${item.deposit}
                      </span>
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                      <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                        {item.cat}
                      </span>
                      <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {item.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {item.spec}
                      </p>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant mt-gutter-sm pt-gutter-md">
                    <div>
                      <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        ${unitRate.toLocaleString()}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {unitLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`px-gutter-md py-gutter-sm rounded font-label text-label-sm transition-transform active:scale-95 ${
                        isSel
                          ? 'bg-light-primary-container text-light-on-primary-container'
                          : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {isSel ? 'Selected ✓' : 'Select Robot'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Sticky Rental Booking Card */}
        <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Rental Reservation
              </h2>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                EVENT HOLD
              </span>
            </div>

            <div className="p-gutter-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                SELECTED ROBOT
              </span>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {selectedUnit.name}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {qty} {planWord} · {hub}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs text-body-sm">
              <div className="flex items-center justify-between">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Robot Rental
                </span>
                <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  ${baseCost.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  On-Site Integration Tech
                </span>
                <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  ${operatorCost.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Refundable Security Deposit
                </span>
                <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  ${selectedUnit.deposit.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Estimated Total
                </span>
                <span className="font-headline text-headline-sm text-light-primary dark:text-dark-secondary tabular-nums">
                  ${totalCost.toLocaleString()}
                </span>
              </div>
            </div>

            <form onSubmit={handleBooking} className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <input
                type="text"
                required
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
                placeholder="Your Name *"
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
              />
              <input
                type="email"
                required
                value={bookEmail}
                onChange={(e) => setBookEmail(e.target.value)}
                placeholder="Work Email *"
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
              />
              <button
                type="submit"
                className="w-full py-gutter-md rounded bg-light-primary-container text-light-on-primary-container font-label text-label-lg transition-transform active:scale-95"
              >
                Reserve Rental Schedule
              </button>
              {bookingCode && (
                <p className="p-gutter-md rounded bg-success-container text-on-success-container font-body text-body-sm">
                  Reservation #{bookingCode} logged! Our Plano / Chennai deployment coordinator will confirm dates within 2 hours.
                </p>
              )}
            </form>
          </div>

          <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex items-center gap-gutter-md">
            <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md flex items-center justify-center shrink-0">
              HB
            </span>
            <div>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Events Desk: Hannah Brooks
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Plano, TX &amp; Chennai Logistics · hello@nanvitech.com
              </p>
            </div>
          </div>
        </aside>
      </div>
    </PublicLayout>
  );
};
