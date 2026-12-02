import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { NIVELES } from '../data/niveles';
import { perfiles } from '../services';
import { calcularEdad, formatearFecha, formatearTelefono, iniciales } from '../utils/formato';
import { soloDigitos, validarPerfil } from '../utils/validaciones';
import Campo from '../components/Campo';
import Aviso from '../components/Aviso';

const aFormulario = (u) => ({
  telefono: u.telefono ?? '',
  correo: u.correo ?? '',
  direccion: u.direccion ?? '',
  emergenciaNombre: u.emergenciaNombre ?? '',
  emergenciaParentesco: u.emergenciaParentesco ?? '',
  emergenciaTelefono: u.emergenciaTelefono ?? '',
});

function Dato({ etiqueta, valor, vacio = 'Sin registrar' }) {
  return (
    <div className="dato">
      <dt className="dato__etiqueta">{etiqueta}</dt>
      <dd className={`dato__valor${valor ? '' : ' dato__valor--vacio'}`}>{valor || vacio}</dd>
    </div>
  );
}

/** RM-002 · Consulta y actualización de datos personales */
export default function Perfil() {
  const { usuario, actualizarUsuario } = useAuth();
  const [perfil, setPerfil] = useState(null);
  const [errorCarga, setErrorCarga] = useState('');
  const [editando, setEditando] = useState(false);
  const [formulario, setFormulario] = useState(null);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const refTitulo = useRef(null);

  useEffect(() => {
    let activo = true;
    perfiles.obtenerPerfil(usuario.id)
      .then((p) => activo && setPerfil(p))
      .catch((e) => activo && setErrorCarga(e.message));
    return () => {
      activo = false;
    };
  }, [usuario.id]);

  if (errorCarga) return <Aviso tipo="error">{errorCarga}</Aviso>;
  if (!perfil) return <p className="cargando">Cargando tus datos…</p>;

  const nivel = NIVELES.find((n) => n.id === perfil.nivel);
  const edad = calcularEdad(perfil.fechaNacimiento);

  const empezarEdicion = () => {
    setFormulario(aFormulario(perfil));
    setErrores({});
    setMensaje(null);
    setEditando(true);
  };

  const cancelar = () => {
    setEditando(false);
    setErrores({});
    refTitulo.current?.focus();
  };

  const cambiar = (campo, limpiar) => (e) => {
    const valor = limpiar ? limpiar(e.target.value) : e.target.value;
    setFormulario((f) => ({ ...f, [campo]: valor }));
  };

  const guardar = async (e) => {
    e.preventDefault();
    const nuevosErrores = validarPerfil(formulario);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length) {
      setMensaje({ tipo: 'error', texto: 'Hay datos por corregir. Revisa los campos marcados.' });
      return;
    }
    setGuardando(true);
    try {
      const actualizado = await perfiles.actualizarPerfil(usuario.id, formulario);
      setPerfil(actualizado);
      actualizarUsuario(actualizado);
      setEditando(false);
      setMensaje({ tipo: 'exito', texto: 'Tus datos se guardaron.' });
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    } finally {
      setGuardando(false);
      refTitulo.current?.focus();
    }
  };

  return (
    <div className="pagina pagina--angosta">
      <header className="perfil-cabecera">
        <span className="perfil-cabecera__avatar" aria-hidden="true">
          {iniciales(perfil.nombres, perfil.apellidos)}
        </span>
        <div>
          <h1 className="titulo" ref={refTitulo} tabIndex={-1}>
            {perfil.nombres} {perfil.apellidos}
          </h1>
          <p className="perfil-cabecera__rol">
            {perfil.rol === 'instructora'
              ? 'Instructora del taller'
              : perfil.rol === 'admin'
                ? 'Equipo de soporte'
                : `Participante del ${nivel?.nombre}`}
          </p>
        </div>
      </header>

      {mensaje && <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso>}

      <section className="tarjeta" aria-labelledby="titulo-personales">
        <h2 id="titulo-personales" className="subtitulo">
          Datos personales
        </h2>
        <dl className="datos">
          <Dato etiqueta="Nombres" valor={perfil.nombres} />
          <Dato etiqueta="Apellidos" valor={perfil.apellidos} />
          <Dato etiqueta="DNI" valor={perfil.dni} />
          <Dato
            etiqueta="Fecha de nacimiento"
            valor={`${formatearFecha(perfil.fechaNacimiento)}${edad ? ` (${edad} años)` : ''}`}
          />
        </dl>
        <p className="nota">Para corregir estos datos, acércate al CIAM con tu DNI.</p>
      </section>

      {!editando ? (
        <>
          <section className="tarjeta" aria-labelledby="titulo-contacto">
            <h2 id="titulo-contacto" className="subtitulo">
              Cómo comunicarnos contigo
            </h2>
            <dl className="datos">
              <Dato etiqueta="Celular" valor={formatearTelefono(perfil.telefono)} />
              <Dato etiqueta="Correo" valor={perfil.correo} />
              <Dato etiqueta="Dirección" valor={perfil.direccion} />
            </dl>
          </section>

          <section className="tarjeta" aria-labelledby="titulo-emergencia">
            <h2 id="titulo-emergencia" className="subtitulo">
              Contacto en caso de emergencia
            </h2>
            <dl className="datos">
              <Dato etiqueta="Nombre" valor={perfil.emergenciaNombre} />
              <Dato etiqueta="Parentesco" valor={perfil.emergenciaParentesco} />
              <Dato etiqueta="Celular" valor={formatearTelefono(perfil.emergenciaTelefono)} />
            </dl>
          </section>

          <button type="button" className="boton boton--principal" onClick={empezarEdicion}>
            Actualizar mis datos
          </button>
        </>
      ) : (
        <form onSubmit={guardar} noValidate className="formulario-perfil">
          <fieldset className="tarjeta">
            <legend className="subtitulo">Cómo comunicarnos contigo</legend>
            <Campo
              etiqueta="Celular"
              ayuda="9 números, sin espacios."
              error={errores.telefono}
              inputMode="tel"
              autoComplete="tel"
              maxLength={9}
              value={formulario.telefono}
              onChange={cambiar('telefono', soloDigitos)}
            />
            <Campo
              etiqueta="Correo (opcional)"
              error={errores.correo}
              type="email"
              autoComplete="email"
              value={formulario.correo}
              onChange={cambiar('correo')}
            />
            <Campo
              etiqueta="Dirección"
              error={errores.direccion}
              autoComplete="street-address"
              value={formulario.direccion}
              onChange={cambiar('direccion')}
            />
          </fieldset>

          <fieldset className="tarjeta">
            <legend className="subtitulo">Contacto en caso de emergencia</legend>
            <Campo
              etiqueta="Nombre de la persona"
              error={errores.emergenciaNombre}
              value={formulario.emergenciaNombre}
              onChange={cambiar('emergenciaNombre')}
            />
            <Campo
              etiqueta="Parentesco (opcional)"
              ayuda="Por ejemplo: hija, esposo, vecina."
              value={formulario.emergenciaParentesco}
              onChange={cambiar('emergenciaParentesco')}
            />
            <Campo
              etiqueta="Celular de la persona"
              error={errores.emergenciaTelefono}
              inputMode="tel"
              maxLength={9}
              value={formulario.emergenciaTelefono}
              onChange={cambiar('emergenciaTelefono', soloDigitos)}
            />
          </fieldset>

          <div className="acciones">
            <button type="submit" className="boton boton--principal" disabled={guardando}>
              {guardando ? 'Guardando…' : 'Guardar cambios'}
            </button>
            <button type="button" className="boton boton--contorno" onClick={cancelar} disabled={guardando}>
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
