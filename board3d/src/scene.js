import * as THREE from 'three';
import { inset, loft } from './geometry.js';
import { isAlpha, isFunction, isNumpad, layouts, legend } from './layouts.js';

export const MaxKeys = 128;
const AtlasWidth = 2048;
const AtlasUnit = 96;

const hue = (position) => new THREE.Color().setHSL(position * 0.84, 1, 0.5);

const glowAt = (glow, position) => {
  if (!glow) return new THREE.Color(0, 0, 0);
  if (glow === 'rainbow') return hue(position);
  if (glow === 'pastel') return hue(position).lerp(new THREE.Color(1, 1, 1), 0.35).multiplyScalar(0.45);
  return new THREE.Color(glow);
};

const capColor = (code, design) => {
  if (design.keys?.[code]) return design.keys[code];
  if (design.digits && /^(Digit|Minus|Equal)/.test(code)) return design.digits;
  if (design.arrows && code.startsWith('Arrow')) return design.arrows;
  if (design.numpad && isNumpad(code)) return design.numpad;
  if (design.functions && isFunction(code)) {
    return design.functions === 'alpha' ? design.alpha : design.functions;
  }
  return isAlpha(code) ? design.alpha : design.mod;
};

const legendColor = (cap, design) => {
  const color = new THREE.Color(cap);
  const wanted = new THREE.Color(cap === design.alpha && design.legendAlpha ? design.legendAlpha : design.legend);
  const light = (value) => value.getHSL({}).l;
  if (Math.abs(light(color) - light(wanted)) > 0.12 || cap === design.alpha) return wanted;
  return new THREE.Color(light(color) > 0.5 ? '#3a3c42' : '#eceef2');
};

const capShape = (design) => {
  if (design.chiclet) return { gap: 0.07, height: 0.16, taper: 0.01, r: 0.14, bevel: 0.02, dish: 0 };
  if (design.round) return { gap: 0.05, height: 0.42, taper: 0.05, r: 0.5, bevel: 0.05, dish: 0.05 };
  if (design.low) return { gap: 0.05, height: 0.34, taper: 0.05, r: 0.12, bevel: 0.03, dish: 0.02 };
  return { gap: 0.04, height: 0.62, taper: 0.12, r: 0.1, bevel: 0.04, dish: 0.05 };
};

const drawAtlas = (cells, texture) => {
  const context = texture.image.getContext('2d');
  context.fillStyle = '#000';
  context.fillRect(0, 0, texture.image.width, texture.image.height);
  context.fillStyle = '#fff';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  cells.forEach(({ code, x, y, w, d }) => {
    const text = legend(code);
    const isShort = text.length === 1;
    const size = AtlasUnit * (isShort ? 0.42 : text.length > 5 ? 0.21 : 0.24);
    context.font = `${isShort ? 600 : 500} ${size}px sans-serif`;
    context.fillText(text, x + w / 2, y + d / 2 + size * 0.04);
  });
  texture.needsUpdate = true;
};

const layoutAtlas = (keys) => {
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  return keys.map((key) => {
    const w = key.w * AtlasUnit;
    const d = key.d * AtlasUnit;
    if (x + w > AtlasWidth) {
      x = 0;
      y += rowHeight;
      rowHeight = 0;
    }
    const cell = { code: key.code, x, y, w, d };
    x += w;
    rowHeight = Math.max(rowHeight, d);
    return cell;
  });
};

export class KeyboardModel {
  constructor(anisotropy) {
    this.group = new THREE.Group();
    this.travelUniform = { value: 1 };
    this.press = new Float32Array(MaxKeys);
    this.index = new Map();
    const canvas = document.createElement('canvas');
    canvas.width = AtlasWidth;
    canvas.height = 1024;
    this.atlas = new THREE.CanvasTexture(canvas);
    this.atlas.anisotropy = anisotropy;
    this.capMaterial = this.createCapMaterial();
    this.caps = new THREE.Mesh(new THREE.BufferGeometry(), this.capMaterial);
    this.caps.frustumCulled = false;
    this.group.add(this.caps);
    this.parts = new THREE.Group();
    this.group.add(this.parts);
  }

