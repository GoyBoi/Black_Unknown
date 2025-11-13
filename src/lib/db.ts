import { supabase } from './supabaseClient';

// Using Supabase instead of Prisma for client-side operations
export const db = supabase;