import { useEffect, useRef, useState } from 'react';

const vertexShader = `#version 300 es
in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

// Original Schwarzschild-inspired visual ray marcher. It uses a simplified
// curvature model for an atmospheric portfolio visual, not a scientific solver.
const fragmentShader = `#version 300 es
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform float uQuality;
uniform float uReducedMotion;

in vec2 vUv;
out vec4 outColor;

#define PI 3.14159265359
#define TAU 6.28318530718

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.1, -9.4);
    amplitude *= 0.5;
  }
  return value;
}

vec3 starfield(vec3 direction) {
  vec2 sphere = vec2(
    atan(direction.z, direction.x) / TAU + 0.5,
    asin(clamp(direction.y, -1.0, 1.0)) / PI + 0.5
  );
  vec2 grid = sphere * vec2(190.0, 96.0);
  vec2 cell = floor(grid);
  vec2 local = fract(grid) - 0.5;
  float starMask = step(0.9975, hash21(cell));
  float starSize = pow(hash21(cell + 5.7), 18.0);
  float star = (1.0 - smoothstep(0.012, 0.052, length(local))) * starMask;
  float nebula = fbm(sphere * vec2(24.0, 12.0) + vec2(4.1, 8.2));
  vec3 starTint = mix(vec3(0.48, 0.58, 1.0), vec3(1.0, 0.66, 0.42), hash21(cell + 8.0));
  return starTint * star * (0.5 + starSize * 4.0)
    + vec3(0.045, 0.035, 0.13) * nebula * 0.42;
}

vec3 diskEmission(vec3 position, vec3 rayDirection, float time) {
  float radius = length(position.xz);
  float angle = atan(position.z, position.x);
  float turbulence = fbm(vec2(
    angle * 3.1 + time * 0.34,
    log(max(radius, 0.4)) * 8.0 - time * 0.52
  ));
  float innerEdge = smoothstep(0.52, 0.76, radius);
  float outerEdge = 1.0 - smoothstep(1.38, 2.55, radius);
  float temperature = pow(clamp((2.55 - radius) / 2.02, 0.0, 1.0), 0.72);
  float density = innerEdge * outerEdge;
  float spiralFilament = pow(
    max(0.0, sin(angle * 10.5 + log(max(radius, 0.45)) * 12.0 + turbulence * 5.0 + time * 0.58)),
    11.0
  );
  float orbitalWave = 0.76 + 0.24 * sin(angle * 19.0 + turbulence * 8.0 - time * 0.82);

  vec3 orbitalVelocity = normalize(vec3(-position.z, 0.0, position.x));
  float beta = clamp(0.43 * sqrt(0.72 / max(radius, 0.58)), 0.12, 0.49);
  float lineOfSightVelocity = clamp(dot(orbitalVelocity, -rayDirection), -0.95, 0.95);
  float beaming = clamp(
    pow((1.0 + beta * lineOfSightVelocity) / (1.0 - beta * lineOfSightVelocity), 2.15),
    0.22,
    3.1
  );
  float approaching = smoothstep(0.04, 0.88, lineOfSightVelocity);
  float receding = smoothstep(0.04, 0.88, -lineOfSightVelocity);

  vec3 plasma = mix(vec3(0.31, 0.12, 0.72), vec3(0.13, 0.47, 1.0), smoothstep(0.04, 0.48, temperature));
  plasma = mix(plasma, vec3(1.0, 0.34, 0.13), smoothstep(0.34, 0.83, temperature));
  plasma = mix(plasma, vec3(1.0, 0.91, 0.78), smoothstep(0.78, 1.0, temperature) * 0.78);
  plasma = mix(plasma, vec3(0.24, 0.64, 1.0), approaching * 0.42);
  plasma = mix(plasma, vec3(1.0, 0.23, 0.12), receding * 0.5);

  float brightness = density
    * (0.2 + turbulence * 0.88 + spiralFilament * 0.58)
    * orbitalWave
    * (0.42 + temperature * 0.76)
    * beaming;

  return plasma * brightness * 4.8;
}

