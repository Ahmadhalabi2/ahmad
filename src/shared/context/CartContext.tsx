import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { CartContext } from './CartContextValue';
import type { Product, CartItem } from './CartContextValue';

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = localStorage.getItem('currentUser');
    if (isLoggedIn && currentUser) {
      const userCart = localStorage.getItem(`cartItems_${currentUser}`);
      return userCart ? JSON.parse(userCart) : [];
    } else {
      const saved = localStorage.getItem('cartItems');
      return saved ? JSON.parse(saved) : [];
    }
  });

  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = localStorage.getItem('currentUser');
    if (isLoggedIn && currentUser) {
      const userWishlist = localStorage.getItem(`wishlistItems_${currentUser}`);
      return userWishlist ? JSON.parse(userWishlist) : [];
    } else {
      const saved = localStorage.getItem('wishlistItems');
      return saved ? JSON.parse(saved) : [];
    }
  });

  // Monitor login status changes
  useEffect(() => {
    const handleLoginChange = (event?: Event) => {
      const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
      const currentUser = localStorage.getItem('currentUser');

      if (isLoggedIn && currentUser) {
        // User logged in - migrate guest data to user data and load merged data
        const guestCart = localStorage.getItem('cartItems');
        const guestWishlist = localStorage.getItem('wishlistItems');
        const userCart = localStorage.getItem(`cartItems_${currentUser}`);
        const userWishlist = localStorage.getItem(`wishlistItems_${currentUser}`);

        // Parse data
        const parsedGuestCart = guestCart ? JSON.parse(guestCart) : [];
        const parsedGuestWishlist = guestWishlist ? JSON.parse(guestWishlist) : [];
        const parsedUserCart = userCart ? JSON.parse(userCart) : [];
        const parsedUserWishlist = userWishlist ? JSON.parse(userWishlist) : [];

        // Merge guest data into user data (user data takes precedence for duplicates)
        const mergedCart = [...parsedGuestCart, ...parsedUserCart.filter((userItem: CartItem) =>
          !parsedGuestCart.some((guestItem: CartItem) => guestItem.id === userItem.id)
        )];
        const mergedWishlist = [...parsedGuestWishlist, ...parsedUserWishlist.filter((userItem: Product) =>
          !parsedGuestWishlist.some((guestItem: Product) => guestItem.id === userItem.id)
        )];

        // Save merged data to user storage
        localStorage.setItem(`cartItems_${currentUser}`, JSON.stringify(mergedCart));
        localStorage.setItem(`wishlistItems_${currentUser}`, JSON.stringify(mergedWishlist));

        // Set merged data in state
        setCartItems(mergedCart);
        setWishlistItems(mergedWishlist);

        // Clear guest data
        localStorage.removeItem('cartItems');
        localStorage.removeItem('wishlistItems');
      } else if (!isLoggedIn && event?.type === 'userLogout') {
        // User logged out - clear all data
        setCartItems([]);
        setWishlistItems([]);
      }
    };

    // Check on mount
    handleLoginChange();

    // Listen for storage changes
    window.addEventListener('storage', handleLoginChange);

    // Listen for custom login events
    window.addEventListener('userLogin', handleLoginChange);
    window.addEventListener('userLogout', handleLoginChange);

    return () => {
      window.removeEventListener('storage', handleLoginChange);
      window.removeEventListener('userLogin', handleLoginChange);
      window.removeEventListener('userLogout', handleLoginChange);
    };
  }, []);

  // Save data to appropriate storage
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = localStorage.getItem('currentUser');
    
    if (isLoggedIn && currentUser) {
      localStorage.setItem(`cartItems_${currentUser}`, JSON.stringify(cartItems));
    } else {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = localStorage.getItem('currentUser');
    
    if (isLoggedIn && currentUser) {
      localStorage.setItem(`wishlistItems_${currentUser}`, JSON.stringify(wishlistItems));
    } else {
      localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    }
  }, [wishlistItems]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const toggleWishlist = (product: Product) => {
    setWishlistItems(prev => {
      if (prev.some(item => item.id === product.id)) {
        return prev.filter(item => item.id !== product.id);
      }
      const newItems = [...prev, product];
      return newItems;
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const removeFromWishlist = (id: number) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
  };



  const updateQuantity = (id: number, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const clearAll = () => {
    setCartItems([]);
    setWishlistItems([]);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      wishlistItems,
      addToCart,
      toggleWishlist,
      removeFromCart,
      removeFromWishlist,
      updateQuantity,
      clearCart,
      clearAll
    }}>
      {children}
    </CartContext.Provider>
  );
};
