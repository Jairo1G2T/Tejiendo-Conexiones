import { CAMPOS_EDITABLES } from '../../data/niveles';
import { esperar, usuarios, sinClave } from './almacen';

export async function obtenerPerfil(usuarioId) {
  await esperar(300);
  const usuario = usuarios.todos().find((u) => u.id === usuarioId);
  if (!usuario) throw new Error('No encontramos tus datos. Vuelve a ingresar.');
  return sinClave(usuario);
}

export async function actualizarPerfil(usuarioId, cambios) {
  await esperar();
  const permitidos = Object.fromEntries(
    CAMPOS_EDITABLES.filter((c) => c in cambios).map((c) => [c, String(cambios[c]).trim()]),
  );
  const lista = usuarios.todos();
  const i = lista.findIndex((u) => u.id === usuarioId);
  if (i === -1) throw new Error('No encontramos tus datos. Vuelve a ingresar.');
  lista[i] = { ...lista[i], ...permitidos };
  usuarios.guardar(lista);
  return sinClave(lista[i]);
}
