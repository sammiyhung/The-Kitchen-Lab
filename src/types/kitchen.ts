export type ShoppingPathId = 'everyday' | 'snacks' | 'catering';

export type AvailabilityStatus = 'Available' | 'Pre-Order' | 'Seasonal' | 'On Request';

export type PriceMode = 'sample' | 'confirmed' | 'quote';

export interface DishCategory {
  id: string;
  name: string;
  path: ShoppingPathId;
  description: string;
  published: boolean;
  configurableNote?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: string;
  subcategory: string;
  path: ShoppingPathId;
  description: string;
  image?: string;
  specimenType: 'soup' | 'rice' | 'swallow' | 'protein' | 'cake' | 'pastry' | 'chops' | 'shawarma' | 'grill' | 'yoghurt' | 'parfait' | 'tray' | 'catering';
  samplePriceNaira?: number;
  priceRangeLabel?: string;
  priceMode: PriceMode;
  portionSize: string;
  variations: string[];
  addOns: string[];
  availability: AvailabilityStatus;
  leadTime?: string;
  featuredSignature?: boolean;
  published: boolean;
}

export interface SignatureCombination {
  id: string;
  title: string;
  soupOrMain: string;
  accompaniment: string;
  description: string;
  image?: string;
  servingNote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface OrderBagItem {
  key: string;
  itemId: string;
  name: string;
  categoryName: string;
  quantity: number;
  selectedVariation?: string;
  selectedAddOns: string[];
  unitPriceNaira?: number;
  priceMode: PriceMode;
  portionSize: string;
}

export interface BusinessContactProfile {
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  openingHours: string;
  instagram: string;
  tiktok: string;
  facebook: string;
}
