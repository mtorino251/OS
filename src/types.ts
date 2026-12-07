export type RoomSlug =
  | 'all'
  | 'living-room'
  | 'dining-room'
  | 'bedroom'
  | 'hallway'
  | 'home-office';

export type RangeSlug =
  | 'all'
  | 'opus-oak'
  | 'french-oak'
  | 'z-oak'
  | 'deluxe-oak'
  | 'trend-oak'
  | 'harbour-reclaimed'
  | 'aria-painted'
  | 'sutton-oak';

export type AssemblyType = 'fully-assembled' | 'minimal-assembly' | 'assembly-required';

export type UnitSystem = 'cm' | 'in';

export interface ProductVariant {
  id: string;
  label: string;
  sublabel?: string;
  price: number;
  rrp: number;
  sku: string;
  dimensionsCm?: {
    h: number;
    w: number;
    d: number;
    extendedW?: number;
  };
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  room: Exclude<RoomSlug, 'all'>;
  category: string;
  range: Exclude<RangeSlug, 'all'>;
  rangeName: string;
  price: number;
  rrp: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  leadTimeDays: [number, number];
  leadTimeLabel: string;
  isSolidTimber: boolean;
  materialLabel: string;
  finishLabel: string;
  assembly: AssemblyType;
  assemblyLabel: string;
  returnDays: 100 | 30;
  dimensionsCm: {
    h: number;
    w: number;
    d: number;
    extendedW?: number;
    extraNote?: string;
  };
  image: string;
  imagePosition?: string;
  secondaryImage?: string;
  shortDesc: string;
  description: string;
  highlights: string[];
  featured?: boolean;
  bestSeller?: boolean;
  variantGroupLabel?: string;
  variants?: ProductVariant[];
  reviews: ProductReview[];
}

export interface RoomInfo {
  slug: Exclude<RoomSlug, 'all'>;
  name: string;
  tagline: string;
  startingFrom: number;
  image: string;
  imagePosition?: string;
  subcategories: string[];
}

export interface CollectionInfo {
  slug: Exclude<RangeSlug, 'all'>;
  name: string;
  subtitle: string;
  description: string;
  timber: string;
  finish: string;
  handles: string;
  swatchHex: string;
  swatchSecondaryHex?: string;
  image: string;
  imagePosition?: string;
  styleTag: string;
  solidBadge: string;
}

export interface TimberSwatch {
  id: string;
  name: string;
  rangeSlug: Exclude<RangeSlug, 'all'>;
  rangeName: string;
  tone: string;
  sheen: string;
  origin: string;
  careNote: string;
  gradient: string;
  grainTone: string;
  accentHex?: string;
}

export interface DeliveryTier {
  id: 'standard' | 'two-man' | 'white-glove';
  name: string;
  price: number;
  summary: string;
  detail: string;
  badge?: string;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  sku: string;
  name: string;
  variantLabel?: string;
  rangeName: string;
  price: number;
  rrp: number;
  image: string;
  imagePosition?: string;
  quantity: number;
  leadTimeLabel: string;
  dimensionsLabel: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  productId: string;
  productName: string;
}

export type InfoModalTopic =
  | null
  | { type: 'contact'; sku?: string; productName?: string }
  | { type: 'care' }
  | { type: 'delivery' }
  | { type: 'returns' }
  | { type: 'why-online' };
