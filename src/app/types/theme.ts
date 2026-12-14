export type SectionId = 'hero' | 'featuredProducts';
export type EditorTabId = 'general' | 'header' | 'hero' | 'products' | 'footer';
export type PreviewMode = 'desktop' | 'mobile';
export type FontName =
  | 'Inter'
  | 'Plus Jakarta Sans'
  | 'Poppins'
  | 'Playfair Display'
  | 'Space Grotesk'
  | 'Roboto';

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  compareAtPrice: number | null;
  rating: number;
  reviewCount: number;
  badge: string | null;
  description: string;
  image: string;
}

export interface NavItem {
  id: string;
  label: string;
  url: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface ThemeConfig {
  general: {
    storeName: string;
    primaryColor: string;
    secondaryColor: string;
    fontFamily: FontName;
  };
  header: {
    logoUrl: string;
    showAnnouncement: boolean;
    announcementText: string;
    navItems: NavItem[];
  };
  hero: {
    enabled: boolean;
    heading: string;
    subheading: string;
    bgImageUrl: string;
    buttonText: string;
    buttonUrl: string;
  };
  featuredProducts: {
    enabled: boolean;
    heading: string;
    maxDisplay: number;
    selectedProductIds: string[];
  };
  footer: {
    description: string;
    socials: SocialLink[];
    copyright: string;
  };
  sectionOrder: SectionId[];
}

export interface ThemePreset {
  name: string;
  primary: string;
  secondary: string;
  font: FontName;
}

export interface FontOption {
  label: string;
  value: FontName;
  css: string;
}

export interface CartItem {
  productId: string;
  qty: number;
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'color' | 'select';
  placeholder?: string;
  rows?: number;
  options?: { label: string; value: string }[];
}