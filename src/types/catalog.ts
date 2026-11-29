export type ServiceCategory =
  | 'all'
  | 'ai'
  | 'web'
  | 'infrastructure'
  | 'hardware'
  | 'apps';

export type IndustryFilter =
  | 'all'
  | 'Retail & Ecommerce'
  | 'Logistics'
  | 'Education'
  | 'Hospitality'
  | 'Healthcare & Clinics'
  | 'Enterprise Office';

export type SortOrder = 'recommended' | 'fastest' | 'alphabetical';

export type ServiceIconKey =
  | 'bot'
  | 'file-scan'
  | 'database-zap'
  | 'trending-up'
  | 'phone-call'
  | 'eye'
  | 'sparkles'
  | 'workflow'
  | 'globe'
  | 'shopping-bag'
  | 'app-window'
  | 'server'
  | 'network'
  | 'wrench'
  | 'laptop'
  | 'shield-check'
  | 'fingerprint'
  | 'truck'
  | 'graduation-cap'
  | 'bed-double'
  | 'receipt'
  | 'utensils'
  | 'briefcase';

export interface CatalogServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortSummary: string;
  fullDescription: string;
  deliverables: string[];
  outcomeSummary: string;
  deliveryWindow: string;
  deliveryDaysEstimate: number;
  deployment: string;
  industries: Exclude<IndustryFilter, 'all'>[];
  icon: ServiceIconKey;
  featured?: boolean;
  isNewAiOffering?: boolean;
}

export interface HostingPlan {
  id: string;
  name: string;
  audience: string;
  priceLabel: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: 'AI & Automation' | 'Web & Software' | 'Domains & Hosting' | 'IT & Hardware';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  location: string;
  serviceUsed: string;
  outcomeMetric: string;
  outcomeContext: string;
}