// Procedural dust grains move inward while orbiting. Their shrinking radius
// and short trailing streaks make the accretion direction readable at a glance.
vec3 infallDust(vec2 screen, float time) {
  vec2 diskSpace = vec2(screen.x * 0.86, screen.y * 0.72);
  vec3 result = vec3(0.0);

  for (int i = 0; i < 18; i++) {
    float index = float(i);
    float phase = fract(index * 0.137 + time * 0.071);
    float radius = mix(1.82, 0.64, phase);
    float angle = index * 2.399963 + time * (0.27 + 0.42 / radius) + log(radius) * 1.62;
    vec2 particle = vec2(cos(angle), sin(angle)) * radius;
    vec2 trail = vec2(cos(angle - 0.13), sin(angle - 0.13)) * (radius + 0.075);
    float distanceToParticle = length(diskSpace - particle);
    float distanceToTrail = length(diskSpace - mix(particle, trail, 0.5));
    float core = 1.0 - smoothstep(0.004, 0.034, distanceToParticle);
    float streak = 1.0 - smoothstep(0.006, 0.025, distanceToTrail);
    float flicker = 0.72 + 0.28 * sin(time * 4.0 + index * 5.1);
    vec3 tint = mix(vec3(0.5, 0.38, 1.0), vec3(1.0, 0.56, 0.24), hash21(vec2(index, 4.2)));
    result += tint * (core * 1.7 + streak * 0.2) * flicker;
  }

  return result;
}

void main() {
  vec2 screen = (vUv - 0.5) * 2.0;
  screen.x *= uResolution.x / uResolution.y;
  screen *= 1.05;

  float time = uTime * (1.0 - uReducedMotion);
  vec3 cameraPosition = vec3(0.0, 2.8, 5.6);
  vec3 forward = normalize(-cameraPosition);
  vec3 right = vec3(1.0, 0.0, 0.0);
  vec3 cameraUp = normalize(cross(right, forward));
  vec3 ray = normalize(forward + right * screen.x * 1.12 + cameraUp * screen.y * 1.12);
  vec3 position = cameraPosition;
  vec3 radiance = vec3(0.0);

  float transmittance = 1.0;
  float closestApproach = 99.0;
  float previousY = position.y;
  float maxSteps = mix(48.0, 112.0, uQuality);
  int diskCrossings = 0;
  bool captured = false;

  for (int i = 0; i < 128; i++) {
    if (float(i) >= maxSteps || transmittance < 0.025) break;

    float radius = length(position);
    closestApproach = min(closestApproach, radius);

    if (radius < 0.425) {
      captured = true;
      break;
    }

    float stepSize = clamp(0.045 + (radius - 0.45) * 0.014, 0.045, 0.115);
    vec3 transverse = position - ray * dot(position, ray);
    vec3 curvature = -transverse * (0.24 / max(radius * radius * radius, 0.12));
    ray = normalize(ray + curvature * stepSize);

    vec3 nextPosition = position + ray * stepSize;
    bool crossedDisk = (previousY > 0.0 && nextPosition.y <= 0.0)
      || (previousY < 0.0 && nextPosition.y >= 0.0);

    if (crossedDisk && diskCrossings < 2) {
      float intersection = position.y / (position.y - nextPosition.y);
      vec3 diskPoint = mix(position, nextPosition, clamp(intersection, 0.0, 1.0));
      float diskRadius = length(diskPoint.xz);
      if (diskRadius > 0.52 && diskRadius < 2.55) {
        radiance += diskEmission(diskPoint, ray, time) * transmittance;
        transmittance *= diskCrossings == 0 ? 0.58 : 0.32;
        diskCrossings++;
      }
    }

    previousY = nextPosition.y;
    position = nextPosition;
    if (radius > 10.5) break;
  }

  if (!captured && transmittance > 0.02) {
    radiance += starfield(normalize(ray)) * transmittance * 1.55;
  }

  float photonRing = exp(-pow((closestApproach - 0.545) * 62.0, 2.0));
  float secondaryRing = exp(-pow((closestApproach - 0.675) * 34.0, 2.0));
  float corona = exp(-max(closestApproach - 0.44, 0.0) * 3.7) * 0.095;
  radiance += vec3(1.0, 0.72, 0.49) * photonRing * 0.82;
  radiance += vec3(0.47, 0.39, 1.0) * secondaryRing * 0.18;
  radiance += vec3(0.19, 0.31, 1.0) * corona * transmittance;
  radiance += infallDust(screen, time) * 0.62;

  radiance = 1.0 - exp(-radiance * 1.22);
  radiance = pow(max(radiance, vec3(0.0)), vec3(0.84));
  float vignette = 1.0 - smoothstep(0.55, 1.58, length(screen) * 0.56);
  radiance *= 0.7 + vignette * 0.3;

  outColor = vec4(radiance, 1.0);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create WebGL shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || 'Shader compilation failed';
    gl.deleteShader(shader);
    throw new Error(message);
  }

  return shader;
}

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

