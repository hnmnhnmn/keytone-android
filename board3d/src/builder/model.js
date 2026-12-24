import * as THREE from 'three';
import { isAlpha, layouts, legend } from '../layouts.js';
import {
  Unit, around, block, cylinder, grow, keycap, merge, prism, profiles, rectHole, rectShape,
  stabilizerSpan, wirePath,
} from './shapes.js';
import { capSurface, engraving, paintBoard, paintWood, simple, surface } from './surfaces.js';
import { switchParts } from './switches.js';

const Bezel = 7.5;
const PcbTop = -5;
const FrameTop = 6.6;
const Split = -2.4;
const Gaps = { body: 0, foam: 17, board: 19, plateFoam: 17, plate: 15, frame: 17, switches: 20, caps: 38 };
const Travel = 3.6;

export const Layers = Object.keys(Gaps);

const accents = new Set(['Escape', 'Enter', 'NumpadEnter', 'Space']);
const shifted = {
  Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%', Digit6: '^', Digit7: '&', Digit8: '*',
  Digit9: '(', Digit0: ')', Minus: '_', Equal: '+', BracketLeft: '{', BracketRight: '}', Backslash: '|',
  Semicolon: ':', Quote: '"', Comma: '<', Period: '>', Slash: '?', Backquote: '~',
};

const holes = (shape, rects, r) => {
  rects.forEach((rect) => shape.holes.push(rectHole(rect, r)));
  return shape;
};

export class BuilderModel {
  constructor() {
    this.root = new THREE.Group();
    this.groups = Object.fromEntries(Layers.map((name) => [name, new THREE.Group()]));
    this.root.add(...Object.values(this.groups));
    this.lifts = Object.fromEntries(Layers.map((name) => [name, 0]));
    this.keys = [];
    this.caps = new Map();
    this.build = {};
  }

  set(build) {
    const old = this.build;
    this.build = build;
    const changed = (...names) => names.some((name) => JSON.stringify(old[name]) !== JSON.stringify(build[name]));
    if (changed('layout')) this.placeKeys();
    const isResized = changed('layout');
    const isCase = isResized || changed('caseMaterial', 'caseWall', 'caseColor', 'weight', 'mount', 'pcbThickness', 'angle');
    const dirty = [];
    const rebuild = (name, isNeeded, make) => {
      if (!isNeeded) return;
      this.clear(this.groups[name]);
      make.call(this, this.groups[name]);
      dirty.push(name);
    };
    rebuild('body', isCase, this.makeBody);
    rebuild('frame', isCase, this.makeFrame);
    rebuild('foam', isResized || changed('foam', 'pcbThickness'), this.makeFoam);
    rebuild('board', isResized || changed('pcbThickness', 'tape', 'switchSheet', 'flexCuts'), this.makeBoard);
    rebuild('plateFoam', isResized || changed('plateFoam', 'plateThickness'), this.makePlateFoam);
    rebuild('plate', isResized || changed('plate', 'plateThickness', 'flexCuts', 'mount', 'light'), this.makePlate);
    rebuild('switches', isResized || changed('switchId', 'film', 'light'), this.makeSwitches);
    rebuild('caps', isResized || changed('profile', 'capMaterial', 'capWall', 'colors', 'blankCaps'), this.makeCaps);
    this.root.rotation.x = build.angle * Math.PI / 180;
    this.place();
    return old.layout ? dirty : [];
  }

