import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PantallaCarga from '../components/PantallaCarga';

export default function RutaProtegida() {
  const { usuario, cargando } = useAuth();
  const ubicacion = useLocation();
  if (cargando) return <PantallaCarga />;
  if (!usuario) return <Navigate to="/ingresar" replace state={{ desde: ubicacion.pathname }} />;
  return <Outlet />;
}
