import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { clases as clasesApi } from '../services';
import { esEquipo, nombreNivel } from '../data/niveles';
import { agruparPorNivel, textoDuracion } from '../utils/clases';
import Miniatura from '../components/Miniatura';
import { primerNombre } from '../utils/formato';
import ClaseTarjeta from '../components/ClaseTarjeta';
import Aviso from '../components/Aviso';

export default function Inicio() {
  const { usuario } = useAuth();
  const [lista, setLista] = useState([]);
  const [vistas, setVistas] = useState(new Set());
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    Promise.all([clasesApi.listarClases(), clasesApi.listarVistas(usuario.id)])
      .then(([clases, idsVistas]) => {
        if (!activo) return;
        setLista(clases);
        setVistas(new Set(idsVistas));
      })
      .catch((e) => activo && setError(e.message))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, [usuario.id]);

  const grupos = agruparPorNivel(lista);
  const pendientes = lista.filter((c) => !vistas.has(c.id));
  const proxima = pendientes.find((c) => c.nivel === usuario.nivel) ?? pendientes[0];

  return (
    <div className="pagina">
      <header className="pagina__cabecera">
        <h1 className="titulo titulo--grande">Hola, {primerNombre(usuario.nombres)}</h1>
        <p className="pagina__bajada">
          Aquí están las clases del taller. Puedes verlas y repetirlas las veces que necesites.
        </p>
        {esEquipo(usuario) && (
          <Link to="/administrar-clases" className="boton boton--secundario pagina__accion">
            Agregar una clase
          </Link>
        )}
      </header>

      {error && <Aviso tipo="error">{error}</Aviso>}
      {cargando && <p className="cargando" role="status">Cargando tus clases…</p>}

      {!cargando && !error && proxima && (
        <section aria-labelledby="titulo-proxima">
          <h2 id="titulo-proxima" className="subtitulo">
            Tu próxima clase
          </h2>
          <Link to={`/clases/${proxima.id}`} className="proxima">
            <span className="proxima__imagen">
              <Miniatura youtubeId={proxima.youtubeId} />
              <span className="clase-tarjeta__play" aria-hidden="true" />
            </span>
            <span className="proxima__cuerpo">
              <span className="proxima__nivel">{nombreNivel(proxima.nivel)}</span>
              <span className="proxima__titulo">{proxima.titulo}</span>
              <span className="proxima__duracion">{textoDuracion(proxima.duracionMin)}</span>
              <span className="boton boton--principal proxima__boton">Ver la clase</span>
            </span>
          </Link>
        </section>
      )}

      {!cargando && !error && lista.length > 0 && !proxima && (
        <Aviso tipo="exito">Ya viste todas las clases publicadas. ¡Muy bien!</Aviso>
      )}

      {!cargando &&
        !error &&
        grupos.map(({ nivel, clases }) => {
          const vistasNivel = clases.filter((c) => vistas.has(c.id)).length;
          const esSuNivel = nivel.id === usuario.nivel && !esEquipo(usuario);
          return (
            <section key={nivel.id} className="nivel" aria-labelledby={`nivel-${nivel.id}`}>
              <header className="nivel__cabecera">
                <div>
                  <h2 id={`nivel-${nivel.id}`} className="subtitulo nivel__titulo">
                    {nivel.nombre}
                    {esSuNivel && <span className="etiqueta">Tu nivel</span>}
                  </h2>
                  <p className="nivel__descripcion">{nivel.descripcion}</p>
                </div>
                {clases.length > 0 && (
                  <p className="nivel__avance">
                    Viste {vistasNivel} de {clases.length}
                  </p>
                )}
              </header>

              {clases.length > 0 ? (
                <ul className="rejilla-clases">
                  {clases.map((clase, i) => (
                    <li key={clase.id}>
                      <ClaseTarjeta clase={clase} numero={i + 1} vista={vistas.has(clase.id)} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="nivel__vacio">
                  Todavía no hay clases de este nivel. Aparecerán aquí cuando la profesora las
                  publique.
                </p>
              )}
            </section>
          );
        })}
    </div>
  );
}
