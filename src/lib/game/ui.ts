import { createProgress, type Achievement } from './progress';

/** O localStorage pode lançar erro já no acesso, por isso o invólucro. */
const storage = {
  getItem(key: string) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  setItem(key: string, value: string) {
    try { localStorage.setItem(key, value); } catch { /* sem persistência */ }
  },
};

const progress = createProgress(storage);
const all = <T extends Element = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
const byId = (id: string) => document.getElementById(id);

/* ---------- progresso e conquistas ---------- */
function paint() {
  const percent = progress.percent();
  byId('xp-fill')!.style.width = `${percent}%`;
  byId('xp-value')!.textContent = `${percent}%`;
  byId('xp-track')!.setAttribute('aria-valuenow', String(percent));
  for (const item of all('.achievement')) {
    const done = progress.has(item.dataset.id as Achievement);
    item.toggleAttribute('data-done', done);
    item.querySelector('small')!.textContent = (done ? item.dataset.earned : item.dataset.hint) ?? '';
  }
  for (const button of all('.item')) button.toggleAttribute('data-collected', progress.collected(button.dataset.tech!));
}

function announce(id: Achievement) {
  const area = byId('toasts')!;
  const title = document.querySelector(`.achievement[data-id="${id}"] b`)?.textContent;
  const toast = document.createElement('p');
  toast.className = 'toast';
  toast.textContent = `${area.dataset.label}: ${title}`;
  area.append(toast);
  while (area.children.length > 2) area.firstElementChild!.remove();
  setTimeout(() => toast.remove(), 3500);
}

function unlock(id: Achievement) {
  if (!progress.unlock(id)) return;
  paint();
  announce(id);
}

/* ---------- 3D: só é baixado quando ligado ---------- */
type Engine = Awaited<ReturnType<typeof loadEngine>>;
const toggle = byId('toggle-3d') as HTMLButtonElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const saved = storage.getItem('game-3d');
let wanted = saved ? saved === 'on' : !reducedMotion && !saveData;
let engine: Engine | undefined;
let loading: Promise<Engine> | undefined;

async function loadEngine() {
  const { createEngine } = await import('../three/engine');
  return createEngine({
    onHello: () => unlock('hello'),
    onSecret: () => unlock('secret'),
    hasArrived: () => progress.has('arrival'),
    onFail: () => {
      // Falha do aparelho não vira preferência salva.
      wanted = false;
      apply();
    },
  });
}

function label(text: string | undefined) {
  toggle.textContent = text ?? '';
}

/* Testado antes de baixar o módulo: o Three.js exige WebGL 2. */
const hasWebGL = !!document.createElement('canvas').getContext('webgl2');

function unavailable() {
  wanted = false;
  toggle.disabled = true;
  toggle.setAttribute('aria-pressed', 'false');
  label(toggle.dataset.unavailable);
}

async function apply() {
  if (!hasWebGL) return unavailable();
  label(wanted ? toggle.dataset.on : toggle.dataset.off);
  toggle.setAttribute('aria-pressed', String(wanted));
  if (!wanted) {
    engine?.stop();
    return;
  }
  try {
    engine = await (loading ??= loadEngine());
    if (wanted) engine.start();
  } catch {
    unavailable();
  }
}

toggle.addEventListener('click', () => {
  wanted = !wanted;
  storage.setItem('game-3d', wanted ? 'on' : 'off');
  apply();
});

/* Depois que o conteúdo aparece, para não competir com o carregamento. */
const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => apply(), { timeout: 2000 }) : setTimeout(apply, 200));
if (document.readyState === 'complete') whenIdle();
else addEventListener('load', whenIdle, { once: true });

/* ---------- interações em HTML (valem com e sem 3D) ---------- */
byId('say-hello')!.addEventListener('click', () => unlock('hello'));
byId('find-secret')!.addEventListener('click', () => unlock('secret'));
byId('reset-progress')!.addEventListener('click', () => {
  progress.reset();
  paint();
});

for (const button of all('.item')) {
  button.addEventListener('click', () => {
    const tech = button.dataset.tech!;
    if (progress.collect(tech)) announce('inventory');
    paint();
    engine?.play('item', tech);
  });
}

const cards = all('.project-card');
function setExpanded(card: HTMLElement, expanded: boolean) {
  const button = card.querySelector<HTMLButtonElement>('.toggle-expand')!;
  card.dataset.expanded = String(expanded);
  button.setAttribute('aria-expanded', String(expanded));
  button.textContent = (expanded ? button.dataset.less : button.dataset.more) ?? '';
}

cards.forEach((card, index) => {
  card.querySelector('.toggle-expand')!.addEventListener('click', () => {
    const expanded = card.dataset.expanded !== 'true';
    cards.forEach((other) => setExpanded(other, other === card && expanded));
    if (!expanded) return;
    unlock('quest');
    engine?.play('quest', String(index));
  });
  card.querySelector('.details')!.addEventListener('click', () => unlock('quest'));
});

/** Só mostra o botão quando a descrição está cortada. */
function syncToggles() {
  for (const card of cards) {
    if (card.dataset.expanded === 'true') continue;
    const desc = card.querySelector('.desc')!;
    card.querySelector<HTMLElement>('.toggle-expand')!.hidden = desc.scrollHeight <= desc.clientHeight + 2;
  }
}
addEventListener('resize', syncToggles);
document.fonts.ready.then(syncToggles);

function onSeen(element: Element, id: Achievement, threshold: number) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      unlock(id);
      observer.disconnect();
    },
    { threshold, rootMargin: '0px 0px -15% 0px' },
  );
  observer.observe(element);
}

paint();
syncToggles();
/* Só depois da primeira rolagem, para não premiar o carregamento da página. */
addEventListener(
  'scroll',
  () => {
    onSeen(document.querySelector('[aria-labelledby="about-title"] h3')!, 'sheet', 1);
    onSeen(document.querySelector('.contact-card')!, 'arrival', 0.6);
  },
  { once: true, passive: true },
);
