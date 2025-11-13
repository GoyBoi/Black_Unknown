'use client';
/**
 * Black Unknown E-commerce Platform
 * Shopping Cart Context Provider
 */

import { createContext, useContext, useEffect, useState, ReactNode, useCallback, useMemo } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from './auth-context';



export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  name: string;
  imageUrl?: string;
  shopId?: string;
  shopName?: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  loading: boolean;
  addItem: (item: Omit<CartItem, 'id'>) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  isInCart: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Generate session ID for guest users
  const getSessionId = useCallback(() => {
    let sessionId = localStorage.getItem('guest-session-id');
    if (!sessionId) {
      sessionId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('guest-session-id', sessionId);
    }
    return sessionId;
  }, []);

  // Load cart items
  const loadCart = useCallback(async () => {
    try {
      setLoading(true);

      if (user) {
        // Load from database for authenticated users using Supabase
        const { data: cartItems, error } = await supabase
          .from('cart_items')
          .select(`
            id, 
            product_id, 
            quantity, 
            products (
              id, 
              name, 
              price, 
              image_url, 
              shop_id, 
              shops (name)
            )
          `)
          .eq('user_id', user.id);

        if (error) {
          console.error('Error fetching cart items:', error);
          return;
        }

        const formattedItems = cartItems.map((item: any) => ({
          id: item.id,
          productId: item.product_id,
          quantity: item.quantity,
          price: item.products?.price || 0,
          name: item.products?.name || 'Unknown Product',
          imageUrl: item.products?.image_url,
          shopId: item.products?.shop_id,
          shopName: item.products?.shops?.name
        }));

        setItems(formattedItems);
      } else {
        // Load from localStorage for guest users
        const storedCart = localStorage.getItem('guest-cart');
        if (storedCart) {
          setItems(JSON.parse(storedCart));
        }
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Save cart items
  const saveCart = useCallback(async (newItems: CartItem[]) => {
    try {
      if (user) {
        // Save to database for authenticated users using Supabase
        // First, clear existing items
        const { error: deleteError } = await supabase
          .from('cart_items')
          .delete()
          .eq('user_id', user.id);

        if (deleteError) {
          console.error('Error deleting cart items:', deleteError);
          return;
        }

        // Then add new items if there are any
        if (newItems.length > 0) {
          const itemsToInsert = newItems.map(item => ({
            user_id: user.id,
            product_id: item.productId,
            quantity: item.quantity
          }));

          const { error: insertError } = await supabase
            .from('cart_items')
            .insert(itemsToInsert);

          if (insertError) {
            console.error('Error inserting cart items:', insertError);
            return;
          }
        }
      } else {
        // Save to localStorage for guest users
        localStorage.setItem('guest-cart', JSON.stringify(newItems));
      }
    } catch (error) {
      console.error('Error saving cart:', error);
    }
  }, [user]);

  // Initialize cart
  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Add item to cart
  const addItem = useCallback(async (item: Omit<CartItem, 'id'>) => {
    try {
      const existingItemIndex = items.findIndex((i) => i.productId === item.productId);

      let newItems: CartItem[];

      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        newItems = items.map((i, index) =>
          index === existingItemIndex 
            ? { ...i, quantity: i.quantity + item.quantity } 
            : i
        );
      } else {
        // Add new item
        const newItem: CartItem = {
          ...item,
          id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };
        newItems = [...items, newItem];
      }

      setItems(newItems);
      await saveCart(newItems);
    } catch (error) {
      console.error('Error adding item to cart:', error);
      throw error;
    }
  }, [items, saveCart]);

  // Remove item from cart
  const removeItem = useCallback(async (productId: string) => {
    try {
      const newItems = items.filter((item) => item.productId !== productId);
      setItems(newItems);
      await saveCart(newItems);
    } catch (error) {
      console.error('Error removing item from cart:', error);
      throw error;
    }
  }, [items, saveCart]);

  // Update item quantity
  const updateQuantity = useCallback(async (productId: string, quantity: number) => {
    try {
      if (quantity <= 0) {
        await removeItem(productId);
        return;
      }

      const newItems = items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      );
      setItems(newItems);
      await saveCart(newItems);
    } catch (error) {
      console.error('Error updating item quantity:', error);
      throw error;
    }
  }, [items, removeItem, saveCart]);

  // Clear cart
  const clearCart = useCallback(async () => {
    try {
      setItems([]);
      await saveCart([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  }, [saveCart]);

  // Check if item is in cart
  const isInCart = useCallback((productId: string) => {
    return items.some((item) => item.productId === productId);
  }, [items]);

  // Get item quantity
  const getItemQuantity = useCallback((productId: string) => {
    const item = items.find((item) => item.productId === productId);
    return item?.quantity || 0;
  }, [items]);

  // Calculate totals using useMemo for performance
  const { totalItems, totalPrice } = useMemo(() => {
    return {
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };
  }, [items]);

  const value: CartContextType = useMemo(() => ({
    items,
    totalItems,
    totalPrice,
    loading,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity
  }), [
    items,
    totalItems,
    totalPrice,
    loading,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity
  ]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}