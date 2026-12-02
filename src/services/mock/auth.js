import { leer, guardar, borrar } from '../../utils/almacenamiento';
import { esperar, usuarios, sinClave } from './almacen';

const CLAVE_SESION = 'ciam.sesion';

export async function iniciarSesion(dni, clave) {
  await esperar();
  const usuario = usuarios.todos().find((u) => u.dni === dni);
  if (!usuario || usuario.clave !== clave) {
    throw new Error('El DNI o la contraseña no coinciden. Revísalos y vuelve a intentarlo.');
  }
  guardar(CLAVE_SESION, { usuarioId: usuario.id, inicio: new Date().toISOString() });
  return sinClave(usuario);
}

export async function obtenerSesionActual() {
  const sesion = leer(CLAVE_SESION);
  if (!sesion) return null;
  const usuario = usuarios.todos().find((u) => u.id === sesion.usuarioId);
  if (!usuario) {
    borrar(CLAVE_SESION);
    return null;
  }
  return sinClave(usuario);
}

export async function cerrarSesion() {
  borrar(CLAVE_SESION);
}

export function escucharCambios() {
  return () => {};
}
