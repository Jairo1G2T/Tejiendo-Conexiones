import { TAMANOS, usePreferencias } from '../context/PreferenciasContext';

export default function ControlLetra() {
  const { tamano, setTamano } = usePreferencias();
  return (
    <div className="control-letra" role="group" aria-label="Tamaño de letra">
      <span className="control-letra__texto" aria-hidden="true">Letra</span>
      {TAMANOS.map((t, i) => (
        <button
          key={t.id}
          type="button"
          className={`control-letra__boton control-letra__boton--${i}`}
          aria-pressed={tamano === t.id}
          aria-label={t.etiqueta}
          title={t.etiqueta}
          onClick={() => setTamano(t.id)}
        >
          A
        </button>
      ))}
    </div>
  );
}
