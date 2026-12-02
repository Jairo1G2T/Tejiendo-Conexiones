import { exigirCliente } from '../../lib/supabase';
import { ordenarClases } from '../../utils/clases';
import { claseDesdeFila, claseAFila, errorAmigable } from './mapeo';

/** Las reglas RLS ya ocultan las clases no publicadas a los participantes */
export async function listarClases({ incluirOcultas = false } = {}) {
  let consulta = exigirCliente().from('clases').select('*');
  if (!incluirOcultas) consulta = consulta.eq('publicada', true);
  const { data, error } = await consulta;
  if (error) throw errorAmigable(error);
  return ordenarClases(data.map(claseDesdeFila));
}

export async function obtenerClase(id) {
  const { data, error } = await exigirCliente().from('clases').select('*').eq('id', id).maybeSingle();
  if (error) throw errorAmigable(error);
  if (!data) throw new Error('No encontramos esta clase. Puede que la hayan retirado.');
  return claseDesdeFila(data);
}

export async function crearClase(datos) {
  const cliente = exigirCliente();
  const { data: ultima } = await cliente
    .from('clases')
    .select('orden')
    .eq('nivel', datos.nivel)
    .order('orden', { ascending: false })
    .limit(1)
    .maybeSingle();
  const { data, error } = await cliente
    .from('clases')
    .insert(claseAFila({ ...datos, orden: (ultima?.orden ?? 0) + 1 }))
    .select('*')
    .single();
  if (error) throw errorAmigable(error);
  return claseDesdeFila(data);
}

export async function actualizarClase(id, cambios) {
  const { data, error } = await exigirCliente()
    .from('clases')
    .update(claseAFila(cambios))
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw errorAmigable(error);
  return claseDesdeFila(data);
}

export async function eliminarClase(id) {
  const { error } = await exigirCliente().from('clases').delete().eq('id', id);
  if (error) throw errorAmigable(error);
}

export async function listarVistas(usuarioId) {
  const { data, error } = await exigirCliente()
    .from('clases_vistas')
    .select('clase_id')
    .eq('usuario_id', usuarioId);
  if (error) throw errorAmigable(error);
  return data.map((f) => f.clase_id);
}

export async function marcarVista(usuarioId, claseId, vista) {
  const tabla = exigirCliente().from('clases_vistas');
  const { error } = vista
    ? await tabla.upsert(
        { usuario_id: usuarioId, clase_id: claseId },
        { onConflict: 'usuario_id,clase_id', ignoreDuplicates: true },
      )
    : await tabla.delete().eq('usuario_id', usuarioId).eq('clase_id', claseId);
  if (error) throw errorAmigable(error);
}
