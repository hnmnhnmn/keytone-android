import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

export const Unit = 19.05;

const roundedRect = (path, { x0, z0, x1, z1 }, r) => {
  const left = x0;
  const right = x1;
  const bottom = -z1;
  const top = -z0;
  path.moveTo(left + r, bottom);
  path.lineTo(right - r, bottom);
  path.absarc(right - r, bottom + r, r, -Math.PI / 2, 0, false);
  path.lineTo(right, top - r);
  path.absarc(right - r, top - r, r, 0, Math.PI / 2, false);
  path.lineTo(left + r, top);
  path.absarc(left + r, top - r, r, Math.PI / 2, Math.PI, false);
  path.lineTo(left, bottom + r);
  path.absarc(left + r, bottom + r, r, Math.PI, Math.PI * 1.5, false);
  return path;
};

export const rectShape = (rect, r = 0.5) => roundedRect(new THREE.Shape(), rect, r);

export const rectHole = (rect, r = 0.3) => roundedRect(new THREE.Path(), rect, r);

export const grow = (rect, amount) => ({
  x0: rect.x0 - amount,
  z0: rect.z0 - amount,
  x1: rect.x1 + amount,
  z1: rect.z1 + amount,
});

export const around = (x, z, w, d = w) => ({ x0: x - w / 2, z0: z - d / 2, x1: x + w / 2, z1: z + d / 2 });

export const prism = (shape, y0, y1, { bevel = 0, curves = 6, steps = 1 } = {}) => {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, y1 - y0 - bevel * 2),
    curveSegments: curves,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: steps,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, y0 + bevel, 0);
  return toCreasedNormals(geometry, 0.6);
};

export const block = (rect, y0, y1, r = 0.4, bevel = 0) => prism(rectShape(rect, r), y0, y1, { bevel, curves: 2 });

export const cylinder = (x, z, r, y0, y1, sides = 20) =>
  new THREE.CylinderGeometry(r, r, y1 - y0, sides).translate(x, (y0 + y1) / 2, z).toNonIndexed();

export const merge = (parts) => {
  const plain = parts.map((part) => {
    const geometry = part.index ? part.toNonIndexed() : part;
    Object.keys(geometry.attributes)
      .filter((name) => !['position', 'normal', 'uv'].includes(name))
      .forEach((name) => geometry.deleteAttribute(name));
    return geometry;
  });
  return mergeGeometries(plain);
};

const RingCorner = 4;
const RingEdge = 3;

const ringPoints = (halfX, halfZ, radius) => {
  const r = Math.min(radius, halfX, halfZ);
  const corners = [
    [halfX - r, halfZ - r, 0],
    [-halfX + r, halfZ - r, 1],
    [-halfX + r, -halfZ + r, 2],
    [halfX - r, -halfZ + r, 3],
  ];
  const arcs = corners.map(([cx, cz, quarter]) =>
    Array.from({ length: RingCorner + 1 }, (_, i) => {
      const angle = (quarter + i / RingCorner) * Math.PI / 2;
      return [cx + Math.cos(angle) * r, cz + Math.sin(angle) * r];
    }));
  return arcs.flatMap((arc, i) => {
    const [ax, az] = arc.at(-1);
    const [bx, bz] = arcs[(i + 1) % 4][0];
    const edge = Array.from({ length: RingEdge }, (_, step) => {
      const t = (step + 1) / (RingEdge + 1);
      return [ax + (bx - ax) * t, az + (bz - az) * t];
    });
    return [...arc, ...edge];
  });
};

