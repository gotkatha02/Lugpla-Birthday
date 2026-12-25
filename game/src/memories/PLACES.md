# Places outside the house

A memory normally happens in the house. Give its default export a `place` and the pair warps there instead:

```js
place: {
  name: 'ชายหาด',                      // Thai, shown in the front door's list and the warp card
  width: 640,                          // optional, 480 (default) to 720; the camera follows sideways. Height is always 270
  FLOOR: { x, y, w, h },               // where feet may be
  COLLIDERS: [{ x, y, w, h }],         // footprints feet cannot enter; use them for a curved shoreline too
  PROPS: [{ baseY, draw(ctx, t) }],    // scenery sorted by depth with the characters
  SPAWN: { x, y, dir, partner: { x, y, dir } }, // feet
  EXIT: { x, y, w, h, label },         // tap target for the way home; label is optional ('กลับบ้าน')
  draw(ctx, t),                        // the whole background, at the full room width
  drawForeground(ctx, t),              // optional, over everything
},
music: 'home',                         // optional song name from core/audio.js, otherwise the theme's song
```

`objects`, `drawBack`, `drawFront`, `outfit` and scenes work as in the house, in room coordinates (x runs from 0 to `width`). A scene's own canvas is still 480x270. The core adds the exit, a home button and the entry in the front door's list. Draw something at `EXIT` that reads as a way out. The house, its door, calendar and furniture are not drawn.

Bake still scenery into an offscreen canvas once, in `preload()` or on first draw. The core calls `preload()` when a memory is first visited, not at start-up, so nothing outside the memory may rely on it having run. Portrait phones show about 240px of the width, so every stretch of that size needs something to look at.

## Several memories on one date

Two memories may share a `date`, for example gifts at home and a dinner in a restaurant (`valentine.js` and `meal-0214.js`). Tapping that day in the calendar asks which one to visit, and the way home from the place leads to the house room of the same date. An object with `goto: '<memory id>'` instead of `inspect` warps straight to that memory.

## Bigger than one screen: the village

`src/village/index.js` is a place without a date, reached from the front door. It has the same shape plus `height` (the camera then follows both ways), `CATS: [{ x, y, r }]` (where strays roam) and bounds (`x, y, w, h`) on each of `PROPS`, so only what is on screen is drawn. `draw` and `drawForeground` get a third argument, `view: { x, y, w, h }`: the canvas holds only that 480x270 part, already translated to world coordinates. An object with `places: true` opens the list of outside places.

The cats are in `src/cats/index.js`; `src/core/pets.js` moves them and remembers which ones live with us.
