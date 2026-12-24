import * as THREE from 'three';
import { around, block, cylinder, frustum, helix, merge, prism, rectHole, rectShape } from './shapes.js';

const mx = (bottom, top, stem, extra = {}) => ({ kind: 'mx', bottom, top, stem, ...extra });

const switches = {
  'kbs-cream': mx('#e9dfc6', '#eee5cf', '#efe6d2'),
  'kbs-holypanda': mx('#f4f4f1', '#f7f7f5', '#e0713f'),
  'kbs-alpaca': mx('#f3f1ea', '#f7f5ef', '#f0a3b9'),
  'kbs-turquoise': mx('#2f3338', '#e8f3f4', '#2fb9b1', { isClear: true }),
  'kbs-blackink': mx('#2c2b33', '#34323d', '#1b1b1f', { isClear: true }),
  'kbs-redink': mx('#7c1f22', '#a5292c', '#1f1a1b', { isClear: true }),
  'kbs-mxblack': mx('#1d1e21', '#232428', '#17181a'),
  'kbs-mxbrown': mx('#1d1e21', '#232428', '#7d5033'),
  'kbs-mxblue': mx('#1d1e21', '#232428', '#2f78c4'),
  'kbs-boxnavy': mx('#24262b', '#2b2e34', '#24406f', { isBox: true }),
  'kbs-buckling': { kind: 'buckling', bottom: '#1f2023', top: '#26272b', stem: '#d9d7cf' },
  'kbs-bluealps': { kind: 'alps', bottom: '#202226', top: '#2a2c31', stem: '#3f78b8' },
  'kbs-topre': { kind: 'topre', bottom: '#8f9298', top: '#4b4e55', stem: '#6d5f8d' },
};

const cross = (y0, y1) => merge([
  block(around(0, 0, 4.0, 1.28), y0, y1, 0.15),
  block(around(0, 0, 1.12, 4.0), y0, y1, 0.15),
]);

const opening = (rect, hole, y0, y1, bevel = 0.25) => {
  const shape = rectShape(rect, 1);
  shape.holes.push(rectHole(hole, 0.5));
  return prism(shape, y0, y1, { bevel, curves: 2 });
};

const pins = () => [
  cylinder(0, 0, 1.95, -8.2, -5, 16),
  cylinder(-5.08, 0, 0.8, -7.6, -5, 10),
  cylinder(5.08, 0, 0.8, -7.6, -5, 10),
];

const contacts = () => merge([
  block(around(-3.81, -2.54, 1.3, 0.5), -8.4, -4.8, 0.1),
  block(around(2.54, -5.08, 1.3, 0.5), -8.4, -4.8, 0.1),
  block(around(5.2, -3, 0.35, 3), -4.6, 1.6, 0.1),
]);

