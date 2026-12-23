import * as THREE from 'three';

const CornerSteps = 4;

const outline = ({ x0, z0, x1, z1, r, y }) => {
  const radius = Math.min(r, (x1 - x0) / 2, (z1 - z0) / 2);
  const corners = [
    [x1 - radius, z1 - radius, 0],
    [x0 + radius, z1 - radius, 1],
    [x0 + radius, z0 + radius, 2],
    [x1 - radius, z0 + radius, 3],
  ];
  return corners.flatMap(([cx, cz, quarter]) =>
    Array.from({ length: CornerSteps + 1 }, (_, i) => {
      const angle = (quarter + i / CornerSteps) * Math.PI / 2;
      return [cx + Math.cos(angle) * radius, y, cz + Math.sin(angle) * radius];
    }));
};

export const loft = (rings, dish = 0) => {
  const positions = [];
  const indices = [];
  const count = (CornerSteps + 1) * 4;
  rings.forEach((ring) => outline(ring).forEach((point) => positions.push(...point)));
  for (let level = 0; level < rings.length - 1; level++) {
    for (let i = 0; i < count; i++) {
      const a = level * count + i;
      const b = level * count + (i + 1) % count;
      indices.push(a, a + count, b, b, a + count, b + count);
    }
  }
  const last = rings.at(-1);
  const top = (rings.length - 1) * count;
  positions.push((last.x0 + last.x1) / 2, last.y - dish, (last.z0 + last.z1) / 2);
  for (let i = 0; i < count; i++) {
    indices.push(top + i, rings.length * count, top + (i + 1) % count);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
};

export const inset = (rect, amount, y, r = rect.r) => ({
  x0: rect.x0 + amount,
  z0: rect.z0 + amount,
  x1: rect.x1 - amount,
  z1: rect.z1 - amount,
  r,
  y,
});
