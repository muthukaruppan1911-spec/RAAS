import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/AdminLayout';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';
import { IMAGES } from '../../data/seedData';
import type { DomainType, PricingMode } from '../../types/nanvi';

export const ProductManagementPage: React.FC = () => {
  const { products, addProduct, updateProduct } = useNanviStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [domain, setDomain] = useState<DomainType>('Humanoid');
  const [category, setCategory] = useState('Service Companion');
  const [pricing, setPricing] = useState<PricingMode>('Quote');
  const [price, setPrice] = useState('4500');
  const [specs, setSpecs] = useState('3D LiDAR · Custom Branding');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseInt(price || '4500', 10);
    const idSlug = sku.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `sku-${Date.now()}`;
    const buyCategory =
      domain === 'Quadruped'
        ? 'quadruped'
        : domain === 'Event AI'
          ? 'event-ai'
          : 'humanoid';
    const previewImg =
      domain === 'Quadruped'
        ? IMAGES.unitreeGo2
        : domain === 'Event AI'
          ? IMAGES.jenniferPhotobooth
          : IMAGES.g1Companion;

    addProduct({
      id: idSlug,
      sku: sku.toUpperCase(),
      name,
      subtitle: `${category} Platform`,
      domain,
      buyCategory,
      category,
      brand: 'Nanvi.ai',
      pricing,
      price: pricing === 'Quote' ? 0 : numericPrice,
      priceLabel: pricing === 'Quote' ? 'Request Quote' : `$${numericPrice.toLocaleString()}`,
      rentalRateDay: 550,
      payloadKg: 10,
      badge: 'FLEET EDITION',
      stock: 'Ready in Plano & Chennai',
      inStock: true,
      rating: '4.9',
      reviews: 1,
      specsSummary: specs,
      buySpec: specs,
      description: `Commercial ${category} platform configured via Nanvi Catalog Desk.`,
      img: previewImg,
      lifestyleImg: IMAGES.flowFleet,
      isCutout: true,
      gallery: [previewImg, IMAGES.flowFleet],
      features: [specs],
      endurance: '8 hrs operation',
      maxPayload: 'Commercial Spec',
      ingress: 'Venue Ready',
      positioning: '3D LiDAR SLAM',
      fieldNoteAuthor: 'David Chen',
      fieldNoteRole: 'Robotics Integration · Plano, TX',
      fieldNoteQuote: 'Configured and verified for commercial event and venue readiness.',
      specTable: [
        { label: 'SKU Code', value: sku.toUpperCase() },
        { label: 'Capabilities', value: specs },
      ],
      accessories: [],
    });
    setModalOpen(false);
    setName('');
    setSku('');
  };

  return (
    <AdminLayout
      title="4-Robot Fleet & Catalog Management"
      badgeText="Catalog Desk · David Chen"
      badgeTone="info"
      headerActions={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary transition-transform active:scale-95"
        >
          + Add Custom SKU
        </button>
      }
    >
      {/* Fleet Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg hud-glow">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
            HUMANOID MODELS
          </span>
          <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {products.filter((p) => p.domain === 'Humanoid').length}
          </p>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
            QUADRUPED ROBOTS
          </span>
          <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {products.filter((p) => p.domain === 'Quadruped').length}
          </p>
        </div>
        <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg">
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
            EVENT AI PHOTOBOOTH
          </span>
          <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {products.filter((p) => p.domain === 'Event AI').length}
          </p>
        </div>
      </section>

      {/* Product Table */}
      <section className="w-full overflow-x-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
            <tr>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Robot Model
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                SKU
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Domain / Category
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Pricing Mode
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Availability
              </th>
              <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {products.map((p) => (
              <tr
                key={p.id}
                className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container-high/40"
              >
                <td className="px-gutter-lg py-gutter-md flex items-center gap-gutter-md">
                  <RobotImageFrame
                    src={p.img}
                    alt={p.name}
                    isCutout={p.isCutout}
                    className="w-14 h-12 rounded border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                  />
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {p.name}
                  </span>
                </td>
                <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                  {p.sku}
                </td>
                <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {p.domain} · {p.category}
                </td>
                <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary dark:text-dark-secondary tabular-nums">
                  {p.priceLabel}
                </td>
                <td className="px-gutter-lg py-gutter-md">
                  <button
                    type="button"
                    onClick={() =>
                      updateProduct(p.id, {
                        inStock: !p.inStock,
                        stock: !p.inStock ? 'Ready in Plano & Chennai' : 'Allocation Queue',
                      })
                    }
                    className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${
                      p.inStock
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-warning-container text-on-warning-container'
                    }`}
                  >
                    {p.stock}
                  </button>
                </td>
                <td className="px-gutter-lg py-gutter-md text-right font-label text-label-sm text-light-primary dark:text-dark-secondary">
                  <Link to={`/product/${p.id}`} className="hover:underline">
                    View Profile →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/75 flex items-center justify-center p-gutter-lg"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Add Robot Configuration SKU
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleAddProduct} className="flex flex-col gap-gutter-md">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Robot Configuration Name"
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
              />
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  required
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="SKU (NV-CUSTOM-01)"
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high font-mono text-mono-sm"
                />
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value as DomainType)}
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
                >
                  <option value="Humanoid">Humanoid</option>
                  <option value="Quadruped">Quadruped</option>
                  <option value="Event AI">Event AI</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Category"
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
                />
                <select
                  value={pricing}
                  onChange={(e) => setPricing(e.target.value as PricingMode)}
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
                >
                  <option value="Quote">Quote-based</option>
                  <option value="Fixed">Fixed Price</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Price USD"
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high font-mono"
                />
                <input
                  type="text"
                  value={specs}
                  onChange={(e) => setSpecs(e.target.value)}
                  placeholder="Key specs summary"
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
                />
              </div>
              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-gutter-lg py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md"
                >
                  Publish SKU
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