  placeKeys() {
    const source = layouts[this.build.layout]();
    const x1 = Math.max(...source.map((key) => key.x + key.w));
    const z1 = Math.max(...source.map((key) => key.z + key.d));
    const rows = [...new Set(source.map((key) => key.z))].sort((a, b) => a - b);
    this.width = x1 * Unit;
    this.depth = z1 * Unit;
    this.keys = source.map((key) => {
      const fromBottom = rows.length - 1 - rows.indexOf(key.z);
      return {
        ...key,
        name: `S${key.code.slice(0, 5)}`,
        row: [3, 3, 2, 1][fromBottom] ?? 0,
        cx: (key.x + key.w / 2) * Unit - this.width / 2,
        cz: (key.z + key.d / 2) * Unit - this.depth / 2,
      };
    });
    this.area = { x0: -this.width / 2, z0: -this.depth / 2, x1: this.width / 2, z1: this.depth / 2 };
    this.outer = grow(this.area, Bezel);
    this.inner = grow(this.area, 0.7);
  }

  get floor() {
    return PcbTop - this.build.pcbThickness / 10 - 4;
  }

  clear(group) {
    group.children.forEach((mesh) => {
      mesh.geometry.dispose();
      mesh.material.map?.userData.isOwn && mesh.material.map.dispose();
      mesh.material.dispose();
      mesh.dispose?.();
    });
    group.clear();
  }

  add(group, geometry, material, { shadow = true } = {}) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = shadow && !material.transparent;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  slope(geometry, limit) {
    const { position } = geometry.attributes;
    const rise = Math.tan(this.build.angle * Math.PI / 180);
    for (let i = 0; i < position.count; i++) {
      const y = position.getY(i);
      if (y < limit) position.setY(i, y - (this.outer.z1 - position.getZ(i)) * rise);
    }
    geometry.computeVertexNormals();
    return geometry;
  }

  makeBody(group) {
    const { caseMaterial, caseColor, caseWall, weight, mount } = this.build;
    const { outer, inner, floor } = this;
    const material = surface(caseMaterial, caseColor);
    const under = floor - Math.min(caseWall, 9);
    const wall = holes(rectShape(outer, 7), [inner], 2);
    this.add(group, prism(wall, floor, Split, { curves: 12 }), material);
    this.add(group, this.slope(prism(rectShape(outer, 7), under, floor, { bevel: 1, curves: 12, steps: 3 }), floor - 0.5), material);

    if (weight !== 'None') {
      const slab = grow(around(0, 0, this.width * 0.62, this.depth * 0.46), 0);
      this.add(group, this.slope(block(slab, under - 0.5, under + 1, 5, 0.3), floor), surface(weight));
      this.add(group, this.slope(block(grow(slab, -4), under - 0.8, under, 3, 0.25), floor), surface(weight));
      const text = new THREE.PlaneGeometry(80, 20).rotateX(Math.PI / 2).translate(0, under - 0.83, 0);
      this.add(group, this.slope(text, floor), simple('#ffffff', { map: engraving(), transparent: true, roughness: 0.8 }), { shadow: false });
    }
    const { x0, x1, z0, z1 } = outer;
    const feet = [[x0 + 24, z0 + 12], [x1 - 24, z0 + 12], [x0 + 24, z1 - 12], [x1 - 24, z1 - 12]]
      .map(([x, z]) => block(around(x, z, 26, 8), under - 1.8, under + 0.6, 3.9, 0.5));
    this.add(group, this.slope(merge(feet), floor), simple('#17181b', { roughness: 0.92 }));

    const spots = [0.12, 0.5, 0.88].flatMap((share) => [z0 + 4.2, z1 - 4.2].map((z) => [x0 + (x1 - x0) * share, z]));
    const steel = () => simple('#50555d', { metalness: 1, roughness: 0.32 });
    this.add(group, this.slope(merge(spots.flatMap(([x, z]) => [
      cylinder(x, z, 2.5, under - 0.25, under + 0.5, 24),
    ])), floor), steel());
    this.add(group, this.slope(merge(spots.map(([x, z]) => cylinder(x, z, 1.25, under - 0.32, under, 6))), floor), simple('#0b0c0e'));

    const portX = x0 + this.width * 0.16;
    const portY = (floor + Split) / 2;
    const port = (width, height, depth) => {
      const shape = rectShape(around(0, 0, width, height), height / 2 - 0.05);
      return prism(shape, 0, depth, { curves: 8 }).rotateX(-Math.PI / 2).translate(portX, portY, z0 + depth - 0.25);
    };
    this.add(group, port(12, 5.4, 0.35), simple('#1a1b1e'));
    this.add(group, port(9.2, 3.4, 0.45), simple('#b9bec5', { metalness: 1, roughness: 0.25 }));
    this.add(group, port(8.2, 2.4, 0.55), simple('#08090a'));

    if (mount === 'Tray') {
      const posts = this.standoffs().map(([x, z]) => cylinder(x, z, 2.2, floor, floor + 3.8, 16));
      this.add(group, merge(posts), surface('Brass'));
    }
    if (mount === 'Sandwich' || mount === 'Top') {
      const posts = this.edgeSpots().map(([x, z]) => cylinder(x, z, 1.7, floor, Split + 0.3, 14));
      this.add(group, merge(posts), surface('Brass'));
    }
  }

