import { useAuth as useAuthContext } from '@/contexts/auth-context';
/**
 * Black Unknown E-commerce Platform
 * Authentication Hook
 */


// Re-export the auth context hook for convenience
export { useAuth as useAuthContext } from '@/contexts/auth-context';

// Enhanced auth hook with additional utilities
export function useAuth() {
  const auth = useAuthContext();

  // Additional auth-related utilities can be added here
  const requireAuth = () => {
    if (!auth.user) {
      // Redirect to auth page or throw error
      if (typeof window !== 'undefined') {
        window.location.href = '/auth';
      }
      return false;
    }
    return true;
  };

  const requireRole = (role: 'admin' | 'shop_owner' | 'customer') => {
    if (!auth.user) {
      if (typeof window !== 'undefined') {
        window.location.href = '/auth';
      }
      return false;
    }

    if (auth.user.role !== role) {
      // Redirect to unauthorized page or show error
      return false;
    }

    return true;
  };

  const canAccessShop = (shopId: string) => {
    if (!auth.user) return false;
    if (auth.isAdmin) return true;
    if (auth.isShopOwner) {
      // TODO: Check if user owns this shop
      return true; // For now, assume shop owners can access their shops
    }
    return false;
  };

  const canAccessOrder = (orderUserId: string) => {
    if (!auth.user) return false;
    if (auth.isAdmin) return true;
    return auth.user.id === orderUserId;
  };

  return {
    ...auth,
    requireAuth,
    requireRole,
    canAccessShop,
    canAccessOrder
  };
}