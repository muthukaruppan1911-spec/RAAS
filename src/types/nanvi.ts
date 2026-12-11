export type ThemeMode = 'dark' | 'light';

export type VideoStatus = 'Published' | 'Approved' | 'Review' | 'Draft';

export interface CmsVideo {
  id: string;
  title: string;
  category: string;
  product: string;
  uploadedBy: string;
  youtubeUrl: string;
  youtubeId: string;
  videoUrl?: string;
  flowPrompt?: string;
  thumbnail: string;
  status: VideoStatus;
  featured: boolean;
  locations: string[];
  duration?: string;
  coordinator?: string;
  description?: string;
}

export type DomainType = 'Humanoid' | 'Quadruped' | 'Event AI';
export type PricingMode = 'Quote' | 'Fixed';

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductAccessory {
  tag: string;
  name: string;
  description: string;
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  domain: DomainType;
  buyCategory: 'humanoid' | 'quadruped' | 'event-ai';
  category: string;
  brand: 'Nanvi.ai' | 'Unitree';
  pricing: PricingMode;
  price: number;
  priceLabel: string;
  rentalRateDay: number;
  payloadKg: number;
  badge: string;
  stock: string;
  inStock: boolean;
  rating: string;
  reviews: number;
  specsSummary: string;
  buySpec: string;
  description: string;
  img: string;
  lifestyleImg: string;
  isCutout?: boolean;
  gallery: string[];
  features: string[];
  endurance: string;
  maxPayload: string;
  ingress: string;
  positioning: string;
  fieldNoteAuthor: string;
  fieldNoteRole: string;
  fieldNoteQuote: string;
  specTable: ProductSpecRow[];
  accessories: ProductAccessory[];
}

export interface CartItem {
  id: string;
  sku: string;
  name: string;
  price: number;
  priceLabel: string;
  pricing: PricingMode;
  qty: number;
  img: string;
}

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Quotation Sent'
  | 'Negotiation'
  | 'Converted';

export interface EnquiryLead {
  id: string;
  initials: string;
  name: string;
  company: string;
  email: string;
  product: string;
  industry: string;
  assignee: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  qaBy: string;
  title: string;
  statusLabel: string;
  steps: { label: string; done: boolean }[];
}

export interface SupportTicket {
  id: string;
  title: string;
  assignee: string;
  updatedAgo: string;
  status: 'Resolved' | 'In Progress' | 'Open';
}

export interface AuditLogEntry {
  id: string;
  initials: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  isPrimary?: boolean;
}

export interface EmployeeProfile {
  id: string;
  initials: string;
  name: string;
  email: string;
  departmentTitle: string;
  role: 'Super Admin' | 'HR Manager' | 'Content Manager' | 'Editor';
  status: 'Active' | 'Invited';
}

export interface SiteConfig {
  brandName: string;
  legalEntity: string;
  websiteUrl: string;
  tagline: string;
  supportEmail: string;
  whatsappNumber: string;
  usaOffice: string;
  indiaOffice: string;
  heroHeadline: string;
  heroDescription: string;
  statDeployed: string;
  statCustomers: string;
  megaMenus: {
    robots: boolean;
    industries: boolean;
    services: boolean;
  };
}
