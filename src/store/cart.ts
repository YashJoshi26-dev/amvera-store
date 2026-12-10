import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type CartItem = { id: string; qty: number };

export const MAX_QTY = 10;

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n)));

type CartState = {
  items: CartItem[];
  addItem: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (id, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === id ? { ...i, qty: clamp(i.qty + qty) } : i
              ),
            };
          }
          return { items: [...state.items, { id, qty: clamp(qty) }] };
        }),
      setQty: (id, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, qty: clamp(qty) } : i
          ),
        })),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "amvera_cart",
      storage: createJSONStorage(() => localStorage),
      version: 2,
      migrate: (persisted, version) =>
        (version < 2 ? { items: [] } : persisted) as CartState,
    }
  )
);