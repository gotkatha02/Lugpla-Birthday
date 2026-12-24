// The list of memories. To add one: create <name>.js here and add a line below.
const LOADERS = [
  () => import('./meal-0207.js'),
  () => import('./valentine.js'),
  () => import('./meal-0214.js'),
  () => import('./thai-shirts.js'),
  () => import('./car-0421.js'),
  () => import('./car-0501.js'),
  () => import('./meal-0721.js'),
  () => import('./meal-0727.js'),
  () => import('./birthday.js'),
  () => import('./meal-0919.js'),
  () => import('./movie-resident-evil.js'),
  () => import('./meal-1025.js'),
  () => import('./tulips-1114.js'),
  () => import('./tulips-1115.js'),
  () => import('./sea-trip.js'),
  () => import('./movie-inherit.js'),
  () => import('./mirror-night.js'),
  () => import('./santa-keyring.js'),
  () => import('./movie-avengers.js'),
  () => import('./car-1213.js'),
  () => import('./christmas.js'),
];

/** Loads every memory, oldest first. One broken memory must not take the house down. */
export async function loadMemories() {
  const results = await Promise.allSettled(LOADERS.map(async (load) => {
    const memory = (await load()).default;
    await memory.preload?.();
    return memory;
  }));
  for (const r of results) if (r.status === 'rejected') console.error('memory failed to load', r.reason);
  return results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value)
    .sort((a, b) => a.date.localeCompare(b.date));
}
