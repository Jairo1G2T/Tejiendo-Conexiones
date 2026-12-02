/**
 * RM-003 · Configuración de ambientes.
 * Único lugar donde se lee import.meta.env.
 */
const env = {
  nombreApp: import.meta.env.VITE_APP_NAME ?? 'Tejiendo Conexiones',
  entorno: import.meta.env.VITE_APP_ENV ?? import.meta.env.MODE,
  usarMocks: (import.meta.env.VITE_USE_MOCKS ?? 'true') === 'true',
  retrasoMockMs: Number(import.meta.env.VITE_MOCK_DELAY_MS ?? 500),
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL ?? '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
  dominioInterno: import.meta.env.VITE_DOMINIO_INTERNO ?? 'participantes.tejiendoconexiones.pe',
};

export const esDesarrollo = env.entorno === 'development';

export default env;