const skin = (rings, { flip = false, uv }) => {
  const count = rings[0].length;
  const positions = [];
  const uvs = [];
  const indices = [];
  rings.flat().forEach(([x, y, z]) => {
    positions.push(x, y, z);
    uvs.push(...uv(x, z));
  });
  const triangle = (a, b, c) => (flip ? indices.push(a, c, b) : indices.push(a, b, c));
  for (let level = 0; level < rings.length - 1; level++) {
    for (let i = 0; i < count; i++) {
      const a = level * count + i;
      const b = level * count + (i + 1) % count;
      triangle(a, a + count, b);
      triangle(b, a + count, b + count);
    }
  }
  const last = rings.at(-1);
  const center = [0, 1, 2].map((axis) => last.reduce((sum, point) => sum + point[axis], 0) / count);
  positions.push(...center);
  uvs.push(...uv(center[0], center[2]));
  const start = (rings.length - 1) * count;
  for (let i = 0; i < count; i++) triangle(start + i, rings.length * count, start + (i + 1) % count);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry.toNonIndexed();
};

export const frustum = (bottom, top, y0, y1, r = 0.8) => skin([
  ringPoints(bottom[0] / 2, bottom[1] / 2, r).map(([x, z]) => [x, y0, z]),
  ringPoints(top[0] / 2, top[1] / 2, r).map(([x, z]) => [x, y1 - 0.35, z]),
  ringPoints(top[0] / 2 - 0.12, top[1] / 2 - 0.12, r).map(([x, z]) => [x, y1 - 0.1, z]),
  ringPoints(top[0] / 2 - 0.4, top[1] / 2 - 0.4, r).map(([x, z]) => [x, y1, z]),
], { uv: () => [0, 0] });

const sculpted = (heights, tilts) => ({ heights, tilts });

export const profiles = {
  Cherry: { ...sculpted([9.6, 8.2, 7.8, 8.5], [-0.13, -0.08, 0.02, 0.11]), side: 2.9, back: 1.9, front: 3.6, dish: 0.75, r: 1.5 },
  Oem: { ...sculpted([11.9, 9.8, 9.3, 10], [-0.17, -0.11, 0, 0.12]), side: 3.0, back: 1.6, front: 4.2, dish: 0.8, r: 1.4 },
  Sa: { ...sculpted([14.8, 13.1, 12.7, 13.4], [-0.21, -0.11, 0, 0.13]), side: 3.0, back: 2.3, front: 3.6, dish: 1.35, r: 2.2, round: true },
  Xda: { ...sculpted([9.1, 9.1, 9.1, 9.1], [0, 0, 0, 0]), side: 1.9, back: 1.9, front: 1.9, dish: 0.7, r: 2.6, round: true },
  Dsa: { ...sculpted([7.6, 7.6, 7.6, 7.6], [0, 0, 0, 0]), side: 3.0, back: 3.0, front: 3.0, dish: 0.9, r: 2.4, round: true },
  Low: { ...sculpted([5.5, 5.5, 5.5, 5.5], [0, 0, 0, 0]), side: 1.1, back: 1.1, front: 1.3, dish: 0.35, r: 1.9 },
};

export const stabilizerSpan = (width) => {
  if (width < 2) return 0;
  if (width < 3) return 11.9;
  return width >= 6 ? 50 : 38.1;
};

const stemPost = (x, height, wall) => {
  const shape = new THREE.Shape().absarc(x, 0, 2.75, 0, Math.PI * 2);
  const hole = new THREE.Path();
  const [long, thin] = [2.05, 0.62];
  [
    [thin, -long], [thin, -thin], [long, -thin], [long, thin], [thin, thin], [thin, long],
    [-thin, long], [-thin, thin], [-long, thin], [-long, -thin], [-thin, -thin], [-thin, -long],
  ].forEach(([px, pz], i) => (i ? hole.lineTo(x + px, pz) : hole.moveTo(x + px, pz)));
  hole.closePath();
  shape.holes.push(hole);
  return prism(shape, 0.4, height - wall, { curves: 10 });
};

