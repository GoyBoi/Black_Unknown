import { createClient } from '@supabase/supabase-js';

/**
 * Black Unknown E-commerce Platform
 * Canonical Supabase Client
 * Single source of truth for all Supabase operations
 */

// Environment variable validation
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL) {
  throw new Error('Missing env.NEXT_PUBLIC_SUPABASE_URL');
}

if (!SUPABASE_ANON_KEY) {
  throw new Error('Missing env.NEXT_PUBLIC_SUPABASE_ANON_KEY');
}

// Create the Supabase client
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce',
    },
  }
);

// Type definitions
export interface UserMetadata {
  full_name?: string;
  avatar_url?: string;
  role?: 'admin' | 'shop_owner' | 'customer';
  theme_pref?: 'light' | 'dark';
  phone?: string;
}

// Supabase operations
export const authOperations = {
  // Sign in with email and password
  signInEmail: async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({
      email,
      password,
    });
  },

  // Sign up with email and password
  signUpEmail: async (email: string, password: string, fullName: string) => {
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: 'customer',
          theme_pref: 'light', // Default theme preference
        },
      },
    });
  },

  // Sign in with OAuth provider
  signInOAuth: async (provider: 'google' | 'apple' | 'github') => {
    return await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  },

  // Sign in with magic link
  signInMagicLink: async (email: string) => {
    return await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  },

  // Sign out
  signOut: async () => {
    return await supabase.auth.signOut();
  },

  // Get current user
  getCurrentUser: async () => {
    return await supabase.auth.getUser();
  },

  // Update user metadata
  updateUser: async (updates: Partial<UserMetadata>) => {
    return await supabase.auth.updateUser({
      data: updates,
    });
  },

  // Update user's theme preference
  updateThemePreference: async (theme: 'light' | 'dark') => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: 'No user found' };
    
    return await supabase.auth.updateUser({
      data: {
        theme_pref: theme,
      },
    });
  },

  // Reset password
  resetPassword: async (email: string) => {
    return await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
  },
};

// User operations
export const userOperations = {
  // Get user profile from the users table
  getUserProfile: async (userId: string) => {
    return await supabase
      .from('users')
      .select('id, email, full_name, role, avatar_url, phone, theme_pref, created_at, updated_at')
      .eq('id', userId)
      .single();
  },

  // Update user profile in the users table
  updateUserProfile: async (userId: string, updates: Partial<UserMetadata>) => {
    return await supabase
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .single();
  },
};

// Type exports
export type { User } from '@supabase/supabase-js';
export type { UserMetadata };
export default supabase;