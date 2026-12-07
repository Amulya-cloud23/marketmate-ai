export type Language = "en" | "hi" | "kn";

export type PageId =
  | "profile"
  | "product"
  | "ai-content"
  | "campaigns"
  | "customers"
  | "analytics"
  | "tips"
  | "business";

export type BusinessType = "Shop" | "Cafe" | "Restaurant" | "Home Business";

export interface BusinessProfile {
  businessName: string;
  ownerName: string;
  businessType: BusinessType;
  city: string;
  phone: string;
  whatsapp: string;
  isSaved: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  price: string;
  category: BusinessType;
  description: string;
  updatedAt: string;
}

export type CaptionTone = "Funny" | "Festival" | "Professional";

export interface GeneratedCaptions {
  instagram: string;
  whatsapp: string;
  facebook: string;
  bestTime: string;
  bestTimeReason: string;
  tone: CaptionTone;
  productName: string;
  source: "gemini" | "smart-template";
  generatedAt: string;
}

export interface CampaignItem {
  id: string;
  type: "festival" | "new-customer" | "weekend";
  title: string;
  audienceLabel: string;
  budget: number;
  duration: string;
  posterHeadline: string;
  posterText: string;
  steps: string[];
  imageUrl: string;
  isActive: boolean;
  startedAt?: string;
}

export type CustomerGroupName =
  | "College Students"
  | "Working People"
  | "Family Customers";

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  group: CustomerGroupName;
  addedAt: string;
}

export interface DayBarStat {
  day: string;
  views: number;
  sales: number;
}

export interface AnalyticsState {
  totalViews: number;
  newCustomers: number;
  totalSales: number;
  growthPercent: number;
  bestCampaignTitle: string;
  weeklyBars: DayBarStat[];
}
