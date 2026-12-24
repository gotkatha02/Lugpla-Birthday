// The list of memories. To add one: create <name>.js here and add a line below.
const LOADERS = [
  () => import('./meal-0207.js'),
  () => import('./valentine.js'),
  () => import('./meal-0214.js'),
  () => import('./pitch-night.js'),
  () => import('./pitch-day.js'),
  () => import('./thai-shirts.js'),
  () => import('./car-0421.js'),
  () => import('./car-0501.js'),
  () => import('./cat-cafe.js'),
  () => import('./meal-0721.js'),
  () => import('./meal-0727.js'),
  () => import('./soft-serve.js'),
  () => import('./clay-night.js'),
  () => import('./birthday.js'),
  () => import('./brick-roses.js'),
  () => import('./meal-0919.js'),
  () => import('./movie-resident-evil.js'),
  () => import('./lotus-walk.js'),
  () => import('./hold-hands-night.js'),
  () => import('./meal-1025.js'),
  () => import('./tulips-1114.js'),
  () => import('./tulips-1115.js'),
  () => import('./sea-trip.js'),
  () => import('./movie-inherit.js'),
  () => import('./mirror-night.js'),
  () => import('./santa-keyring.js'),
  () => import('./holding-on.js'),
  () => import('./porridge-evening.js'),
  () => import('./movie-avengers.js'),
  () => import('./ornament-shop.js'),
  () => import('./tree-evening.js'),
  () => import('./car-1213.js'),
  () => import('./christmas.js'),
];

/** Loads every memory, oldest first. One broken memory must not take the house down. */
export async function loadMemories() {
  const results = await Promise.allSettled(LOADERS.map(async (load) => (await load()).default));
  for (const r of results) if (r.status === 'rejected') console.error('memory failed to load', r.reason);
  return results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value)
    .sort((a, b) => a.date.localeCompare(b.date));
}

const ready = new Map();
/** Paints a memory's art the first time it is visited, so the game opens fast however many there are. */
export function prepare(memory) {
  if (!ready.has(memory)) ready.set(memory, (async () => { await memory.preload?.(); })());
  return ready.get(memory);
}
