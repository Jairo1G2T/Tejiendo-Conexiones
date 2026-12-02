export const soloDigitos = (texto) => texto.replace(/\D/g, '');

export function validarLogin({ dni, clave }) {
  const errores = {};
  if (!dni) errores.dni = 'Escribe tu número de DNI.';
  else if (!/^\d{8}$/.test(dni)) errores.dni = 'El DNI debe tener 8 números.';
  if (!clave) errores.clave = 'Escribe tu contraseña.';
  return errores;
}

export function validarPerfil(datos) {
  const errores = {};
  if (!/^9\d{8}$/.test(datos.telefono))
    errores.telefono = 'El celular debe tener 9 números y empezar con 9.';
  if (datos.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo))
    errores.correo = 'Revisa el correo. Debe verse así: nombre@gmail.com';
  if (!datos.direccion.trim()) errores.direccion = 'Escribe tu dirección.';
  if (!datos.emergenciaNombre.trim())
    errores.emergenciaNombre = 'Escribe el nombre de una persona de contacto.';
  if (!/^9\d{8}$/.test(datos.emergenciaTelefono))
    errores.emergenciaTelefono = 'El celular debe tener 9 números y empezar con 9.';
  return errores;
}

export function validarClase(datos, idYoutube) {
  const errores = {};
  if (!datos.enlace.trim()) errores.enlace = 'Pega el enlace del video de YouTube.';
  else if (!idYoutube)
    errores.enlace = 'No reconocemos ese enlace. Cópialo desde el botón "Compartir" de YouTube.';
  if (datos.titulo.trim().length < 3) errores.titulo = 'Escribe un título de al menos 3 letras.';
  if (datos.titulo.trim().length > 120) errores.titulo = 'El título es muy largo (máximo 120 caracteres).';
  const duracion = Number(datos.duracion);
  if (!Number.isInteger(duracion) || duracion < 1 || duracion > 300)
    errores.duracion = 'Escribe la duración en minutos, entre 1 y 300.';
  return errores;
}
