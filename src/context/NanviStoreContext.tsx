import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_CART,
  INITIAL_EMPLOYEES,
  INITIAL_ENQUIRIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SITE_CONFIG,
  INITIAL_TICKETS,
  INITIAL_VIDEOS,
} from '../data/seedData';
import type {
  AuditLogEntry,
  CartItem,
  CmsVideo,
  EmployeeProfile,
  EnquiryLead,
  EnquiryStatus,
  OrderRecord,
  ProductItem,
  SiteConfig,
  SupportTicket,
  VideoStatus,
} from '../types/nanvi';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // fallback
  }
  return fallback;
}

function loadListWithoutAurora<T>(key: string, fallback: T[]): T[] {
  const items = loadJson<T[]>(key, fallback);
  return Array.isArray(items)
    ? items.filter((item) => !/aurora/i.test(JSON.stringify(item)))
    : fallback;
}

function saveJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota/sandbox errors
  }
}

function getNowTimestamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function toInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'NV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export interface VideoModalState {
  title: string;
  youtubeId: string;
  videoUrl?: string;
  poster?: string;
  flowPrompt?: string;
}

interface NanviStoreContextValue {
  videos: CmsVideo[];
  products: ProductItem[];
  cart: CartItem[];
  cartCount: number;
  enquiries: EnquiryLead[];
  orders: OrderRecord[];
  tickets: SupportTicket[];
  employees: EmployeeProfile[];
  auditLogs: AuditLogEntry[];
  siteConfig: SiteConfig;
  adminRole: string;
  adminUser: string;
  activeVideoModal: VideoModalState | null;
  openVideoModal: (
    title: string,
    youtubeId: string,
    videoUrl?: string,
    poster?: string,
    flowPrompt?: string
  ) => void;
  closeVideoModal: () => void;
  addVideo: (video: Omit<CmsVideo, 'id'>) => void;
  updateVideo: (id: string, patch: Partial<CmsVideo>) => void;
  toggleVideoPublish: (id: string) => void;
  deleteVideo: (id: string) => void;
  setVideoStatus: (id: string, status: VideoStatus) => void;
  addProduct: (product: ProductItem) => void;
  updateProduct: (id: string, patch: Partial<ProductItem>) => void;
  addToCart: (product: ProductItem, qty?: number) => void;
  updateCartQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  submitEnquiry: (lead: {
    name: string;
    company: string;
    email: string;
    product: string;
    industry: string;
  }) => string;
  updateEnquiry: (id: string, patch: Partial<{ assignee: string; status: EnquiryStatus }>) => void;
  addOrder: (title: string) => string;
  addEmployee: (emp: Omit<EmployeeProfile, 'id' | 'initials'>) => void;
  updateSiteConfig: (patch: Partial<SiteConfig>, logAction?: string) => void;
  setAdminSession: (role: string, email?: string) => void;
}

const NanviStoreContext = createContext<NanviStoreContextValue | null>(null);

