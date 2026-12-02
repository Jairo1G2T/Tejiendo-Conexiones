import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { esEquipo } from '../data/niveles';

/** Solo instructora y administradores. (La base de datos también lo exige.) */
export default function RutaEquipo() {
  const { usuario } = useAuth();
  return esEquipo(usuario) ? <Outlet /> : <Navigate to="/" replace />;
}
