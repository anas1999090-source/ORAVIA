import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { STORE_CONFIG } from '../config/store';
import { trackAddToCart } from '../utils/metaPixel';

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  priceMAD: number;
  quantity: number;
  image: string;
  includedProducts: string[];
}

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  totalMAD: number;
  isDrawerOpen: boolean;
  lastAddedNotice: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addPackToCart: (options?: { quantity?: number; sourceProductName?: string; openCart?: boolean }) => void;
  ensurePackInCartForCheckout: (sourceProductName?: string) => void;
  updateItemQuantity: (id: string, delta: number) => void;
  setPackQuantity: (quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  dismissNotice: () => void;
}

const STORAGE_KEY = 'oravia_cart_v1';

const DEFAULT_PACK_ITEM: CartItem = {
  id: 'oravia-pack-3in1',
  name: STORE_CONFIG.packName,
  subtitle: 'بودرة أورافيا 50غ + جل الأعشاب مسكال + فرشاة الخيزران',
  priceMAD: STORE_CONFIG.priceMAD,
  quantity: 1,
  image: STORE_CONFIG.packStudioImage,
  includedProducts: [
    'بودرة أورافيا الطبيعية للأسنان (50 غ)',
    'معجون الأعشاب مسكال بالأراك وحبة البركة',
    'فرشاة أسنان الخيزران الطبيعية',
  ],
};

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is CartItem =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.priceMAD === 'number' &&
          typeof item.quantity === 'number' &&
          item.quantity >= 1
      )
      .map((item) =>
        item.id === DEFAULT_PACK_ITEM.id
          ? { ...item, priceMAD: STORE_CONFIG.priceMAD }
          : item
      );
  } catch {
    return [];
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedNotice, setLastAddedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!lastAddedNotice) return;
    const timer = window.setTimeout(() => setLastAddedNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [lastAddedNotice]);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalMAD = items.reduce((sum, item) => sum + item.priceMAD * item.quantity, 0);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const dismissNotice = () => setLastAddedNotice(null);

  const addPackToCart = (options?: {
    quantity?: number;
    sourceProductName?: string;
    openCart?: boolean;
  }) => {
    const qtyToAdd = Math.max(1, Math.min(10, options?.quantity ?? 1));

    setItems((prev) => {
      const existing = prev.find((item) => item.id === DEFAULT_PACK_ITEM.id);
      if (existing) {
        return prev.map((item) =>
          item.id === DEFAULT_PACK_ITEM.id
            ? { ...item, quantity: Math.min(10, item.quantity + qtyToAdd) }
            : item
        );
      }
      return [{ ...DEFAULT_PACK_ITEM, quantity: qtyToAdd }, ...prev];
    });

    trackAddToCart({
      contentName: options?.sourceProductName
        ? `${STORE_CONFIG.packName} (${options.sourceProductName})`
        : STORE_CONFIG.packName,
      value: STORE_CONFIG.priceMAD * qtyToAdd,
      quantity: qtyToAdd,
    });

    setLastAddedNotice('تم تسجيل باك ORAVIA الكامل في سلة المشتريات بنجاح');
    if (options?.openCart) {
      setIsDrawerOpen(true);
    }
  };

  const ensurePackInCartForCheckout = (sourceProductName?: string) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === DEFAULT_PACK_ITEM.id);
      if (existing) {
        return prev;
      }
      return [{ ...DEFAULT_PACK_ITEM, quantity: 1 }];
    });

    trackAddToCart({
      contentName: sourceProductName
        ? `${STORE_CONFIG.packName} (${sourceProductName})`
        : STORE_CONFIG.packName,
      value: STORE_CONFIG.priceMAD,
      quantity: 1,
    });

    setLastAddedNotice('تم تقييد الباك في سلة المشتريات وجاهز لإتمام الطلب');
  };

  const updateItemQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nextQty = Math.min(10, item.quantity + delta);
          return { ...item, quantity: nextQty };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const setPackQuantity = (quantity: number) => {
    const clamped = Math.max(1, Math.min(10, quantity));
    setItems((prev) => {
      const existing = prev.find((item) => item.id === DEFAULT_PACK_ITEM.id);
      if (existing) {
        return prev.map((item) =>
          item.id === DEFAULT_PACK_ITEM.id ? { ...item, quantity: clamped } : item
        );
      }
      return [{ ...DEFAULT_PACK_ITEM, quantity: clamped }];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        totalMAD,
        isDrawerOpen,
        lastAddedNotice,
        openDrawer,
        closeDrawer,
        addPackToCart,
        ensurePackInCartForCheckout,
        updateItemQuantity,
        setPackQuantity,
        removeItem,
        clearCart,
        dismissNotice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
