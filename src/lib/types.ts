export type HourSlot = { start: string; end: string };

export type WeekHours = Record<"1" | "2" | "3" | "4" | "5" | "6" | "7", HourSlot[]>;

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};

export type WhyItem = {
  title: string;
  text: string;
};

export type SiteSettings = {
  legalName: string;
  shortName: string;
  legalAddress: string;
  vat: string;
  vatEu: string;
  taxCode: string;
  cciaa: string;
  rea: string;
  ruiSection: string;
  ruiNumber: string;
  ruiDate: string;
  ruiUrl: string;
  preventivassUrl: string;
  responsibleName: string;
  responsibleRole: string;
  responsibleSection: string;
  responsibleRui: string;
  responsibleRuiDate: string;
  partnerName: string;
  partnerRole: string;
  pec: string;
  email: string;
  website: string;
  companies: string[];
  homeEyebrow: string;
  homeTitle: string;
  homeLead: string;
  aboutTitle: string;
  aboutLead: string;
  aboutStory: string;
  aboutTerritory: string;
  team: TeamMember[];
  why: WhyItem[];
  claimsAddress: string;
  analyticsId: string;
};

export type Service = {
  id: number;
  slug: string;
  title: string;
  audience: string;
  summary: string;
  body: string;
  sort_order: number;
  published: boolean;
};

export type Office = {
  id: number;
  slug: string;
  name: string;
  address: string;
  city: string;
  cap: string;
  province: string;
  phone: string;
  whatsapp: string;
  hours: WeekHours;
  maps_query: string;
  sort_order: number;
};

export type Closure = {
  id: number;
  office_slug: string | null;
  start_date: string;
  end_date: string;
  reason: string;
};

export type Notice = {
  id: number;
  message: string;
  active: boolean;
  starts_on: string | null;
  ends_on: string | null;
};

export type NewsItem = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  published_on: string;
  published: boolean;
};

export type TransparencyDoc = {
  id: number;
  slug: string;
  title: string;
  description: string;
  filename: string | null;
  mime: string | null;
  updated_at: string;
  has_file: boolean;
};

export type ContactRequest = {
  id: number;
  created_at: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  office: string;
  service: string;
  message: string;
  privacy_accepted: boolean;
  status: string;
  notes: string;
};

export type SiteData = {
  settings: SiteSettings;
  services: Service[];
  offices: Office[];
  closures: Closure[];
  notices: Notice[];
  news: NewsItem[];
  docs: TransparencyDoc[];
};
