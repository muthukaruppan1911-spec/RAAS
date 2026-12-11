import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/AdminLayout';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';
import type { VideoStatus } from '../../types/nanvi';

function extractYoutubeId(url: string): string {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : '';
}

function badgeClass(status: VideoStatus): string {
  if (status === 'Published') return 'bg-success-container text-on-success-container';
  if (status === 'Approved') return 'bg-info-container text-on-info-container';
  if (status === 'Review') return 'bg-warning-container text-on-warning-container';
  return 'bg-light-surface-variant dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant';
}

export const VideoManagementPage: React.FC = () => {
  const { videos, adminUser, addVideo, toggleVideoPublish, deleteVideo } = useNanviStore();

  const [statusFilter, setStatusFilter] = useState<'All' | VideoStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('/assets/videos/');
  const [category, setCategory] = useState('Fleet Showcase');
  const [product, setProduct] = useState('G1 Companion');
  const [desc, setDesc] = useState('');
  const [locations, setLocations] = useState<string[]>(['Homepage', 'Product Detail', 'Video Gallery']);
  const [featured, setFeatured] = useState(true);

  const extractedId = extractYoutubeId(youtubeUrl);
  const reviewCount = videos.filter((v) => v.status === 'Review').length;

  const filtered = videos.filter((v) => {
    if (statusFilter !== 'All' && v.status !== statusFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (
      q &&
      !v.title.toLowerCase().includes(q) &&
      !v.product.toLowerCase().includes(q) &&
      !v.category.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const toggleLocation = (loc: string) => {
    setLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  };

  const getPosterForProduct = (prodName: string) => {
    if (prodName.includes('G1')) return IMAGES.flowG1;
    if (prodName.includes('R1')) return IMAGES.flowR1;
    if (prodName.includes('Go2')) return IMAGES.flowGo2;
    if (prodName.includes('Jennifer')) return IMAGES.flowJennifer;
    return IMAGES.flowFleet;
  };

  const handleSave = (status: VideoStatus) => {
    if (!title.trim() || (!youtubeUrl.trim() && !videoUrl.trim())) return;
    addVideo({
      title: title.trim(),
      category,
      product,
      uploadedBy: adminUser,
      youtubeUrl: youtubeUrl.trim(),
      youtubeId: extractedId,
      videoUrl: videoUrl.trim(),
      thumbnail: getPosterForProduct(product),
      status,
      featured,
      locations,
      duration: '01:15',
      description: desc.trim(),
    });
    setEditorOpen(false);
    setTitle('');
    setYoutubeUrl('');
    setVideoUrl('/assets/videos/');
    setDesc('');
  };

  return (
    <AdminLayout
      title="Video Management & Google Flow Publishing"
      badgeText="Live Public Sync"
      badgeTone="info"
      headerActions={
        <>
          <Link
            to="/#videos"
            className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high whitespace-nowrap"
          >
            Verify on Homepage
          </Link>
          <button
            type="button"
            onClick={() => setEditorOpen(true)}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary hud-glow whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_circle
            </span>
            <span>Add New Video</span>
          </button>
        </>
      }
    >
      {/* Editorial Desk Callout */}
      <section className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md hud-glow">
        <div className="flex items-center gap-gutter-md">
          <div className="flex -space-x-2 shrink-0">
            <span className="w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container border-2 border-light-surface-container-lowest dark:border-dark-surface-container-low font-label text-label-sm flex items-center justify-center">
              RV
            </span>
            <span className="w-8 h-8 rounded-full bg-info-container text-on-info-container border-2 border-light-surface-container-lowest dark:border-dark-surface-container-low font-label text-label-sm flex items-center justify-center">
              DC
            </span>
          </div>
          <div>
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Video Studio Desk: {videos.length} showcase slots ({reviewCount} pending review)
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Supports both YouTube URLs and Google Flow exported MP4 paths in public/assets/videos/.
            </p>
          </div>
        </div>
        <Link
          to="/resources"
          className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-label text-label-sm text-light-primary dark:text-dark-secondary hover:border-light-primary whitespace-nowrap shrink-0"
        >
          Open Flow Prompt Kit →
        </Link>
      </section>

      {/* Workflow Filter Bar */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {(
            [
              { id: 'All', label: 'All Videos' },
              { id: 'Published', label: 'Published' },
              { id: 'Approved', label: 'Approved' },
              { id: 'Review', label: 'In Review' },
              { id: 'Draft', label: 'Draft' },
            ] as const
          ).map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStatusFilter(st.id)}
              className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${
                statusFilter === st.id
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search robot, title, category..."
          className="w-full sm:w-64 px-gutter-md py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-body text-body-sm"
        />
      </section>

      {/* Video Library Table */}
      <section className="w-full overflow-x-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
            <tr>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Video Showcase
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Category &amp; Placement
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Source (MP4 / YouTube)
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Status
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {filtered.map((v) => (
              <tr
                key={v.id}
                className="group hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container-high/40 transition-colors"
              >
                <td className="px-gutter-lg py-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <div className="w-20 h-12 rounded border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shrink-0">
                      <img
                        src={v.thumbnail || IMAGES.flowFleet}
                        alt={v.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {v.title}
                      </p>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {v.product || 'Nanvi Fleet'} · By {v.uploadedBy || 'Media Desk'}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-gutter-lg py-gutter-md">
                  <p className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    {v.category}
                  </p>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {v.locations.join(', ')}
                  </span>
                </td>
                <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                  {v.youtubeId ? `YT: ${v.youtubeId}` : v.videoUrl || 'Unlinked'}
                </td>
                <td className="px-gutter-lg py-gutter-md">
                  <span className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${badgeClass(v.status)}`}>
                    {v.status}
                  </span>
                </td>
                <td className="px-gutter-lg py-gutter-md text-right">
                  <div className="inline-flex items-center gap-gutter-xs">
                    <button
                      type="button"
                      onClick={() => toggleVideoPublish(v.id)}
                      className="px-gutter-sm py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
                    >
                      {v.status === 'Published' ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(v.id)}
                      className="px-gutter-sm py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-error dark:text-dark-error font-label text-label-sm hover:bg-light-error-container dark:hover:bg-dark-error-container"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Add New Video Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/75 flex items-center justify-center p-gutter-lg overflow-y-auto"
          onClick={() => setEditorOpen(false)}
        >
          <div
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg max-w-4xl w-full p-gutter-xl flex flex-col gap-gutter-lg my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Add Robot Demo Video
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Link a local or hosted Google Flow MP4 file, or paste a YouTube URL.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close editor"
                className="w-8 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSave('Published');
              }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"
            >
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Video Title *
                  </span>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. G1 Companion Mall Atrium Reception Activation"
                    className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Direct MP4 Path / Google Flow Video URL
                  </span>
                  <input
                    type="text"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="/assets/videos/g1-companion.mp4 or https://..."
                    className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Optional YouTube URL
                    </span>
                    <input
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Extracted ID
                    </span>
                    <input
                      type="text"
                      readOnly
                      value={extractedId}
                      placeholder="Auto"
                      className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-mono text-mono-md"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Video Type *
                    </span>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
                    >
                      <option>Fleet Showcase</option>
                      <option>Companion &amp; Hospitality</option>
                      <option>Stage &amp; Humanoid</option>
                      <option>Quadruped &amp; Events</option>
                      <option>Event Photobooth AI</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      Related Robot
                    </span>
                    <select
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
                    >
                      <option>G1 Companion</option>
                      <option>Unitree R1</option>
                      <option>Unitree Go2</option>
                      <option>Jennifer Photobooth</option>
                      <option>Complete 4-Robot Fleet</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Description
                  </span>
                  <textarea
                    rows={2}
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Summary of the venue activation or feature demo..."
                    className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface"
                  />
                </label>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Public Display Locations
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-xs text-light-on-surface dark:text-dark-on-surface">
                    {['Homepage', 'Product Detail', 'Industries', 'Video Gallery'].map((loc) => (
                      <label key={loc} className="flex items-center gap-1.5 font-body text-body-sm">
                        <input
                          type="checkbox"
                          checked={locations.includes(loc)}
                          onChange={() => toggleLocation(loc)}
                          className="rounded text-light-primary"
                        />
                        <span>{loc}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Preview Frame
                </span>
                <div className="aspect-video rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest flex items-center justify-center">
                  {extractedId ? (
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${extractedId}`}
                      title="YouTube Preview"
                      allowFullScreen
                    />
                  ) : (
                    <img
                      src={getPosterForProduct(product)}
                      alt={product}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <label className="flex items-center justify-between p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Featured Video Toggle
                  </span>
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="rounded text-light-primary"
                  />
                </label>

                <div className="flex flex-col gap-gutter-sm pt-gutter-sm mt-auto">
                  <button
                    type="submit"
                    className="w-full py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary"
                  >
                    Publish Video to Site
                  </button>
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => handleSave('Draft')}
                      className="py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      Save as Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSave('Review')}
                      className="py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-primary dark:text-dark-secondary"
                    >
                      Submit for Review
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {pendingDeleteId && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/75 flex items-center justify-center p-gutter-lg"
          onClick={() => setPendingDeleteId(null)}
        >
          <div
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md max-w-md w-full p-gutter-xl flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Confirm Video Deletion
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Are you sure you want to permanently delete this video entry? Use Unpublish to hide it instead.
            </p>
            <div className="flex justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setPendingDeleteId(null)}
                className="px-gutter-lg py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteVideo(pendingDeleteId);
                  setPendingDeleteId(null);
                }}
                className="px-gutter-lg py-gutter-sm rounded bg-light-error text-light-on-error font-label text-label-md"
              >
                Delete Video
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
