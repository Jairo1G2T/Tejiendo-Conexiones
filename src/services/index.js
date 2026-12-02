/**
 * Punto de entrada de todos los servicios.
 * VITE_USE_MOCKS=true  → modo demostración (datos en el navegador)
 * VITE_USE_MOCKS=false → Supabase
 * Las páginas solo importan desde aquí, así que no cambian entre modos.
 */
import env from '../config/env';
import * as authMock from './mock/auth';
import * as perfilesMock from './mock/perfiles';
import * as clasesMock from './mock/clases';
import * as authSupabase from './supabase/auth';
import * as perfilesSupabase from './supabase/perfiles';
import * as clasesSupabase from './supabase/clases';

export const auth = env.usarMocks ? authMock : authSupabase;
export const perfiles = env.usarMocks ? perfilesMock : perfilesSupabase;
export const clases = env.usarMocks ? clasesMock : clasesSupabase;
