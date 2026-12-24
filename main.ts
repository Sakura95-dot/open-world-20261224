// Fogharbor Expedition — open-world entrypoint.
// Serves the static game dossier: map, quests, traversal and landmarks.
export const WORLD = {
  name: "Fogharbor Expedition",
  size: [3200, 2400] as const,
  landmarks: ["Fogharbor Town", "Lighthouse Point", "Mirror Lake", "Pine Summit", "Old Windmill", "Star Observatory", "Ferry Dock"],
  quests: ["A Letter for the Keeper", "Light the Fogharbor Beacon", "Fragments of the Star Chart"],
  traversal: ["walk", "bike", "boat"],
  systems: ["day-night cycle", "weather (clear/rain/fog)", "minimap with quest marker", "NPC dialogue"],
};

import { buildDossier } from "./vendor/makefun-game.ts";

if (import.meta.main) {
  const dir = new URL(".", import.meta.url).pathname;
  const dossier = buildDossier(dir, { text_max_bytes: 200_000 });
  console.log(`${WORLD.name}: ${WORLD.landmarks.length} landmarks, ${WORLD.quests.length} quests, dossier ${dossier.length} bytes`);
}
