export const NIVELES = [
  { id: 'inicial', nombre: 'Nivel Inicial', descripcion: 'Puntos básicos: derecho, revés y cadeneta.' },
  { id: 'intermedio', nombre: 'Nivel Intermedio', descripcion: 'Piezas sencillas: bufandas y cuadros a crochet.' },
  { id: 'final', nombre: 'Nivel Final', descripcion: 'Prendas terminadas para el Tejetón y la venta benéfica.' },
];

export const nombreNivel = (id) => NIVELES.find((n) => n.id === id)?.nombre ?? id;

/** Roles que pueden administrar clases */
export const ROLES_EQUIPO = ['instructora', 'admin'];
export const esEquipo = (usuario) => ROLES_EQUIPO.includes(usuario?.rol);

/** Campos del perfil que la propia persona puede cambiar */
export const CAMPOS_EDITABLES = [
  'telefono',
  'correo',
  'direccion',
  'emergenciaNombre',
  'emergenciaParentesco',
  'emergenciaTelefono',
];
