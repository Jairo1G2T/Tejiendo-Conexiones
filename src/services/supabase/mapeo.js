/** Conversión entre columnas de la base (snake_case) y la app (camelCase) */
export const perfilDesdeFila = (f) => ({
  id: f.id,
  dni: f.dni,
  rol: f.rol,
  nivel: f.nivel,
  nombres: f.nombres,
  apellidos: f.apellidos,
  fechaNacimiento: f.fecha_nacimiento,
  telefono: f.telefono ?? '',
  correo: f.correo ?? '',
  direccion: f.direccion ?? '',
  emergenciaNombre: f.emergencia_nombre ?? '',
  emergenciaParentesco: f.emergencia_parentesco ?? '',
  emergenciaTelefono: f.emergencia_telefono ?? '',
});

export const perfilAFila = (p) => ({
  telefono: p.telefono,
  correo: p.correo || null,
  direccion: p.direccion,
  emergencia_nombre: p.emergenciaNombre,
  emergencia_parentesco: p.emergenciaParentesco || null,
  emergencia_telefono: p.emergenciaTelefono,
});

export const claseDesdeFila = (f) => ({
  id: f.id,
  titulo: f.titulo,
  descripcion: f.descripcion ?? '',
  nivel: f.nivel,
  youtubeId: f.youtube_id,
  duracionMin: f.duracion_min,
  orden: f.orden,
  publicada: f.publicada,
  creadoEn: f.creado_en,
});

export function claseAFila(c) {
  const fila = {
    titulo: c.titulo,
    descripcion: c.descripcion,
    nivel: c.nivel,
    youtube_id: c.youtubeId,
    duracion_min: c.duracionMin,
    orden: c.orden,
    publicada: c.publicada,
  };
  return Object.fromEntries(Object.entries(fila).filter(([, v]) => v !== undefined));
}

/** Mensajes comprensibles para errores técnicos */
export function errorAmigable(error) {
  const texto = error?.message ?? '';
  if (/fetch|network/i.test(texto))
    return new Error('No pudimos conectarnos. Revisa tu internet y vuelve a intentarlo.');
  if (/JWT|session/i.test(texto)) return new Error('Tu sesión terminó. Vuelve a ingresar.');
  if (/permission|policy|row-level/i.test(texto))
    return new Error('No tienes permiso para hacer este cambio.');
  return new Error('Algo no funcionó. Vuelve a intentarlo en unos minutos.');
}
