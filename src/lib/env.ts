/**
 * Black Unknown E-commerce Platform
 * Environment Configuration
 * This file should only be imported on the server side
 */

export const env = {
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || (() => {
      throw new Error('NEXT_PUBLIC_SUPABASE_URL is required');
    })(),
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || (() => {
      throw new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY is required');
    })()
  },
  app: {
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  },
  payment: {
    payfast: {
      merchantId: process.env.PAYFAST_MERCHANT_ID,
      merchantKey: process.env.PAYFAST_MERCHANT_KEY
    },
    stripe: {
      publishableKey: process.env.STRIPE_PLACEHOLDER_KEY
    }
  }
} as const;

// Helper to check if we're on the server
export const isServer = typeof window === 'undefined';

// Helper to safely access environment variables
export function getEnvVar(key: string, fallback?: string) {
  return process.env[key] || fallback;
}