  standoffs() {
    const { x0, x1, z0, z1 } = this.area;
    return [0.17, 0.5, 0.83].flatMap((share) =>
      [z0 + Unit, z1 - Unit].map((z) => [x0 + (x1 - x0) * share, z]));
  }

  edgeSpots() {
    const { x0, x1, z0, z1 } = this.inner;
    return [0.1, 0.36, 0.64, 0.9].flatMap((share) =>
      [z0 - 3, z1 + 3].map((z) => [x0 + (x1 - x0) * share, z]));
  }

  makeFrame(group) {
    const { caseMaterial, caseColor } = this.build;
    const material = surface(caseMaterial, caseColor);
    const ring = holes(rectShape(this.outer, 7), [this.inner], 1.6);
    this.add(group, prism(ring, Split + 0.15, FrameTop, { bevel: 1.1, curves: 12, steps: 4 }), material);
    const blockers = this.blanks().map((rect) => block(rect, Split + 0.15, FrameTop, 1.4, 0.7));
    if (blockers.length) this.add(group, merge(blockers), material);
  }

  blanks() {
    const step = 0.25;
    const columns = Math.round(this.width / Unit / step);
    const lines = Math.round(this.depth / Unit / step);
    const taken = Array.from({ length: lines }, () => new Array(columns).fill(false));
    this.keys.forEach(({ x, z, w, d }) => {
      for (let line = Math.floor(z / step + 0.01); line < (z + d) / step - 0.01; line++) {
        for (let column = Math.floor(x / step + 0.01); column < (x + w) / step - 0.01; column++) {
          if (taken[line]) taken[line][column] = true;
        }
      }
    });
    const found = [];
    for (let line = 0; line < lines; line++) {
      for (let column = 0; column < columns; column++) {
        if (taken[line][column]) continue;
        let right = column;
        while (right < columns && !taken[line][right]) right++;
        let bottom = line;
        while (bottom < lines && taken[bottom].slice(column, right).every((cell) => !cell)) bottom++;
        for (let y = line; y < bottom; y++) taken[y].fill(true, column, right);
        const reach = (isEdge) => (isEdge ? 1.6 : -0.7);
        const rect = {
          x0: column * step * Unit - this.width / 2 - reach(column === 0),
          x1: right * step * Unit - this.width / 2 + reach(right === columns),
          z0: line * step * Unit - this.depth / 2 - reach(line === 0),
          z1: bottom * step * Unit - this.depth / 2 + reach(bottom === lines),
        };
        if (rect.x1 - rect.x0 > 2.2 && rect.z1 - rect.z0 > 2.2) found.push(rect);
      }
    }
    return found;
  }

  makeFoam(group) {
    const { foam } = this.build;
    if (!foam) return;
    const slab = block(grow(this.area, -1), this.floor + 0.1, this.floor + 0.3 + foam * 0.33, 3, 0.15);
    this.add(group, slab, simple('#2a2d33', { roughness: 1 }));
  }

