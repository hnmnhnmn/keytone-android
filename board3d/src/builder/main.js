import * as THREE from 'three';
import { BuilderModel, Layers } from './model.js';
import { grow, block } from './shapes.js';
import { halo, simple, studio, surface } from './surfaces.js';

const Rest = { yaw: 0.42, pitch: 0.62 };
const PitchLimit = 1.45;
const TapSlop = 9;
const MaxSpin = 7;
const StepMs = 240;
const MinHoldMs = 80;
const Zoom = { min: 0.55, max: 2.6 };

const canvas = document.querySelector('canvas');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;

const scene = new THREE.Scene();
scene.environment = studio(renderer);
scene.environmentIntensity = 0.62;
const camera = new THREE.PerspectiveCamera(24, 1, 60, 4000);
const sun = new THREE.DirectionalLight('#fff6ea', 2.1);
sun.position.set(-170, 330, 150);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -270, right: 270, top: 230, bottom: -230, near: 40, far: 800 });
sun.shadow.normalBias = 0.5;
sun.shadow.bias = -0.0006;
sun.shadow.radius = 3;
scene.add(sun);

const model = new BuilderModel();
scene.add(model.root);
const desk = new THREE.Group();
scene.add(desk);

const view = { ...Rest, zoom: 1, yawSpeed: 0, pitchSpeed: 0, goal: null };
const layers = Object.fromEntries(Layers.map((name) => [name, { value: 0, speed: 0, target: 0 }]));
const presses = new Map();
let isApart = false;
let spread = 0;
let timers = [];
let build = null;
let deskState = '';
let frame = 0;
let lastTime = 0;

const wake = () => {
  if (frame || !build || document.hidden) return;
  lastTime = 0;
  frame = requestAnimationFrame(tick);
};

const place = (width = canvas.clientWidth || 1, height = canvas.clientHeight || 1) => {
  camera.aspect = width / height;
  const lifted = model.groups.caps.position.y;
  const halfWidth = model.width / 2 + 24;
  const halfDepth = model.depth / 2 + 20;
  const side = Math.abs(Math.cos(Rest.yaw)) * halfWidth + Math.abs(Math.sin(Rest.yaw)) * halfDepth;
  const tall = (Math.abs(Math.sin(Rest.yaw)) * halfWidth + halfDepth) * Math.sin(Rest.pitch) + lifted * 0.44 + 20;
  const slope = Math.tan(camera.fov * Math.PI / 360);
  const distance = Math.max(side / (slope * camera.aspect), tall / slope) * 1.02 + halfDepth * 0.5;
  const reach = distance / view.zoom;
  const middle = lifted * 0.46 - 19;
  camera.position.set(
    Math.sin(view.yaw) * Math.cos(view.pitch) * reach,
    middle + Math.sin(view.pitch) * reach,
    Math.cos(view.yaw) * Math.cos(view.pitch) * reach,
  );
  camera.near = Math.max(5, reach - 500);
  camera.far = reach + 700;
  camera.lookAt(0, middle, 0);
  camera.updateProjectionMatrix();
  desk.visible = view.pitch > 0.04;
};

const resize = () => {
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  wake();
};

const settle = (state, stiffness, damping, dt) => {
  state.speed += (stiffness * (state.target - state.value) - damping * state.speed) * dt;
  state.value += state.speed * dt;
  if (Math.abs(state.target - state.value) > 0.0005 || Math.abs(state.speed) > 0.004) return true;
  state.value = state.target;
  state.speed = 0;
  return false;
};

