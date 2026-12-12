/** Modelos low-poly do tema Oficina, montados com primitivas. */
import {
  BoxGeometry, CanvasTexture, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, SRGBColorSpace, TorusGeometry, type BufferGeometry, type Object3D,
} from 'three';

const C = {
  violet: 0x6a5cff, amber: 0xffb01f, mint: 0x2fc596, coral: 0xff6b5e, sky: 0x46b6ff, green: 0x57b55a,
  white: 0xf1f2ff, dark: 0x262a55, screen: 0x151833, grey: 0x8d93bd, wood: 0xa9713f,
};
const HUES = [C.violet, C.coral, C.mint, C.sky, C.green, C.amber, C.sky, C.coral, C.violet, C.coral];
const SHORT: Record<string, string> = {
  '.NET': '.NET', Angular: 'Ng', Vue: 'Vue', TypeScript: 'TS', 'Node.js': 'Node',
  SQL: 'SQL', Docker: 'Dock', Git: 'Git', 'C#': 'C#', GraphQL: 'GQL',
};

/** Animação contínua opcional de um objeto, chamada a cada quadro. */
export type Animated = (time: number) => void;

const materials = new Map<string, MeshStandardMaterial>();
function material(color: number, glow = false) {
  const key = `${color}|${glow}`;
  let found = materials.get(key);
  if (!found) {
    found = new MeshStandardMaterial({ color, flatShading: true, roughness: 0.7, emissive: glow ? color : 0, emissiveIntensity: glow ? 0.6 : 0 });
    materials.set(key, found);
  }
  return found;
}

function mesh(geometry: BufferGeometry, color: number, x = 0, y = 0, z = 0, glow = false) {
  const result = new Mesh(geometry, material(color, glow));
  result.position.set(x, y, z);
  return result;
}
const box = (w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0, glow = false) =>
  mesh(new BoxGeometry(w, h, d), color, x, y, z, glow);
const cylinder = (top: number, bottom: number, h: number, color: number, x = 0, y = 0, z = 0, sides = 10) =>
  mesh(new CylinderGeometry(top, bottom, h, sides), color, x, y, z);
const ring = (radius: number, tube: number, color: number, x = 0, y = 0, z = 0) =>
  mesh(new TorusGeometry(radius, tube, 8, 28), color, x, y, z);

function group(...children: Object3D[]) {
  const result = new Group();
  result.add(...children);
  return result;
}
function place<T extends Object3D>(object: T, x: number, y: number, z: number, scale = 1) {
  object.position.set(x, y, z);
  object.scale.setScalar(scale);
  return object;
}
function animate<T extends Object3D>(object: T, update: (object: T, time: number) => void) {
  object.userData.animate = ((time) => update(object, time)) satisfies Animated;
  return object;
}

export function techCube(name: string, index: number, size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d')!;
  context.fillStyle = `#${HUES[index % HUES.length].toString(16).padStart(6, '0')}`;
  context.fillRect(0, 0, 128, 128);
  const text = SHORT[name] ?? name.slice(0, 4);
  context.fillStyle = '#10122b';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = `700 ${text.length > 3 ? 36 : 46}px 'JetBrains Mono', monospace`;
  context.fillText(text, 64, 66);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return new Mesh(new BoxGeometry(size, size, size), new MeshBasicMaterial({ map: texture }));
}

const phone = () => group(box(0.55, 1, 0.1, C.dark), box(0.46, 0.84, 0.02, C.sky, 0, 0, 0.06, true));

