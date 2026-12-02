import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { leer, guardar } from '../utils/almacenamiento';

/** Tamaño de letra elegido por la persona. Se aplica a toda la página. */
export const TAMANOS = [
  { id: 'normal', etiqueta: 'Letra normal' },
  { id: 'grande', etiqueta: 'Letra grande' },
  { id: 'muy-grande', etiqueta: 'Letra muy grande' },
];

const PreferenciasContext = createContext(null);

export function PreferenciasProvider({ children }) {
  const [tamano, setTamano] = useState(() => leer('ciam.tamanoLetra') ?? 'normal');

  useEffect(() => {
    document.documentElement.dataset.tamano = tamano;
    guardar('ciam.tamanoLetra', tamano);
  }, [tamano]);

  const valor = useMemo(() => ({ tamano, setTamano }), [tamano]);
  return <PreferenciasContext.Provider value={valor}>{children}</PreferenciasContext.Provider>;
}

export function usePreferencias() {
  const contexto = useContext(PreferenciasContext);
  if (!contexto) throw new Error('usePreferencias debe usarse dentro de <PreferenciasProvider>');
  return contexto;
}
