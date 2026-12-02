import { ordenarClases } from '../../utils/clases';
import { esperar, clases, vistas } from './almacen';

export async function listarClases({ incluirOcultas = false } = {}) {
  await esperar(300);
  return ordenarClases(clases.todos().filter((c) => incluirOcultas || c.publicada));
}

export async function obtenerClase(id) {
  await esperar(200);
  const clase = clases.todos().find((c) => c.id === id);
  if (!clase) throw new Error('No encontramos esta clase. Puede que la hayan retirado.');
  return clase;
}

export async function crearClase(datos) {
  await esperar();
  const lista = clases.todos();
  const orden = Math.max(0, ...lista.filter((c) => c.nivel === datos.nivel).map((c) => c.orden)) + 1;
  const nueva = { ...datos, id: `c-${Date.now()}`, orden, creadoEn: new Date().toISOString() };
  clases.guardar([...lista, nueva]);
  return nueva;
}

export async function actualizarClase(id, cambios) {
  await esperar();
  const lista = clases.todos();
  const i = lista.findIndex((c) => c.id === id);
  if (i === -1) throw new Error('No encontramos esta clase.');
  lista[i] = { ...lista[i], ...cambios };
  clases.guardar(lista);
  return lista[i];
}

export async function eliminarClase(id) {
  await esperar();
  clases.guardar(clases.todos().filter((c) => c.id !== id));
  vistas.guardar(vistas.todos().filter((v) => v.claseId !== id));
}

export async function listarVistas(usuarioId) {
  return vistas.todos().filter((v) => v.usuarioId === usuarioId).map((v) => v.claseId);
}

export async function marcarVista(usuarioId, claseId, vista) {
  await esperar(250);
  const resto = vistas.todos().filter((v) => !(v.usuarioId === usuarioId && v.claseId === claseId));
  vistas.guardar(vista ? [...resto, { usuarioId, claseId }] : resto);
}
