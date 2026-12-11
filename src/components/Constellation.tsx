import { useEffect, useRef } from 'react';

interface Particle { x: number; y: number; vx: number; vy: number; r: number }

export function Constellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(pointer: coarse), (max-width: 768px)');

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let onScreen = true;
    let nextDraw = 0;
    let dotColor = 'rgba(150, 190, 255, 0.55)';
    let lineColor = 'rgba(120, 170, 255, 0.16)';
    let particles: Particle[] = [];
    const pointer = { x: -1000, y: -1000, active: false };

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      dotColor = styles.getPropertyValue('--canvas-dot').trim() || dotColor;
      lineColor = styles.getPropertyValue('--canvas-line').trim() || lineColor;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const linkDistance = Math.min(170, Math.max(110, width / 8));

      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];

        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < linkDistance) {
            context.globalAlpha = (1 - distance / linkDistance) * 0.85;
            context.strokeStyle = lineColor;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }

        if (pointer.active) {
          const distance = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (distance < 190) {
            context.globalAlpha = (1 - distance / 190) * 0.9;
            context.strokeStyle = lineColor;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(pointer.x, pointer.y);
            context.stroke();
          }
        }

        context.globalAlpha = 1;
        context.fillStyle = dotColor;
        context.beginPath();
        context.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
    };

    const step = () => {
      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 140 && distance > 0.1) {
            particle.x -= (dx / distance) * 0.22;
            particle.y -= (dy / distance) * 0.22;
          }
        }
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      if (now + 1.5 >= nextDraw) {
        const interval = 1000 / (compact.matches ? 30 : 60);
        nextDraw = nextDraw === 0 ? now + interval : Math.max(nextDraw + interval, now + 2);
        step();
        draw();
      }
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || document.hidden || !onScreen || motion.matches) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      nextDraw = 0;
      cancelAnimationFrame(frame);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, compact.matches ? 1.25 : 1.75);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(compact.matches ? 36 : 70, Math.max(18, (width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 1.3 + 0.6,
      }));
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => { pointer.active = false; };

    readColors();
    resize();

    const themeObserver = new MutationObserver(() => { readColors(); draw(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('resize', resize);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerleave', onPointerLeave);

    let intersectionObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) start(); else stop();
      }, { threshold: 0 });
      intersectionObserver.observe(canvas);
    }

    const onVisibility = () => { if (document.hidden) stop(); else start(); };
    const onMotionChange = () => { if (motion.matches) stop(); else start(); };
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotionChange);
    compact.addEventListener('change', resize);
    start();

    return () => {
      stop();
      themeObserver.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotionChange);
      compact.removeEventListener('change', resize);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="constellation" aria-hidden="true" />;
}
