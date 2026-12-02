import { NIVELES } from '../data/niveles';

const ordenNivel = (nivel) => NIVELES.findIndex((n) => n.id === nivel);

export function ordenarClases(lista) {
  return [...lista].sort((a, b) => ordenNivel(a.nivel) - ordenNivel(b.nivel) || a.orden - b.orden);
}

/** Devuelve [{ nivel, clases }] en el orden del taller */
export function agruparPorNivel(lista) {
  return NIVELES.map((nivel) => ({
    nivel,
    clases: ordenarClases(lista.filter((c) => c.nivel === nivel.id)),
  }));
}

export function textoDuracion(min) {
  if (!min) return '';
  if (min < 60) return `${min} minutos`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h} h${m ? ` ${m} min` : ''}`;
}
