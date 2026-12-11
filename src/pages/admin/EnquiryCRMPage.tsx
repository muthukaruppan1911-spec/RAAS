import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useNanviStore } from '../../context/NanviStoreContext';
import type { EnquiryStatus } from '../../types/nanvi';

const PIPELINE_STAGES: { key: 'All' | EnquiryStatus; label: string; tone?: string }[] = [
  { key: 'New', label: 'New', tone: 'text-light-primary dark:text-dark-secondary' },
  { key: 'Contacted', label: 'Contacted' },
  { key: 'Qualified', label: 'Qualified' },
  { key: 'Quotation Sent', label: 'Quotation Sent' },
  { key: 'Negotiation', label: 'Negotiation' },
  { key: 'Converted', label: 'Converted', tone: 'text-success dark:text-success-container' },
  { key: 'All', label: 'Closed / All', tone: 'text-light-on-surface-variant dark:text-dark-on-surface-variant' },
];

export const EnquiryCRMPage: React.FC = () => {
  const { enquiries, updateEnquiry } = useNanviStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [exportedText, setExportedText] = useState<string | null>(null);

  const newLeadCount = enquiries.filter((e) => e.status === 'New').length;

  const filtered = enquiries.filter((l) => {
    if (statusFilter !== 'All' && l.status !== statusFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (
      q &&
      !l.name.toLowerCase().includes(q) &&
      !l.company.toLowerCase().includes(q) &&
      !l.product.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const handleExportCsv = () => {
    const header = 'Name,Company,Email,Product,Industry,Assignee,Status,Created';
    const rows = filtered.map(
      (r) =>
        `"${r.name}","${r.company}","${r.email}","${r.product}","${r.industry}","${r.assignee}","${r.status}","${r.createdAt}"`
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nanvi-enquiries-crm.csv';
    a.click();
    URL.revokeObjectURL(url);
    setExportedText(`✓ CSV Exported (${filtered.length} rows)`);
  };

  return (
    <AdminLayout
      title="Enterprise Enquiry CRM"
      badgeText={`${newLeadCount} New Leads`}
      badgeTone="warning"
      headerActions={
        <button
          type="button"
          onClick={handleExportCsv}
          className="px-gutter-lg py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-highest whitespace-nowrap shrink-0"
        >
          {exportedText ?? 'Export CSV Report'}
        </button>
      }
    >
      {/* Lead Desk Banner */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md hud-glow">
        <div className="flex items-center gap-gutter-md">
          <div className="flex -space-x-2 shrink-0">
            <span className="w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-surface-container-lowest dark:border-dark-surface-container-low font-label text-label-sm flex items-center justify-center">
              KS
            </span>
            <span className="w-8 h-8 rounded-full bg-info-container text-on-info-container border-2 border-light-surface-container-lowest dark:border-dark-surface-container-low font-label text-label-sm flex items-center justify-center">
              DC
            </span>
          </div>
          <div>
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Sales &amp; Events Desk: Karthik &amp; David online · Avg reply SLA: 22 mins
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Click any pipeline stage below to filter leads, or reassign directly in the table.
            </p>
          </div>
        </div>
        <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
          {statusFilter === 'All'
            ? `Showing ${filtered.length} active leads`
            : `Filtered by ${statusFilter} (${filtered.length})`}
        </span>
      </section>

      {/* Pipeline Summary Cards */}
      <section className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-gutter-sm">
        {PIPELINE_STAGES.map((stage) => {
          const count =
            stage.key === 'All'
              ? enquiries.length
              : enquiries.filter((e) => e.status === stage.key).length;
          return (
            <button
              key={stage.key}
              type="button"
              onClick={() => setStatusFilter(stage.key)}
              className={`card-lift text-left p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-low border ${
                statusFilter === stage.key
                  ? 'border-brand-secondary hud-glow'
                  : 'border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {stage.label}
              </span>
              <p
                className={`font-headline text-headline-sm tabular-nums ${
                  stage.tone ?? 'text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {count}
              </p>
            </button>
          );
        })}
      </section>

      {/* Filters */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search customer, company, product..."
          className="w-full sm:w-72 px-gutter-md py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-body text-body-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'All' | EnquiryStatus)}
          className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-body text-body-sm"
        >
          <option value="All">All Pipeline Statuses</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Quotation Sent</option>
          <option>Negotiation</option>
          <option>Converted</option>
        </select>
      </section>

      {/* CRM Table */}
      <section className="w-full overflow-x-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
            <tr>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Customer &amp; Company
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Product Interest
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Industry
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Assigned To
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {filtered.map((l) => (
              <tr
                key={l.id}
                className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container-high/40 transition-colors"
              >
                <td className="px-gutter-lg py-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="w-8 h-8 rounded-full bg-info-container text-on-info-container font-label text-label-sm flex items-center justify-center shrink-0">
                      {l.initials}
                    </span>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {l.name}
                      </p>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {l.company} · {l.email}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {l.product}
                </td>
                <td className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-primary dark:text-dark-secondary">
                  {l.industry}
                </td>
                <td className="px-gutter-lg py-gutter-md">
                  <select
                    value={l.assignee}
                    onChange={(e) => updateEnquiry(l.id, { assignee: e.target.value })}
                    className="px-gutter-sm py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-body text-body-sm"
                  >
                    <option>Karthik Subramanian</option>
                    <option>David Chen</option>
                    <option>Hannah Brooks</option>
                    <option>Priya Nair</option>
                  </select>
                </td>
                <td className="px-gutter-lg py-gutter-md">
                  <select
                    value={l.status}
                    onChange={(e) =>
                      updateEnquiry(l.id, { status: e.target.value as EnquiryStatus })
                    }
                    className="px-gutter-sm py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-label text-label-sm"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Qualified</option>
                    <option>Quotation Sent</option>
                    <option>Negotiation</option>
                    <option>Converted</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </AdminLayout>
  );
};
