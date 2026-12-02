import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { clases as clasesApi } from '../services';
import { esEquipo, nombreNivel } from '../data/niveles';
import { ordenarClases, textoDuracion } from '../utils/clases';
import { embedYoutube } from '../utils/youtube';
import Aviso from '../components/Aviso';

export default function Clase() {
  const { id } = useParams();
  const { usuario } = useAuth();
  const equipo = esEquipo(usuario);
  const [clase, setClase] = useState(null);
  const [hermanas, setHermanas] = useState([]);
  const [vista, setVista] = useState(false);
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const refTitulo = useRef(null);

  useEffect(() => {
    let activo = true;
    setClase(null);
    setError('');
    setMensaje('');
    Promise.all([
      clasesApi.obtenerClase(id),
      clasesApi.listarClases({ incluirOcultas: equipo }),
      clasesApi.listarVistas(usuario.id),
    ])
      .then(([c, lista, vistas]) => {
        if (!activo) return;
        if (!c.publicada && !equipo) throw new Error('Esta clase todavía no está disponible.');
        setClase(c);
        setHermanas(ordenarClases(lista.filter((x) => x.nivel === c.nivel)));
        setVista(vistas.includes(c.id));
        requestAnimationFrame(() => refTitulo.current?.focus());
      })
      .catch((e) => activo && setError(e.message));
    return () => {
      activo = false;
    };
  }, [id, usuario.id, equipo]);

  if (error) {
    return (
      <div className="pagina">
        <Aviso tipo="error">{error}</Aviso>
        <Link to="/" className="boton boton--principal">
          Volver a mis clases
        </Link>
      </div>
    );
  }
  if (!clase) return <p className="cargando" role="status">Cargando la clase…</p>;

  const posicion = hermanas.findIndex((c) => c.id === clase.id);
  const anterior = hermanas[posicion - 1];
  const siguiente = hermanas[posicion + 1];

  const alternarVista = async () => {
    setGuardando(true);
    setMensaje('');
    try {
      await clasesApi.marcarVista(usuario.id, clase.id, !vista);
      setVista(!vista);
      setMensaje(!vista ? 'Marcaste esta clase como vista.' : 'Quitaste la marca de vista.');
    } catch (e) {
      setMensaje(e.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <article className="pagina clase">
      <Link to="/" className="volver">
        <span aria-hidden="true">←</span> Volver a mis clases
      </Link>

      <header>
        <p className="clase__ubicacion">
          {nombreNivel(clase.nivel)}, clase {posicion + 1} de {hermanas.length}
        </p>
        <h1 className="titulo" ref={refTitulo} tabIndex={-1}>
          {clase.titulo}
        </h1>
        {clase.duracionMin && <p className="clase__duracion">Dura {textoDuracion(clase.duracionMin)}</p>}
      </header>

      {!clase.publicada && (
        <Aviso tipo="error">Esta clase está oculta. Los participantes todavía no la ven.</Aviso>
      )}

      <div className="video">
        <iframe
          src={embedYoutube(clase.youtubeId)}
          title={`Video de la clase: ${clase.titulo}`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <p className="clase__consejo">
        Toca el video para empezar. Para verlo más grande, usa el botón de pantalla completa en la
        esquina del video. Puedes pausarlo y repetirlo las veces que quieras.
      </p>

      <div className="clase__marcar">
        <button
          type="button"
          className={`boton ${vista ? 'boton--contorno' : 'boton--principal'}`}
          onClick={alternarVista}
          disabled={guardando}
          aria-pressed={vista}
        >
          {guardando ? 'Guardando…' : vista ? '✓ Clase vista. Quitar marca' : 'Ya terminé esta clase'}
        </button>
        <p role="status" className="clase__mensaje">
          {mensaje}
        </p>
      </div>

      {clase.descripcion && (
        <section className="tarjeta" aria-labelledby="titulo-descripcion">
          <h2 id="titulo-descripcion" className="subtitulo">
            De qué trata esta clase
          </h2>
          <p className="clase__descripcion">{clase.descripcion}</p>
        </section>
      )}

      {(anterior || siguiente) && (
        <nav className="clase__navegacion" aria-label="Otras clases de este nivel">
          {anterior ? (
            <Link to={`/clases/${anterior.id}`} className="paso paso--anterior">
              <span className="paso__texto">Clase anterior</span>
              <span className="paso__titulo">{anterior.titulo}</span>
            </Link>
          ) : (
            <span />
          )}
          {siguiente && (
            <Link to={`/clases/${siguiente.id}`} className="paso paso--siguiente">
              <span className="paso__texto">Siguiente clase</span>
              <span className="paso__titulo">{siguiente.titulo}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
