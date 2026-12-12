export const ACHIEVEMENTS = ['hello', 'sheet', 'inventory', 'quest', 'secret', 'arrival'] as const;
export type Achievement = (typeof ACHIEVEMENTS)[number];

type Store = Pick<Storage, 'getItem' | 'setItem'>;

const KEY = 'game-progress';
const TECHS_FOR_INVENTORY = 3;

export function createProgress(storage: Store) {
  const done = new Set<Achievement>();
  const techs = new Set<string>();

  try {
    const saved = JSON.parse(storage.getItem(KEY) ?? '{}');
    if (Array.isArray(saved.done)) ACHIEVEMENTS.filter((id) => saved.done.includes(id)).forEach((id) => done.add(id));
    if (Array.isArray(saved.techs)) saved.techs.forEach((tech: unknown) => typeof tech === 'string' && techs.add(tech));
  } catch {
    // Sem armazenamento ou com dado inválido: começa do zero.
  }

  function save() {
    try {
      storage.setItem(KEY, JSON.stringify({ done: [...done], techs: [...techs] }));
    } catch {
      // O progresso vale só para esta visita.
    }
  }

  /** Retorna true somente quando a conquista é nova. */
  function unlock(id: Achievement) {
    if (done.has(id)) return false;
    done.add(id);
    save();
    return true;
  }

  return {
    unlock,
    has: (id: Achievement) => done.has(id),
    percent: () => Math.round((done.size / ACHIEVEMENTS.length) * 100),
    collect(tech: string) {
      techs.add(tech);
      save();
      return techs.size >= TECHS_FOR_INVENTORY && unlock('inventory');
    },
    collected: (tech: string) => techs.has(tech),
    reset() {
      done.clear();
      techs.clear();
      save();
    },
  };
}
