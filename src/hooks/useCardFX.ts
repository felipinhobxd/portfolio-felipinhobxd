import type { PointerEvent } from 'react';

/** Atualiza variáveis CSS para o brilho que segue o mouse e uma inclinação leve. */
export function useCardFX<T extends HTMLElement = HTMLElement>() {
  const onPointerMove = (event: PointerEvent<T>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    element.style.setProperty('--mx', `${x}px`);
    element.style.setProperty('--my', `${y}px`);

    const canTilt = typeof window.matchMedia === 'function'
      && window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;

    if (canTilt && rect.width > 0 && rect.height > 0) {
      element.style.setProperty('--rx', `${((y / rect.height) - 0.5) * -2.6}deg`);
      element.style.setProperty('--ry', `${((x / rect.width) - 0.5) * 2.6}deg`);
    }
  };

  const onPointerLeave = (event: PointerEvent<T>) => {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  };

  return { onPointerMove, onPointerLeave };
}
