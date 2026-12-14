import { FontOption, Product, SectionId, ThemeConfig, ThemePreset } from '../types/theme';

export const STORAGE_KEY = 'qubegrid_studio_pro_config';
export const FREE_SHIPPING_THRESHOLD = 150;

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Aether Studio Headphones',
    category: 'Audio',
    price: 299,
    compareAtPrice: 349,
    rating: 4.9,
    reviewCount: 412,
    badge: 'Best Seller',
    description: 'Reference-grade wireless acoustic headphones with adaptive ANC and 40-hour battery.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-2',
    title: 'Chronos Minimalist Watch',
    category: 'Wearables',
    price: 185,
    compareAtPrice: null,
    rating: 4.8,
    reviewCount: 289,
    badge: 'New',
    description: 'Sapphire crystal glass, brushed steel case, and Italian leather strap.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-3',
    title: 'Lumina Desk Lamp Pro',
    category: 'Workspace',
    price: 120,
    compareAtPrice: 145,
    rating: 4.7,
    reviewCount: 174,
    badge: 'Save 17%',
    description: 'Flicker-free studio desk lamp with smooth warm-to-daylight dimming.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-4',
    title: 'KeyCraft Mechanical 75%',
    category: 'Peripherals',
    price: 165,
    compareAtPrice: null,
    rating: 4.9,
    reviewCount: 530,
    badge: 'Limited',
    description: 'Compact mechanical keyboard with tactile switches and durable PBT keycaps.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-5',
    title: 'Nomad Leather Backpack',
    category: 'Carry',
    price: 210,
    compareAtPrice: 250,
    rating: 4.8,
    reviewCount: 318,
    badge: null,
    description: 'Everyday leather backpack with padded laptop sleeve and weather-resistant finish.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-6',
    title: 'Aero Ceramic Pour-Over',
    category: 'Lifestyle',
    price: 68,
    compareAtPrice: null,
    rating: 4.6,
    reviewCount: 96,
    badge: null,
    description: 'Hand-glazed ceramic coffee dripper designed for clean, balanced extraction.',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-7',
    title: 'Optic 35mm Prime Lens',
    category: 'Photography',
    price: 450,
    compareAtPrice: 499,
    rating: 5.0,
    reviewCount: 142,
    badge: 'Pro Pick',
    description: 'Sharp f/1.4 prime lens with fast autofocus for portraits and street shots.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-8',
    title: 'Pulse Smart Speaker',
    category: 'Smart Home',
    price: 149,
    compareAtPrice: null,
    rating: 4.7,
    reviewCount: 205,
    badge: null,
    description: '360-degree room-filling sound with rich bass and clean minimalist design.',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80',
  },
];

export const DEFAULT_CONFIG: ThemeConfig = {
  general: {
    storeName: 'KINETIC STUDIO',
    primaryColor: '#4f46e5',
    secondaryColor: '#0f172a',
    fontFamily: 'Inter',
  },
  header: {
    logoUrl: '',
    showAnnouncement: true,
    announcementText: 'Complimentary express shipping on all orders over $150 ✨',
    navItems: [
      { id: 'nav-1', label: 'New Arrivals', url: '#new' },
      { id: 'nav-2', label: 'Audio & Tech', url: '#tech' },
      { id: 'nav-3', label: 'Workspace', url: '#workspace' },
      { id: 'nav-4', label: 'Journal', url: '#journal' },
    ],
  },
  hero: {
    enabled: true,
    heading: 'Engineered for Modern Minimalists.',
    subheading:
      'Discover precision-crafted workspace essentials, studio-grade audio, and everyday carry designed to elevate your daily ritual.',
    bgImageUrl:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1600&q=85',
    buttonText: 'Explore Collection',
    buttonUrl: '#featured-products',
  },
  featuredProducts: {
    enabled: true,
    heading: 'Curated Essentials',
    maxDisplay: 4,
    selectedProductIds: ['prod-1', 'prod-2', 'prod-3', 'prod-4', 'prod-5', 'prod-6'],
  },
  footer: {
    description:
      'Thoughtfully designed objects for work, home, and travel. Crafted with sustainable materials and backed by our lifetime warranty.',
    socials: [
      { id: 'soc-1', platform: 'Instagram', url: 'https://instagram.com' },
      { id: 'soc-2', platform: 'X / Twitter', url: 'https://x.com' },
      { id: 'soc-3', platform: 'YouTube', url: 'https://youtube.com' },
    ],
    copyright: '© 2026 KINETIC STUDIO Inc. All rights reserved.',
  },
  sectionOrder: ['hero', 'featuredProducts'],
};

export const QUICK_PRESETS: ThemePreset[] = [
  { name: 'Indigo Minimal', primary: '#4f46e5', secondary: '#0f172a', font: 'Inter' },
  { name: 'Emerald Botanical', primary: '#059669', secondary: '#064e3b', font: 'Playfair Display' },
  { name: 'Crimson Editorial', primary: '#e11d48', secondary: '#18181b', font: 'Space Grotesk' },
  { name: 'Amber Warmth', primary: '#d97706', secondary: '#1c1917', font: 'Roboto' },
];

export const FONT_OPTIONS: FontOption[] = [
  { label: 'Inter (Clean Modern Sans)', value: 'Inter', css: "var(--font-inter), 'Inter', sans-serif" },
  {
    label: 'Plus Jakarta Sans (SaaS Editorial)',
    value: 'Plus Jakarta Sans',
    css: "var(--font-plus-jakarta), 'Plus Jakarta Sans', sans-serif",
  },
  { label: 'Poppins (Geometric Friendly)', value: 'Poppins', css: "var(--font-poppins), 'Poppins', sans-serif" },
  {
    label: 'Playfair Display (Luxury Serif)',
    value: 'Playfair Display',
    css: "var(--font-playfair), 'Playfair Display', serif",
  },
  {
    label: 'Space Grotesk (Studio Tech)',
    value: 'Space Grotesk',
    css: "var(--font-space-grotesk), 'Space Grotesk', sans-serif",
  },
  { label: 'Roboto (Neutral Classic)', value: 'Roboto', css: "var(--font-roboto), 'Roboto', sans-serif" },
];

export const SECTION_LABELS: Record<SectionId, { title: string; subtitle: string }> = {
  hero: { title: 'Hero Banner', subtitle: 'Full-width showcase section' },
  featuredProducts: { title: 'Featured Products', subtitle: 'Product catalog grid' },
};