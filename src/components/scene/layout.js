/**
 * 3-Plane Perspective Cozy Reading Nook Layout (600 × 540 scene units).
 *
 * Wall-to-floor baseboard horizon sits at HORIZON_Y = 416.
 * Three staggered Y-depths form a natural room triangle:
 * - Plane 1 (Background, z-10, ~0.88 scale): Bookshelf feet rest at y = 432, lit by back-corner lamp
 * - Plane 2 (Midground, z-20, ~0.85 scale): Monstera pot rests at y = 466, outer leaves tucked behind chair
 * - Plane 3 (Foreground, z-30, 1.00 scale): Rocking chair runners rest at y = 505, closest to viewer
 */
export const SCENE = { w: 600, h: 540 };
export const HORIZON_Y = 416;

export const LAYERS = {
  // Plane 1 — Background (back-left wall corner)
  lamp: { x: 56, y: -426, w: 94, h: 632 },
  bookshelf: { x: 20, y: 272, w: 155, h: 160 },
  steam: { x: 57, y: 235, w: 24, h: 40 },
  teacupHit: { x: 50, y: 267, w: 38, h: 28 },

  // Plane 2 — Midground (middle depth, slightly behind & right of chair)
  plantLeaves: { x: 412, y: 278, w: 142, h: 160 },
  plantPot: { x: 454, y: 410, w: 58, h: 58 },

  // Plane 3 — Foreground (closest to viewer, full focal 1.0 scale)
  chair: { x: 180, y: 234, w: 298, h: 307 },
};

export const SHADOWS = {
  // Depth-matched elliptical contact shadows at each element's Y-plane
  bookshelf: { x: 12, y: 424, w: 172, h: 16 },
  plantPot: { x: 441, y: 459, w: 84, h: 15 },
  chair: { x: 186, y: 493, w: 286, h: 26 },
};

export const box = ({ x, y, w, h }) => ({
  position: 'absolute',
  left: `${(x / SCENE.w) * 100}%`,
  top: `${(y / SCENE.h) * 100}%`,
  width: `${(w / SCENE.w) * 100}%`,
  height: `${(h / SCENE.h) * 100}%`,
});
