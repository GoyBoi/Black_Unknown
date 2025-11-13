import { useCart as useCartContext } from '@/contexts/cart-context';
import { useMemo } from 'react';
/**
 * Black Unknown E-commerce Platform
 * Shopping Cart Hook
 */


// Re-export the cart context hook for convenience
export { useCart as useCartContext } from '@/contexts/cart-context';

// Enhanced cart hook with additional utilities
export function useCart() {
  const cart = useCartContext();

  // Calculate formatted total price
  const formattedTotalPrice = useMemo(() => {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR'
    }).format(cart.totalPrice);
  }, [cart.totalPrice]);

  // Add to cart with error handling
  const addToCart = useMemo(() => async (product: {
    id: string;
    name: string;
    price: number;
    imageUrl?: string;
    shopId?: string;
    shopName?: string;
  }, quantity: number = 1) => {
    try {
      await cart.addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        shopId: product.shopId,
        shopName: product.shopName,
        quantity
      });

      // Show success message or trigger toast
      return { success: true };
    } catch (error) {
      console.error('Failed to add to cart:', error);
      return { success: false, error: 'Failed to add item to cart' };
    }
  }, [cart.addItem]);

  // Remove from cart with confirmation
  const removeFromCart = useMemo(() => async (productId: string, productName: string) => {
    if (typeof window !== 'undefined') {
      const confirmed = window.confirm(`Remove "${productName}" from your basket?`);
      if (!confirmed) return { success: false, cancelled: true };
    }

    try {
      await cart.removeItem(productId);
      return { success: true };
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      return { success: false, error: 'Failed to remove item from cart' };
    }
  }, [cart.removeItem]);

  // Update quantity with validation
  const updateItemQuantity = useMemo(() => async (productId: string, quantity: number) => {
    if (quantity < 0) return { success: false, error: 'Quantity cannot be negative' };
    if (quantity > 99) return { success: false, error: 'Maximum quantity is 99' };

    try {
      await cart.updateQuantity(productId, quantity);
      return { success: true };
    } catch (error) {
      console.error('Failed to update quantity:', error);
      return { success: false, error: 'Failed to update quantity' };
    }
  }, [cart.updateQuantity]);

  // Get cart summary for checkout
  const getCartSummary = useMemo(() => () => {
    const items = cart.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      totalPrice: item.price * item.quantity,
      imageUrl: item.imageUrl,
      shopId: item.shopId,
      shopName: item.shopName
    }));

    const subtotal = cart.totalPrice;
    const shipping = subtotal > 500 ? 0 : 60; // Free shipping over R500
    const tax = subtotal * 0.15; // 15% VAT
    const total = subtotal + shipping + tax;

    return {
      items,
      subtotal,
      shipping,
      tax,
      total,
      itemCount: cart.totalItems
    };
  }, [cart.items, cart.totalPrice, cart.totalItems]);

  // Check if cart is empty
  const isEmpty = cart.items.length === 0;

  // Get cart count for display
  const displayCount = cart.totalItems > 99 ? '99+' : cart.totalItems.toString();

  return {
    ...cart,
    formattedTotalPrice,
    addToCart,
    removeFromCart,
    updateItemQuantity,
    getCartSummary,
    isEmpty,
    displayCount
  };
}