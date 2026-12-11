const impactSamples = 1536;
const angleSamples = 256;
const maxImpact = 11;
const maxAngle = Math.PI * 4;

// Schwarzschild null geodesics in the ray plane. With the Schwarzschild radius
// set to one, u = 1/r obeys u'' + u = 3u²/2. At infinity u = 0 and u' = 1/b.
export function createBlackHoleRayTable(gl: WebGL2RenderingContext) {
  const rays = new Float32Array(impactSamples * (angleSamples + 1));
  const step = maxAngle / (angleSamples - 1);
  const acceleration = (u: number) => u * (1.5 * u - 1);

  for (let x = 0; x < impactSamples; x++) {
    const impact = Math.max(0.025, x * maxImpact / (impactSamples - 1));
    let inverseRadius = 0;
    let velocity = 1 / impact;
    let exitAngle = 0;

    for (let y = 1; y < angleSamples; y++) {
      // Velocity Verlet with two substeps per stored sample.
      for (let substep = 0; substep < 2; substep++) {
        const dt = step / 2;
        velocity += acceleration(inverseRadius) * dt / 2;
        inverseRadius += velocity * dt;
        velocity += acceleration(inverseRadius) * dt / 2;
      }
      if (inverseRadius < 0 && exitAngle === 0) {
        exitAngle = y * step + inverseRadius / Math.max(0.00001, -velocity);
      }
      if (exitAngle > 0) break;
      if (inverseRadius >= 1) {
        for (let captured = y; captured < angleSamples; captured++) {
          rays[captured * impactSamples + x] = 1;
        }
        break;
      }
      rays[y * impactSamples + x] = inverseRadius;
    }
    rays[angleSamples * impactSamples + x] = exitAngle;
  }

  const texture = gl.createTexture();
  if (!texture) throw new Error('Could not create the black hole ray table');
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, impactSamples, angleSamples + 1, 0, gl.RED, gl.FLOAT, rays);
  return texture;
}

export const blackHoleVertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

export const blackHoleFragment = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 color;

uniform sampler2D rayTable;
uniform float time;
uniform vec2 resolution;
uniform float detail;

const float PI = 3.14159265359;
const float TAU = 6.28318530718;
const float CRITICAL = 2.598076211;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}

float sampleRay(float column, int row) {
  int lo = int(column);
  return mix(texelFetch(rayTable, ivec2(lo, row), 0).r,
             texelFetch(rayTable, ivec2(lo + 1, row), 0).r, fract(column));
}

float inverseRadius(float column, float angle) {
  float row = angle * ${angleSamples - 1}.0 / (4.0 * PI);
  return mix(sampleRay(column, int(row)), sampleRay(column, int(row) + 1), fract(row));
}

vec3 sky(vec3 direction, float pixel) {
  // A continuous galactic band and two scales of stars, sampled after bending.
  vec3 bandNormal = normalize(vec3(.44, .81, -.38));
  float band = exp(-9.0 * abs(dot(direction, bandNormal) + .08));
  vec2 st = direction.xy * 2.2 + vec2(direction.z * .61);
  float cloud = noise(st * 3.4) * .65 + noise(st * 8.9) * .35;
  vec3 glow = vec3(.009, .011, .024) + band * cloud * vec3(.024, .028, .061);
  for (int layer = 0; layer < 2; layer++) {
    float scale = layer == 0 ? 32.0 : 69.0;
    vec2 grid = st * scale + float(layer) * 12.47;
    vec2 cell = floor(grid);
    float seed = hash(cell + 8.1);
    vec2 offset = vec2(hash(cell + 2.1), hash(cell + 6.7)) * .64 + .18;
    float dist = length(fract(grid) - offset);
    float radius = clamp(pixel * scale * .10, .026, .078);
    float core = 1.0 - smoothstep(.006, radius, dist);
    float aura = exp(-dist * 31.0) * .22;
    vec3 tint = mix(vec3(.40, .60, 1.0), vec3(1.0, .75, .53), hash(cell));
    glow += tint * (core + aura) * smoothstep(.950, .999, seed) * (layer == 0 ? 1.15 : .57);
  }
  return glow;
}

