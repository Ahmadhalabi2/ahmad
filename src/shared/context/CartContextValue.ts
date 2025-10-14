import { createContext } from 'react';

export interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  cartItems: CartItem[];
  wishlistItems: Product[];
  addToCart: (product: Product) => void;
  toggleWishlist: (product: Product) => void;
  removeFromCart: (id: number) => void;
  removeFromWishlist: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  clearAll: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);
