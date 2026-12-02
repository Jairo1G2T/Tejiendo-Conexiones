import { useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import env, { esDesarrollo } from '../config/env';
import { USUARIOS_MOCK } from '../services/mock/datos';
import { soloDigitos, validarLogin } from '../utils/validaciones';
import Campo from '../components/Campo';
import Aviso from '../components/Aviso';
import Ovillo from '../components/Ovillo';
import ControlLetra from '../components/ControlLetra';
import PantallaCarga from '../components/PantallaCarga';

/** RM-001 · Login con identidad digital (DNI + contraseña) */
export default function Login() {
  const { usuario, cargando: verificando, entrar } = useAuth();
  const navegar = useNavigate();
  const ubicacion = useLocation();
  const destino = ubicacion.state?.desde ?? '/';

  const [dni, setDni] = useState('');
  const [clave, setClave] = useState('');
  const [verClave, setVerClave] = useState(false);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);
  const refDni = useRef(null);

  if (verificando) return <PantallaCarga />;
  if (usuario) return <Navigate to={destino} replace />;

  const enviar = async (evento) => {
    evento.preventDefault();
    setErrorGeneral('');
    const nuevosErrores = validarLogin({ dni, clave });
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length) {
      if (nuevosErrores.dni) refDni.current?.focus();
      return;
    }
    setCargando(true);
    try {
      await entrar(dni, clave);
      navegar(destino, { replace: true });
    } catch (error) {
      setErrorGeneral(error.message);
      setCargando(false);
    }
  };

  const usarCuentaPrueba = (cuenta) => {
    setDni(cuenta.dni);
    setClave(cuenta.clave);
    setErrores({});
    setErrorGeneral('');
  };

  return (
    <div className="ingreso">
      <section className="ingreso__portada">
        <div className="ingreso__portada-interior">
          <Ovillo tamano={88} className="ingreso__ovillo" invertido />
          <p className="ingreso__marca">{env.nombreApp}</p>
          <p className="ingreso__lema">
            Las clases de tejido del parque, para repasarlas desde casa las veces que quieras.
          </p>
          <p className="ingreso__ciam">Centro del Adulto Mayor · La Molina</p>
        </div>
      </section>

      <section className="ingreso__formulario">
        <div className="ingreso__barra">
          <ControlLetra />
        </div>

        <div className="ingreso__caja">
          <h1 className="titulo">Ingresa a tus clases</h1>
          <p className="ingreso__indicacion">
            Usa tu número de DNI y la contraseña que te dio el CIAM.
          </p>

          {errorGeneral && <Aviso tipo="error">{errorGeneral}</Aviso>}

          <form onSubmit={enviar} noValidate>
            <Campo
              ref={refDni}
              etiqueta="Número de DNI"
              ayuda="Son los 8 números de tu documento."
              error={errores.dni}
              name="dni"
              inputMode="numeric"
              autoComplete="username"
              maxLength={8}
              value={dni}
              onChange={(e) => setDni(soloDigitos(e.target.value))}
            />

            <Campo
              etiqueta="Contraseña"
              error={errores.clave}
              name="clave"
              type={verClave ? 'text' : 'password'}
              autoComplete="current-password"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
            >
              <button
                type="button"
                className="campo__boton"
                aria-pressed={verClave}
                onClick={() => setVerClave((v) => !v)}
              >
                {verClave ? 'Ocultar' : 'Mostrar'}
              </button>
            </Campo>

            <button type="submit" className="boton boton--principal boton--ancho" disabled={cargando}>
              {cargando ? 'Ingresando…' : 'Ingresar'}
            </button>
          </form>

          <p className="ingreso__ayuda">
            ¿Olvidaste tu contraseña? Escribe al grupo de WhatsApp del taller y el equipo te ayudará.
          </p>

          {esDesarrollo && env.usarMocks && (
            <details className="cuentas-prueba">
              <summary>Cuentas de prueba (solo en desarrollo)</summary>
              <ul>
                {USUARIOS_MOCK.map((c) => (
                  <li key={c.id}>
                    <button type="button" className="enlace" onClick={() => usarCuentaPrueba(c)}>
                      {c.nombres} {c.apellidos.split(' ')[0]} ({c.rol})
                    </button>
                    <span>
                      DNI {c.dni} · clave {c.clave}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>
    </div>
  );
}
