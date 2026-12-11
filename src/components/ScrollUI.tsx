import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n';

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ScrollUI() {
  const progress = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const [showTop, setShowTop] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    let frame = 0;
    const footer = document.getElementById('contact');
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
      if (ring.current) ring.current.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - ratio)}`;
      setShowTop((current) => {
        const next = window.scrollY > 700 && (!footer || footer.getBoundingClientRect().top >= window.innerHeight - 104);
        return current === next ? current : next;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><div ref={progress} /></div>
      <button
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        type="button"
        aria-label={t.actions.top}
        title={t.actions.top}
        tabIndex={showTop ? 0 : -1}
        onClick={() => {
          document.getElementById('hero-title')?.focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }}
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle className="back-to-top__track" cx="24" cy="24" r={RADIUS} />
          <circle ref={ring} className="back-to-top__ring" cx="24" cy="24" r={RADIUS} strokeDasharray={CIRCUMFERENCE} strokeDashoffset={CIRCUMFERENCE} />
        </svg>
        <ArrowUp size={18} aria-hidden="true" />
      </button>
    </>
  );
}
