export const TOAST_EVENT = 'fv:toast';

export function notify(message: string) {
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
}