vec3 gas(float r, float angle, float imageOrder, float longitudinal, float footprint) {
  float orbitalSpeed = 3.8 / pow(r, 1.5);
  float logR = log(r);
  // Let each wave packet shear for a limited time, then give way to the next.
  // Bounding the shear keeps the plasma from turning into subpixel bands.
  float age = mod(time + 7.0, 18.0);
  float otherAge = mod(age + 9.0, 18.0);
  float blend = smoothstep(0.0, 9.0, min(age, 18.0 - age));
  float phase = angle - age * orbitalSpeed;
  float spiral = phase + logR * 1.62;
  vec2 orbit = vec2(cos(spiral), sin(spiral));
  float wake = angle - otherAge * orbitalSpeed + logR * 1.62;
  vec2 otherOrbit = vec2(cos(wake), sin(wake));
  vec2 drift = vec2(sin(time * .19), cos(time * .13));
  float eddies = mix(noise(otherOrbit * 5.1 + vec2(logR * 3.2, 4.9) - drift),
                     noise(orbit * 5.1 + vec2(logR * 3.2, 0) + drift), blend);
  float clouds = noise(vec2(cos(angle + eddies), sin(angle + eddies)) * 12.7
                       + vec2(logR * 9.0 - time * .24, eddies * 3.4));
  float ribbon = sin(19.0 * logR + sin(angle * 9.0 - time * .71) * 1.7 + clouds * 4.2);
  float fibers = .53 + .47 * sin(logR * 64.0 + sin(angle * 17.0 - time * .99) * 2.0 + 6.0 * clouds);
  fibers = mix(fibers, .62, smoothstep(.013, .07, footprint));
  float turbulence = .18 + eddies * .50 + clouds * .34 + pow(max(0.0, ribbon), 4.0) * .49;
  turbulence *= .76 + fibers * .38;
  if (detail > .6) {
    float grains = noise(vec2(angle * 12.0 + time * .8, logR * 26.0 + clouds * 3.2));
    turbulence *= mix(.82 + grains * .38, 1.0, smoothstep(.016, .066, footprint));
  }

  // Sparse hot clumps advect with the gas. Fade each one across the cell edge.
  vec2 dustUV = vec2(fract((phase + logR * .6) / TAU) * 76.0, logR * 22.0);
  vec2 dustCell = floor(dustUV);
  float seed = hash(dustCell + 15.7);
  vec2 center = vec2(.26 + hash(dustCell) * .46, .23 + hash(dustCell + 6.1) * .54);
  vec2 dustDist = (fract(dustUV) - center) * vec2(4.8, 10.5);
  float fleck = exp(-dot(dustDist, dustDist)) * smoothstep(.69, 1.0, seed);
  fleck *= blend * (1.0 - smoothstep(.026, .094, footprint));

  float edge = smoothstep(2.98, 3.27, r) * (1.0 - smoothstep(6.4, 11.6, r));
  float heat = exp(-(r - 3.0) * .44);
  vec3 hue = mix(vec3(.13, .16, .62), vec3(.64, .22, .60), smoothstep(.09, .40, heat));
  hue = mix(hue, vec3(1.0, .39, .13), smoothstep(.34, .72, heat));
  hue = mix(hue, vec3(1.0, .85, .65), smoothstep(.68, 1.0, heat) * .91);

  float beta = sqrt(.5 / max(r - 1.0, 1.0));
  float shift = sqrt(1.0 - 1.0 / r) * sqrt(1.0 - beta * beta) / (1.0 - beta * longitudinal);
  hue = mix(hue, hue * vec3(.77, 1.02, 1.52), smoothstep(.85, 1.26, shift));
  float beam = pow(shift, 3.0);
  float delay = time * .17 - logR * 2.4 + angle * 2.0;
  float luminosity = (.80 + .20 * sin(delay)) * (.31 + heat * 1.48) * turbulence;
  return (hue * luminosity + vec3(1.0, .65, .43) * fleck * .88) * edge * beam * imageOrder;
}

vec3 infallingDust(vec2 image, float impact, float pixel) {
  const float lanes = 34.0;
  // In the co-rotating frame each grain follows a logarithmic spiral.
  // Moving inward makes its angular velocity increase.
  float angle = atan(image.y, image.x);
  float spiral = angle + 2.35 * log(max(impact, .1) / CRITICAL) - time * .39;
  float lane = fract(spiral / TAU) * lanes;
  vec3 light = vec3(0.0);
  for (int neighbor = -1; neighbor <= 1; neighbor++) {
    float index = floor(lane) + float(neighbor);
    vec2 id = vec2(mod(index, lanes), 7.0);
    float seed = hash(id);
    float progress = fract(seed + time * (.145 + .105 * hash(id + 3.7)));
    float radius = mix(4.23, CRITICAL, progress * (.72 + .28 * progress));
    float center = index + .22 + .56 * hash(id + 1.9);
    float lateral = (lane - center) * TAU / lanes * impact;
    float along = impact - radius;
    float width = max(pixel * .85, .010 + .009 * seed);
    float core = exp(-length(vec2(lateral, along)) / width * 1.28);
    float trail = exp(-abs(lateral) / (width * .72) - max(along, 0.0) * (6.0 + 9.0 * seed))
                * smoothstep(-width * 2.0, 0.0, along) * .47;
    float lifetime = smoothstep(0.0, .15, progress) * (1.0 - smoothstep(.91, 1.0, progress));
    vec3 tint = mix(vec3(.35, .43, 1.0), vec3(1.0, .68, .36), seed);
    light += tint * (core * 1.35 + trail) * lifetime * (.35 + seed * .9);
  }
  return light;
}

