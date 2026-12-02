import { Link } from 'react-router-dom';
import Miniatura from './Miniatura';
import { textoDuracion } from '../utils/clases';

export default function ClaseTarjeta({ clase, numero, vista }) {
  return (
    <Link to={`/clases/${clase.id}`} className={`clase-tarjeta${vista ? ' clase-tarjeta--vista' : ''}`}>
      <span className="clase-tarjeta__imagen">
        <Miniatura youtubeId={clase.youtubeId} />
        <span className="clase-tarjeta__play" aria-hidden="true" />
        {vista && <span className="clase-tarjeta__sello">✓ Ya la viste</span>}
      </span>
      <span className="clase-tarjeta__cuerpo">
        <span className="clase-tarjeta__numero">Clase {numero}</span>
        <span className="clase-tarjeta__titulo">{clase.titulo}</span>
        <span className="clase-tarjeta__duracion">{textoDuracion(clase.duracionMin)}</span>
      </span>
    </Link>
  );
}
