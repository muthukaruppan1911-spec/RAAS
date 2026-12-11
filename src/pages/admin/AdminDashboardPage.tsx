import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/AdminLayout';
import { useNanviStore } from '../../context/NanviStoreContext';

const WEEKLY_BARS = [
  { day: 'Mon', x: 60, y: 70, h: 80, fill: '#1769FF', info: 'Mon: 16 enquiries · 2 videos' },
  { day: 'Tue', x: 145, y: 50, h: 100, fill: '#1769FF', info: 'Tue: 20 enquiries · 3 videos' },
  { day: 'Wed', x: 230, y: 90, h: 60, fill: '#1769FF', info: 'Wed: 12 enquiries · 1 video' },
  { day: 'Thu', x: 315, y: 35, h: 115, fill: '#318BFF', info: 'Thu: 23 enquiries · 3 videos' },
  { day: 'Fri', x: 400, y: 60, h: 90, fill: '#1769FF', info: 'Fri: 18 enquiries · 2 videos' },
  { day: 'Sat', x: 485, y: 45, h: 105, fill: '#1769FF', info: 'Sat: 21 enquiries · 3 videos' },
  { day: 'Sun', x: 570, y: 25, h: 125, fill: '#318BFF', info: 'Sun: 25 enquiries · 4 videos' },
];

export const AdminDashboardPage: React.FC = () => {
  const { videos, enquiries, products, auditLogs, adminUser } = useNanviStore();
  const [chartReadout, setChartReadout] = useState('Sun: 25 enquiries · 4 videos');

  const publishedVideos = videos.filter((v) => v.status === 'Published').length;
  const reviewDraftVideos = videos.filter((v) => v.status !== 'Published').length;
  const pendingApproval = videos.filter((v) => v.status === 'Review').length;
  const newLeads = enquiries.filter((e) => e.status === 'New').length;

  return (
    <AdminLayout
      title="HR & Content Operations Command"
      badgeText="API Connected"
      badgeTone="success"
      headerActions={
        <Link
          to="/admin/videos"
          className="px-gutter-md py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary whitespace-nowrap shrink-0"
        >
          + Add Video
        </Link>
      }
    >
      {/* Shift Greeting */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md px-gutter-xl py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md hud-glow">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
            PLANO, TX &amp; CHENNAI OPERATIONS
          </span>
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Good morning, {adminUser.split(' ')[0]} — {pendingApproval} video(s) awaiting review, {newLeads} new enquiries ready to assign.
          </h2>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <div className="flex -space-x-2">
            <span
              title="Priya Nair (HR Manager)"
              className="w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-surface-container-lowest dark:border-dark-surface-container-low font-label text-label-sm flex items-center justify-center"
            >
              PN
            </span>
            <span
              title="David Chen (Robotics Integration Lead)"
              className="w-8 h-8 rounded-full bg-info-container text-on-info-container border-2 border-light-surface-container-lowest dark:border-dark-surface-container-low font-label text-label-sm flex items-center justify-center"
            >
              DC
            </span>
            <span
              title="Karthik Subramanian (Chennai Operations)"
              className="w-8 h-8 rounded-full bg-dark-surface-container-high text-dark-secondary border-2 border-light-surface-container-lowest dark:border-dark-surface-container-low font-label text-label-sm flex items-center justify-center"
            >
              KS
            </span>
          </div>
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            3 team members online
          </span>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-gutter-lg">
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs hud-glow">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Published Videos
          </span>
          <span className="font-headline text-headline-lg text-light-primary dark:text-dark-secondary tabular-nums">
            {publishedVideos}
          </span>
          <span className="font-mono text-mono-sm text-success dark:text-success-container">
            Live on public site
          </span>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Draft / Review
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {reviewDraftVideos}
          </span>
          <span className="font-mono text-mono-sm text-warning dark:text-warning-container">
            {pendingApproval} awaiting approval
          </span>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Scheduled Videos
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            3
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Next: Dec 12
          </span>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Total Enquiries
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {enquiries.length}
          </span>
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
            +18% vs last mo
          </span>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            New Enquiries
          </span>
          <span className="font-headline text-headline-lg text-light-primary dark:text-dark-secondary tabular-nums">
            {newLeads}
          </span>
          <span className="font-mono text-mono-sm text-warning dark:text-warning-container">
            Ready for CRM
          </span>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Active SKUs
          </span>
          <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {products.length}
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            5 Core Robot Models
          </span>
        </div>
      </section>

      {/* Middle Grid: SVG Chart + Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Weekly Enquiries &amp; Video Publications
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Inbound enterprise quotes alongside HR video publishing cadence
              </p>
            </div>
            <span className="px-gutter-sm py-0.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
              {chartReadout}
            </span>
          </div>
          <svg
            viewBox="0 0 640 180"
            className="w-full h-44"
            role="img"
            aria-label="Weekly enquiries and video publications chart"
          >
            <line x1="30" y1="150" x2="620" y2="150" stroke="#737687" strokeWidth="1" />
            {WEEKLY_BARS.map((bar) => (
              <g key={bar.day}>
                <rect
                  x={bar.x}
                  y={bar.y}
                  width={32}
                  height={bar.h}
                  rx={4}
                  fill={bar.fill}
                  className="cursor-pointer transition-opacity hover:opacity-80"
                  onMouseEnter={() => setChartReadout(bar.info)}
                />
                <text x={bar.x + 4} y={168} fontSize="11" fill="#8C90A1">
                  {bar.day}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Quick Actions
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            {[
              { to: '/admin/videos', label: 'Add YouTube or Flow MP4 Video', icon: 'video_call' },
              {
                to: '/admin/videos',
                label: `Approve Pending Videos (${pendingApproval})`,
                icon: 'fact_check',
              },
              {
                to: '/admin/enquiries',
                label: `Assign New Enquiries (${newLeads})`,
                icon: 'assignment_ind',
              },
              { to: '/admin/homepage', label: 'Edit Homepage Hero', icon: 'edit_note' },
            ].map((act) => (
              <Link
                key={act.label}
                to={act.to}
                className="card-lift p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-secondary flex items-center justify-between"
              >
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {act.label}
                </span>
                <span
                  className="material-symbols-outlined text-light-primary dark:text-dark-secondary"
                  aria-hidden="true"
                >
                  {act.icon}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden">
          <div className="px-gutter-xl py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Recently Updated Content
            </h2>
            <Link
              to="/admin/videos"
              className="font-label text-label-sm text-light-primary dark:text-dark-secondary hover:underline"
            >
              Manage All Videos →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Title
                  </th>
                  <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Module
                  </th>
                  <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {videos.slice(0, 4).map((v) => (
                  <tr
                    key={v.id}
                    className="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high/50 transition-colors"
                  >
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md">{v.title}</td>
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm">
                      Video · {v.locations[0] || 'Gallery'}
                    </td>
                    <td className="px-gutter-lg py-gutter-md">
                      <span
                        className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${
                          v.status === 'Published'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Recent HR &amp; Audit Activity
          </h2>
          <ul className="flex flex-col gap-gutter-md">
            {auditLogs.slice(0, 4).map((log) => (
              <li key={log.id} className="flex items-start gap-gutter-sm">
                <span
                  className={`w-7 h-7 rounded-full font-label text-label-sm flex items-center justify-center shrink-0 mt-0.5 ${
                    log.isPrimary
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'bg-info-container text-on-info-container'
                  }`}
                >
                  {log.initials}
                </span>
                <div>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    <strong>{log.actor}</strong> {log.action.toLowerCase()} <em>{log.target}</em>.
                  </p>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {log.timestamp}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </AdminLayout>
  );
};
