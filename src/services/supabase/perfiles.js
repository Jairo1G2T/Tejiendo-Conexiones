import { exigirCliente } from '../../lib/supabase';
import { perfilDesdeFila, perfilAFila, errorAmigable } from './mapeo';

export async function obtenerPerfil(usuarioId) {
  const { data, error } = await exigirCliente()
    .from('perfiles')
    .select('*')
    .eq('id', usuarioId)
    .single();
  if (error) throw errorAmigable(error);
  return perfilDesdeFila(data);
}

/** La base solo permite actualizar los campos de contacto (ver esquema.sql) */
export async function actualizarPerfil(usuarioId, cambios) {
  const { data, error } = await exigirCliente()
    .from('perfiles')
    .update(perfilAFila(cambios))
    .eq('id', usuarioId)
    .select('*')
    .single();
  if (error) throw errorAmigable(error);
  return perfilDesdeFila(data);
}
