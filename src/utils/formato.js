/** "1956-03-14" -> "14/03/1956" sin desfase de zona horaria */
export function formatearFecha(iso) {
  if (!iso) return '';
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

export function calcularEdad(iso) {
  if (!iso) return null;
  const [a, m, d] = iso.split('-').map(Number);
  const hoy = new Date();
  let edad = hoy.getFullYear() - a;
  if (hoy.getMonth() + 1 < m || (hoy.getMonth() + 1 === m && hoy.getDate() < d)) edad -= 1;
  return edad;
}

/** "987654321" -> "987 654 321" (más fácil de leer) */
export function formatearTelefono(numero) {
  if (!numero) return '';
  return numero.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
}

export function iniciales(nombres = '', apellidos = '') {
  return `${nombres.trim()[0] ?? ''}${apellidos.trim()[0] ?? ''}`.toUpperCase();
}

export function primerNombre(nombres = '') {
  return nombres.trim().split(/\s+/)[0] ?? '';
}
