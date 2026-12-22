/** Shared types. Data files in src/data must conform to these shapes. */

export type IconKey =
  | 'users'
  | 'building'
  | 'home'
  | 'award'
  | 'target'
  | 'eye'
  | 'flag'
  | 'handshake'
  | 'shield'
  | 'file'
  | 'landmark'
  | 'wallet'
  | 'receipt'
  | 'calendar'
  | 'map-pin'
  | 'phone'
  | 'mail'
  | 'clock'
  | 'sparkles'
  | 'trees'
  | 'bed'
  | 'ruler'
  | 'badge-check'
  | 'credit-card'
  | 'heart'
  | 'scale'
  | 'message'
  | 'check'
  | 'clipboard'
  | 'key';

export type ProjectStatus = 'registration-open' | 'under-construction' | 'completed' | 'upcoming';

export type ProjectType = 'apartments' | 'villas' | 'mixed';

export interface UnitType {
  id: string;
  name: string;
  /** Area in square meters */
  area: number;
  bedrooms: number;
  total: number;
  available: number;
  /** Demo starting price (optional). Currency comes from siteConfig.currency */
  startingPrice?: number;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  city: string;
  district: string;
  address: string;
  type: ProjectType;
  status: ProjectStatus;
  summary: string;
  description: string[];
  image: string;
  gallery: string[];
  /** 0 - 100 */
  progress: number;
  totalUnits: number;
  availableUnits: number;
  delivery: string;
  features: string[];
  unitTypes: UnitType[];
  featured: boolean;
}

export type NewsCategory = 'announcement' | 'project' | 'event' | 'guide';

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  /** ISO date, e.g. 2026-11-15 */
  date: string;
  category: NewsCategory;
  image: string;
}

export interface Step {
  title: string;
  description: string;
  icon?: IconKey;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface InstallmentPlan {
  id: string;
  name: string;
  durationMonths: number;
  downPaymentPercent: number;
  description: string;
}

export interface FeeItem {
  id: string;
  title: string;
  amount?: number;
  valueText?: string;
  period?: string;
  description: string;
}

export interface SubmitResult {
  ok: boolean;
  /** False in demo mode: nothing was stored or sent anywhere. */
  persisted: boolean;
}

export type MembershipFormValues = {
  fullName: string;
  nationalId: string;
  phone: string;
  email: string;
  city: string;
  familySize: string;
  housingType: string;
  notes: string;
  agree: boolean;
};

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};
