'use client';
/**
 * Black Unknown E-commerce Platform
 * Authentication Context Provider
 * Enhanced with session handling and theme preference persistence
 */

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase, authOperations, userOperations, UserMetadata } from '@/lib/supabaseClient';
import { useTheme } from 'next-themes';

interface User {
  id: string;
  email: string;
  fullName?: string;
  role?: 'admin' | 'shop_owner' | 'customer';
  avatarUrl?: string;
  phone?: string;
  themePref?: 'light' | 'dark';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInEmail: (email: string, password: string) => Promise<{error?: string; success?: boolean; data?: any}>;
  signUpEmail: (email: string, password: string, fullName: string) => Promise<{error?: string; success?: boolean; data?: any}>;
  signInOAuth: (provider: 'google' | 'apple' | 'github') => Promise<{error?: string; success?: boolean}>;
  signInMagicLink: (email: string) => Promise<{error?: string; success?: boolean}>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateThemePreference: (theme: 'light' | 'dark') => Promise<void>;
  isAdmin: boolean;
  isShopOwner: boolean;
  isCustomer: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { setTheme } = useTheme();

  // Convert Supabase user to our User format
  const formatUser = (supabaseUser: any): User | null => {
    if (!supabaseUser) return null;

    return {
      id: supabaseUser.id,
      email: supabaseUser.email || '',
      fullName: supabaseUser.user_metadata?.full_name,
      role: supabaseUser.user_metadata?.role || 'customer',
      avatarUrl: supabaseUser.user_metadata?.avatar_url,
      phone: supabaseUser.user_metadata?.phone,
      themePref: supabaseUser.user_metadata?.theme_pref || 'light'
    };
  };

  // Set theme based on user preference
  const setThemeFromUser = (user: User | null) => {
    if (user?.themePref) {
      setTheme(user.themePref);
    }
  };

  // Initialize auth state and set up session handling
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Get current session
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;

        if (session?.user) {
          const formattedUser = formatUser(session.user);
          setUser(formattedUser);
          setThemeFromUser(formattedUser);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          const formattedUser = formatUser(session.user);
          setUser(formattedUser);
          setThemeFromUser(formattedUser);
        } else {
          setUser(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [setTheme]);

  // Email sign in
  const signInEmail = async (email: string, password: string) => {
    try {
      const { data, error } = await authOperations.signInEmail(email, password);

      if (error) {
        return { error: error.message, success: false };
      }

      const formattedUser = formatUser(data.user);
      setUser(formattedUser);
      setThemeFromUser(formattedUser);
      
      return { success: true, data };
    } catch (error: any) {
      return { error: error.message || 'Failed to sign in', success: false };
    }
  };

  // Email sign up
  const signUpEmail = async (email: string, password: string, fullName: string) => {
    try {
      const { data, error } = await authOperations.signUpEmail(email, password, fullName);

      if (error) {
        return { error: error.message, success: false };
      }

      // If user is confirmed immediately (no email confirmation needed)
      if (data.user) {
        const formattedUser = formatUser(data.user);
        setUser(formattedUser);
        setThemeFromUser(formattedUser);
      }

      return { success: true, data };
    } catch (error: any) {
      return { error: error.message || 'Failed to sign up', success: false };
    }
  };

  // OAuth sign in
  const signInOAuth = async (provider: 'google' | 'apple' | 'github') => {
    try {
      const { error } = await authOperations.signInOAuth(provider);

      if (error) {
        return { error: error.message, success: false };
      }

      return { success: true };
    } catch (error: any) {
      return { error: error.message || 'Failed to sign in with OAuth', success: false };
    }
  };

  // Magic link sign in
  const signInMagicLink = async (email: string) => {
    try {
      const { error } = await authOperations.signInMagicLink(email);

      if (error) {
        return { error: error.message, success: false };
      }

      return { success: true };
    } catch (error: any) {
      return { error: error.message || 'Failed to send magic link', success: false };
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      await authOperations.signOut();
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  // Refresh user data
  const refreshUser = async () => {
    try {
      const { data: { user: supabaseUser }, error } = await authOperations.getCurrentUser();
      
      if (error) throw error;
      
      const formattedUser = formatUser(supabaseUser);
      setUser(formattedUser);
      setThemeFromUser(formattedUser);
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  // Update theme preference
  const updateThemePreference = async (theme: 'light' | 'dark') => {
    if (!user) return;
    
    try {
      // Update in Supabase
      const { error } = await authOperations.updateThemePreference(theme);
      
      if (error) throw error;
      
      // Update local state
      const updatedUser = { ...user, themePref: theme };
      setUser(updatedUser);
      
      // Apply theme
      setTheme(theme);
    } catch (error) {
      console.error('Error updating theme preference:', error);
    }
  };

  // Role checks
  const isAdmin = user?.role === 'admin';
  const isShopOwner = user?.role === 'shop_owner';
  const isCustomer = user?.role === 'customer';

  const value: AuthContextType = {
    user,
    loading,
    signInEmail,
    signUpEmail,
    signInOAuth,
    signInMagicLink,
    signOut,
    refreshUser,
    updateThemePreference,
    isAdmin,
    isShopOwner,
    isCustomer
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}