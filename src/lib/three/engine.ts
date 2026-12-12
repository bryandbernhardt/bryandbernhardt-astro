/**
 * Um único renderer desenha todas as vistas: cada cena é renderizada fora da tela
 * e copiada para o canvas 2D no lugar, sem estourar o limite de contextos WebGL.
 */
import {
  DirectionalLight, Group, HemisphereLight, Mesh, PerspectiveCamera, Raycaster, Scene, Vector2, Vector3, WebGLRenderer,
  type Object3D,
} from 'three';
import { envelope, paintLogo, quests, techLogo, workshop, type Animated } from './world';

/* Logos que orbitam no topo; o celular mostra menos. */
const HERO_LOGOS = ['.NET', 'Angular', 'Vue', 'TypeScript', 'Node.js', 'Claude'];
const HERO_LOGOS_SMALL = ['.NET', 'Angular', 'Claude'];

interface Hooks {
  onHello(): void;
  onSecret(): void;
  hasArrived(): boolean;
  onFail(): void;
}

interface View {
  kind: 'hero' | 'item' | 'quest' | 'prize';
  key: string;
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  scene: Scene;
  camera: PerspectiveCamera;
  pivot: Group;
  animations: Animated[];
  /** Monta o modelo na primeira vez que a vista aparece. */
  build?: () => Object3D;
  visible: boolean;
  /** 1 logo após um clique, decaindo até 0. */
  boost: number;
}

/* Abaixo de ~20 quadros por segundo por tempo demais, o 3D é desligado. */
const SLOW_FRAME_MS = 50;
const SAMPLE_SIZE = 90;