  createCapMaterial() {
    const material = new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0 });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.press = { value: this.press };
      shader.uniforms.travel = this.travelUniform;
      shader.uniforms.legends = { value: this.atlas };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float keyIndex;
          attribute float level;
          attribute vec2 cell;
          attribute vec3 capColor;
          attribute vec3 legendColor;
          attribute vec3 glowColor;
          uniform float press[${MaxKeys}];
          varying float vLevel;
          varying float vPress;
          varying vec2 vCell;
          varying vec3 vCap;
          varying vec3 vLegend;
          varying vec3 vGlow;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vPress = press[int(keyIndex + 0.5)];
          transformed.y -= vPress;
          vLevel = level;
          vCell = cell;
          vCap = capColor;
          vLegend = legendColor;
          vGlow = glowColor;`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float travel;
          uniform sampler2D legends;
          varying float vLevel;
          varying float vPress;
          varying vec2 vCell;
          varying vec3 vCap;
          varying vec3 vLegend;
          varying vec3 vGlow;`)
        .replace('#include <color_fragment>', `
          float lit = clamp(vPress / travel, 0.0, 1.0);
          float light = dot(vCap, vec3(0.3, 0.6, 0.1));
          float mark = texture2D(legends, vCell).r * step(0.9, vLevel);
          float shade = mix(0.35, 1.0, smoothstep(0.0, 0.85, vLevel - vPress * 0.8));
          diffuseColor.rgb = mix(vCap, vLegend, mark) * shade * (1.0 - 0.3 * lit * light);`)
        .replace('#include <emissivemap_fragment>', `
          totalEmissiveRadiance += vGlow * (mark * 0.75 + (1.0 - smoothstep(0.0, 0.7, vLevel)) * 0.55);
          totalEmissiveRadiance += (vec3(0.07) * (1.0 - light) + vCap * 0.12 * (1.0 - light) + vGlow * 0.4) * lit;`);
    };
    return material;
  }

  build(design) {
    this.press.fill(0);
    this.index.clear();
    let keys = layouts[design.size]();
    const width = Math.max(...keys.map((key) => key.x + key.w));
    const depth = Math.max(...keys.map((key) => key.z + key.d));
    const top = design.top ?? 0;
    let knob = null;
    if (design.knob) {
      if (top > 0 || design.deck) {
        knob = { x: width - 0.6, z: -top / 2 - 0.1, r: Math.max(0.32, top * 0.45) };
      } else {
        const slot = keys.filter((key) => key.z === 0).reduce((a, b) => (a.x > b.x ? a : b));
        keys = keys.filter((key) => key !== slot);
        knob = { x: slot.x + slot.w - 0.5, z: slot.z + 0.5, r: 0.42 };
      }
    }
    if (design.macros) {
      keys = keys.concat(Array.from({ length: 6 }, (_, i) =>
        ({ code: `Macro${i}`, x: -1.25, z: depth - 6 + i, w: 1, d: 1, color: design.macros })));
    }
    keys.forEach((key, i) => this.index.set(key.code, i));
    this.centers = new Map(keys.map((key) => [key.code, (key.x + key.w / 2) / width * 2 - 1]));

    this.buildCaps(keys, design, width);
    this.buildBody(keys, design, { width, depth, top, knob });
    const left = design.macros ? -1.25 : 0;
    const right = design.deck ? width + 4 : width;
    this.bounds = { x0: left, x1: right, z0: -top, z1: depth };
    this.group.position.set(-(left + right) / 2, 0, -(depth - top) / 2);
  }

  lean(code) {
    return this.centers.get(code) ?? 0;
  }

  buildCaps(keys, design, width) {
    const shape = capShape(design);
    const cells = layoutAtlas(keys.map((key) => (key.color ? { ...key, code: '' } : key)));
    drawAtlas(cells, this.atlas);
    const data = { position: [], normal: [], cell: [], capColor: [], legendColor: [], glowColor: [], level: [], keyIndex: [] };
    const indices = [];
    const templates = new Map();
    keys.forEach((key, i) => {
      const size = `${key.w}x${key.d}`;
      if (!templates.has(size)) {
        const foot = { x0: shape.gap, z0: shape.gap, x1: key.w - shape.gap, z1: key.d - shape.gap, r: shape.r };
        const rim = shape.height - shape.bevel;
        templates.set(size, loft([
          inset(foot, 0, 0.04),
          inset(foot, shape.taper * 0.75, rim * 0.8),
          inset(foot, shape.taper, rim),
          inset(foot, shape.taper + shape.bevel * 0.4, shape.height - shape.bevel * 0.25),
          inset(foot, shape.taper + shape.bevel * 1.4, shape.height),
        ], shape.dish));
      }
      const template = templates.get(size);
      const { position, normal } = template.attributes;
      const start = data.keyIndex.length;
      const capHex = key.color ?? capColor(key.code, design);
      const glow = glowAt(design.glow, (key.x + key.w / 2) / width);
      const cap = new THREE.Color(capHex);
      if (design.tint) cap.lerp(glow, design.tint);
      const mark = legendColor(capHex, design);
      const cell = cells[i];
      for (let v = 0; v < position.count; v++) {
        const x = position.getX(v);
        const z = position.getZ(v);
        data.position.push(x + key.x, position.getY(v), z + key.z);
        data.normal.push(normal.getX(v), normal.getY(v), normal.getZ(v));
        data.cell.push(
          (cell.x + x / key.w * cell.w) / AtlasWidth,
          1 - (cell.y + z / key.d * cell.d) / this.atlas.image.height,
        );
        data.capColor.push(cap.r, cap.g, cap.b);
        data.legendColor.push(mark.r, mark.g, mark.b);
        data.glowColor.push(glow.r, glow.g, glow.b);
        data.level.push(v === position.count - 1 ? 1 : Math.min(1, position.getY(v) / shape.height));
        data.keyIndex.push(i);
      }
      template.index.array.forEach((value) => indices.push(start + value));
    });
    templates.forEach((template) => template.dispose());
    const geometry = new THREE.BufferGeometry();
    const sizes = { cell: 2, level: 1, keyIndex: 1 };
    Object.entries(data).forEach(([name, values]) =>
      geometry.setAttribute(name, new THREE.Float32BufferAttribute(values, sizes[name] ?? 3)));
    geometry.setIndex(indices);
    this.caps.geometry.dispose();
    this.caps.geometry = geometry;
    this.travel = shape.height * 0.6;
    this.travelUniform.value = this.travel;
  }

  addPart(geometry, color, options = {}) {
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.1, ...options }));
    this.parts.add(mesh);
    return mesh;
  }

  buildBody(keys, design, { width, depth, top, knob }) {
    this.parts.children.forEach((mesh) => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    this.parts.clear();
    const bezel = design.bezel ?? 0.24;
    const edge = bezel > 0 ? 0.38 : 0.14;
    const deck = design.deck ? 4 : 0;
    const left = design.macros ? 1.25 : 0;
    const inner = { x0: -0.06 - left, z0: -0.06, x1: width + 0.06, z1: depth + 0.06, r: 0.12 };
    const outer = { x0: -edge - left, z0: -edge - top, x1: width + edge + deck, z1: depth + edge, r: design.round || design.chiclet ? 0.8 : 0.35 };
    const height = design.chiclet || design.low ? 0.5 : 0.85;
    this.addPart(loft([
      inset(outer, 0.12, -height),
      inset(outer, 0, -height + 0.14),
      inset(outer, 0, bezel - 0.08),
      inset(outer, 0.07, bezel),
      { ...inner, y: bezel + 0.001 },
      { ...inner, y: 0 },
    ]), design.body);
    this.outer = outer;
    this.height = height;

    const steps = 24;
    const plate = new THREE.PlaneGeometry(inner.x1 - inner.x0, inner.z1 - inner.z0, steps, 1);
    plate.rotateX(-Math.PI / 2);
    plate.translate((inner.x0 + inner.x1) / 2, 0.015, (inner.z0 + inner.z1) / 2);
    const base = new THREE.Color(design.plate ?? design.body).multiplyScalar(design.glow ? 0.5 : 0.7);
    const colors = [];
    for (let i = 0; i < plate.attributes.position.count; i++) {
      const color = glowAt(design.glow, THREE.MathUtils.clamp(plate.attributes.position.getX(i) / width, 0, 1)).multiplyScalar(0.8).add(base);
      colors.push(color.r, color.g, color.b);
    }
    plate.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const floor = new THREE.Mesh(plate, new THREE.MeshBasicMaterial({ vertexColors: true }));
    this.parts.add(floor);

    const slab = (x0, z0, x1, z1, y, thickness, color, options) => this.addPart(loft([
      { x0, z0, x1, z1, r: 0.1, y },
      { x0, z0, x1, z1, r: 0.1, y: y + thickness - 0.03 },
      { x0: x0 + 0.03, z0: z0 + 0.03, x1: x1 - 0.03, z1: z1 - 0.03, r: 0.08, y: y + thickness },
    ]), color, options);
    if (design.sides) {
      slab(outer.x0 - 0.22, outer.z0, outer.x0 + 0.05, outer.z1, -height, height + bezel + 0.04, design.sides);
      slab(outer.x1 - 0.05, outer.z0, outer.x1 + 0.22, outer.z1, -height, height + bezel + 0.04, design.sides);
    }
    if (design.strip) slab(outer.x0 + 0.1, outer.z0 - 0.12, outer.x1 - 0.1, outer.z0 + 0.12, -0.2, bezel + 0.32, design.strip);
    if (design.strap) slab(outer.x0 - 0.08, depth * 0.35, outer.x0 + 0.12, depth * 0.6, -0.3, bezel + 0.34, design.strap);
    if (design.screen) {
      const right = knob ? knob.x - knob.r - 0.25 : width - 0.1;
      if (design.screen === 'nav') {
        slab(15.3, 3.5, 18.2, 4.15, bezel * 0.2, 0.2, '#0c0d10', { roughness: 0.2 });
      } else if (top > 0) {
        slab(right - 2.2, -top - 0.12, right, -0.2, bezel, 0.06, '#0c0d10', { roughness: 0.2, emissive: '#2a2f55', emissiveIntensity: 0.5 });
      }
    }
    if (deck) {
      slab(width + 0.35, -top - 0.05, width + 3.9, depth - 0.1, bezel, 0.06, '#101114', { roughness: 0.3 });
      slab(width + 0.6, 0.7, width + 3.65, 2.3, bezel + 0.05, 0.03, '#2c3170', { emissive: '#3a42a8', emissiveIntensity: 0.6 });
      for (let i = 0; i < 12; i++) {
        const x = width + 0.6 + (i % 3) * 1.03;
        const z = 2.55 + Math.floor(i / 3) * 0.86;
        slab(x, z, x + 0.92, z + 0.76, bezel + 0.05, 0.12, '#3a3b41');
      }
    }
    [knob && { ...knob, color: design.knob }, design.dial && { x: 1.2, z: -top / 2 - 0.1, r: 0.55, color: design.dial }]
      .filter(Boolean)
      .forEach(({ x, z, r, color }) => {
        const geometry = new THREE.CylinderGeometry(r * 0.94, r, 0.55, 40);
        geometry.translate(x, bezel + 0.28, z);
        this.addPart(geometry, color, { roughness: 0.35, metalness: 0.35 });
        slab(x - 0.03, z - r * 0.8, x + 0.03, z - r * 0.25, bezel + 0.55, 0.02, '#f1f1f1');
      });
  }
}
