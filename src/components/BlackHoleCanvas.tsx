import { useEffect, useRef, useState } from 'react';
import { blackHoleFragment, blackHoleVertex, createBlackHoleRayTable } from '../lib/blackHoleShader';

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create WebGL shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  const message = gl.getShaderInfoLog(shader) || 'Shader compilation failed';
  gl.deleteShader(shader);
  throw new Error(message);
}

function createScene(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to create WebGL program');
  try {
    const vertex = compileShader(gl, gl.VERTEX_SHADER, blackHoleVertex);
    gl.attachShader(program, vertex);
    gl.deleteShader(vertex);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, blackHoleFragment);
    gl.attachShader(program, fragment);
    gl.deleteShader(fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || 'Program linking failed');
    }

    const texture = createBlackHoleRayTable(gl);
    return {
      program,
      texture,
      time: gl.getUniformLocation(program, 'time'),
      resolution: gl.getUniformLocation(program, 'resolution'),
      detail: gl.getUniformLocation(program, 'detail'),
    };
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  }
}

export function BlackHoleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const surface = canvas;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 700px), (pointer: coarse)');
    let gl: WebGL2RenderingContext | null = null;
    let scene: ReturnType<typeof createScene> | null = null;
    let unavailable = false;
    let visible = typeof IntersectionObserver === 'undefined';
    let frame = 0;
    let lastTick = 0;
    let elapsed = 0;
    let nextDraw = 0;
    let average = 16.7;
    let samples = 0;
    let quality = 1;

    const canRender = () => visible && !document.hidden && !unavailable;
    const stop = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      lastTick = 0;
      nextDraw = 0;
      average = 16.7;
      samples = 0;
    };

    function render(now: number) {
      frame = 0;
      if (!canRender()) return;
      if (!scene) {
        try {
          gl ??= surface.getContext('webgl2', {
            alpha: true, premultipliedAlpha: false, antialias: false,
            depth: false, stencil: false, powerPreference: 'low-power',
          });
          if (!gl) {
            unavailable = true;
            return;
          }
          scene = createScene(gl);
          gl.useProgram(scene.program);
        } catch (error) {
          unavailable = true;
          console.warn('Black hole WebGL initialization failed', error);
          return;
        }
      }

      if (!gl) return;
      const delta = lastTick > 0 ? now - lastTick : 0;
      lastTick = now;
      const mobile = compact.matches;
      if (!motion.matches && delta > 0) {
        elapsed += Math.min(delta, 50) / 1000;
        average += (Math.min(delta, 90) - average) * .06;
        samples++;
        if (samples >= 50) {
          if (average > 23) quality = Math.max(.50, quality - .16);
          else if (average < 18) quality = Math.min(1, quality + .06);
          samples = 0;
        }
      }

      // Compact displays use at most 30 fps and a smaller pixel budget.
      const interval = 1000 / (mobile || quality < .66 ? 30 : 60);
      if (now + 1.5 >= nextDraw) {
        const targetDpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.4 : 1.65);
        const size = Math.max(1, Math.min(mobile ? 520 : 860, Math.round(surface.clientWidth * targetDpr * quality)));
        if (surface.width !== size || surface.height !== size) {
          surface.width = size;
          surface.height = size;
          gl.viewport(0, 0, size, size);
        }
        gl.uniform1f(scene.time, motion.matches ? 0 : elapsed);
        gl.uniform2f(scene.resolution, size, size);
        gl.uniform1f(scene.detail, quality * (mobile ? .74 : 1));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (nextDraw === 0) setReady(true);
        // Preserve the target cadence on displays whose refresh rate does not
        // divide by 30 or 60, while dropping missed frames after a stall.
        nextDraw = nextDraw === 0 ? now + interval : Math.max(nextDraw + interval, now + 2);
      }
      if (!motion.matches) frame = window.requestAnimationFrame(render);
    }

    function update() {
      stop();
      if (canRender()) frame = window.requestAnimationFrame(render);
    }

    const intersection = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      const nextVisible = Boolean(entry?.isIntersecting);
      if (visible === nextVisible) return;
      visible = nextVisible;
      update();
    });
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    const onLost = (event: Event) => {
      event.preventDefault();
      unavailable = true;
      scene = null;
      stop();
      setReady(false);
    };
    const onRestored = () => {
      unavailable = false;
      update();
    };

    intersection?.observe(canvas);
    resize?.observe(canvas);
    if (!resize) window.addEventListener('resize', update);
    compact.addEventListener('change', update);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    update();

    return () => {
      stop();
      intersection?.disconnect();
      resize?.disconnect();
      window.removeEventListener('resize', update);
      compact.removeEventListener('change', update);
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (scene && gl) {
        gl.deleteTexture(scene.texture);
        gl.deleteProgram(scene.program);
      }
    };
  }, []);

  return (
    <div className="black-hole" role="img" aria-label="Black hole with a lensed accretion disk and infalling particles">
      <div className="black-hole-fallback" aria-hidden="true" hidden={ready} />
      <canvas ref={canvasRef} className="black-hole-canvas" data-ready={ready} aria-hidden="true" />
    </div>
  );
}
