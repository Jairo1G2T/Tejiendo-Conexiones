/**
 * Datos del modo demostración. Los videos son tutoriales públicos de YouTube
 * usados solo como ejemplo: reemplázalos por las clases grabadas del taller.
 */
export const USUARIOS_MOCK = [
  {
    id: 'u-001', dni: '12345678', clave: 'tejido123', rol: 'participante',
    nombres: 'María Elena', apellidos: 'Quispe Rojas', fechaNacimiento: '1956-03-14', nivel: 'inicial',
    telefono: '987654321', correo: 'mariaelena.quispe@gmail.com',
    direccion: 'Av. La Molina 1234, Urb. Santa Patricia',
    emergenciaNombre: 'Rosa Quispe', emergenciaParentesco: 'Hija', emergenciaTelefono: '912345678',
  },
  {
    id: 'u-002', dni: '87654321', clave: 'lana2026', rol: 'participante',
    nombres: 'Jorge Luis', apellidos: 'Paredes Huamán', fechaNacimiento: '1950-11-02', nivel: 'intermedio',
    telefono: '998877665', correo: '', direccion: 'Calle Los Fresnos 210, Las Lagunas',
    emergenciaNombre: 'Carmen Vela', emergenciaParentesco: 'Esposa', emergenciaTelefono: '955443322',
  },
  {
    id: 'u-003', dni: '11223344', clave: 'instructora', rol: 'instructora',
    nombres: 'Victoria', apellidos: 'Lezama Ralli', fechaNacimiento: '1990-06-21', nivel: 'final',
    telefono: '944556677', correo: 'victoria.lezama@tejiendoconexiones.pe', direccion: 'La Molina, Lima',
    emergenciaNombre: 'Equipo CIAM La Molina', emergenciaParentesco: 'Coordinación',
    emergenciaTelefono: '913579246',
  },
];

const VIDEO_A = 'UeNv6IlP7kc';
const VIDEO_B = '7xnrMgbUEgo';

export const CLASES_MOCK = [
  {
    id: 'c-001', nivel: 'inicial', orden: 1, publicada: true, youtubeId: VIDEO_A, duracionMin: 45,
    titulo: 'Cómo sostener la aguja y hacer la cadeneta',
    descripcion:
      'Empezamos con ejercicios suaves para las manos. Luego aprendemos a sostener el hilo y la aguja, y a tejer una cadeneta pareja.',
    creadoEn: '2026-10-05T15:00:00.000Z',
  },
  {
    id: 'c-002', nivel: 'inicial', orden: 2, publicada: true, youtubeId: VIDEO_B, duracionMin: 45,
    titulo: 'Punto derecho',
    descripcion: 'Practicamos el punto derecho fila por fila. Ten a la mano tu muestra de la clase anterior.',
    creadoEn: '2026-10-12T15:00:00.000Z',
  },
  {
    id: 'c-003', nivel: 'inicial', orden: 3, publicada: true, youtubeId: VIDEO_A, duracionMin: 40,
    titulo: 'Punto revés',
    descripcion: 'Aprendemos el punto revés y lo combinamos con el derecho para formar el punto elástico.',
    creadoEn: '2026-10-19T15:00:00.000Z',
  },
  {
    id: 'c-004', nivel: 'intermedio', orden: 1, publicada: true, youtubeId: VIDEO_B, duracionMin: 45,
    titulo: 'Bufanda sencilla: cómo empezar',
    descripcion: 'Elegimos la lana, calculamos los puntos de inicio y tejemos los primeros centímetros.',
    creadoEn: '2026-10-26T15:00:00.000Z',
  },
  {
    id: 'c-005', nivel: 'intermedio', orden: 2, publicada: false, youtubeId: VIDEO_A, duracionMin: 45,
    titulo: 'Cuadro a crochet (borrador)',
    descripcion: 'Clase en preparación. Solo la ve el equipo hasta que se publique.',
    creadoEn: '2026-11-02T15:00:00.000Z',
  },
];
