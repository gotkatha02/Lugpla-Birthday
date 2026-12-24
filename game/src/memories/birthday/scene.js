// The full-screen birthday view: cake -> gift and twig -> wish.
// One scene object with three stages, so finishing one can lead into the next.
import { cakeStage } from './stage-cake.js';
import { twigStage } from './stage-twig.js';
import { wishStage } from './stage-wish.js';
import { wipe } from './fx.js';

const STAGES = { cake: cakeStage, twig: twigStage, wish: wishStage };

// What has happened so far this visit; the room objects read it.
export const progress = { blown: false, snapped: false };

export function birthdayScene(first) {
  let api = {}, stage = null, next = null, fade = 0, color = '#1b1014';

  const show = name => {
    stage = STAGES[name]({
      caption: s => api.caption?.(s),
      sfx: s => api.sfx?.(s),
      close: () => api.close?.(),
      progress,
      go: (to, c = '#1b1014') => { if (!next) { next = to; color = c; } },
    });
  };

  return {
    enter(a = {}) { api = a || {}; next = null; fade = 0; show(first); },
    update(dt) {
      dt = Math.min(dt, 0.05);
      stage?.update(dt);
      if (next) {
        fade += dt * 2.4;
        if (fade >= 1) { show(next); next = null; fade = 1; }
      } else if (fade > 0) fade = Math.max(0, fade - dt * 2.4);
    },
    draw(ctx, t) {
      if (!stage) return;
      ctx.imageSmoothingEnabled = false;
      stage.draw(ctx, t);
      wipe(ctx, fade, color);
    },
    pointer(x, y, type = 'down') { if (!next) stage?.pointer(x, y, type); },
    key(e) {
      if (next || e.repeat || !['Enter', ' ', 'z', 'e'].includes(e.key)) return;
      e.preventDefault?.();
      stage?.action();
    },
    exit() { stage = null; api.caption?.(''); },
  };
}
