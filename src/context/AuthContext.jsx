import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { auth } from '../services';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    auth
      .obtenerSesionActual()
      .then((u) => activo && setUsuario(u))
      .catch(() => activo && setUsuario(null))
      .finally(() => activo && setCargando(false));
    const dejarDeEscuchar = auth.escucharCambios(() => setUsuario(null));
    return () => {
      activo = false;
      dejarDeEscuchar();
    };
  }, []);

  const entrar = useCallback(async (dni, clave) => {
    const u = await auth.iniciarSesion(dni, clave);
    setUsuario(u);
    return u;
  }, []);

  const salir = useCallback(async () => {
    await auth.cerrarSesion();
    setUsuario(null);
  }, []);

  const valor = useMemo(
    () => ({ usuario, cargando, entrar, salir, actualizarUsuario: setUsuario }),
    [usuario, cargando, entrar, salir],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return contexto;
}
