import { useEffect } from 'react';

export const SITE_URL = 'https://www.lanlabsec.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/hero-poster.jpg`;

/** Descriptores de las etiquetas a actualizar: [selector, tag, atributo identificador, atributo de valor]. */
function buildTargets({ title, description, url, image }) {
  return [
    { tag: 'meta', key: 'name', id: 'description', attr: 'content', value: description },
    { tag: 'link', key: 'rel', id: 'canonical', attr: 'href', value: url },
    { tag: 'meta', key: 'property', id: 'og:title', attr: 'content', value: title },
    { tag: 'meta', key: 'property', id: 'og:description', attr: 'content', value: description },
    { tag: 'meta', key: 'property', id: 'og:url', attr: 'content', value: url },
    { tag: 'meta', key: 'property', id: 'og:image', attr: 'content', value: image },
    { tag: 'meta', key: 'name', id: 'twitter:title', attr: 'content', value: title },
    { tag: 'meta', key: 'name', id: 'twitter:description', attr: 'content', value: description },
    { tag: 'meta', key: 'name', id: 'twitter:image', attr: 'content', value: image },
  ];
}

/** Aplica un valor y devuelve una función que restaura el estado previo. */
function applyTarget({ tag, key, id, attr, value }) {
  if (!value) return () => {};
  const existing = document.head.querySelector(`${tag}[${key}="${id}"]`);
  const el = existing || document.createElement(tag);
  const previous = existing ? existing.getAttribute(attr) : null;
  if (!existing) {
    el.setAttribute(key, id);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);

  return () => {
    if (!existing) el.remove();
    else if (previous === null) el.removeAttribute(attr);
    else el.setAttribute(attr, previous);
  };
}

function injectJsonLd(jsonLd) {
  if (!jsonLd) return () => {};
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-page-meta', '');
  script.textContent = JSON.stringify(jsonLd);
  document.head.appendChild(script);
  return () => script.remove();
}

/**
 * Actualiza metas SEO de la página actual y las restaura al desmontar.
 * No toca document.title (lo gestiona RouteEffects en App.jsx).
 * @param {{ title: string, description: string, path: string, image?: string, jsonLd?: object|object[] }} meta
 */
export function usePageMeta({ title, description, path, image = DEFAULT_OG_IMAGE, jsonLd }) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const restores = buildTargets({ title, description, url, image }).map(applyTarget);
    restores.push(injectJsonLd(serializedJsonLd ? JSON.parse(serializedJsonLd) : null));
    return () => restores.reverse().forEach((restore) => restore());
  }, [title, description, path, image, serializedJsonLd]);
}