  boardRect() {
    return grow(this.area, -0.6);
  }

  makeBoard(group) {
    const { pcbThickness, tape, switchSheet } = this.build;
    const rect = this.boardRect();
    const bottom = PcbTop - pcbThickness / 10;
    const width = rect.x1 - rect.x0;
    const depth = rect.z1 - rect.z0;
    this.add(group, block(rect, bottom, PcbTop, 2), simple('#1a2a24', { roughness: 0.6 }));
    const face = (isBack) => {
      const local = this.keys.map(({ cx, cz, name }) => ({ x: (isBack ? -cx : cx) - (isBack ? -rect.x1 : rect.x0), z: cz - rect.z0, name }));
      const map = paintBoard(width, depth, 4, local, isBack);
      map.userData.isOwn = true;
      const plane = new THREE.PlaneGeometry(width - 0.8, depth - 0.8);
      if (isBack) plane.rotateZ(Math.PI).rotateX(Math.PI / 2);
      else plane.rotateX(-Math.PI / 2);
      plane.translate(0, isBack ? bottom - 0.03 : PcbTop + 0.03, 0);
      this.add(group, plane, simple('#ffffff', { map, roughness: 0.38, clearcoat: 0.4 }), { shadow: false });
    };
    face(false);
    face(true);

    this.instances(group, merge([
      block(around(-3.2, -3.8, 10.5, 4.6), bottom - 1.85, bottom - 0.05, 0.8, 0.15),
    ]), simple('#24262b', { roughness: 0.6 }));
    this.instances(group, merge([
      block(around(-9.2, -2.6, 2.2, 2), bottom - 1.2, bottom - 0.05, 0.2),
      block(around(3.2, -5, 2.2, 2), bottom - 1.2, bottom - 0.05, 0.2),
    ]), simple('#c8ccd2', { metalness: 1, roughness: 0.3 }));
    this.instances(group, block(around(6.6, 4.4, 1.6, 3.4), bottom - 1.1, bottom - 0.05, 0.2), simple('#101113'));

    const chipX = rect.x0 + width * 0.52;
    const chipZ = rect.z0 + depth * 0.5 + Unit / 2;
    this.add(group, block(around(chipX, chipZ, 7, 7), bottom - 1.1, bottom, 0.2, 0.1), simple('#0c0d0f', { roughness: 0.4 }));
    const legs = Array.from({ length: 12 }, (_, i) => chipX - 3.2 + i * 0.58)
      .flatMap((x) => [chipZ - 4, chipZ + 4].map((z) => block(around(x, z, 0.24, 1.1), bottom - 0.25, bottom, 0.05)));
    this.add(group, merge(legs), simple('#d5d9de', { metalness: 1, roughness: 0.25 }), { shadow: false });

    for (let i = 0; i < tape; i++) {
      const strips = [0, 1].map((half) => {
        const sheet = grow(rect, -3 - i * 1.5);
        const middle = (sheet.z0 + sheet.z1) / 2;
        return block({ ...sheet, z0: half ? middle - 1 : sheet.z0, z1: half ? sheet.z1 : middle + 1 }, bottom - 2.1 - i * 0.16, bottom - 1.98 - i * 0.16, 0.4);
      });
      this.add(group, merge(strips), simple(['#4f86c6', '#5c93d2', '#6aa0dc'][i], { roughness: 0.8 }), { shadow: false });
    }
    if (switchSheet) {
      this.add(group, block(grow(rect, -1), PcbTop + 0.1, PcbTop + 0.35, 1), simple('#f4f6f8', { transparent: true, opacity: 0.4, roughness: 0.4 }));
    }
  }

  instances(group, geometry, material, keys = this.keys) {
    const mesh = new THREE.InstancedMesh(geometry, material, keys.length);
    const matrix = new THREE.Matrix4();
    keys.forEach(({ cx, cz }, i) => mesh.setMatrixAt(i, matrix.makeTranslation(cx, 0, cz)));
    mesh.castShadow = !material.transparent;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
    return mesh;
  }

