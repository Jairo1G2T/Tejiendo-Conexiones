/** Ovillo de lana con aguja: el logo del proyecto */
export default function Ovillo({ tamano = 48, className = '', invertido = false }) {
  const bola = invertido ? 'var(--mostaza)' : 'var(--pino)';
  const hilo = invertido ? 'var(--pino-oscuro)' : 'var(--mostaza)';
  return (
    <svg
      className={className}
      width={tamano}
      height={tamano}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="30" cy="34" r="24" fill={bola} />
      <path
        d="M10 26c12 2 26 10 34 26M8 38c12-2 26 2 34 14M18 13c8 8 18 24 20 44M40 12c-4 10-4 26 2 40"
        fill="none"
        stroke={hilo}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M46 6l14 14" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 54c4 2 8 1 10-2" fill="none" stroke={hilo} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
