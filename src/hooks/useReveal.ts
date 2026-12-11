import { useEffect, useRef } from 'react';

/**
 * Marca um elemento com `data-revealed="true"` quando ele entra na viewport.
 * O CSS cuida da animação; sem IntersectionObserver ou com movimento reduzido
 * o conteúdo aparece imediatamente.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(delay = 0) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.style.setProperty('--reveal-delay', `${delay}ms`);

    const reduced = typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      element.dataset.revealed = 'true';
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        element.dataset.revealed = 'true';
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return ref;
}