void main() {
  vec2 screen = uv * 2.0 - 1.0;
  float screenRadius = length(screen);
  if (screenRadius > 1.0) {
    color = vec4(0.0);
    return;
  }

  vec2 image = screen * 3.87;
  float roll = -.23 + .019 * sin(time * .19);
  image = mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * image;
  float elevation = .41 + sin(time * .213) * .014 + sin(time * .089) * .010;
  float impact = length(image);
  float column = clamp(impact / ${maxImpact}.0, 0.0, .999) * ${impactSamples - 1}.0;
  vec3 eye = vec3(0, sin(elevation), cos(elevation));
  vec3 up = vec3(0, eye.z, -eye.y);
  vec3 lateral = (vec3(image.x, 0, 0) + up * image.y) / max(impact, .00001);
  float node = atan(eye.y, -lateral.y);
  float px = 7.74 / resolution.y;
  float exitAngle = sampleRay(column, ${angleSamples});
  vec3 emission = vec3(.00032, .00038, .00068);
  float transmission = 1.0;

  // Each half-turn of the ray intersects the disk plane once. Composite the
  // direct image and subsequent lensed images in order from the observer.
  for (int hit = 0; hit < 3; hit++) {
    float theta = node + float(hit) * PI;
    float u = inverseRadius(column, theta);
    if (u < .086 || u > .337) continue;
    float radius = 1.0 / u;
    vec3 location = (eye * cos(theta) + lateral * sin(theta)) * radius;
    float angle = atan(location.z, location.x);
    float speedProjection = -image.x * eye.z / radius;
    float order = hit == 0 ? 1.0 : hit == 1 ? .90 : .66;
    float footprint = px * (hit == 0 ? 1.15 : 2.2 + float(hit));
    emission += gas(radius, angle, order, speedProjection, footprint) * transmission;
    float opacity = smoothstep(2.98, 3.33, radius) * (1.0 - smoothstep(7.0, 11.6, radius));
    transmission *= 1.0 - opacity * .62;
  }

  if (impact > CRITICAL && exitAngle > 0.0) {
    vec3 direction = eye * cos(exitAngle) + lateral * sin(exitAngle);
    emission += sky(direction, px) * transmission * smoothstep(CRITICAL, CRITICAL + px * 1.6, impact);
  }

  // A subpixel photon-ring contribution for winding orders below the table's
  // spatial resolution. The broader secondary image comes from the ray table.
  float delta = impact - CRITICAL;
  float ring = exp(-abs(delta - .015) / max(.014, px * .66));
  float angle = atan(image.y, image.x);
  float asymmetry = .38 + .62 * smoothstep(-.8, .74, -cos(angle + .25));
  float flow = angle + 1.6 * log(max(impact, .1)) - time * .38;
  float plasma = noise(vec2(cos(flow), sin(flow)) * 5.7 + vec2(delta * 8.0, 1.5));
  float filaments = .7 + .3 * sin(delta * 47.0 + sin(flow * 5.0) * 2.2 + plasma * 4.0);
  float corona = exp(-max(delta, 0.0) * 4.25) * smoothstep(-.022, .034, delta);
  vec3 violet = vec3(.23, .11, .58);
  vec3 amber = vec3(.97, .43, .16);
  emission += ring * mix(violet, amber, asymmetry) * (.37 + plasma * .48);
  emission += corona * mix(violet, amber, plasma * asymmetry) * filaments * (.16 + .31 * plasma);
  if (impact > CRITICAL - .04) emission += infallingDust(image, impact, px);
  float diskHalo = exp(-abs(image.y + .55) * 1.1) * exp(-pow((image.x + 2.0) * .25, 2.0));
  float diskBackscatter = exp(-abs(impact - 4.25) * 1.1) * smoothstep(-.2, 2.4, image.y);
  float shadow = smoothstep(-.17, .18, delta);
  emission += shadow * (diskHalo * vec3(.031, .020, .062)
                      + diskBackscatter * vec3(.048, .022, .046) * asymmetry);

  float fade = 1.0 - smoothstep(.78, 1.0, screenRadius);
  vec3 rgb = pow(1.0 - exp(-emission * 1.20), vec3(.70));
  float brightness = max(rgb.r, max(rgb.g, rgb.b));
  float alpha = clamp(brightness * 1.65, .08, 1.0) * fade;
  color = vec4(rgb, alpha);
}`;
