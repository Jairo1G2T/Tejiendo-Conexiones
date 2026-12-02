import env from '../../config/env';
import { leer, guardar } from '../../utils/almacenamiento';
import { USUARIOS_MOCK, CLASES_MOCK } from './datos';

export const esperar = (ms = env.retrasoMockMs) => new Promise((r) => setTimeout(r, ms));

/** "Tabla" guardada en localStorage, con sus datos iniciales */
const tabla = (nombre, inicial) => ({
  todos: () => leer(`ciam.${nombre}`) ?? structuredClone(inicial),
  guardar: (lista) => guardar(`ciam.${nombre}`, lista),
});

export const usuarios = tabla('usuarios', USUARIOS_MOCK);
export const clases = tabla('clases', CLASES_MOCK);
export const vistas = tabla('vistas', [{ usuarioId: 'u-001', claseId: 'c-001' }]);

export const sinClave = ({ clave, ...resto }) => resto;
