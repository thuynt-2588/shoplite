import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, ProductSummary } from '../types'

interface CartStore {
  items: CartItem[]
  addToCart: (product: ProductSummary) => void
  removeFromCart: (productId: CartItem['id']) => void
  updateQty: (productId: CartItem['id'], quantity: number) => void
  clearCart: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      addToCart: (product) => {
        const price =
          Math.round(product.price * (1 - product.discountPercentage / 100) * 100) /
          100

        set((state) => {
          const existingItem = state.items.some((item) => item.id === product.id)

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, price, quantity: item.quantity + 1 }
                  : item,
              ),
            }
          }

          return {
            items: [
              ...state.items,
              {
                id: product.id,
                title: product.title,
                price,
                thumbnail: product.thumbnail,
                stock: product.stock,
                quantity: 1,
              },
            ],
          }
        })
      },
      removeFromCart: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),
      updateQty: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.id !== productId)
              : state.items.map((item) =>
                  item.id === productId ? { ...item, quantity } : item,
                ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'shoplite-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
)
