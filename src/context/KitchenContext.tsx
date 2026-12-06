import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_CONTACT_PROFILE,
  INITIAL_MENU_ITEMS,
} from '../data/kitchenCatalogue';
import {
  BusinessContactProfile,
  DishCategory,
  MenuItem,
  OrderBagItem,
} from '../types/kitchen';

const STORAGE_KEYS = {
  categories: 'tkl_categories_v1',
  items: 'tkl_menu_items_v1',
  contact: 'tkl_contact_profile_v1',
  bag: 'tkl_order_bag_v1',
};

interface KitchenContextValue {
  categories: DishCategory[];
  menuItems: MenuItem[];
  contactProfile: BusinessContactProfile;
  orderBag: OrderBagItem[];
  isBagOpen: boolean;
  isAdminOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  setIsAdminOpen: (open: boolean) => void;
  addToBag: (payload: Omit<OrderBagItem, 'key'>) => void;
  updateBagQty: (key: string, delta: number) => void;
  removeFromBag: (key: string) => void;
  clearBag: () => void;
  toggleCategoryPublished: (categoryId: string) => void;
  addCategory: (cat: Omit<DishCategory, 'id'>) => void;
  removeCategory: (categoryId: string) => void;
  toggleItemPublished: (itemId: string) => void;
  upsertMenuItem: (item: MenuItem) => void;
  removeMenuItem: (itemId: string) => void;
  updateContactProfile: (profile: BusinessContactProfile) => void;
  resetCatalogueToDefault: () => void;
  formatPriceDisplay: (item: MenuItem) => string;
  buildOrderSummaryText: (extras?: {
    customerName?: string;
    phone?: string;
    email?: string;
    preferredDate?: string;
    fulfillment?: string;
    instructions?: string;
  }) => string;
}

const KitchenContext = createContext<KitchenContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function KitchenProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<DishCategory[]>(() =>
    readStorage(STORAGE_KEYS.categories, INITIAL_CATEGORIES)
  );
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() =>
    readStorage(STORAGE_KEYS.items, INITIAL_MENU_ITEMS)
  );
  const [contactProfile, setContactProfile] = useState<BusinessContactProfile>(() =>
    readStorage(STORAGE_KEYS.contact, INITIAL_CONTACT_PROFILE)
  );
  const [orderBag, setOrderBag] = useState<OrderBagItem[]>(() =>
    readStorage(STORAGE_KEYS.bag, [])
  );
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
    } catch {
      // Ignore storage quota errors
    }
  }, [categories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(menuItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [menuItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(contactProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, [contactProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(orderBag));
    } catch {
      // Ignore storage quota errors
    }
  }, [orderBag]);

  const addToBag = (payload: Omit<OrderBagItem, 'key'>) => {
    const addOnSig = [...payload.selectedAddOns].sort().join('|');
    const key = `${payload.itemId}::${payload.selectedVariation || 'std'}::${addOnSig}`;
    setOrderBag((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + payload.quantity }
            : entry
        );
      }
      return [...prev, { ...payload, key }];
    });
    setIsBagOpen(true);
  };

  const updateBagQty = (key: string, delta: number) => {
    setOrderBag((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeFromBag = (key: string) => {
    setOrderBag((prev) => prev.filter((entry) => entry.key !== key));
  };

  const clearBag = () => setOrderBag([]);

  const toggleCategoryPublished = (categoryId: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === categoryId ? { ...c, published: !c.published } : c))
    );
  };

  const addCategory = (cat: Omit<DishCategory, 'id'>) => {
    const id = `${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;
    setCategories((prev) => [...prev, { ...cat, id }]);
  };

  const removeCategory = (categoryId: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    setMenuItems((prev) => prev.filter((item) => item.categoryId !== categoryId));
  };

  const toggleItemPublished = (itemId: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, published: !item.published } : item
      )
    );
  };

  const upsertMenuItem = (item: MenuItem) => {
    setMenuItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) => (i.id === item.id ? item : i));
      }
      return [item, ...prev];
    });
  };

  const removeMenuItem = (itemId: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateContactProfile = (profile: BusinessContactProfile) => {
    setContactProfile(profile);
  };

  const resetCatalogueToDefault = () => {
    setCategories(INITIAL_CATEGORIES);
    setMenuItems(INITIAL_MENU_ITEMS);
    setContactProfile(INITIAL_CONTACT_PROFILE);
  };

  const formatPriceDisplay = (item: MenuItem) => {
    if (item.priceMode === 'quote') {
      return item.priceRangeLabel || 'Quote on Enquiry';
    }
    if (item.priceRangeLabel && item.priceMode === 'sample') {
      return item.priceRangeLabel;
    }
    if (typeof item.samplePriceNaira === 'number' && item.samplePriceNaira > 0) {
      const formatted = `₦${item.samplePriceNaira.toLocaleString('en-NG')}`;
      return item.priceMode === 'sample' ? `${formatted} (Sample)` : formatted;
    }
    return 'Price on Enquiry';
  };

  const buildOrderSummaryText = (extras?: {
    customerName?: string;
    phone?: string;
    email?: string;
    preferredDate?: string;
    fulfillment?: string;
    instructions?: string;
  }) => {
    const lines: string[] = ['THE KITCHEN LAB — Order & Culinary Enquiry', ''];
    if (extras?.customerName) lines.push(`Name: ${extras.customerName}`);
    if (extras?.phone) lines.push(`Phone: ${extras.phone}`);
    if (extras?.email) lines.push(`Email: ${extras.email}`);
    if (extras?.preferredDate) lines.push(`Preferred Date: ${extras.preferredDate}`);
    if (extras?.fulfillment) lines.push(`Fulfillment: ${extras.fulfillment}`);

    if (orderBag.length > 0) {
      lines.push('', 'Selected Items:');
      orderBag.forEach((entry, idx) => {
        const varText = entry.selectedVariation ? ` (${entry.selectedVariation})` : '';
        const addOnText =
          entry.selectedAddOns.length > 0
            ? ` + Add-ons: ${entry.selectedAddOns.join(', ')}`
            : '';
        lines.push(`${idx + 1}. ${entry.quantity}x ${entry.name}${varText}${addOnText}`);
      });
    }

    if (extras?.instructions) {
      lines.push('', `Notes: ${extras.instructions}`);
    }

    return lines.join('\n');
  };

  const value = useMemo<KitchenContextValue>(
    () => ({
      categories,
      menuItems,
      contactProfile,
      orderBag,
      isBagOpen,
      isAdminOpen,
      setIsBagOpen,
      setIsAdminOpen,
      addToBag,
      updateBagQty,
      removeFromBag,
      clearBag,
      toggleCategoryPublished,
      addCategory,
      removeCategory,
      toggleItemPublished,
      upsertMenuItem,
      removeMenuItem,
      updateContactProfile,
      resetCatalogueToDefault,
      formatPriceDisplay,
      buildOrderSummaryText,
    }),
    [categories, menuItems, contactProfile, orderBag, isBagOpen, isAdminOpen]
  );

  return <KitchenContext.Provider value={value}>{children}</KitchenContext.Provider>;
}

export function useKitchen() {
  const ctx = useContext(KitchenContext);
  if (!ctx) throw new Error('useKitchen must be used inside KitchenProvider');
  return ctx;
}
