import { useEffect, useRef, type ReactNode } from 'react';
import { createStrike, drawStrike } from '../lib/electricArcs';

type ElectricianEffectProps = {
  children: ReactNode;
  variant?: 'profile' | 'badge';
};

export function ElectricianEffect({ children, variant = 'profile' }: ElectricianEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const surface = canvas;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const badge = variant === 'badge';
    let ctx: CanvasRenderingContext2D | null = null;
    let visible = typeof IntersectionObserver === 'undefined';
    let frame = 0;
    let nextPaint = 0;
    let width = 0;
    let height = 0;
    let nextStrike = 0;
    let strikes: ReturnType<typeof createStrike>[] = [];

    const clear = () => ctx?.clearRect(0, 0, width, height);

    function paint(now: number) {
      if (!ctx) return;
      if (now + 1.5 >= nextPaint) {
        nextPaint = nextPaint === 0 ? now + 1000 / 30 : Math.max(nextPaint + 1000 / 30, now + 2);
        if (now >= nextStrike) {
          strikes.push(createStrike(now, width, height, badge));
          nextStrike = now + 390 + Math.random() * (badge ? 850 : 650);
        }
        strikes = strikes.filter((strike) => now - strike.start <= Math.max(.81, strike.duration) * 1000);
        clear();
        for (const strike of strikes) drawStrike(ctx, strike, now);
      }
      frame = window.requestAnimationFrame(paint);
    }

    function update() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      strikes = [];
      nextPaint = 0;
      nextStrike = 0;
      clear();
      if (!visible || document.hidden || motion.matches) return;
      ctx ??= surface.getContext('2d');
      if (!ctx) return;
      width = surface.clientWidth;
      height = surface.clientHeight;
      if (width < 1 || height < 1) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(width * dpr);
      surface.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      frame = window.requestAnimationFrame(paint);
    }

    const intersection = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      update();
    });
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    intersection?.observe(surface);
    resize?.observe(surface);
    if (!resize) window.addEventListener('resize', update);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    update();

    return () => {
      window.cancelAnimationFrame(frame);
      intersection?.disconnect();
      resize?.disconnect();
      window.removeEventListener('resize', update);
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [variant]);

  return (
    <span className={`electrician-energy electrician-energy--${variant}`}>
      <canvas ref={canvasRef} className="electrician-energy__arcs" aria-hidden="true" />
      <span className="electrician-energy__text">{children}</span>
    </span>
  );
}
