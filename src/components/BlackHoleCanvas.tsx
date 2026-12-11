import { useEffect, useRef, useState } from 'react';

const vertexShader = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

// Original portfolio shader inspired by the lensing, shadow, photon-ring and
// Doppler-beaming principles described by NASA and the EHT. It is visual art,
// not a precision scientific simulator.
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
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0)), f.x), f.y);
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

vec3 blackbody(float temperature) {
  vec3 cool = vec3(0.25, 0.38, 1.0);
  vec3 hot = vec3(1.0, 0.18, 0.015);
  vec3 white = vec3(1.0, 0.93, 0.76);
  return mix(mix(cool, white, smoothstep(0.05, 0.55, temperature)), hot, smoothstep(0.6, 1.0, temperature));
}

vec3 starfield(vec3 direction) {
  vec2 sphere = vec2(atan(direction.z, direction.x) / TAU + 0.5, asin(clamp(direction.y, -1.0, 1.0)) / PI + 0.5);
  vec2 grid = sphere * vec2(160.0, 84.0);
  vec2 cell = floor(grid);
  float star = step(0.994, hash21(cell));
  float size = pow(hash21(cell + 4.7), 18.0);
  float local = length(fract(grid) - 0.5);
  float glow = smoothstep(0.16, 0.0, local) * star * (0.35 + size * 5.0);
  float dust = fbm(sphere * vec2(22.0, 10.0) + vec2(2.0, 1.0));
  vec3 tint = mix(vec3(0.26, 0.34, 0.58), vec3(0.9, 0.52, 0.3), hash21(cell + 8.0));
  return tint * glow + vec3(0.012, 0.018, 0.045) * dust;
}

vec3 diskEmission(vec3 position, vec3 rayDirection, float time) {
  float radius = length(position.xz);
  float angle = atan(position.z, position.x);
  float turbulence = fbm(vec2(angle * 3.0 + time * 0.32, radius * 5.0 - time * 0.12));
  float inner = smoothstep(0.57, 0.82, radius);
  float outer = 1.0 - smoothstep(1.45, 2.55, radius);
  float heat = pow(max(0.0, 1.0 - (radius - 0.58) / 1.85), 0.62);
  float bands = 0.7 + 0.3 * sin(angle * 17.0 + turbulence * 8.0 + time * 0.8);
  float beaming = 0.72 + 0.88 * pow(max(0.0, dot(normalize(vec2(-position.z, position.x)), normalize(-rayDirection.xz))), 2.0);
  float intensity = inner * outer * (0.42 + turbulence * 0.85) * bands * heat * beaming;
  vec3 color = blackbody(clamp(heat * 0.92 + turbulence * 0.18, 0.0, 1.0));
  return color * intensity * 4.2;
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  p.x *= uResolution.x / uResolution.y;
  p *= 1.18;

  float motionTime = uTime * (1.0 - uReducedMotion);
  vec3 origin = vec3(p.x * 2.15, 2.95, p.y * 2.15);
  vec3 ray = normalize(vec3(-p.x * 0.18, -1.0, -p.y * 0.18));
  vec3 position = origin;
  vec3 color = vec3(0.0);
  float transmittance = 1.0;
  float closest = 99.0;
  float previousY = position.y;
  bool diskHit = false;
  float steps = mix(30.0, 58.0, uQuality);

  for (int i = 0; i < 96; i++) {
    if (float(i) >= steps || transmittance < 0.015) break;
    float radius = length(position);
    closest = min(closest, radius);
    if (radius < 0.42) {
      transmittance = 0.0;
      break;
    }

    float stepSize = mix(0.105, 0.045, smoothstep(0.4, 2.8, radius));
    vec3 gravity = -position * (0.19 / max(radius * radius * radius, 0.08));
    ray = normalize(ray + gravity * stepSize);
    vec3 nextPosition = position + ray * stepSize;
    bool crossedDisk = (previousY > 0.0 && nextPosition.y <= 0.0) || (previousY < 0.0 && nextPosition.y >= 0.0);
    float diskRadius = length(nextPosition.xz);
    if (crossedDisk && diskRadius > 0.53 && diskRadius < 2.55) {
      if (!diskHit) {
        color += diskEmission(nextPosition, ray, motionTime) * transmittance;
        transmittance *= 0.25;
        diskHit = true;
      } else {
        color += diskEmission(nextPosition, ray, motionTime) * transmittance * 0.35;
      }
    }
    previousY = nextPosition.y;
    position = nextPosition;
    if (radius > 8.0) break;
  }

  if (transmittance > 0.01) color += starfield(normalize(ray)) * transmittance * 1.45;
  float photonRing = exp(-abs(closest - 0.53) * 38.0) * 0.82;
  color += vec3(0.98, 0.48, 0.16) * photonRing * transmittance;
  float corona = exp(-max(closest - 0.46, 0.0) * 3.0) * 0.09 * transmittance;
  color += vec3(0.22, 0.38, 1.0) * corona;

  color = 1.0 - exp(-color * 1.25);
  color = pow(color, vec3(0.82));
  float vignette = 1.0 - smoothstep(0.55, 1.5, length(p) * 0.58);
  color *= 0.72 + vignette * 0.28;
  outColor = vec4(color, 1.0);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || 'Shader compilation failed';
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

export function BlackHoleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) {
      setSupported(false);
      return undefined;
    }

    let program: WebGLProgram;
    let animationFrame = 0;
    let isVisible = true;
    let isActive = document.visibilityState === 'visible';
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startedAt = performance.now();
    const quality = /Mobi|Android/i.test(navigator.userAgent) ? 0.22 : 0.48;
    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, /Mobi|Android/i.test(navigator.userAgent) ? 1.35 : 1.7);
      const width = Math.max(1, Math.floor(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting; }, { threshold: 0.02 });
    const visibilityHandler = () => { isActive = document.visibilityState === 'visible'; };
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionHandler = (event: MediaQueryListEvent) => { reducedMotion = event.matches; };

    try {
      const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
      const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
      program = gl.createProgram()!;
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Program linking failed');
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    } catch {
      setSupported(false);
      return undefined;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const timeLocation = gl.getUniformLocation(program, 'uTime');
    const resolutionLocation = gl.getUniformLocation(program, 'uResolution');
    const qualityLocation = gl.getUniformLocation(program, 'uQuality');
    const reducedMotionLocation = gl.getUniformLocation(program, 'uReducedMotion');

    const render = (now: number) => {
      if (isVisible && isActive) {
        gl.useProgram(program);
        gl.uniform1f(timeLocation, (now - startedAt) / 1000);
        gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
        gl.uniform1f(qualityLocation, quality);
        gl.uniform1f(reducedMotionLocation, reducedMotion ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      animationFrame = window.requestAnimationFrame(render);
    };

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', visibilityHandler);
    motionQuery.addEventListener('change', motionHandler);
    animationFrame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', visibilityHandler);
      motionQuery.removeEventListener('change', motionHandler);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  if (!supported) {
    return <div className="black-hole-fallback" role="img" aria-label="Stylized black hole fallback visualization"><span /></div>;
  }
  return <canvas ref={canvasRef} className="black-hole-canvas" aria-label="Real-time WebGL2 black hole visualization with gravitational lensing and an accretion disk" role="img" />;
}
