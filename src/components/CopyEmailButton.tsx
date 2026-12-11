import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLanguage } from '../i18n';
import { CONTACT_EMAIL, copyTextToClipboard } from '../lib/contact';

export function CopyEmailButton({ compact = false }: { compact?: boolean }) {
  const { language } = useLanguage();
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
    ? (language === 'pt-BR' ? 'E-mail copiado' : 'Email copied')
    : status === 'error'
      ? (language === 'pt-BR' ? 'Não foi possível copiar' : 'Could not copy')
      : (language === 'pt-BR' ? 'Copiar e-mail' : 'Copy email');

  return (
    <button className={`copy-email-button ${compact ? 'is-compact' : ''}`} type="button" onClick={copy} aria-label={label} title={label} aria-live="polite">
      {status === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      {!compact && <span>{label}</span>}
    </button>
  );
}
