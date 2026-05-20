import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://bjowhbmywfhibiamzztb.supabase.co';
// Valor de fallback caso o usuário ainda não tenha configurado
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Validação de configuração ativa
export const isSupabaseConfigured = 
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'SUA_URL_SUPABASE' && 
  supabaseAnonKey !== 'SUA_ANON_KEY';

// Criação do cliente de forma condicional para evitar crashes
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
