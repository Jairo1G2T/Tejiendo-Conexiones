import { forwardRef, useId } from 'react';

/**
 * Campo de formulario grande, con ayuda y error asociados para lectores de pantalla.
 * como: 'input' (por defecto) | 'textarea' | 'select' (con `opciones`)
 */
const Campo = forwardRef(function Campo(
  { etiqueta, ayuda, error, como = 'input', opciones, children, ...props },
  ref,
) {
  const id = useId();
  const idAyuda = ayuda ? `${id}-ayuda` : undefined;
  const idError = error ? `${id}-error` : undefined;
  const describedBy = [idAyuda, idError].filter(Boolean).join(' ') || undefined;
  const Control = como;

  return (
    <div className={`campo${error ? ' campo--error' : ''}`}>
      <label className="campo__etiqueta" htmlFor={id}>
        {etiqueta}
      </label>
      {ayuda && (
        <p className="campo__ayuda" id={idAyuda}>
          {ayuda}
        </p>
      )}
      <div className="campo__control">
        <Control
          ref={ref}
          id={id}
          className={`campo__input campo__input--${como}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          {...props}
        >
          {opciones?.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.etiqueta}
            </option>
          ))}
        </Control>
        {children}
      </div>
      {error && (
        <p className="campo__error" id={idError}>
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      )}
    </div>
  );
});

export default Campo;
