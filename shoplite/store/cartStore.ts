import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: number;
  title: string;
  description: string;
  price: number;
  quantity: number;
  stock: number;
  thumbnail: string;
};

type CartState = {
  items: CartItem[];
};

export type CartAction =
  | { type: "addToCart"; product: Omit<CartItem, "quantity"> }
  | { type: "removeFromCart"; id: number }
  | { type: "increment"; id: number }
  | { type: "decrement"; id: number }
  | { type: "clearCart" };

type CartStore = CartState & {
  dispatch: (action: CartAction) => void;
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "addToCart": {
      const existing = state.items.find(
        (item) => item.id === action.product.id
      );
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === action.product.id
              ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { ...action.product, quantity: 1 }],
      };
    }

    case "increment":
      return {
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item
        ),
      };

    case "decrement":
      return {
        items: state.items
          .map((item) =>
            item.id === action.id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case "removeFromCart":
      return {
        items: state.items.filter((item) => item.id !== action.id),
      };

    case "clearCart":
      return { items: [] };

    default:
      return state;
  }
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      dispatch: (action) => set((state) => cartReducer(state, action)),
    }),
    {
      name: "shoplite-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