export function createEngine(hooks: Hooks) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  const small = matchMedia('(max-width: 700px)').matches;
  const maxDpr = small ? 1.5 : 2;
  const views: View[] = [];
  let running = false;
  let frameId = 0;
  let lastFrame = 0;
  let lastDraw = 0;
  let samples: number[] = [];

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const view = views.find((candidate) => candidate.canvas === entry.target);
      if (view) view.visible = entry.isIntersecting;
    }
    schedule();
  });

  function addView(canvas: HTMLCanvasElement, kind: View['kind'], key: string, build: () => Object3D, distance: number, height: number) {
    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, height, distance);
    camera.lookAt(0, 0, 0);
    const sun = new DirectionalLight(0xffffff, 2.2);
    sun.position.set(3, 5, 4);
    const pivot = new Group();
    scene.add(new HemisphereLight(0xffffff, 0x40406a, 1.7), sun, pivot);
    views.push({ kind, key, canvas, context: canvas.getContext('2d')!, scene, camera, pivot, animations: [], build, visible: false, boost: 0 });
    observer.observe(canvas);
  }

  const items = [...document.querySelectorAll<HTMLCanvasElement>('canvas[data-view="item"]')];
  const svgs = new Map(items.map((canvas) => [canvas.dataset.name!, canvas.parentElement!.querySelector('svg')!]));
  const hero = document.querySelector<HTMLCanvasElement>('canvas[data-view="hero"]')!;
  const orbit = () => (small ? HERO_LOGOS_SMALL : HERO_LOGOS).map((name) => techLogo(svgs.get(name)!, 0.46));
  addView(hero, 'hero', '', () => workshop(orbit()), 8.6, 2.7);
  items.forEach((canvas) => {
    const name = canvas.dataset.name!;
    addView(canvas, 'item', name, () => techLogo(svgs.get(name)!, 1.7), 4.2, 0);
  });
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-view="quest"]').forEach((canvas) => {
    const index = Number(canvas.dataset.index);
    addView(canvas, 'quest', String(index), quests[index % quests.length], 5.4, 1.6);
  });
  const prize = document.querySelector<HTMLCanvasElement>('canvas[data-view="prize"]');
  if (prize) addView(prize, 'prize', '', envelope, 4.6, 0.9);

  /* ---------- entrada no hero ---------- */
  let yaw = -0.35;
  let drag: { x: number; startX: number; startY: number } | undefined;
  const look = { x: 0, y: 0 };
  const ray = new Raycaster();

  hero.addEventListener('pointerdown', (event) => {
    drag = { x: event.clientX, startX: event.clientX, startY: event.clientY };
    hero.setPointerCapture(event.pointerId);
  });
  hero.addEventListener('pointermove', (event) => {
    if (!drag) return;
    yaw += (event.clientX - drag.x) * 0.01;
    drag.x = event.clientX;
    if (running && Math.abs(event.clientX - drag.startX) > 30) hooks.onHello();
  });
  hero.addEventListener('pointercancel', () => (drag = undefined));
  hero.addEventListener('pointerup', (event) => {
    if (!drag) return;
    const tap = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 8;
    drag = undefined;
    if (!tap || !running) return;
    hooks.onHello();
    const bounds = hero.getBoundingClientRect();
    const view = views[0];
    ray.setFromCamera(
      new Vector2(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1),
      view.camera,
    );
    const mug = view.scene.getObjectByName('secret');
    /* Área de toque generosa em volta da caneca. */
    if (mug && ray.ray.distanceToPoint(mug.getWorldPosition(new Vector3())) < 0.45) hooks.onSecret();
  });
  hero.addEventListener('keydown', (event) => {
    if (!running || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    yaw += event.key === 'ArrowLeft' ? -0.3 : 0.3;
    hooks.onHello();
  });
  /* No toque a câmera fica fixa: só o mouse move a cena. */
  addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    look.x = event.clientX / innerWidth - 0.5;
    look.y = event.clientY / innerHeight - 0.5;
  });

  /* ---------- desenho ---------- */
  function draw(view: View, time: number, delta: number) {
    const dpr = Math.min(devicePixelRatio, maxDpr);
    const width = Math.round(view.canvas.clientWidth * dpr);
    const height = Math.round(view.canvas.clientHeight * dpr);
    if (!width || !height) return;
    if (view.canvas.width !== width || view.canvas.height !== height) {
      view.canvas.width = width;
      view.canvas.height = height;
    }
    view.camera.aspect = width / height;
    view.camera.updateProjectionMatrix();

    if (view.build) {
      const object = view.build();
      view.build = undefined;
      view.pivot.add(object);
      object.traverse((child) => child.userData.animate && view.animations.push(child.userData.animate));
    }

    const { pivot } = view;
    const boost = view.boost;
    view.boost = Math.max(0, boost - delta);
    if (view.kind === 'hero') {
      if (!drag) yaw += delta * 0.08;
      pivot.rotation.y += (yaw + look.x * 0.5 - pivot.rotation.y) * 0.15;
      pivot.rotation.x += (look.y * 0.2 - pivot.rotation.x) * 0.15;
    } else if (view.kind === 'item') {
      /* Balança sempre de frente; a volta completa só no clique. */
      pivot.rotation.y = Math.sin(time * 1.2 + views.indexOf(view)) * 0.6 + boost * boost * Math.PI * 2;
      pivot.scale.setScalar(1 + boost * 0.25);
    } else if (view.kind === 'quest') {
      pivot.rotation.y = Math.sin(time * 0.5) * 0.6 + boost * boost * Math.PI * 2;
      pivot.position.y = Math.sin(boost * Math.PI) * 0.35;
    } else {
      pivot.rotation.y = Math.sin(time * 0.8) * 0.5;
      pivot.position.y = Math.sin(time * 2) * (hooks.hasArrived() ? 0.14 : 0.04);
    }
    for (const animation of view.animations) animation(time);

    const buffer = renderer.domElement;
    if (buffer.width < width || buffer.height < height) {
      renderer.setSize(Math.max(buffer.width, width), Math.max(buffer.height, height), false);
    }
    renderer.setViewport(0, 0, width, height);
    renderer.setScissor(0, 0, width, height);
    renderer.setScissorTest(true);
    renderer.render(view.scene, view.camera);
    view.context.clearRect(0, 0, width, height);
    view.context.drawImage(buffer, 0, buffer.height - height, width, height, 0, 0, width, height);
  }

  function frame(now: number) {
    frameId = 0;
    const gap = now - lastFrame;
    lastFrame = now;
    /* Pausas longas (aba oculta, rolagem) não contam como lentidão. */
    if (gap < 500) samples.push(gap);
    if (samples.length >= SAMPLE_SIZE) {
      const average = samples.reduce((sum, value) => sum + value, 0) / samples.length;
      samples = [];
      if (average > SLOW_FRAME_MS) return hooks.onFail();
    }
    if (now - lastDraw >= (small ? 32 : 15)) {
      const delta = Math.min((now - lastDraw) / 1000, 0.05);
      lastDraw = now;
      for (const view of views) if (view.visible) draw(view, now / 1000, delta);
      document.documentElement.dataset['3d'] = 'on';
    }
    schedule();
  }

  function schedule() {
    if (running && !frameId && !document.hidden && views.some((view) => view.visible)) {
      frameId = requestAnimationFrame(frame);
    }
  }

  /* Claro e escuro trocam as cores sem recarregar. */
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    for (const view of views) view.scene.traverse((child) => child instanceof Mesh && child.userData.svg && paintLogo(child));
  });

  document.addEventListener('visibilitychange', schedule);
  renderer.domElement.addEventListener('webglcontextlost', () => hooks.onFail());

  return {
    start() {
      running = true;
      samples = [];
      schedule();
    },
    stop() {
      running = false;
      cancelAnimationFrame(frameId);
      frameId = 0;
      drag = undefined;
      delete document.documentElement.dataset['3d'];
      /* Limpa os quadros para as formas estáticas aparecerem. */
      for (const { canvas, context } of views) context.clearRect(0, 0, canvas.width, canvas.height);
    },
    play(kind: 'item' | 'quest', key: string) {
      const view = views.find((candidate) => candidate.kind === kind && candidate.key === key);
      if (view) view.boost = 1;
    },
  };
}