function tick(time) {
  frame = 0;
  const elapsed = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 1 / 60;
  lastTime = time;
  let isMoving = false;
  let isShifted = false;
  const steps = Math.ceil(elapsed / 0.004);
  for (let i = 0; i < steps; i++) {
    const dt = elapsed / steps;
    Layers.forEach((name) => {
      if (settle(layers[name], 190, 21, dt)) isShifted = true;
    });
    presses.forEach((state, code) => {
      const isActive = settle(state, state.target ? 3200 : 1100, state.target ? 95 : 42, dt);
      isShifted = true;
      if (!isActive && !state.target) presses.delete(code);
    });
  }
  if (isShifted) {
    Layers.forEach((name) => { model.lifts[name] = layers[name].value; });
    model.place();
    presses.forEach((state, code) => model.press(code, state.value));
    renderer.shadowMap.needsUpdate = true;
  }
  if (view.goal) {
    const share = 1 - Math.exp(-elapsed * 5);
    ['yaw', 'pitch', 'zoom'].forEach((name) => { view[name] += (view.goal[name] - view[name]) * share; });
    if (['yaw', 'pitch', 'zoom'].every((name) => Math.abs(view.goal[name] - view[name]) < 0.001)) view.goal = null;
    isMoving = true;
  } else if (!pointers.size && Math.hypot(view.yawSpeed, view.pitchSpeed) > 0.02) {
    view.yaw += view.yawSpeed * elapsed;
    view.pitch = clampPitch(view.pitch + view.pitchSpeed * elapsed);
    const fade = Math.exp(-elapsed * 2.6);
    view.yawSpeed *= fade;
    view.pitchSpeed *= fade;
    isMoving = true;
  }
  place();
  renderer.render(scene, camera);
  if (isMoving || isShifted || pointers.size) frame = requestAnimationFrame(tick);
}

const clampPitch = (pitch) => Math.min(PitchLimit, Math.max(-PitchLimit, pitch));

const makeDesk = (name) => {
  const state = [name, build.layout, build.light].join();
  if (state === deskState) return;
  deskState = state;
  model.clear(desk);
  const rect = grow(model.outer, 14);
  const looks = {
    Mat: () => [simple('#2c3038', { roughness: 1 }), 2.4],
    Wood: () => [surface('Wood'), 9],
    Glass: () => [simple('#a9c9cf', { transparent: true, opacity: 0.38, roughness: 0.05, clearcoat: 1 }), 6],
  };
  const [material, thickness] = looks[name]();
  const mesh = new THREE.Mesh(block(rect, -thickness, 0, 12, 0.7), material);
  mesh.receiveShadow = true;
  desk.add(mesh);
  if (!build.light) return;
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry((model.width + 15) * 1.33, (model.depth + 15) * 1.88).rotateX(-Math.PI / 2).translate(0, 0.15, 0),
    new THREE.MeshBasicMaterial({ map: halo(build.light), transparent: true, opacity: 0.85, depthWrite: false }),
  );
  desk.add(glow);
};

const stand = () => {
  const box = new THREE.Box3().setFromObject(model.groups.body);
  desk.position.y = box.min.y - model.groups.body.position.y;
};

const aim = (names, target, delay = 0) => {
  const run = () => {
    names.forEach((name) => { layers[name].target = target; });
    wake();
  };
  if (delay) timers.push(setTimeout(run, delay));
  else run();
};

const calm = () => {
  timers.forEach(clearTimeout);
  timers = [];
};

const hold = (code) => {
  if (!model.caps.has(code)) return;
  const state = presses.get(code) ?? { value: 0, speed: 0 };
  presses.set(code, Object.assign(state, { target: 1, time: performance.now() }));
  wake();
};

const letGo = (code) => {
  const state = presses.get(code);
  if (!state) return;
  setTimeout(() => {
    state.target = 0;
    wake();
  }, Math.max(0, MinHoldMs - (performance.now() - state.time)));
};

window.builder3d = {
  photo(id, next, width, height) {
    build = next;
    model.set(next);
    makeDesk(next.desk);
    stand();
    Layers.forEach((name) => { model.lifts[name] = 0; });
    model.place();
    Object.assign(view, Rest, { zoom: 1 });
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    place(width, height);
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    window.host?.onPhoto(id, canvas.toDataURL('image/webp', 0.92));
  },
  stats: () => ({ ...renderer.info.render, yaw: view.yaw, pitch: view.pitch, zoom: view.zoom }),
  set(next) {
    const isFirst = !build;
    build = next;
    presses.forEach((state, code) => model.press(code, 0));
    presses.clear();
    const changed = model.set(next);
    makeDesk(next.desk);
    stand();
    renderer.shadowMap.needsUpdate = true;
    if (changed.length && !isApart) {
      calm();
      const first = Math.min(...changed.map((name) => Layers.indexOf(name)).filter((i) => i > 0), Layers.length);
      const names = Layers.slice(changed.length > 6 ? 1 : first);
      if (names.length) {
        const opened = names.filter((name) => name !== 'frame' || first <= Layers.indexOf('frame'));
        opened.slice(0, 1).forEach((name) => { layers[name].value = Math.max(layers[name].value, 0.55); });
        aim(names, 0);
      }
    }
    resize();
    if (isFirst) {
      renderer.shadowMap.needsUpdate = true;
      requestAnimationFrame(() => requestAnimationFrame(() => window.host?.onShown()));
    }
  },
  apart(value, animate = true) {
    if (value === isApart) return;
    isApart = value;
    calm();
    if (value || !animate) aim(Layers, value ? 1 : 0);
    else Layers.slice(1).forEach((name, i) => aim([name], 0, StepMs * (i + 1)));
  },
  press: hold,
  release: letGo,
  releaseAll() {
    [...presses.keys()].forEach(letGo);
  },
  home() {
    const turns = Math.round((view.yaw - Rest.yaw) / (Math.PI * 2));
    view.goal = { yaw: Rest.yaw + turns * Math.PI * 2, pitch: Rest.pitch, zoom: 1 };
    view.yawSpeed = view.pitchSpeed = 0;
    wake();
  },
  look(yaw, pitch, zoom = 1) {
    Object.assign(view, { yaw, pitch, zoom, goal: null });
    wake();
  },
};

