
export const armory = {
  name: "Laser Rifle",
  damage: 25,
  rpm: 720,
  magSize: 55,
  reason: "I use this rifle to fight and defend my camp.",
};

export const myBlaster = {
  name: "NAIL GUN",
  base: "smg",
  damage: 50,
  rpm: 360,
  magSize: 10,
  glow: "#ffffff",
  reason: "I use powerful nails to defeat my rivals.",
};

// Nail Gun bleeding effect.
// Requires the damage-over-time API from HOOKS.md.
export function onHit(rival, shot, api, player) {
  // Bleeding implementation requires the game's supported API.
}
