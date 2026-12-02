import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { clases as clasesApi } from '../services';
import { NIVELES } from '../data/niveles';
import { agruparPorNivel, textoDuracion } from '../utils/clases';
import { extraerIdYoutube } from '../utils/youtube';
import Miniatura from '../components/Miniatura';
import { soloDigitos, validarClase } from '../utils/validaciones';
import Campo from '../components/Campo';
import Aviso from '../components/Aviso';

const FORMULARIO_VACIO = {
  enlace: '',
  titulo: '',
  descripcion: '',
  nivel: 'inicial',
  duracion: '45',
  publicada: true,
};

const OPCIONES_NIVEL = NIVELES.map((n) => ({ valor: n.id, etiqueta: n.nombre }));

/** Página del equipo para publicar las clases grabadas (videos de YouTube). */
export default function AdministrarClases() {
  const [lista, setLista] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const refFormulario = useRef(null);
  const refTituloForm = useRef(null);

  const recargar = () =>
    clasesApi
      .listarClases({ incluirOcultas: true })
      .then(setLista)
      .catch((e) => setMensaje({ tipo: 'error', texto: e.message }))
      .finally(() => setCargando(false));

  useEffect(() => {
    recargar();
  }, []);

  const idYoutube = extraerIdYoutube(formulario.enlace);

  const cambiar = (campo, limpiar) => (e) => {
    const valor = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormulario((f) => ({ ...f, [campo]: limpiar ? limpiar(valor) : valor }));
  };

  const reiniciar = () => {
    setFormulario(FORMULARIO_VACIO);
    setEditandoId(null);
    setErrores({});
  };

  const editar = (clase) => {
    setFormulario({
      enlace: `https://youtu.be/${clase.youtubeId}`,
      titulo: clase.titulo,
      descripcion: clase.descripcion ?? '',
      nivel: clase.nivel,
      duracion: String(clase.duracionMin ?? ''),
      publicada: clase.publicada,
    });
    setEditandoId(clase.id);
    setErrores({});
    setMensaje(null);
    refFormulario.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    refTituloForm.current?.focus({ preventScroll: true });
  };

  const guardar = async (e) => {
    e.preventDefault();
    const nuevosErrores = validarClase(formulario, idYoutube);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length) {
      setMensaje({ tipo: 'error', texto: 'Hay datos por corregir. Revisa los campos marcados.' });
      return;
    }
    const datos = {
      titulo: formulario.titulo.trim(),
      descripcion: formulario.descripcion.trim(),
      nivel: formulario.nivel,
      youtubeId: idYoutube,
      duracionMin: Number(formulario.duracion),
      publicada: formulario.publicada,
    };
    setGuardando(true);
    try {
      if (editandoId) {
        await clasesApi.actualizarClase(editandoId, datos);
        setMensaje({ tipo: 'exito', texto: `Guardaste los cambios de "${datos.titulo}".` });
      } else {
        await clasesApi.crearClase(datos);
        setMensaje({
          tipo: 'exito',
          texto: datos.publicada
            ? `Publicaste "${datos.titulo}". Los participantes ya pueden verla.`
            : `Guardaste "${datos.titulo}" como oculta.`,
        });
      }
      reiniciar();
      await recargar();
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    } finally {
      setGuardando(false);
    }
  };

  const alternarPublicada = async (clase) => {
    try {
      await clasesApi.actualizarClase(clase.id, { publicada: !clase.publicada });
      setMensaje({
        tipo: 'exito',
        texto: clase.publicada ? `Ocultaste "${clase.titulo}".` : `Publicaste "${clase.titulo}".`,
      });
      await recargar();
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    }
  };

  const eliminar = async (clase) => {
    if (!window.confirm(`¿Eliminar la clase "${clase.titulo}"? No se puede deshacer.`)) return;
    try {
      await clasesApi.eliminarClase(clase.id);
      if (editandoId === clase.id) reiniciar();
      setMensaje({ tipo: 'exito', texto: `Eliminaste "${clase.titulo}".` });
      await recargar();
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    }
  };

  return (
    <div className="pagina">
      <header className="pagina__cabecera">
        <h1 className="titulo">Administrar clases</h1>
        <p className="pagina__bajada">
          Sube la grabación a YouTube como video <strong>no listado</strong>, copia el enlace y
          pégalo aquí.
        </p>
      </header>

      {mensaje && <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso>}

      <form ref={refFormulario} onSubmit={guardar} noValidate className="tarjeta formulario-clase">
        <h2 className="subtitulo" ref={refTituloForm} tabIndex={-1}>
          {editandoId ? 'Editar clase' : 'Agregar una clase'}
        </h2>

        <div className="formulario-clase__columnas">
          <div>
            <Campo
              etiqueta="Enlace del video de YouTube"
              ayuda="Ejemplo: https://youtu.be/abc123XYZ00"
              error={errores.enlace}
              type="url"
              inputMode="url"
              value={formulario.enlace}
              onChange={cambiar('enlace')}
            />
            <Campo
              etiqueta="Título de la clase"
              error={errores.titulo}
              maxLength={120}
              value={formulario.titulo}
              onChange={cambiar('titulo')}
            />
            <Campo
              etiqueta="Qué se aprende (opcional)"
              ayuda="Una o dos frases. Se muestran debajo del video."
              como="textarea"
              rows={3}
              value={formulario.descripcion}
              onChange={cambiar('descripcion')}
            />
            <div className="formulario-clase__fila">
              <Campo
                etiqueta="Nivel"
                como="select"
                opciones={OPCIONES_NIVEL}
                value={formulario.nivel}
                onChange={cambiar('nivel')}
              />
              <Campo
                etiqueta="Duración (minutos)"
                error={errores.duracion}
                inputMode="numeric"
                maxLength={3}
                value={formulario.duracion}
                onChange={cambiar('duracion', soloDigitos)}
              />
            </div>
            <label className="casilla">
              <input type="checkbox" checked={formulario.publicada} onChange={cambiar('publicada')} />
              <span>Mostrar a los participantes</span>
            </label>
          </div>

          <div className="vista-previa" aria-live="polite">
            <p className="vista-previa__titulo">Vista previa</p>
            {idYoutube ? (
              <>
                <Miniatura key={idYoutube} youtubeId={idYoutube} alt="Miniatura del video" className="vista-previa__imagen" />
                <p className="vista-previa__nota">Video reconocido. Así se verá en la lista de clases.</p>
              </>
            ) : (
              <div className="vista-previa__vacia">
                Pega un enlace de YouTube para ver aquí la miniatura del video.
              </div>
            )}
          </div>
        </div>

        <div className="acciones">
          <button type="submit" className="boton boton--principal" disabled={guardando}>
            {guardando
              ? 'Guardando…'
              : editandoId
                ? 'Guardar cambios'
                : formulario.publicada
                  ? 'Publicar clase'
                  : 'Guardar como oculta'}
          </button>
          {editandoId && (
            <button type="button" className="boton boton--contorno" onClick={reiniciar}>
              Cancelar edición
            </button>
          )}
        </div>
      </form>

      {cargando ? (
        <p className="cargando" role="status">Cargando clases…</p>
      ) : (
        agruparPorNivel(lista).map(({ nivel, clases }) => (
          <section key={nivel.id} aria-labelledby={`admin-${nivel.id}`}>
            <h2 id={`admin-${nivel.id}`} className="subtitulo">
              {nivel.nombre} <span className="contador">({clases.length})</span>
            </h2>
            {clases.length === 0 ? (
              <p className="nivel__vacio">Sin clases todavía.</p>
            ) : (
              <ul className="lista-admin">
                {clases.map((clase, i) => (
                  <li key={clase.id} className={`fila-admin${editandoId === clase.id ? ' fila-admin--editando' : ''}`}>
                    <Miniatura youtubeId={clase.youtubeId} className="fila-admin__imagen" />
                    <div className="fila-admin__datos">
                      <p className="fila-admin__titulo">
                        {i + 1}. {clase.titulo}
                      </p>
                      <p className="fila-admin__meta">
                        <span className={`estado estado--${clase.publicada ? 'publicada' : 'oculta'}`}>
                          {clase.publicada ? 'Publicada' : 'Oculta'}
                        </span>
                        {textoDuracion(clase.duracionMin)}
                      </p>
                    </div>
                    <div className="fila-admin__acciones">
                      <Link to={`/clases/${clase.id}`} className="boton boton--chico boton--contorno">
                        Ver
                      </Link>
                      <button type="button" className="boton boton--chico boton--contorno" onClick={() => editar(clase)}>
                        Editar
                      </button>
                      <button type="button" className="boton boton--chico boton--contorno" onClick={() => alternarPublicada(clase)}>
                        {clase.publicada ? 'Ocultar' : 'Publicar'}
                      </button>
                      <button type="button" className="boton boton--chico boton--peligro" onClick={() => eliminar(clase)}>
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))
      )}
    </div>
  );
}
