import { Link } from 'react-router-dom';

export default function NoEncontrado() {
  return (
    <main className="no-encontrado">
      <h1 className="titulo">No encontramos esta página</h1>
      <p>Es posible que la dirección esté mal escrita.</p>
      <Link to="/" className="boton boton--principal">
        Volver al inicio
      </Link>
    </main>
  );
}
