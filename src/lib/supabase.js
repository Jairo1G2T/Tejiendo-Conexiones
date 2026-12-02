import { createClient } from '@supabase/supabase-js';
import env from '../config/env';

/** Cliente de Supabase. Es null si faltan las variables de entorno. */
export const supabase =
  env.supabaseUrl && env.supabaseAnonKey
    ? createClient(env.supabaseUrl, env.supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true },
      })
    : null;

export function exigirCliente() {
  if (!supabase) {
    throw new Error(
      'Falta configurar la conexión con Supabase (VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY).',
    );
  }
  return supabase;
}