  cutouts(size) {
    const rects = this.keys.map(({ cx, cz }) => around(cx, cz, size));
    this.keys.forEach(({ cx, cz, w }) => {
      const span = stabilizerSpan(w);
      if (span) [-span, span].forEach((x) => rects.push(around(cx + x, cz + 0.6, size / 2, size - 0.6)));
    });
    return rects;
  }

  makePlateFoam(group) {
    const { plateFoam, plateThickness } = this.build;
    if (!plateFoam) return;
    const top = -plateThickness / 10 - 0.05;
    const room = top - PcbTop - 0.4;
    const shape = holes(rectShape(this.boardRect(), 2), this.cutouts(14.3), 0.2);
    this.add(group, prism(shape, top - room * (0.25 + plateFoam * 0.075), top, { curves: 2 }), simple('#3b3f47', { roughness: 1 }));
  }

  makePlate(group) {
    const { plate, plateThickness, flexCuts, mount, light } = this.build;
    const thickness = plateThickness / 10;
    const rect = mount === 'Sandwich' ? grow(this.outer, -0.6) : this.boardRect();
    const shape = holes(rectShape(rect, mount === 'Sandwich' ? 6.6 : 2), this.cutouts(14), 0.3);
    if (flexCuts) {
      this.flexSlots().forEach((slot) => shape.holes.push(rectHole(slot, 0.65)));
    }
    const material = surface(plate);
    if (light) {
      material.emissive.set(light);
      material.emissiveIntensity = 0.9;
    }
    this.add(group, prism(shape, -thickness, 0, { curves: 3 }), material);

    const { x0, x1, z0, z1 } = rect;
    const along = [0.1, 0.3, 0.5, 0.7, 0.9].map((share) => x0 + (x1 - x0) * share);
    if (mount === 'Gasket') {
      const tabs = along.flatMap((x) => [z0 - 1.6, z1 + 1.6].map((z) => around(x, z, 17, 4)));
      this.add(group, merge(tabs.map((tab) => block(tab, -thickness, 0, 1))), material);
      const pads = tabs.flatMap((tab) => [
        block(grow(tab, -0.5), 0, 1.6, 0.8, 0.2),
        block(grow(tab, -0.5), -thickness - 1.6, -thickness, 0.8, 0.2),
      ]);
      this.add(group, merge(pads), simple('#4b4f57', { roughness: 0.95 }));
    }
    if (mount === 'ORing') {
      const y = -thickness / 2;
      const points = [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [x0, z0]].flatMap(([x, z], i, all) => {
        const [nextX, nextZ] = all[i + 1] ?? [x, z];
        return [0, 0.1, 0.5, 0.9].map((t) => [x + (nextX - x) * t, y, z + (nextZ - z) * t]);
      }).slice(0, -3);
      this.add(group, wirePath(points, 1.5), simple('#1d1e21', { roughness: 0.85 }));
    }
    if (mount === 'LeafSpring') {
      const leaves = along.flatMap((x) => [z0, z1].map((z) => wirePath([
        [x - 13, -thickness - 2.6, z], [x - 6, -thickness - 0.8, z], [x, -thickness - 0.4, z],
        [x + 6, -thickness - 0.8, z], [x + 13, -thickness - 2.6, z],
      ], 0.7)));
      this.add(group, merge(leaves), surface('Steel'));
    }
    if (mount === 'Top' || mount === 'Sandwich' || mount === 'Tray') {
      const spots = mount === 'Tray' ? this.standoffs() : this.edgeSpots().map(([x, z]) => [x, z]);
      if (mount === 'Top') {
        this.add(group, merge(spots.map(([x, z]) => block(around(x, z * 0.985, 9, 6), -thickness, 0, 2.6))), material);
      }
      this.add(group, merge(spots.map(([x, z]) => cylinder(x, z, 1.9, 0, 1, 20))), simple('#6c727b', { metalness: 1, roughness: 0.3 }));
    }
    this.makeStabilizers(group);
  }

