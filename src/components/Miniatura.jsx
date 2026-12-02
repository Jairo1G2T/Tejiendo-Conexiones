import { useState } from 'react';
import { miniaturaYoutube } from '../utils/youtube';

/** Miniatura de YouTube que, si no carga (sin internet, video borrado), deja un fondo liso. */
export default function Miniatura({ youtubeId, className = '', alt = '' }) {
  const [fallo, setFallo] = useState(false);
  if (fallo) return <span className={`miniatura-vacia ${className}`} aria-hidden="true" />;
  return (
    <img
      src={miniaturaYoutube(youtubeId)}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFallo(true)}
    />
  );
}
