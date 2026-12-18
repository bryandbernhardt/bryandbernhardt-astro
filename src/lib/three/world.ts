/** Modelos low-poly do tema Oficina, montados com primitivas. */
import {
  BoxGeometry, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, IcosahedronGeometry, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, Shape, TorusGeometry, Vector2, type BufferGeometry, type Object3D,
} from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

const C = {
  violet: 0x6a5cff, amber: 0xffb01f, mint: 0x2fc596, coral: 0xff6b5e, sky: 0x46b6ff, green: 0x57b55a,
  white: 0xf1f2ff, dark: 0x262a55, screen: 0x151833, grey: 0x8d93bd, wood: 0xa9713f,
  claude: 0xd97757, ink: 0x1b1b1f, paper: 0xfff8ea, paperShade: 0xf1e7d2, paperLight: 0xffffff, wax: 0x9b2c2c, waxDark: 0x7d2020,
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

/** Pinta o logo com a cor que o CSS dá ao SVG no tema atual. */
export function paintLogo(logo: Mesh) {
  const [front, side] = logo.material as MeshBasicMaterial[];
  const color = getComputedStyle(logo.userData.svg as SVGSVGElement).fill;
  front.color.set(color);
  side.color.set(color).multiplyScalar(0.55);
}

const geometries = new Map<SVGSVGElement, ExtrudeGeometry>();

/** Geometria de largura 1, extrudada uma vez por logo e reaproveitada no topo e no inventário. */
function logoGeometry(svg: SVGSVGElement) {
  let geometry = geometries.get(svg);
  if (!geometry) {
    const shapes = new SVGLoader().parse(svg.outerHTML).paths.flatMap((path) => path.toShapes());
    const side = svg.viewBox.baseVal.width;
    /* Poucos segmentos por curva: nos tamanhos usados não se percebe e custa bem menos. */
    geometry = new ExtrudeGeometry(shapes, { depth: side * 0.16, bevelEnabled: false, curveSegments: 3 });
    geometry.center();
    geometry.scale(1 / side, 1 / side, 1 / side);
    /* SVG cresce para baixo: girar meia volta endireita sem inverter as faces. */
    geometry.rotateX(Math.PI);
    geometries.set(svg, geometry);
  }
  return geometry;
}

/** Extruda o traçado do SVG da página, sem duplicar os dados no JavaScript. */
export function techLogo(svg: SVGSVGElement, size: number) {
  /* Sem iluminação: a frente mantém a cor exata da marca e as laterais dão o volume. */
  const logo = new Mesh(logoGeometry(svg), [new MeshBasicMaterial(), new MeshBasicMaterial()]);
  logo.scale.setScalar(size);
  logo.userData.svg = svg;
  paintLogo(logo);
  return logo;
}

const phone = () => group(box(0.55, 1, 0.1, C.dark), box(0.46, 0.84, 0.02, C.sky, 0, 0, 0.06, true));

/** Mascote do Claude, em blocos: corpo laranja, olhos, quatro pernas e um braço que acena. */
function claudeMascot() {
  const wave = animate(box(0.1, 0.12, 0.1, C.claude, 0.3, 0.27, 0), (arm, t) => {
    arm.position.y = 0.27 + Math.max(0, Math.sin(t * 2.2)) * 0.1;
  });
  const body = group(
    box(0.5, 0.3, 0.28, C.claude, 0, 0.27, 0),
    box(0.1, 0.12, 0.1, C.claude, -0.3, 0.25, 0),
    wave,
    box(0.06, 0.1, 0.02, C.ink, -0.1, 0.3, 0.15),
    box(0.06, 0.1, 0.02, C.ink, 0.1, 0.3, 0.15),
    ...[-0.17, -0.06, 0.06, 0.17].map((x) => box(0.07, 0.12, 0.07, C.claude, x, 0.06, 0)),
  );
  return animate(body, (object, t) => {
    object.rotation.y = 0.35 + Math.sin(t * 0.8) * 0.12;
  });
}

/** Cena do topo: mesa, monitor, servidor, celular, logos em órbita e o mascote do Claude. */
export function workshop(logos: Object3D[]) {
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

  const orbit = group(...logos.map((logo, i) => {
    const angle = (i / logos.length) * Math.PI * 2;
    return animate(logo, (object, t) => {
      object.position.set(Math.cos(angle + t * 0.25) * 1.9, 1.05 + Math.sin(t * 1.5 + i) * 0.14, Math.sin(angle + t * 0.25) * 1.9);
      object.rotation.y = Math.sin(t + i) * 0.6;
    });
  }));

  return group(
    cylinder(1.9, 1.6, 0.3, C.violet, 0, -0.75, 0, 8),
    box(2.1, 0.1, 1, C.wood, 0, -0.2, 0),
    box(0.1, 0.4, 0.8, C.wood, -0.9, -0.42, 0),
    box(0.1, 0.4, 0.8, C.wood, 0.9, -0.42, 0),
    place(screen, -0.15, 0.52, -0.2),
    box(0.12, 0.2, 0.1, C.grey, -0.15, 0, -0.2),
    box(1, 0.05, 0.34, C.white, -0.15, -0.12, 0.25),
    place(claudeMascot(), -0.8, -0.15, 0, 0.65),
    place(phone(), 0.75, -0.06, 0.25, 0.5),
    place(rack, 1.35, 0.06, -0.5, 0.9),
    orbit,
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

/** Polígono extrudado (triângulos e bolso do envelope). */
function slab(points: [number, number][], depth: number, color: number, z = 0, glow = false) {
  const shape = new Shape(points.map(([x, y]) => new Vector2(x, y)));
  const result = mesh(new ExtrudeGeometry(shape, { depth, bevelEnabled: false }), color, 0, 0, z, glow);
  return result;
}

/** Envelope fechado, em creme, com a aba em V e lacre de cera vermelho. */
export function envelope() {
  const body = box(1.5, 1, 0.1, C.paper);
  const side = (sign: number) => slab([[sign * 0.75, 0.5], [sign * 0.75, -0.5], [0, -0.02]], 0.02, C.paperShade, 0.05);
  const bottom = slab([[-0.75, -0.5], [0.75, -0.5], [0, -0.02]], 0.025, C.paperShade, 0.05);
  const flap = slab([[-0.75, 0.5], [0.75, 0.5], [0, -0.02]], 0.03, C.paperLight, 0.07);
  const seal = group(
    cylinder(0.15, 0.15, 0.05, C.wax, 0, 0, 0, 20),
    cylinder(0.105, 0.105, 0.03, C.waxDark, 0, 0.02, 0, 20),
  );
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0, -0.02, 0.13);
  return group(body, side(-1), side(1), bottom, flap, seal);
}
