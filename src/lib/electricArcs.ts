type Point = { x: number; y: number };
type Spark = { origin: Point; vx: number; vy: number; life: number };
type Strike = {
  start: number;
  duration: number;
  color: string;
  channel: Point[];
  branches: Point[][];
  sparks: Spark[];
};

const colors = ['#3c96ff', '#5fd7ff', '#278bff'];
const between = (min: number, max: number) => min + Math.random() * (max - min);

function subdivide(from: Point, to: Point, depth: number, deviation: number): Point[] {
  if (!depth) return [from, to];
  const middle = {
    x: (from.x + to.x) / 2 + between(-deviation, deviation) * .25,
    y: (from.y + to.y) / 2 + between(-deviation, deviation),
  };
  const left = subdivide(from, middle, depth - 1, deviation * .56);
  const right = subdivide(middle, to, depth - 1, deviation * .56);
  return [...left, ...right.slice(1)];
}

export function createStrike(now: number, width: number, height: number, badge: boolean): Strike {
  const side = Math.random() < .5 ? -1 : 1;
  const backward = Math.random() < .5;
  const left = between(10, width * .39);
  const right = Math.min(width - 9, left + between(width * .35, width * .69));
  const rail = height / 2 + (height / 2 - 14) * side;
  const from = { x: backward ? right : left, y: rail + between(-2, 2) };
  const to = { x: backward ? left : right, y: rail + between(-2, 2) };
  const channel = subdivide(from, to, badge ? 4 : 5, badge ? 3.7 : 5);
  if (Math.random() < .38) {
    // Occasionally the channel wraps an end of the label instead of hugging a rail.
    const edge = backward ? Math.max(7, left - 9) : Math.min(width - 7, right + 9);
    const middle = { x: edge, y: rail - side * 4 };
    const end = { x: edge + (backward ? 6 : -6), y: rail - side * between(9, 17) };
    channel.push(...subdivide(to, middle, 2, 2.6).slice(1), ...subdivide(middle, end, 2, 2.6).slice(1));
  }
  const branches: Point[][] = [];
  const sparks: Spark[] = [];
  const count = badge ? 3 : 5;

  for (let i = 0; i < count; i++) {
    const root = channel[Math.floor(between(2, channel.length - 2))];
    const end = {
      x: root.x + between(5, 19) * (backward ? -1 : 1),
      y: root.y + between(4, badge ? 10 : 13) * side,
    };
    const fork = subdivide(root, end, 3, 2.6);
    branches.push(fork);
    if (i === 0 || (!badge && i === 2)) {
      const joint = fork[3];
      branches.push(subdivide(joint, { x: joint.x + between(-7, 7), y: joint.y + 7 * side }, 2, 1.8));
    }
    sparks.push({ origin: end, vx: between(-27, 27), vy: side * between(11, 29), life: between(.30, .67) });
  }

  return {
    start: now,
    duration: between(.52, .91),
    color: colors[Math.floor(between(0, colors.length))],
    channel,
    branches,
    sparks,
  };
}

function stroke(ctx: CanvasRenderingContext2D, points: Point[], color: string, width: number, alpha: number) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
  ctx.lineWidth = width;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.stroke();
}

export function drawStrike(ctx: CanvasRenderingContext2D, strike: Strike, now: number) {
  const age = (now - strike.start) / 1000;
  const progress = age / strike.duration;
  const rise = Math.min(progress * 7, 1);
  const envelope = rise * rise * (3 - 2 * rise) * Math.pow(Math.max(0, 1 - progress), 1.45);
  const head = Math.min(1, progress * 3.1);
  const length = Math.max(2, Math.ceil(head * strike.channel.length));
  const lit = strike.channel.slice(0, length);
  const tail = lit.slice(Math.max(0, lit.length - (strike.channel.length >> 2)));
  const core = '#dffaff';

  stroke(ctx, lit, strike.color, 9, envelope * .13);
  stroke(ctx, lit, strike.color, 4, envelope * .34);
  stroke(ctx, lit, strike.color, 1.8, envelope * .94);
  stroke(ctx, lit, core, .78, envelope * .90);
  if (tail.length > 1) {
    stroke(ctx, tail, strike.color, 3.1, envelope * .50);
    stroke(ctx, tail, core, 1.2, envelope * .92);
  }
  for (const branch of strike.branches) {
    const brightness = envelope * Math.min(1, Math.max(0, (progress - .16) * 8));
    stroke(ctx, branch, strike.color, 3, brightness * .26);
    stroke(ctx, branch, strike.color, .67, brightness * .95);
  }

  for (const spark of strike.sparks) {
    const t = age - .14;
    if (t < 0 || t > spark.life) continue;
    const point = { x: spark.origin.x + spark.vx * t, y: spark.origin.y + spark.vy * t + 17 * t * t };
    const trail = { x: point.x - spark.vx * .038, y: point.y - (spark.vy + 34 * t) * .038 };
    const brightness = Math.pow(1 - t / spark.life, 2) * .75;
    stroke(ctx, [trail, point], strike.color, 3.1, brightness * .40);
    stroke(ctx, [trail, point], core, .94, brightness);
  }
}
