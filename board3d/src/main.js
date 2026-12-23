import * as THREE from 'three';
import { boards, fallback } from './boards.js';
import { KeyboardModel } from './scene.js';

const MinHoldMs = 75;
const TypeGapMs = 45;
const Press = { stiffness: 3200, damping: 95 };
const Release = { stiffness: 900, damping: 34 };
const Body = { stiffness: 260, damping: 17 };
const Rest = { pitch: 0, yaw: 0.09 };
const Entry = { pitch: -0.24, yaw: 0.22 };

const canvas = document.querySelector('canvas');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(24, 1, 1, 120);
const pivot = new THREE.Group();
const model = new KeyboardModel(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
pivot.add(model.group);
scene.add(pivot);

scene.add(new THREE.HemisphereLight('#ffffff', '#8f939c', 2.1));
const sun = new THREE.DirectionalLight('#ffffff', 1.9);
sun.position.set(-6, 12, 5);
scene.add(sun);

const shadowCanvas = document.createElement('canvas');
shadowCanvas.width = 512;
shadowCanvas.height = 256;
const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
shadowTexture.colorSpace = THREE.SRGBColorSpace;
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }),
);
model.group.add(ground);

const spring = (state, target, { stiffness, damping }, dt) => {
  state.velocity += (stiffness * (target - state.value) - damping * state.velocity) * dt;
  state.value += state.velocity * dt;
  return Math.abs(target - state.value) > 0.0004 || Math.abs(state.velocity) > 0.004;
};

const keys = new Map();
const pose = {
  pitch: { value: 0, velocity: 0 },
  yaw: { value: 0, velocity: 0 },
  sink: { value: 0, velocity: 0 },
  lean: { value: 0, velocity: 0 },
};
let currentId = null;
let frame = 0;
let lastTime = 0;
let onRendered = null;

const drawGround = (design) => {
  const context = shadowCanvas.getContext('2d');
  const { width, height } = shadowCanvas;
  context.clearRect(0, 0, width, height);
  const mx = width * 0.14;
  const my = height * 0.2;
  if (design.aura) {
    const gradient = context.createLinearGradient(mx, 0, width - mx, 0);
    if (design.aura === 'rainbow' || design.aura === 'top') {
      ['#ff3b3b', '#ffd23b', '#46e36a', '#3bb9ff', '#a04bff', '#ff4bb4'].forEach((color, i) => gradient.addColorStop(i / 5, color));
    } else {
      gradient.addColorStop(0, design.aura);
      gradient.addColorStop(1, design.aura);
    }
    context.filter = 'blur(22px)';
    context.globalAlpha = 0.75;
    context.fillStyle = gradient;
    context.fillRect(mx * 0.8, my * 0.8, width - mx * 1.6, (height - my * 1.6) * (design.aura === 'top' ? 0.4 : 1));
  }
  context.globalAlpha = 0.5;
  context.filter = 'blur(12px)';
  context.fillStyle = '#23262e';
  context.fillRect(mx * 1.05, my * 1.15, width - mx * 2.05, height - my * 2.05);
  context.filter = 'none';
  context.globalAlpha = 1;
  shadowTexture.needsUpdate = true;
  const { x0, x1, z0, z1 } = model.outer;
  ground.scale.set((x1 - x0) / 0.72, 1, (z1 - z0) / 0.6);
  ground.position.set((x0 + x1) / 2, -model.height - 0.02, (z0 + z1) / 2 + 0.15);
};

const fitCamera = () => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  if (!width || !height || !model.outer) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  const { x0, x1, z0, z1 } = model.outer;
  const halfWidth = (x1 - x0) / 2 * 1.09;
  const tilt = 0.92;
  const halfHeight = ((z1 - z0) / 2 * Math.sin(tilt) + 0.75) * 1.12;
  const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const distance = Math.max(halfWidth / (tangent * camera.aspect), halfHeight / tangent) + (z1 - z0) / 2 * Math.cos(tilt);
  camera.position.set(0, Math.sin(tilt) * distance, Math.cos(tilt) * distance);
  camera.lookAt(0, -0.1, 0.1);
  camera.updateProjectionMatrix();
};

const step = (time) => {
  const elapsed = Math.min(Math.max(time - lastTime, 0) / 1000, 0.05);
  lastTime = time;
  let isMoving = false;
  const steps = Math.max(1, Math.ceil(elapsed / 0.004));
  const dt = elapsed / steps;
  for (let i = 0; i < steps; i++) {
    isMoving = false;
    keys.forEach((key, code) => {
      const isHeld = key.isDown || time < key.holdUntil;
      const isActive = spring(key, isHeld ? 1 : 0, isHeld ? Press : Release, dt);
      if (isActive || (isHeld && !key.isDown)) isMoving = true;
      else if (!isHeld) {
        key.value = 0;
        keys.delete(code);
      }
      model.press[key.index] = Math.max(-0.05, key.value) * model.travel;
    });
    isMoving = spring(pose.pitch, Rest.pitch, Body, dt) || isMoving;
    isMoving = spring(pose.yaw, Rest.yaw, Body, dt) || isMoving;
    isMoving = spring(pose.sink, 0, Body, dt) || isMoving;
    isMoving = spring(pose.lean, 0, Body, dt) || isMoving;
  }
  pivot.rotation.set(pose.pitch.value, pose.yaw.value, pose.lean.value);
  pivot.position.y = pose.sink.value;
  renderer.render(scene, camera);
  if (onRendered && window.innerWidth && window.innerHeight) {
    const callback = onRendered;
    onRendered = null;
    requestAnimationFrame(callback);
  }
  frame = isMoving ? requestAnimationFrame(step) : 0;
};

const wake = () => {
  if (frame || !currentId) return;
  lastTime = performance.now();
  frame = requestAnimationFrame(step);
};

const press = (code) => {
  const index = model.index.get(code);
  if (index === undefined) return;
  const key = keys.get(code) ?? { value: 0, velocity: 0, index };
  key.isDown = true;
  key.holdUntil = performance.now() + MinHoldMs;
  keys.set(code, key);
  pose.sink.velocity -= 0.5;
  pose.lean.velocity -= model.lean(code) * 0.05;
  wake();
};

const release = (code) => {
  const key = keys.get(code);
  if (!key) return;
  key.isDown = false;
  wake();
};

window.board3d = {
  show(id) {
    if (id !== currentId) {
      const design = boards[id] ?? fallback;
      keys.clear();
      model.build(design);
      drawGround(design);
      fitCamera();
      Object.assign(pose.pitch, { value: Entry.pitch, velocity: 0 });
      Object.assign(pose.yaw, { value: Entry.yaw, velocity: 0 });
      currentId = id;
    }
    onRendered = () => window.host?.onShown(id);
    wake();
  },
  press,
  release,
  tap(code) {
    press(code);
    release(code);
  },
  type(codes) {
    codes.forEach((code, i) => (i ? setTimeout(this.tap, i * TypeGapMs, code) : this.tap(code)));
  },
  releaseAll() {
    [...keys.keys()].forEach(release);
  },
};

window.addEventListener('resize', () => {
  fitCamera();
  wake();
});
canvas.addEventListener('webglcontextlost', () => window.host?.onLost());
window.host?.onReady();
