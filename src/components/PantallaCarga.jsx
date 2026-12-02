import Ovillo from './Ovillo';

export default function PantallaCarga({ texto = 'Cargando…' }) {
  return (
    <div className="pantalla-carga" role="status">
      <Ovillo tamano={64} className="pantalla-carga__ovillo" />
      <p>{texto}</p>
    </div>
  );
}
