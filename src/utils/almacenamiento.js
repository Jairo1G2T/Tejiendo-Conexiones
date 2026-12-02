/** Envoltura segura de localStorage (puede fallar en modo privado). */
export function leer(clave) {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? JSON.parse(valor) : null;
  } catch {
    return null;
  }
}

export function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* sin almacenamiento disponible: la app sigue funcionando en memoria */
  }
}

export function borrar(clave) {
  try {
    localStorage.removeItem(clave);
  } catch {
    /* ignorar */
  }
}
