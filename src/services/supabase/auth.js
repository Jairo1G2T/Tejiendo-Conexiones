import env from '../../config/env';
import { supabase, exigirCliente } from '../../lib/supabase';
import { obtenerPerfil } from './perfiles';
import { errorAmigable } from './mapeo';

/** El DNI se convierte en un usuario interno de Supabase: 12345678@dominio */
const correoInterno = (dni) => `${dni}@${env.dominioInterno}`;

export async function iniciarSesion(dni, clave) {
  const cliente = exigirCliente();
  const { data, error } = await cliente.auth.signInWithPassword({
    email: correoInterno(dni),
    password: clave,
  });
  if (error) {
    if (error.status === 400 || /invalid/i.test(error.message)) {
      throw new Error('El DNI o la contraseña no coinciden. Revísalos y vuelve a intentarlo.');
    }
    throw errorAmigable(error);
  }
  try {
    return await obtenerPerfil(data.user.id);
  } catch {
    await cliente.auth.signOut();
    throw new Error('Tu cuenta existe pero aún no tiene datos registrados. Comunícate con el CIAM.');
  }
}

export async function obtenerSesionActual() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  if (!data.session) return null;
  try {
    return await obtenerPerfil(data.session.user.id);
  } catch {
    return null;
  }
}

export async function cerrarSesion() {
  if (supabase) await supabase.auth.signOut();
}

/** Avisa a la app si la sesión se cerró (por ejemplo, en otra pestaña) */
export function escucharCambios(alCerrarSesion) {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((evento) => {
    if (evento === 'SIGNED_OUT') alCerrarSesion();
  });
  return () => data.subscription.unsubscribe();
}