export const keycap = ({ width, depth, row, profileName, wall, isSpace, toUv, plainUv }) => {
  const profile = profiles[profileName];
  const height = isSpace ? profile.heights[3] - 1 : profile.heights[row];
  const tilt = isSpace ? 0.04 : profile.tilts[row];
  const halfX = (width * Unit - 0.95) / 2;
  const halfZ = (depth * Unit - 0.95) / 2;
  const squeeze = Math.min(1, depth);
  const topX = halfX - profile.side * squeeze;
  const topZ = halfZ - (profile.back + profile.front) / 2 * squeeze;
  const shift = (profile.back - profile.front) / 2 * squeeze;
  const surface = (x, z) => {
    const u = Math.min(1, Math.abs(x) / topX);
    const v = Math.min(1, Math.abs(z - shift) / topZ);
    if (isSpace) return height + tilt * z + profile.dish * 0.7 * (1 - v * v);
    const dish = profile.round ? Math.max(0, 1 - u * u * 0.75 - v * v * 0.75) : 1 - u * u;
    return height + tilt * z - profile.dish * dish;
  };
  const side = (t) => {
    const bow = 0.35 * Math.sin(Math.PI * t) * (profile.round ? 2 : 1);
    const hx = halfX + (topX - halfX) * t + bow;
    const hz = halfZ + (topZ - halfZ) * t + bow;
    return ringPoints(hx, hz, 0.9 + (profile.r - 0.9) * t)
      .map(([x, z]) => [x, z + shift * t])
      .map(([x, z]) => [x, t * (surface(x, z) - 0.55), z]);
  };
  const top = (inset, drop) => ringPoints(topX - inset, topZ - inset, Math.max(0.3, profile.r - inset * 0.5))
    .map(([x, z]) => [x, surface(x, z + shift) - drop, z + shift]);
  const bodyRings = [0, 0.25, 0.5, 0.75, 1].map(side);
  const crown = [top(0.08, 0.3), top(0.26, 0.1), top(0.6, 0)];
  const reach = Math.min(topX, topZ);
  const face = [0.25, 0.5, 0.75, 0.92].map((share) => top(0.6 + (reach - 0.6) * share, 0));
  const outer = skin([...bodyRings, ...crown, ...face], { uv: toUv });
  const flat = () => plainUv;
  const inner = skin([
    ringPoints(halfX - wall, halfZ - wall, 0.6).map(([x, z]) => [x, 0, z]),
    ringPoints(topX - wall * 0.6, topZ - wall * 0.6, 1).map(([x, z]) => [x, height - profile.dish - wall, z + shift]),
  ], { uv: flat, flip: true });
  const span = stabilizerSpan(width);
  const posts = [0, ...(span ? [-span, span] : [])].map((x) => {
    const post = stemPost(x, height - profile.dish, wall);
    const uv = post.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, ...plainUv);
    return post;
  });
  return { geometry: merge([outer, rimOnly(halfX, halfZ, wall, plainUv), inner, ...posts]), height };
};

const rimOnly = (halfX, halfZ, wall, plainUv) => {
  const inside = ringPoints(halfX - wall, halfZ - wall, 0.6);
  const outside = ringPoints(halfX, halfZ, 0.9);
  const positions = [];
  inside.forEach((a, i) => {
    const next = (i + 1) % inside.length;
    const b = inside[next];
    const c = outside[i];
    const d = outside[next];
    [a, c, b, b, c, d].forEach(([x, z]) => positions.push(x, 0, z));
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(positions.map((_, i) => (i % 3 === 1 ? -1 : 0)), 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: positions.length / 3 }, () => plainUv).flat(), 2));
  return geometry;
};

export const helix = (radius, wire, y0, y1, turns) => {
  class Coil extends THREE.Curve {
    getPoint(t, target = new THREE.Vector3()) {
      const angle = t * turns * Math.PI * 2;
      return target.set(Math.cos(angle) * radius, y0 + (y1 - y0) * t, Math.sin(angle) * radius);
    }
  }
  return new THREE.TubeGeometry(new Coil(), turns * 14, wire, 5).toNonIndexed();
};

export const wirePath = (points, wire) => new THREE.TubeGeometry(
  new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)), false, 'catmullrom', 0.05),
  points.length * 12, wire, 6,
).toNonIndexed();
