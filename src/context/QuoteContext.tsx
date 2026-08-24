import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Product } from '../data/products';

export interface QuoteItem {
  product: Product;
  qty: number;
}

interface QuoteContextType {
  items: QuoteItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearItems: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  modalItems: QuoteItem[];
  openModalWithItems: (items: QuoteItem[]) => void;
}

const QuoteContext = createContext<QuoteContextType>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  updateQty: () => {},
  clearItems: () => {},
  drawerOpen: false,
  setDrawerOpen: () => {},
  modalOpen: false,
  setModalOpen: () => {},
  modalItems: [],
  openModalWithItems: () => {},
});

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalItems, setModalItems] = useState<QuoteItem[]>([]);

  const addItem = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty < 1) return removeItem(productId);
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, qty } : i))
    );
  };

  const clearItems = () => setItems([]);

  const openModalWithItems = (itemsForModal: QuoteItem[]) => {
    setModalItems(itemsForModal);
    setModalOpen(true);
    setDrawerOpen(false);
  };

  return (
    <QuoteContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearItems,
        drawerOpen,
        setDrawerOpen,
        modalOpen,
        setModalOpen,
        modalItems,
        openModalWithItems,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export const useQuote = () => useContext(QuoteContext);
