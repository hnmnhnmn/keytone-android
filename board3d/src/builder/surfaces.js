import * as THREE from 'three';

const random = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const texture = (width, height, paint, { repeat, isColor = false } = {}) => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), random(77));
  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  if (repeat) map.repeat.set(repeat, repeat);
  if (isColor) map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
};

const once = (make) => {
  let value;
  return () => (value ??= make());
};

const grain = once(() => texture(256, 256, (context, next) => {
  const image = context.createImageData(256, 256);
  for (let i = 0; i < image.data.length; i += 4) {
    image.data.fill(150 + next() * 105, i, i + 3);
    image.data[i + 3] = 255;
  }
  context.putImageData(image, 0, 0);
}, { repeat: 1 / 24 }));

const brushed = once(() => texture(512, 512, (context, next) => {
  context.fillStyle = '#b4b4b4';
  context.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) {
    const shade = 120 + next() * 135;
    context.fillStyle = `rgba(${shade},${shade},${shade},0.35)`;
    context.fillRect(next() * 512 - 120, next() * 512, 120 + next() * 300, 1);
  }
}, { repeat: 1 / 90 }));

export const paintWood = (context, width, height, scale, next = random(5)) => {
  context.fillStyle = '#8a5a35';
  context.fillRect(0, 0, width, height);
  for (let i = 0; i < height / scale * 1.6; i++) {
    const y = next() * height;
    const bend = (next() - 0.5) * 14 * scale;
    context.strokeStyle = next() > 0.5 ? 'rgba(58,32,14,0.28)' : 'rgba(206,150,98,0.22)';
    context.lineWidth = (0.4 + next() * 1.8) * scale;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(width * 0.3, y + bend, width * 0.7, y - bend, width, y);
    context.stroke();
  }
};

const wood = once(() => texture(1024, 512, (context, next) =>
  paintWood(context, 1024, 512, 4, next), { repeat: 1 / 150, isColor: true }));

const carbon = once(() => texture(64, 64, (context) => {
  for (let x = 0; x < 4; x++) {
    for (let y = 0; y < 4; y++) {
      const isAcross = (x + y) % 4 < 2;
      const shade = context.createLinearGradient(x * 16, y * 16, x * 16 + (isAcross ? 16 : 0), y * 16 + (isAcross ? 0 : 16));
      shade.addColorStop(0, isAcross ? '#15171a' : '#24272c');
      shade.addColorStop(0.5, isAcross ? '#3a3e45' : '#4a4f57');
      shade.addColorStop(1, isAcross ? '#15171a' : '#24272c');
      context.fillStyle = shade;
      context.fillRect(x * 16, y * 16, 16, 16);
    }
  }
}, { repeat: 1 / 8, isColor: true }));

const metal = (color, roughness) => ({ color, metalness: 1, roughness, roughnessMap: brushed() });
const plastic = (color, roughness) => ({
  color, roughness, metalness: 0, bumpMap: grain(), bumpScale: roughness > 0.5 ? 0.5 : 0.12,
});
const clear = (color, opacity) => ({
  color, opacity, transparent: true, roughness: 0.12, metalness: 0, clearcoat: 1, side: THREE.DoubleSide,
});

const looks = {
  Abs: () => plastic('#3b3f46', 0.42),
  Pbt: () => plastic('#dcdde0', 0.72),
  Polycarbonate: () => clear('#dfe8f0', 0.42),
  Acrylic: () => clear('#bfe2f7', 0.34),
  Pom: () => plastic('#efeee8', 0.34),
  Fr4: () => ({ color: '#1f5b3d', roughness: 0.42, metalness: 0, clearcoat: 0.5 }),
  CarbonFiber: () => ({ color: '#ffffff', map: carbon(), roughness: 0.34, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12 }),
  Wood: () => ({ color: '#ffffff', map: wood(), roughness: 0.58, metalness: 0 }),
  Aluminium: () => metal('#c3c8cf', 0.42),
  Steel: () => metal('#a3a9b1', 0.3),
  Brass: () => metal('#dcb26a', 0.26),
  Ceramic: () => ({ color: '#f7f8fb', roughness: 0.1, metalness: 0, clearcoat: 1 }),
  Copper: () => metal('#d07a4e', 0.26),
  Titanium: () => metal('#8f8b88', 0.44),
};

const isMetal = (name) => ['Aluminium', 'Steel', 'Brass', 'Copper', 'Titanium'].includes(name);

export const surface = (name, tint) => {
  const look = looks[name]();
  if (tint) {
    look.color = tint;
    if (isMetal(name)) {
      look.roughness = 0.5;
      look.metalness = 0.72;
    }
  }
  return new THREE.MeshPhysicalMaterial({ envMapIntensity: 1, ...look });
};

