/**
 * Acepta cualquier forma de enlace de YouTube (o el ID solo) y devuelve el ID
 * de 11 caracteres, o null si no lo reconoce.
 */
export function extraerIdYoutube(texto = '') {
  const valor = texto.trim();
  if (/^[\w-]{11}$/.test(valor)) return valor;
  try {
    const url = new URL(valor.startsWith('http') ? valor : `https://${valor}`);
    const host = url.hostname.replace(/^www\.|^m\./, '');
    if (host === 'youtu.be') return valido(url.pathname.slice(1));
    if (host.endsWith('youtube.com') || host === 'youtube-nocookie.com') {
      if (url.searchParams.get('v')) return valido(url.searchParams.get('v'));
      const partes = url.pathname.split('/').filter(Boolean);
      if (['embed', 'shorts', 'live', 'v'].includes(partes[0])) return valido(partes[1]);
    }
  } catch {
    /* no es una URL */
  }
  return null;
}

const valido = (id) => (/^[\w-]{11}$/.test(id ?? '') ? id : null);

export const miniaturaYoutube = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** youtube-nocookie no guarda cookies hasta que la persona reproduce el video */
export const embedYoutube = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&cc_load_policy=1&hl=es`;