export function BlackHoleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setSupported(false);
      return undefined;
    }

    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;

    try {
      const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
      const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
      program = gl.createProgram();
      if (!program) throw new Error('Unable to create WebGL program');
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || 'Program linking failed');
      }

      buffer = gl.createBuffer();
      if (!buffer) throw new Error('Unable to create WebGL buffer');
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

      const position = gl.getAttribLocation(program, 'aPosition');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    } catch {
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
      setSupported(false);
      return undefined;
    }

    const timeLocation = gl.getUniformLocation(program, 'uTime');
    const resolutionLocation = gl.getUniformLocation(program, 'uResolution');
    const qualityLocation = gl.getUniformLocation(program, 'uQuality');
    const reducedMotionLocation = gl.getUniformLocation(program, 'uReducedMotion');

    const device = navigator as NavigatorWithMemory;
    const mobile = window.matchMedia('(max-width: 700px)').matches || /Mobi|Android/i.test(navigator.userAgent);
    const limitedMemory = (device.deviceMemory ?? 4) <= 4;
    const limitedCores = (navigator.hardwareConcurrency || 4) <= 4;
    const lowPower = limitedMemory || limitedCores;
    const baseQuality = lowPower ? 0.34 : mobile ? 0.52 : 0.78;
    const baseScale = lowPower ? (mobile ? 0.55 : 0.68) : mobile ? 0.72 : 0.92;

    let quality = baseQuality;
    let renderScale = baseScale;
    let frameId: number | null = null;
    let lastFrame = 0;
    let sampleStarted = performance.now();
    let averageFrame = 16.7;
    let sampleCount = 0;
    let visible = !('IntersectionObserver' in window);
    let active = document.visibilityState === 'visible';
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;

    const resizeCanvas = () => {
      const maxDpr = mobile ? 1.45 : 1.85;
      const ratio = Math.min(window.devicePixelRatio || 1, maxDpr) * renderScale;
      const width = Math.max(1, Math.floor(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * ratio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const draw = (now: number) => {
      if (disposed || !active || !visible) return;
      gl.useProgram(program);
      gl.uniform1f(timeLocation, (now / 1000));
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(qualityLocation, quality);
      gl.uniform1f(reducedMotionLocation, reducedMotion ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const cancelRender = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const scheduleRender = () => {
      if (disposed || frameId !== null || !active || !visible || reducedMotion) return;
      frameId = window.requestAnimationFrame(renderFrame);
    };

    const adaptQuality = (now: number) => {
      if (lastFrame > 0) {
        const delta = now - lastFrame;
        if (delta > 0) {
          // Clamp resumed-frame gaps, but keep genuinely slow frames in the sample
          // so a struggling GPU can trigger a lower render scale.
          averageFrame = averageFrame * 0.88 + Math.min(delta, 100) * 0.12;
          sampleCount++;
        }
      }
      lastFrame = now;

      if (now - sampleStarted < 2200 || sampleCount < 24) return;

      let changed = false;
      if (averageFrame > 23.5) {
        const nextQuality = Math.max(0.28, quality - 0.08);
        const nextScale = Math.max(0.46, renderScale - 0.08);
        changed = nextQuality !== quality || nextScale !== renderScale;
        quality = nextQuality;
        renderScale = nextScale;
      } else if (averageFrame < 17.5) {
        const nextQuality = Math.min(baseQuality, quality + 0.035);
        const nextScale = Math.min(baseScale, renderScale + 0.035);
        changed = nextQuality !== quality || nextScale !== renderScale;
        quality = nextQuality;
        renderScale = nextScale;
      }

      if (changed) resizeCanvas();
      sampleStarted = now;
      averageFrame = 16.7;
      sampleCount = 0;
    };

    function renderFrame(now: number) {
      frameId = null;
      if (disposed || !active || !visible) return;
      adaptQuality(now);
      draw(now);
      scheduleRender();
    }

    const redraw = () => {
      if (!active || !visible) return;
      if (reducedMotion) {
        cancelRender();
        draw(performance.now());
      } else {
        scheduleRender();
      }
    };

    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
        resizeCanvas();
        redraw();
      });

    const intersectionObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) redraw();
        else cancelRender();
      }, { threshold: 0.02 });

    const onVisibilityChange = () => {
      active = document.visibilityState === 'visible';
      if (active) redraw();
      else cancelRender();
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        cancelRender();
        redraw();
      } else {
        scheduleRender();
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelRender();
      setSupported(false);
    };

    if (resizeObserver) resizeObserver.observe(canvas);
    else window.addEventListener('resize', resizeCanvas, { passive: true });
    intersectionObserver?.observe(canvas);
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);
    canvas.addEventListener('webglcontextlost', onContextLost);
    resizeCanvas();
    redraw();

    return () => {
      disposed = true;
      cancelRender();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    };
  }, []);

  if (!supported) {
    return (
      <div
        className="black-hole-fallback"
        role="img"
        aria-label="Black hole visualization fallback"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="black-hole-canvas"
      aria-label="Animated WebGL2 black hole visualization with lensing, a turbulent accretion disk and orbiting particles"
      role="img"
    />
  );
}
