import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PreferenciasProvider } from './context/PreferenciasContext';
import RutaProtegida from './routes/RutaProtegida';
import RutaEquipo from './routes/RutaEquipo';
import Marco from './components/Marco';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import Clase from './pages/Clase';
import Perfil from './pages/Perfil';
import AdministrarClases from './pages/AdministrarClases';
import NoEncontrado from './pages/NoEncontrado';

export default function App() {
  return (
    <PreferenciasProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/ingresar" element={<Login />} />
            <Route element={<RutaProtegida />}>
              <Route element={<Marco />}>
                <Route index element={<Inicio />} />
                <Route path="clases/:id" element={<Clase />} />
                <Route path="perfil" element={<Perfil />} />
                <Route element={<RutaEquipo />}>
                  <Route path="administrar-clases" element={<AdministrarClases />} />
                </Route>
              </Route>
            </Route>
            <Route path="*" element={<NoEncontrado />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </PreferenciasProvider>
  );
}