const makers = {
  mx: ({ isBox }) => ({
    bottom: merge([
      frustum([12.6, 12.6], [13.9, 13.9], -5, 0, 0.8),
      block(around(0, 0, 15.6), 0, 1.1, 0.8, 0.2),
      block(around(-7, 0, 0.6, 4), -1.9, -1.4, 0.1),
      block(around(7, 0, 0.6, 4), -1.9, -1.4, 0.1),
      ...pins(),
    ]),
    top: merge([
      opening(around(0, 0, 14.6), around(0, 0, 11.6, 9.4), 1.15, 3.2),
      opening(around(0, 0.2, 13), around(0, 0, isBox ? 7.6 : 7.4, isBox ? 7.6 : 5.6), 3, 5.4, 0.35),
      opening(around(0, 0.3, 11), around(0, 0, isBox ? 7.4 : 7.2, isBox ? 7.4 : 5.4), 5.2, 6.2, 0.3),
      block(around(0, 5.4, 5.4, 0.9), 5.6, 6.3, 0.2),
    ]),
    stem: merge([
      block(around(0, 0, 7, 5.2), 0.6, 5.6, 0.5, 0.15),
      block(around(-3.7, 0, 0.9, 2.2), 0.6, 3.6, 0.2),
      block(around(3.7, 0, 0.9, 2.2), 0.6, 3.6, 0.2),
      ...(isBox ? [opening(around(0, 0, 6.7), around(0, 0, 5.4), 5.4, 9.1, 0.15)] : []),
      cross(5.4, 9.3),
      cylinder(0, 0, 1, -3, 0.8, 12),
    ]),
    spring: helix(2.05, 0.2, -4, 1.2, 8),
    contacts: contacts(),
  }),
  alps: () => ({
    bottom: merge([
      frustum([12, 11], [13.6, 13.4], -5, 0, 0.6),
      block(around(0, 0, 15.4, 14.2), 0, 1.2, 0.5, 0.2),
      ...pins().slice(0, 1),
    ]),
    top: merge([
      opening(around(0, 0, 14.4, 13), around(0, 0, 8.4, 6.4), 1.2, 4.2, 0.3),
      opening(around(0, 0, 11.6, 9.6), around(0, 0, 7.8, 5.4), 4, 5.6, 0.3),
    ]),
    stem: merge([
      block(around(0, 0, 7.4, 5), 0.6, 5.8, 0.4, 0.15),
      opening(around(0, 0, 6.2, 3.9), around(0, 0, 4.5, 2.2), 5.6, 9.1, 0.12),
      cross(5.6, 9.2),
    ]),
    spring: helix(1.9, 0.2, -4, 1, 7),
    contacts: contacts(),
  }),
  topre: () => ({
    bottom: merge([
      cylinder(0, 0, 6.2, -4.9, -3.9, 28),
      new THREE.CylinderGeometry(2.6, 5.6, 3.4, 28, 1, true).translate(0, -2.2, 0).toNonIndexed(),
      cylinder(0, 0, 2.6, -0.7, -0.4, 20),
    ]),
    top: merge([
      opening(around(0, 0, 14.8), around(0, 0, 8.4), -0.2, 1.6, 0.3),
      new THREE.CylinderGeometry(5.1, 5.7, 4, 28, 1, true).translate(0, 3.4, 0).toNonIndexed(),
      new THREE.RingGeometry(4.1, 5.1, 28).rotateX(-Math.PI / 2).translate(0, 5.4, 0).toNonIndexed(),
    ]),
    stem: merge([
      new THREE.CylinderGeometry(3.9, 3.9, 6, 24).translate(0, 3, 0).toNonIndexed(),
      cross(5.8, 9.3),
    ]),
    spring: new THREE.ConeGeometry(3.4, 3, 20, 5, true).translate(0, -3, 0).toNonIndexed(),
    contacts: cylinder(0, 0, 4.4, -5, -4.95, 24),
  }),
  buckling: () => ({
    bottom: merge([
      block(around(0, 0, 13.8), -5, 0, 0.8),
      block(around(0, 0, 15.4), 0, 1, 0.8, 0.2),
    ]),
    top: merge([
      new THREE.CylinderGeometry(5.4, 6.2, 5, 28, 1, true).translate(0, 3.4, 0).toNonIndexed(),
      new THREE.RingGeometry(4.3, 5.4, 28).rotateX(-Math.PI / 2).translate(0, 5.9, 0).toNonIndexed(),
      new THREE.CylinderGeometry(4.3, 4.3, 5, 28, 1, true).scale(-1, 1, 1).translate(0, 3.4, 0).toNonIndexed(),
    ]),
    stem: merge([
      opening(around(0, 0, 5.8), around(0, 0, 4.7), 5.4, 7.2, 0.15),
      cross(5.6, 9.3),
    ]),
    spring: helix(1.7, 0.24, -4, 6.6, 13),
    contacts: block(around(0, 0, 4, 6), -4.95, -4.4, 0.3),
  }),
};

export const switchParts = (id) => {
  const look = switches[id] ?? switches['kbs-cream'];
  return { ...look, parts: makers[look.kind](look) };
};
