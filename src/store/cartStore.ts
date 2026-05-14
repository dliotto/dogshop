import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, ColorOption } from '../types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  wishlist: string[];

  // Cart actions
  addItem: (product: Product, size: string, color: ColorOption, qty?: number) => void;
  removeItem: (productId: string, size: string, colorName: string) => void;
  updateQty: (productId: string, size: string, colorName: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  // Wishlist
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Computed
  totalItems: () => number;
  totalPrice: () => number;
  subtotal: () => number;
  shipping: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      wishlist: [],

      addItem: (product, size, color, qty = 1) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.product.id === product.id && i.size === size && i.color.name === color.name
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id && i.size === size && i.color.name === color.name
                  ? { ...i, quantity: Math.min(i.quantity + qty, 10) }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity: qty, size, color }] };
        });
      },

      removeItem: (productId, size, colorName) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.product.id === productId && i.size === size && i.color.name === colorName)
          ),
        }));
      },

      updateQty: (productId, size, colorName, qty) => {
        if (qty <= 0) {
          get().removeItem(productId, size, colorName);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId && i.size === size && i.color.name === colorName
              ? { ...i, quantity: Math.min(qty, 10) }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      toggleWishlist: (productId) => {
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        }));
      },

      isWishlisted: (productId) => get().wishlist.includes(productId),

      totalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),

      shipping: () => {
        const sub = get().subtotal();
        return sub === 0 ? 0 : sub >= 299 ? 0 : 19.90;
      },

      totalPrice: () => get().subtotal() + get().shipping(),
    }),
    { name: 'pawcouture-cart' }
  )
);