const pointers = new Map();
const ray = new THREE.Raycaster();
let travelled = 0;
let pinch = 0;
let tapped = null;
let lastTap = 0;

const keyAt = ({ clientX, clientY }) => {
  const spot = new THREE.Vector2(clientX / canvas.clientWidth * 2 - 1, 1 - clientY / canvas.clientHeight * 2);
  ray.setFromCamera(spot, camera);
  return ray.intersectObjects(model.groups.caps.children, false)[0]?.object.userData.code;
};

const gap = () => {
  const [a, b] = [...pointers.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
};

const drop = () => {
  if (!tapped) return;
  letGo(tapped);
  tapped = null;
};

canvas.addEventListener('pointerdown', (event) => {
  if (!build) return;
  canvas.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, time: event.timeStamp });
  view.goal = null;
  view.yawSpeed = view.pitchSpeed = 0;
  if (pointers.size === 1) {
    travelled = 0;
    tapped = keyAt(event) ?? null;
    if (tapped) hold(tapped);
  } else if (pointers.size === 2) {
    travelled = TapSlop + 1;
    drop();
    pinch = gap();
  }
  wake();
});

canvas.addEventListener('pointermove', (event) => {
  const last = pointers.get(event.pointerId);
  if (!last) return;
  const dx = event.clientX - last.x;
  const dy = event.clientY - last.y;
  const seconds = Math.max(0.004, (event.timeStamp - last.time) / 1000);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, time: event.timeStamp });
  if (pointers.size === 2) {
    const next = gap();
    view.zoom = Math.min(Zoom.max, Math.max(Zoom.min, view.zoom * next / Math.max(1, pinch)));
    pinch = next;
    return;
  }
  travelled += Math.hypot(dx, dy);
  if (travelled < TapSlop) return;
  drop();
  const turn = Math.PI * 2 / Math.max(260, canvas.clientWidth);
  view.yaw -= dx * turn;
  view.pitch = clampPitch(view.pitch + dy * turn);
  view.yawSpeed = view.yawSpeed * 0.6 - dx * turn / seconds * 0.4;
  view.pitchSpeed = view.pitchSpeed * 0.6 + dy * turn / seconds * 0.4;
  pointers.get(event.pointerId).moved = event.timeStamp;
});

const limit = (speed) => Math.min(MaxSpin, Math.max(-MaxSpin, speed));

const lift = (event) => {
  const last = pointers.get(event.pointerId);
  if (!last) return;
  pointers.delete(event.pointerId);
  view.yawSpeed = limit(view.yawSpeed);
  view.pitchSpeed = limit(view.pitchSpeed);
  if (event.timeStamp - last.time > 80) view.yawSpeed = view.pitchSpeed = 0;
  if (event.type === 'pointerup' && travelled < TapSlop) {
    if (tapped) {
      window.host?.onTap(tapped);
    } else if (event.timeStamp - lastTap < 320) {
      window.builder3d.home();
    }
    lastTap = event.timeStamp;
  }
  drop();
  wake();
};

canvas.addEventListener('pointerup', lift);
canvas.addEventListener('pointercancel', lift);
canvas.addEventListener('webglcontextlost', () => window.host?.onLost());
new ResizeObserver(resize).observe(canvas);
document.addEventListener('visibilitychange', wake);
window.host?.onReady();
