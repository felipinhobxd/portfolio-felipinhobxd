import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTACT_EMAIL, copyTextToClipboard } from '../lib/contact';

export function CopyEmailButton({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const copy = async () => {
    const success = await copyTextToClipboard(CONTACT_EMAIL);
    setStatus(success ? 'copied' : 'error');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2200);
  };

  const label = status === 'copied'
    ? 'Email copied'
    : status === 'error'
      ? 'Could not copy'
      : 'Copy email';

  return (
    <button className={`copy-email-button ${compact ? 'is-compact' : ''}`} type="button" onClick={copy} aria-label={label} title={label} aria-live="polite">
      {status === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      {!compact && <span>{label}</span>}
    </button>
  );
}
