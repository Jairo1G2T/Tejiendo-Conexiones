import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { esEquipo } from '../data/niveles';
import env from '../config/env';
import Ovillo from './Ovillo';
import ControlLetra from './ControlLetra';

/** Estructura común de las páginas internas: encabezado, contenido y pie. */
export default function Marco() {
  const { usuario, salir } = useAuth();
  const navegar = useNavigate();
  const { pathname } = useLocation();
  const enClases = pathname === '/' || pathname.startsWith('/clases');

  const manejarSalida = async () => {
    await salir();
    navegar('/ingresar', { replace: true });
  };

  return (
    <div className="marco">
      <a className="saltar" href="#contenido">
        Ir al contenido
      </a>

      {env.usarMocks && (
        <p className="franja-demo">
          Modo demostración: los cambios se guardan solo en este navegador.
        </p>
      )}

      <header className="encabezado">
        <div className="encabezado__interior">
          <NavLink to="/" className="marca" aria-label={`${env.nombreApp}, ir a mis clases`}>
            <Ovillo tamano={52} />
            <span className="marca__texto">
              <span className="marca__nombre">{env.nombreApp}</span>
              <span className="marca__lugar">CIAM La Molina</span>
            </span>
          </NavLink>

          <nav className="navegacion" aria-label="Principal">
            <Link
              to="/"
              className={`navegacion__enlace${enClases ? ' active' : ''}`}
              aria-current={enClases ? 'page' : undefined}
            >
              <span aria-hidden="true">▶</span> Mis clases
            </Link>
            <NavLink to="/perfil" className="navegacion__enlace">
              <span aria-hidden="true">☺</span> Mi perfil
            </NavLink>
            {esEquipo(usuario) && (
              <NavLink to="/administrar-clases" className="navegacion__enlace">
                <span aria-hidden="true">✎</span> Administrar clases
              </NavLink>
            )}
          </nav>

          <div className="encabezado__acciones">
            <ControlLetra />
            <button type="button" className="boton boton--contorno" onClick={manejarSalida}>
              Salir
            </button>
          </div>
        </div>
        <div className="banda-tejido" aria-hidden="true" />
      </header>

      <main id="contenido" className="contenido" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="pie">
        <p>
          ¿Tienes dudas? Escribe al grupo de WhatsApp del taller o acércate al Centro del Adulto
          Mayor de La Molina.
        </p>
      </footer>
    </div>
  );
}
