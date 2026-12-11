import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';
import type { ProductItem } from '../../types/nanvi';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useNanviStore();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <PublicLayout>
        <section className="max-w-3xl mx-auto px-page-margin py-section-lg text-center">
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Robot not found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-gutter-sm">
            This robot is no longer in our catalogue.
          </p>
          <Link to="/catalogue" className="inline-flex mt-gutter-lg px-gutter-lg py-gutter-sm rounded bg-[#1f7cff] text-white">
            Browse available robots
          </Link>
        </section>
      </PublicLayout>
    );
  }

  return <ProductDetailContent product={product} />;
};

const ProductDetailContent: React.FC<{ product: ProductItem }> = ({ product }) => {
  const { videos, addToCart, submitEnquiry, openVideoModal } = useNanviStore();

  const [selectedImgState, setSelectedImgState] = useState<{ id: string; src: string } | null>(null);
  const activeImg =
    selectedImgState && selectedImgState.id === product.id ? selectedImgState.src : product.img;
  const setActiveImg = (src: string) => setSelectedImgState({ id: product.id, src });

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteOrg, setQuoteOrg] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [quoteConfirmed, setQuoteConfirmed] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const relatedVideos = videos.filter(
    (v) =>
      v.status === 'Published' &&
      (v.product.toLowerCase().includes(product.name.toLowerCase()) ||
        v.product.toLowerCase().includes('fleet'))
  );

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = submitEnquiry({
      name: quoteOrg,
      company: quoteOrg,
      email: quoteEmail,
      product: product.name,
      industry: product.category,
    });
    addToCart(product, 1);
    setQuoteConfirmed(`Quote Request ${ref} logged for ${product.name}.`);
    setQuoteOrg('');
    setQuoteEmail('');
    setQuoteNotes('');
  };

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto w-full px-page-margin py-section-md flex flex-col gap-gutter-xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
        >
          <Link to="/" className="hover:text-light-primary dark:hover:text-dark-secondary">
            HOME
          </Link>
          <span>/</span>
          <Link
            to={`/catalogue?domain=${product.domain}`}
            className="hover:text-light-primary dark:hover:text-dark-secondary uppercase"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-light-primary dark:text-dark-secondary uppercase">
            {product.name}
          </span>
        </nav>

        {/* Product Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Gallery + Field Note */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="bg-dark-surface-container-lowest border border-brand-blue/40 dark:border-brand-secondary/50 rounded-md overflow-hidden hud-glow">
              <div className="relative overflow-hidden">
                <RobotImageFrame
                  src={activeImg}
                  alt={product.name}
                  className="w-full h-96 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-brand-secondary/20 to-transparent animate-scan" />
                <div className="absolute top-3 left-3 z-20 px-gutter-sm py-1 rounded bg-dark-surface-container-lowest/85 backdrop-blur border border-dark-outline-variant font-mono text-mono-sm text-dark-secondary">
                  {product.badge} · {product.maxPayload.toUpperCase()}
                </div>
              </div>
              <div className="px-gutter-lg py-gutter-sm bg-dark-surface-container-low border-t border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
                  <span className="font-mono text-mono-sm text-dark-secondary">
                    NANVI FLEET // {product.sku}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                  RENTAL FROM ${product.rentalRateDay}/DAY
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(imgUrl)}
                  className={`rounded overflow-hidden card-lift border-2 ${
                    activeImg === imgUrl
                      ? 'border-brand-blue'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <RobotImageFrame
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-24"
                  />
                </button>
              ))}
            </div>

            {/* Human Specialist Note */}
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md card-lift">
              <div className="w-10 h-10 rounded-full bg-brand-blue text-light-on-primary-container flex items-center justify-center font-label text-label-md shrink-0">
                {product.fieldNoteAuthor
                  .split(' ')
                  .map((x) => x[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    Deployment Note by {product.fieldNoteAuthor}
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                    {product.fieldNoteRole}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {product.fieldNoteQuote}
                </p>
              </div>
            </div>
          </div>

          {/* Product Summary & Actions */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg hud-glow">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary uppercase">
                  {product.brand} · SKU: {product.sku}
                </span>
                <span className="px-gutter-sm py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                  {product.stock}
                </span>
              </div>
              <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {product.name}
              </h1>
              <p className="font-label text-label-md text-light-primary dark:text-dark-secondary">
                {product.subtitle}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
                {product.description}
              </p>
              <div className="pt-gutter-xs flex items-baseline justify-between">
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-secondary tabular-nums">
                  {product.priceLabel}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ★ {product.rating} ({product.reviews} deployments)
                </span>
              </div>
            </div>

            <div className="p-gutter-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary uppercase">
                KEY CAPABILITIES
              </span>
              <ul className="flex flex-col gap-1">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface flex items-start gap-2"
                  >
                    <span className="text-light-primary dark:text-dark-secondary font-mono">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md py-gutter-md border-y border-light-outline-variant dark:border-dark-outline-variant">
              <div className="bg-light-surface-container-low dark:bg-dark-surface-container-high p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Operating Endurance
                </span>
                <p className="font-mono text-mono-md text-light-primary dark:text-dark-secondary tabular-nums">
                  {product.endurance}
                </p>
              </div>
              <div className="bg-light-surface-container-low dark:bg-dark-surface-container-high p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Capacity / Hardware
                </span>
                <p className="font-mono text-mono-md text-light-primary dark:text-dark-secondary tabular-nums">
                  {product.maxPayload}
                </p>
              </div>
              <div className="bg-light-surface-container-low dark:bg-dark-surface-container-high p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Build Class
                </span>
                <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                  {product.ingress}
                </p>
              </div>
              <div className="bg-light-surface-container-low dark:bg-dark-surface-container-high p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Navigation
                </span>
                <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                  {product.positioning}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                className="w-full py-gutter-md rounded bg-light-primary-container text-light-on-primary-container font-label text-label-lg hover:bg-brand-secondary transition-colors"
              >
                Request Purchase or Event Quote
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(product, 1);
                  setAddedFeedback(true);
                  setTimeout(() => setAddedFeedback(false), 1400);
                }}
                className={`w-full py-gutter-sm rounded border font-label text-label-md transition-colors ${
                  addedFeedback
                    ? 'bg-success-container text-on-success-container border-success'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {addedFeedback ? '✓ Added to Enquiry Cart' : 'Add Robot to Enquiry Cart'}
              </button>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <Link
                  to="/rent"
                  className="text-center py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Rent for an Event
                </Link>
                <Link
                  to="/resources"
                  className="text-center py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Fleet Showcase Docs
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Specifications Table */}
        <section id="specs" className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Specifications &amp; Deployment Profile
          </h2>
          <div className="w-full overflow-x-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Parameter
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {product.name}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {product.specTable.map((row) => (
                  <tr key={row.label}>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md">{row.label}</td>
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-md tabular-nums">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Integration Add-Ons */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Integration Packages &amp; Customizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {product.accessories.map((acc) => (
              <div
                key={acc.name}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                  {acc.tag}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {acc.name}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {acc.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Videos */}
        {relatedVideos.length > 0 && (
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Live Demonstration Videos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {relatedVideos.map((v) => (
                <div
                  key={v.id}
                  className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-hidden flex flex-col hud-glow"
                >
                  {v.videoUrl ? (
                    <video
                      src={v.videoUrl}
                      poster={v.thumbnail}
                      controls
                      playsInline
                      className="w-full aspect-video bg-dark-surface-container-lowest object-cover"
                    />
                  ) : (
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      className="w-full aspect-video object-cover"
                    />
                  )}
                  <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                        {v.category}
                      </span>
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {v.title}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openVideoModal(v.title, v.youtubeId, v.videoUrl, v.thumbnail, v.flowPrompt)
                      }
                      className="px-gutter-md py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-primary dark:text-dark-secondary shrink-0"
                    >
                      Theater View →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Quote Modal */}
      {quoteOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/70 flex items-center justify-center p-gutter-lg"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
              <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Request Quote: {product.name}
              </h3>
              <button
                type="button"
                onClick={() => setQuoteOpen(false)}
                aria-label="Close quote modal"
                className="w-8 h-8 rounded border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleQuoteSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Company / Venue Name *
                </span>
                <input
                  type="text"
                  required
                  value={quoteOrg}
                  onChange={(e) => setQuoteOrg(e.target.value)}
                  placeholder="e.g. Grand Atrium Mall or Rosewood Hotel"
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Work Email *
                </span>
                <input
                  type="email"
                  required
                  value={quoteEmail}
                  onChange={(e) => setQuoteEmail(e.target.value)}
                  placeholder="events@company.com"
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Branding, Venue &amp; Timeline Notes
                </span>
                <textarea
                  rows={3}
                  value={quoteNotes}
                  onChange={(e) => setQuoteNotes(e.target.value)}
                  placeholder="Custom vinyl branding, multilingual voice config, purchase vs. rental dates..."
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                />
              </label>
              {quoteConfirmed && (
                <p className="p-gutter-md rounded bg-success-container text-on-success-container font-body text-body-sm">
                  {quoteConfirmed}
                </p>
              )}
              <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => setQuoteOpen(false)}
                  className="px-gutter-lg py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PublicLayout>
  );
};
