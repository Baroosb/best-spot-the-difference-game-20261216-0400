// scenes.js — the three twin-picture scenes and their planted
// differences. Coordinates are in the 640x480 panel space; `r` is
// the generous click radius. Order matters: Relaxed plays the
// first 7, Classic the first 10, Expert all 12.

import { paintReef } from "./paint-reef.js";
import { paintAlpine } from "./paint-alpine.js";
import { paintOasis } from "./paint-oasis.js";

export const DIFFICULTIES = {
  relaxed: { label: "Relaxed", count: 7, seconds: 240, hints: 5 },
  classic: { label: "Classic", count: 10, seconds: 180, hints: 3 },
  expert: { label: "Expert", count: 12, seconds: 150, hints: 2 },
};

export const SCENES = [
  {
    name: "Lantern Reef",
    tagline: "A glowing garden under the sea",
    paint: paintReef,
    differences: [
      { id: "r-fish", x: 168, y: 238, r: 44, label: "The big fish changed colour" },
      { id: "r-lantern", x: 212, y: 82, r: 38, label: "A lantern went dark" },
      { id: "r-gem", x: 502, y: 394, r: 40, label: "The treasure gem changed" },
      { id: "r-jelly", x: 78, y: 162, r: 42, label: "The jellyfish turned blue" },
      { id: "r-star", x: 152, y: 458, r: 34, label: "An extra starfish appeared" },
      { id: "r-turtle", x: 468, y: 108, r: 42, label: "A turtle shell plate turned gold" },
      { id: "r-pearl", x: 206, y: 420, r: 40, label: "The pearl vanished" },
      { id: "r-school", x: 352, y: 188, r: 36, label: "One little fish is missing" },
      { id: "r-crab", x: 421, y: 412, r: 40, label: "The crab raised a claw" },
      { id: "r-shell", x: 306, y: 450, r: 38, label: "The shell stripes changed" },
      { id: "r-bubbles", x: 408, y: 140, r: 42, label: "The bubble trail vanished" },
      { id: "r-weed", x: 624, y: 330, r: 46, label: "The seaweed grew taller" },
    ],
  },
  {
    name: "Alpine Village",
    tagline: "Snow, lamplight and a clock tower",
    paint: paintAlpine,
    differences: [
      { id: "a-moon", x: 552, y: 74, r: 44, label: "The moon became a crescent" },
      { id: "a-clock", x: 322, y: 240, r: 42, label: "The clock tells another time" },
      { id: "a-scarf", x: 512, y: 388, r: 42, label: "The snowman's scarf changed" },
      { id: "a-star", x: 44, y: 300, r: 40, label: "The tree-top star is gone" },
      { id: "a-window", x: 90, y: 354, r: 40, label: "A cabin window went dark" },
      { id: "a-sled", x: 238, y: 438, r: 46, label: "The sled changed colour" },
      { id: "a-cat", x: 168, y: 424, r: 40, label: "The village cat vanished" },
      { id: "a-smoke", x: 556, y: 216, r: 46, label: "The chimney smoke vanished" },
      { id: "a-lantern", x: 322, y: 360, r: 38, label: "A lantern went dark" },
      { id: "a-sign", x: 384, y: 406, r: 42, label: "The signpost arrow flipped" },
      { id: "a-robin", x: 366, y: 388, r: 34, label: "The robin flew away" },
      { id: "a-wood", x: 435, y: 420, r: 42, label: "A log is missing from the pile" },
    ],
  },
  {
    name: "Oasis Caravan",
    tagline: "Tents and camels at sunset",
    paint: paintOasis,
    differences: [
      { id: "o-flag", x: 348, y: 294, r: 42, label: "The tent flag changed colour" },
      { id: "o-saddle", x: 452, y: 388, r: 48, label: "The camel blanket changed" },
      { id: "o-awning", x: 150, y: 318, r: 52, label: "The stall awning changed" },
      { id: "o-dates", x: 136, y: 292, r: 44, label: "The dates turned green" },
      { id: "o-goat", x: 252, y: 442, r: 42, label: "The goat vanished" },
      { id: "o-rug", x: 330, y: 452, r: 46, label: "The rug pattern changed" },
      { id: "o-birds", x: 206, y: 96, r: 40, label: "One bird is missing" },
      { id: "o-pot", x: 556, y: 428, r: 42, label: "The big pot changed colour" },
      { id: "o-lantern", x: 442, y: 424, r: 38, label: "A lantern went dark" },
      { id: "o-lily", x: 168, y: 442, r: 38, label: "The lily bloom vanished" },
      { id: "o-camel2", x: 238, y: 404, r: 42, label: "The small camel's blanket changed" },
      { id: "o-teapot", x: 310, y: 448, r: 34, label: "The teapot changed metal" },
    ],
  },
];
