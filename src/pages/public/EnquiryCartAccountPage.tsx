import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { RobotImageFrame } from '../../components/RobotImageFrame';
import { useNanviStore } from '../../context/NanviStoreContext';

type AccountTab = 'cart' | 'orders' | 'tickets';

export const EnquiryCartAccountPage: React.FC = () => {
  const {
    cart,
    cartCount,
    orders,
    tickets,
    updateCartQty,
    removeFromCart,
    clearCart,
    submitEnquiry,
    addOrder,
  } = useNanviStore();

  const [activeTab, setActiveTab] = useState<AccountTab>('cart');
  const [name, setName] = useState('Marcus Lopez');
  const [company, setCompany] = useState('Legacy West Galleria');
  const [email, setEmail] = useState('m.lopez@legacywest.com');
  const [notes, setNotes] = useState('');
  const [confirmRef, setConfirmRef] = useState<string | null>(null);

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const summary =
      cart.length > 0
        ? cart.map((i) => `${i.name} (x${i.qty})`).join(', ')
        : 'Custom Robotics Fleet Enquiry';
    const ref = submitEnquiry({
      name,
      company,
      email,
      product: summary,
      industry: 'Hospitality, Retail & Events',
    });
    if (cart.length > 0) {
      addOrder(summary);
      clearCart();
    }
    setConfirmRef(ref);
  };

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto w-full px-page-margin py-section-md flex flex-col gap-gutter-xl">
        {/* Section Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setActiveTab('cart')}
              className={`px-gutter-lg py-gutter-sm rounded font-label text-label-md transition-transform active:scale-95 ${
                activeTab === 'cart'
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              Enquiry Cart ({cartCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`px-gutter-lg py-gutter-sm rounded font-label text-label-md transition-transform active:scale-95 ${
                activeTab === 'orders'
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              My Orders &amp; Tracking ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tickets')}
              className={`px-gutter-lg py-gutter-sm rounded font-label text-label-md transition-transform active:scale-95 ${
                activeTab === 'tickets'
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              Support Tickets ({tickets.length})
            </button>
          </div>
          <span className="font-label text-label-md text-light-primary dark:text-dark-secondary">
            Nanvi Client Portal · Plano, TX &amp; Chennai
          </span>
        </div>

        {/* Panel 1: Enquiry Cart & Quote Submission */}
        {activeTab === 'cart' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Enquiry &amp; Quotation Cart
                </h1>
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-info-container text-on-info-container font-mono text-mono-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-light-primary animate-pulse" />
                  {cartCount} Robots Selected
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col items-start gap-gutter-md">
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Your enquiry cart is empty. Browse our 4-robot lineup to select models for purchase or event rental.
                  </p>
                  <Link
                    to="/catalogue"
                    className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md"
                  >
                    Browse Robot Catalogue →
                  </Link>
                </div>
              ) : (
                <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="group p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container-high/40 transition-colors"
                    >
                      <div className="flex items-center gap-gutter-md">
                        <RobotImageFrame
                          src={item.img}
                          alt={item.name}
                          className="w-20 h-16 rounded border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                        />
                        <div>
                          <Link
                            to={`/product/${item.id}`}
                            className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-secondary"
                          >
                            {item.name}
                          </Link>
                          <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            SKU: {item.sku} · {item.priceLabel}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                          className="w-7 h-7 rounded border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm"
                        >
                          -
                        </button>
                        <span className="font-mono text-mono-md text-light-primary dark:text-dark-secondary tabular-nums">
                          Qty: {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                          className="w-7 h-7 rounded border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-2 text-light-error dark:text-dark-error font-label text-label-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md flex items-center justify-center shrink-0">
                    KS
                  </span>
                  <div>
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Account Coordinator: Karthik Subramanian
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Plano, TX &amp; Chennai Integration Desk · Reply within 4 hrs
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                  hello@nanvitech.com
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md hud-glow">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Submit Formal Quote Request
                </h2>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                  SLA &lt; 4 HRS
                </span>
              </div>
              <form onSubmit={handleSubmitQuote} className="flex flex-col gap-gutter-md">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                />
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Venue Name *"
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
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Venue address, branding wrap needs, or event schedule..."
                  className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface"
                />
                <button
                  type="submit"
                  className="w-full py-gutter-md rounded bg-light-primary-container text-light-on-primary-container font-label text-label-lg transition-transform active:scale-95"
                >
                  Confirm &amp; Submit Enquiry
                </button>
                {confirmRef && (
                  <p className="p-gutter-md rounded bg-success-container text-on-success-container font-body text-body-sm">
                    Enquiry #{confirmRef} confirmed! Our Nanvi integration team is preparing your tailored proposal.
                  </p>
                )}
              </form>
            </div>
          </section>
        )}

        {/* Panel 2: Orders & Tracking */}
        {activeTab === 'orders' && (
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              My Orders &amp; Integration Tracking
            </h2>
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <div>
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                      ORDER #{ord.id} · {ord.qaBy}
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {ord.title}
                    </h3>
                  </div>
                  <span className="px-gutter-md py-gutter-xs rounded-full bg-info-container text-on-info-container font-label text-label-sm">
                    {ord.statusLabel}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {ord.steps.map((st) => (
                    <div
                      key={st.label}
                      className={
                        st.done ? 'text-light-primary dark:text-dark-secondary' : undefined
                      }
                    >
                      {st.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Panel 3: Support Tickets */}
        {activeTab === 'tickets' && (
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Integration Support Tickets
            </h2>
            {tickets.map((tkt) => (
              <div
                key={tkt.id}
                className="card-lift bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md"
              >
                <div>
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-secondary">
                    TICKET #{tkt.id}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {tkt.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {tkt.assignee} · {tkt.updatedAgo}
                  </p>
                </div>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                  {tkt.status}
                </span>
              </div>
            ))}
          </section>
        )}
      </div>
    </PublicLayout>
  );
};
