import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { TOAST_EVENT } from '../lib/toast';

export function Toast() {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (!detail) return;
      setMessage(detail);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage(''), 2600);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={`toast ${message ? 'is-visible' : ''}`} role="status" aria-live="polite">
      <span className="toast__icon"><Check size={15} aria-hidden="true" /></span>
      {message}
    </div>
  );
}
