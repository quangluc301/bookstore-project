import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type CartItem = {
  id: string;
  title: string;
  price: number;
  quantity: number;
  imageUrl?: string | null;
};

type CartState = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((entry) => entry.id === item.id);
          const quantity = Math.min(99, item.quantity);

          if (!Number.isInteger(quantity) || quantity < 1) return state;

          if (existing) {
            return {
              items: state.items.map((entry) =>
                entry.id === item.id
                  ? { ...entry, imageUrl: item.imageUrl || entry.imageUrl, quantity: Math.min(99, entry.quantity + quantity) }
                  : entry
              ),
            };
          }

          return { items: [...state.items, { ...item, quantity }] };
        }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'bookstore-cart',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