  flexSlots() {
    const lines = [...new Set(this.keys.filter(({ d }) => d === 1).map(({ z }) => z))].sort((a, b) => a - b).slice(1);
    const count = Math.round(this.width / Unit / 3);
    const lengthOf = this.width / count;
    return lines.flatMap((line) => Array.from({ length: count }, (_, i) =>
      around(-this.width / 2 + lengthOf * (i + 0.5), line * Unit - this.depth / 2, lengthOf - 9, 1.4)));
  }

  makeStabilizers(group) {
    const wide = this.keys.filter(({ w }) => stabilizerSpan(w));
    if (!wide.length) return;
    const boxes = [];
    const wires = [];
    wide.forEach(({ cx, cz, w }) => {
      const span = stabilizerSpan(w);
      [-span, span].forEach((x) => {
        boxes.push(block(around(cx + x, cz + 0.6, 6.4, 12.6), -4.8, 3.2, 0.6, 0.3));
        boxes.push(block(around(cx + x, cz, 3.8, 1.2), 3, 6.4, 0.1));
        boxes.push(block(around(cx + x, cz, 1.1, 3.8), 3, 6.4, 0.1));
      });
      wires.push(wirePath([
        [cx - span, 0.8, cz - 2], [cx - span, 0.8, cz - 7.2], [cx - span * 0.5, 0.8, cz - 7.6],
        [cx + span * 0.5, 0.8, cz - 7.6], [cx + span, 0.8, cz - 7.2], [cx + span, 0.8, cz - 2],
      ], 0.75));
    });
    this.add(group, merge(boxes), simple('#e8e4da', { roughness: 0.45 }));
    this.add(group, merge(wires), simple('#e0b862', { metalness: 1, roughness: 0.22 }));
  }

  makeSwitches(group) {
    const { switchId, film, light } = this.build;
    const { parts, bottom, top, stem, isClear } = switchParts(switchId);
    const housing = (color) => simple(color, isClear
      ? { transparent: true, opacity: 0.62, roughness: 0.12, clearcoat: 1 }
      : { roughness: 0.38 });
    this.instances(group, parts.bottom, simple(bottom, { roughness: 0.42, side: THREE.DoubleSide })).userData = { float: 0, isInner: true };
    this.instances(group, parts.contacts, simple('#dcaa58', { metalness: 1, roughness: 0.25 })).userData = { float: 0, isInner: true };
    this.instances(group, parts.spring, simple('#d4d8de', { metalness: 1, roughness: 0.2 })).userData = { float: 5, isInner: true };
    this.stems = this.instances(group, parts.stem, simple(stem, { roughness: 0.34 }));
    this.stems.userData.float = 11;
    this.instances(group, parts.top, housing(top)).userData.float = 19;
    if (film) {
      const ring = holes(rectShape(around(0, 0, 14.8), 0.8), [around(0, 0, 12.4)], 0.5);
      this.instances(group, prism(ring, 1.05, 1.18, { curves: 2 }), simple('#e2574c', { transparent: true, opacity: 0.8 })).userData.float = 15;
    }
    const lamp = simple(light ?? '#eef1f4', light ? { emissive: light, emissiveIntensity: 2.4 } : { roughness: 0.2 });
    this.instances(group, block(around(0, 4.9, 3, 1.6), 1.2, light ? 6.5 : 4.6, 0.3), lamp).userData.float = 0;
  }