/** Cena do topo: mesa, monitor, servidor, celular, cubos e a caneca (segredo). */
export function workshop(techs: string[]) {
  const screen = group(box(1.5, 0.95, 0.1, C.dark), box(1.36, 0.82, 0.02, C.screen, 0, 0, 0.06));
  [[0.7, C.mint], [0.45, C.amber], [0.9, C.sky], [0.55, C.coral]].forEach(([width, color], i) =>
    screen.add(box(width, 0.07, 0.02, color, -0.55 + width / 2, 0.24 - i * 0.16, 0.08, true)),
  );

  const rack = group(box(0.6, 1.3, 0.6, C.grey));
  for (let i = 0; i < 5; i++) {
    rack.add(box(0.46, 0.12, 0.02, C.dark, 0, 0.45 - i * 0.22, 0.31));
    rack.add(animate(box(0.08, 0.06, 0.02, C.mint, -0.12, 0.45 - i * 0.22, 0.33, true), (led, t) => {
      led.visible = Math.sin(t * 3 + i * 2) > -0.3;
    }));
  }

  const cubes = group(...techs.map((name, i) => {
    const angle = (i / techs.length) * Math.PI * 2;
    return animate(techCube(name, i, 0.3), (cube, t) => {
      cube.position.set(Math.cos(angle + t * 0.25) * 1.9, 1.05 + Math.sin(t * 1.5 + i) * 0.14, Math.sin(angle + t * 0.25) * 1.9);
      cube.rotation.y = t * 0.5 + i;
    });
  }));

  const mug = place(group(cylinder(0.14, 0.12, 0.26, C.coral), ring(0.09, 0.03, C.coral, 0.15)), -1.15, -0.42, -0.7);
  mug.name = 'secret';

  return group(
    cylinder(1.9, 1.6, 0.3, C.violet, 0, -0.75, 0, 8),
    box(2.1, 0.1, 1, C.wood, 0, -0.2, 0),
    box(0.1, 0.4, 0.8, C.wood, -0.9, -0.42, 0),
    box(0.1, 0.4, 0.8, C.wood, 0.9, -0.42, 0),
    place(screen, -0.15, 0.52, -0.2),
    box(0.12, 0.2, 0.1, C.grey, -0.15, 0, -0.2),
    box(1, 0.05, 0.34, C.white, -0.15, -0.12, 0.25),
    place(phone(), 0.75, -0.06, 0.25, 0.5),
    place(rack, 1.35, 0.06, -0.5, 0.9),
    mug,
    cubes,
  );
}

/** Caminhão com caixas: ecossistema de distribuição. */
function truck() {
  const body = group(
    box(1.5, 0.8, 0.8, C.white, -0.3, 0.1),
    box(0.6, 0.6, 0.8, C.coral, 0.8),
    box(0.35, 0.25, 0.82, C.sky, 0.88, 0.12),
  );
  for (const x of [-0.8, 0, 0.8]) {
    for (const z of [-0.4, 0.4]) {
      const wheel = cylinder(0.2, 0.2, 0.14, C.dark, x, -0.38, z);
      wheel.rotation.x = Math.PI / 2;
      body.add(wheel);
    }
  }
  return group(body, box(0.35, 0.35, 0.35, C.wood, -1.5, -0.4, 0.3), box(0.3, 0.3, 0.3, C.wood, -1.5, -0.08, 0.3));
}

/** Celular com marcador no mapa e anel de sincronização: Minha Visita. */
function visit() {
  const pin = mesh(new ConeGeometry(0.2, 0.4, 8), C.coral);
  pin.rotation.x = Math.PI;
  const marker = group(pin, mesh(new IcosahedronGeometry(0.22, 1), C.coral, 0, 0.25));
  marker.position.set(0, 0.15, 0.3);
  const sync = animate(ring(1.05, 0.05, C.mint), (object, t) => object.rotation.set(1.3, Math.sin(t) * 0.4, t));
  return group(place(phone(), 0, 0, 0, 1.5), marker, sync);
}

export const quests = [truck, visit];

/** Envelope: a recompensa do contato. */
export function envelope() {
  const fold = [-1, 1].map((side) => {
    const bar = box(0.92, 0.08, 0.04, C.amber, side * 0.36, 0.2, 0.08);
    bar.rotation.z = side * 0.6;
    return bar;
  });
  return group(box(1.5, 0.95, 0.12, C.white), ...fold, mesh(new IcosahedronGeometry(0.18, 1), C.coral, 0, -0.02, 0.1));
}