export const NanviStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [videos, setVideos] = useState<CmsVideo[]>(() =>
    loadListWithoutAurora('nanvi_v6_cms_videos', INITIAL_VIDEOS)
  );
  const [products, setProducts] = useState<ProductItem[]>(() =>
    loadListWithoutAurora('nanvi_v6_cms_products', INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadListWithoutAurora('nanvi_v6_enquiry_cart', INITIAL_CART)
  );
  const [enquiries, setEnquiries] = useState<EnquiryLead[]>(() =>
    loadListWithoutAurora('nanvi_v6_crm_enquiries', INITIAL_ENQUIRIES)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadListWithoutAurora('nanvi_v6_orders', INITIAL_ORDERS)
  );
  const [tickets] = useState<SupportTicket[]>(() =>
    loadListWithoutAurora('nanvi_v6_tickets', INITIAL_TICKETS)
  );
  const [employees, setEmployees] = useState<EmployeeProfile[]>(() =>
    loadJson('nanvi_v6_employees', INITIAL_EMPLOYEES)
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() =>
    loadListWithoutAurora('nanvi_v6_audit_logs', INITIAL_AUDIT_LOGS)
  );
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() =>
    loadJson('nanvi_v6_site_config', INITIAL_SITE_CONFIG)
  );
  const [adminRole, setAdminRole] = useState<string>(() => {
    try {
      return localStorage.getItem('nanvi_v6_admin_role') || 'Super Admin';
    } catch {
      return 'Super Admin';
    }
  });
  const [adminUser, setAdminUser] = useState<string>('David Chen');
  const [activeVideoModal, setActiveVideoModal] = useState<VideoModalState | null>(null);

  useEffect(() => saveJson('nanvi_v6_cms_videos', videos), [videos]);
  useEffect(() => saveJson('nanvi_v6_cms_products', products), [products]);
  useEffect(() => saveJson('nanvi_v6_enquiry_cart', cart), [cart]);
  useEffect(() => saveJson('nanvi_v6_crm_enquiries', enquiries), [enquiries]);
  useEffect(() => saveJson('nanvi_v6_orders', orders), [orders]);
  useEffect(() => saveJson('nanvi_v6_tickets', tickets), [tickets]);
  useEffect(() => saveJson('nanvi_v6_employees', employees), [employees]);
  useEffect(() => saveJson('nanvi_v6_audit_logs', auditLogs), [auditLogs]);
  useEffect(() => saveJson('nanvi_v6_site_config', siteConfig), [siteConfig]);

  const appendLog = (action: string, target: string, actor = adminUser) => {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        initials: toInitials(actor),
        actor,
        action,
        target,
        timestamp: getNowTimestamp(),
        isPrimary: true,
      },
      ...prev,
    ]);
  };

  const openVideoModal = (
    title: string,
    youtubeId: string,
    videoUrl?: string,
    poster?: string,
    flowPrompt?: string
  ) => setActiveVideoModal({ title, youtubeId, videoUrl, poster, flowPrompt });

  const closeVideoModal = () => setActiveVideoModal(null);

  const addVideo = (video: Omit<CmsVideo, 'id'>) => {
    const newVid: CmsVideo = { ...video, id: `vid-${Date.now()}` };
    setVideos((prev) => [newVid, ...prev]);
    appendLog(`${video.status === 'Published' ? 'Published' : 'Saved'} Video`, video.title);
  };

  const updateVideo = (id: string, patch: Partial<CmsVideo>) => {
    setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, ...patch } : v)));
    if (patch.title) appendLog('Updated Video', patch.title);
  };

  const setVideoStatus = (id: string, status: VideoStatus) => {
    const target = videos.find((v) => v.id === id);
    setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
    if (target) appendLog(`Set Video ${status}`, target.title);
  };

  const toggleVideoPublish = (id: string) => {
    const target = videos.find((v) => v.id === id);
    if (!target) return;
    const next: VideoStatus = target.status === 'Published' ? 'Draft' : 'Published';
    setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, status: next } : v)));
    appendLog(next === 'Published' ? 'Published Video' : 'Unpublished Video', target.title);
  };

  const deleteVideo = (id: string) => {
    const target = videos.find((v) => v.id === id);
    setVideos((prev) => prev.filter((v) => v.id !== id));
    if (target) appendLog('Deleted Video', target.title);
  };

  const addProduct = (product: ProductItem) => {
    setProducts((prev) => [product, ...prev]);
    appendLog('Added Product', `${product.name} (${product.sku})`);
  };

  const updateProduct = (id: string, patch: Partial<ProductItem>) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    if (target) appendLog('Updated Product', target.name);
  };

  const addToCart = (product: ProductItem, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          sku: product.sku,
          name: product.name,
          price: product.price,
          priceLabel: product.priceLabel,
          pricing: product.pricing,
          qty,
          img: product.img,
        },
      ];
    });
  };

  const updateCartQty = (id: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setCart([]);

  const submitEnquiry = (lead: {
    name: string;
    company: string;
    email: string;
    product: string;
    industry: string;
  }) => {
    const refCode = `ENQ-2026-${Math.floor(800 + Math.random() * 199)}`;
    const newLead: EnquiryLead = {
      id: `enq-${Date.now()}`,
      initials: toInitials(lead.name),
      name: lead.name,
      company: lead.company || 'Enterprise Client',
      email: lead.email,
      product: lead.product,
      industry: lead.industry || 'Events & Hospitality',
      assignee: 'Karthik Subramanian',
      status: 'New',
      createdAt: getNowTimestamp(),
    };
    setEnquiries((prev) => [newLead, ...prev]);
    return refCode;
  };

  const updateEnquiry = (
    id: string,
    patch: Partial<{ assignee: string; status: EnquiryStatus }>
  ) => {
    const target = enquiries.find((e) => e.id === id);
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
    if (target) {
      appendLog(
        patch.status ? `Lead -> ${patch.status}` : 'Reassigned Lead',
        `${target.name} (${target.company})`
      );
    }
  };

  const addOrder = (title: string) => {
    const orderId = `NV-ORD-${Math.floor(5100 + Math.random() * 899)}`;
    const newOrder: OrderRecord = {
      id: orderId,
      qaBy: 'Integration by David Chen',
      title,
      statusLabel: 'Staging & Calibration Queued · Plano, TX Hub',
      steps: [
        { label: '1. Order & Venue Spec Confirmed', done: true },
        { label: '2. Calibration & QA Queued', done: false },
        { label: '3. Dispatch from Plano / Chennai', done: false },
        { label: '4. Est. Delivery: 3–5 Days', done: false },
      ],
    };
    setOrders((prev) => [newOrder, ...prev]);
    return orderId;
  };

  const addEmployee = (emp: Omit<EmployeeProfile, 'id' | 'initials'>) => {
    const created: EmployeeProfile = {
      ...emp,
      id: `NV-EMP-${Math.floor(120 + Math.random() * 800)}`,
      initials: toInitials(emp.name),
    };
    setEmployees((prev) => [...prev, created]);
    appendLog('Provisioned Staff Account', `${created.name} (${created.role})`);
  };

  const updateSiteConfig = (patch: Partial<SiteConfig>, logAction?: string) => {
    setSiteConfig((prev) => ({ ...prev, ...patch }));
    if (logAction) appendLog(logAction, 'Public Site & Navigation');
  };

  const setAdminSession = (role: string, email?: string) => {
    setAdminRole(role);
    if (email && email.includes('david')) setAdminUser('David Chen');
    else if (email && email.includes('rohan')) setAdminUser('Rohan Verma');
    else if (email && email.includes('karthik')) setAdminUser('Karthik Subramanian');
    else setAdminUser('Priya Nair');
    try {
      localStorage.setItem('nanvi_v6_admin_role', role);
    } catch {
      // ignore
    }
    appendLog('Admin Sign In', `Role: ${role}`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <NanviStoreContext.Provider
      value={{
        videos,
        products,
        cart,
        cartCount,
        enquiries,
        orders,
        tickets,
        employees,
        auditLogs,
        siteConfig,
        adminRole,
        adminUser,
        activeVideoModal,
        openVideoModal,
        closeVideoModal,
        addVideo,
        updateVideo,
        toggleVideoPublish,
        deleteVideo,
        setVideoStatus,
        addProduct,
        updateProduct,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        submitEnquiry,
        updateEnquiry,
        addOrder,
        addEmployee,
        updateSiteConfig,
        setAdminSession,
      }}
    >
      {children}
    </NanviStoreContext.Provider>
  );
};

export function useNanviStore(): NanviStoreContextValue {
  const ctx = useContext(NanviStoreContext);
  if (!ctx) throw new Error('useNanviStore must be used inside NanviStoreProvider');
  return ctx;
}