export const capSurface = (name, map) => {
  const { color, bumpMap, bumpScale, roughnessMap, ...look } = looks[name]();
  return new THREE.MeshPhysicalMaterial({
    ...look,
    map,
    metalness: name === 'Aluminium' ? 0.75 : 0,
    ...(name === 'Polycarbonate' ? { opacity: 0.68 } : {}),
    ...(name === 'Abs' ? { roughness: 0.36, clearcoat: 0.25 } : {}),
  });
};

export const simple = (color, options = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, metalness: 0, ...options });

export const paintBoard = (width, height, scale, keys, isBack) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext('2d');
  const next = random(isBack ? 21 : 9);
  context.scale(scale, scale);
  context.fillStyle = '#10151c';
  context.fillRect(0, 0, width, height);
  context.strokeStyle = 'rgba(66,92,112,0.55)';
  context.lineWidth = 0.35;
  keys.forEach(({ x, z }, i) => {
    const other = keys[(i + 1 + Math.floor(next() * 3)) % keys.length];
    const lane = z + 7 + next() * 4;
    context.beginPath();
    context.moveTo(x + 3, z + 4);
    context.lineTo(x + 6, lane);
    if (Math.abs(other.x - x) < 70) {
      context.lineTo(other.x - 6, lane);
      context.lineTo(other.x - 3, other.z + 4);
    } else {
      context.lineTo(x + 6 + next() * 24, lane);
    }
    context.stroke();
  });
  keys.forEach(({ x, z, name }) => {
    context.strokeStyle = 'rgba(225,230,236,0.75)';
    context.lineWidth = 0.25;
    if (!isBack) context.strokeRect(x - 7, z - 7, 14, 14);
    [[0, 0, 2, 0], [-3.81, -2.54, 0.75, 1.3], [2.54, -5.08, 0.75, 1.3], [-5.08, 0, 0.85, 0], [5.08, 0, 0.85, 0]]
      .forEach(([dx, dz, r, pad]) => {
        const px = x + (isBack ? -dx : dx);
        if (pad) {
          context.fillStyle = '#d9ae55';
          context.beginPath();
          context.arc(px, z + dz, pad, 0, 7);
          context.fill();
        }
        context.fillStyle = '#05070a';
        context.beginPath();
        context.arc(px, z + dz, r, 0, 7);
        context.fill();
      });
    context.fillStyle = 'rgba(225,230,236,0.8)';
    context.font = '1.7px sans-serif';
    context.fillText(name, x + 3, z + 8.6);
  });
  context.fillStyle = '#e7ebf0';
  context.font = '700 5px sans-serif';
  context.fillText('KEYTONE  REV 2', width * 0.42, height - 1.6);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
};

const sheet = (width, height, paint) => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'));
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  map.userData.isOwn = true;
  return map;
};

export const engraving = () => sheet(1024, 256, (context) => {
  context.fillStyle = '#1c150a';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = '700 118px sans-serif';
  context.letterSpacing = '26px';
  context.fillText('KEYTONE', 524, 104);
  context.font = '500 34px sans-serif';
  context.letterSpacing = '14px';
  context.fillText('CUSTOM MECHANICAL', 519, 204);
});

export const halo = (color) => sheet(512, 256, (context) => {
  context.shadowColor = color;
  context.fillStyle = color;
  context.shadowBlur = 44;
  for (let i = 0; i < 3; i++) context.fillRect(64, 60, 384, 136);
});

export const studio = (renderer) => {
  const room = new THREE.Scene();
  const add = (color, power, size, position) => {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(...size),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    panel.position.set(...position);
    room.add(panel);
  };
  add('#8d949f', 1.15, [40, 40, 40], [0, 0, 0]);
  add('#ffffff', 9, [14, 0.2, 7], [-3, 12, -5]);
  add('#eaf2ff', 6, [0.2, 9, 16], [-15, 5, 2]);
  add('#fff1de', 5, [0.2, 6, 12], [15, 4, 4]);
  add('#ffffff', 3.5, [22, 3, 0.2], [0, 6, 16]);
  add('#5d636d', 1, [30, 0.2, 30], [0, -12, 0]);
  add('#ffffff', 3, [16, 0.2, 5], [4, -11, 6]);
  add('#e8f0ff', 2, [12, 0.2, 4], [-7, -11, -7]);
  add('#ffffff', 2.2, [26, 1.6, 0.2], [0, 0.5, 17]);
  const generator = new THREE.PMREMGenerator(renderer);
  const { texture: map } = generator.fromScene(room, 0.03);
  generator.dispose();
  return map;
};