  makeCaps(group) {
    const { profile, capMaterial, capWall, colors, blankCaps } = this.build;
    this.caps.clear();
    const scale = Math.min(6.4, 2880 / this.width);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(this.width * scale);
    canvas.height = Math.round(this.depth * scale);
    const context = canvas.getContext('2d');
    context.scale(scale, scale);
    if (capMaterial === 'Wood') paintWood(context, this.width, this.depth, 0.8);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    map.userData.isOwn = true;
    const material = capSurface(capMaterial, map);
    this.keys.forEach((key) => {
      const role = accents.has(key.code) ? 'accent' : isAlpha(key.code) ? 'base' : 'modifier';
      if (capMaterial !== 'Wood') {
        context.fillStyle = colors[role];
        context.fillRect(key.x * Unit, key.z * Unit, key.w * Unit, key.d * Unit);
      }
      const { back, front } = profiles[profile];
      if (!blankCaps) {
        this.paintLegend(context, key, colors[`${role}Legend`], (back - front) / 2);
      }
      const { geometry, height } = keycap({
        width: key.w,
        depth: key.d,
        row: key.row,
        profileName: profile,
        wall: capWall / 10,
        isSpace: key.code === 'Space',
        toUv: (x, z) => [
          (key.cx + x + this.width / 2) / this.width,
          1 - (key.cz + z + this.depth / 2) / this.depth,
        ],
        plainUv: [(key.x * Unit + 1.2) / this.width, 1 - (key.z * Unit + 1.2) / this.depth],
      });
      const mesh = this.add(group, geometry, material);
      mesh.userData = { code: key.code, seat: profile === 'Low' ? 6.7 : 5.7, height };
      mesh.position.set(key.cx, mesh.userData.seat, key.cz);
      this.caps.set(key.code, mesh);
    });
    map.needsUpdate = true;
  }

  paintLegend(context, { code, x, z, w, d }, color, shift) {
    const text = legend(code);
    if (!text) return;
    const left = x * Unit;
    const top = z * Unit + shift;
    context.fillStyle = color;
    context.textBaseline = 'middle';
    const upper = shifted[code];
    if (upper) {
      context.textAlign = 'center';
      context.font = '600 4.1px sans-serif';
      context.fillText(upper, left + w * Unit / 2 - 2.4, top + d * Unit / 2 - 2.7);
      context.fillText(text, left + w * Unit / 2 - 2.4, top + d * Unit / 2 + 2.6);
      return;
    }
    if (text.length === 1) {
      context.textAlign = 'center';
      context.font = '600 5.6px sans-serif';
      context.fillText(text, left + w * Unit / 2 - 1.6, top + d * Unit / 2 - 1.2);
      return;
    }
    context.textAlign = w > 1.2 ? 'left' : 'center';
    context.font = '600 3px sans-serif';
    context.fillText(text, w > 1.2 ? left + 5 : left + w * Unit / 2, top + d * Unit / 2);
  }

  place() {
    let total = 0;
    Layers.forEach((name) => {
      total += Gaps[name] * this.lifts[name];
      this.groups[name].position.y = total;
    });
    const open = this.lifts.switches;
    const isOpen = Object.values(this.lifts).some((lift) => Math.abs(lift) > 0.01);
    const isSeen = isOpen || ['Polycarbonate', 'Acrylic'].includes(this.build.caseMaterial);
    ['foam', 'board', 'plateFoam'].forEach((name) => { this.groups[name].visible = isSeen; });
    this.groups.switches.children.forEach((mesh) => {
      mesh.position.y = mesh.userData.float * open;
      mesh.visible = isOpen || !mesh.userData.isInner;
    });
  }

  press(code, amount) {
    const cap = this.caps.get(code);
    if (!cap) return;
    cap.position.y = cap.userData.seat - amount * Travel;
    const index = this.keys.findIndex((key) => key.code === code);
    const { cx, cz } = this.keys[index];
    this.stems.setMatrixAt(index, new THREE.Matrix4().makeTranslation(cx, -amount * Travel, cz));
    this.stems.instanceMatrix.needsUpdate = true;
  }
}
