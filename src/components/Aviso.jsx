/** Mensaje de éxito o error, anunciado por lectores de pantalla. */
export default function Aviso({ tipo = 'exito', children, ...props }) {
  const esError = tipo === 'error';
  return (
    <div className={`aviso aviso--${tipo}`} role={esError ? 'alert' : 'status'} {...props}>
      <span className="aviso__icono" aria-hidden="true">
        {esError ? '!' : '✓'}
      </span>
      <div>{children}</div>
    </div>
  );
}
