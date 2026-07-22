export type MuseumLevelKey = "B2" | "G" | "L1" | "L2" | "L3" | "L4" | "L5";

export type MuseumMapPoint = {
  level: MuseumLevelKey;
  x: number;
  y: number;
};

export const museumLevels: Array<{ key: MuseumLevelKey; label: string; short: string }> = [
  { key: "B2", label: "Level -2", short: "-2" },
  { key: "G", label: "底层", short: "G" },
  { key: "L1", label: "Level 1", short: "1" },
  { key: "L2", label: "Level 2", short: "2" },
  { key: "L3", label: "Level 3", short: "3" },
  { key: "L4", label: "Level 4", short: "4" },
  { key: "L5", label: "Level 5", short: "5" },
];

export const museumMapPoints: Record<string, MuseumMapPoint> = {
  "great-court": { level: "G", x: 50, y: 51 },
  "rosetta-stone": { level: "G", x: 20, y: 53 },
  "ramesses-ii": { level: "G", x: 28, y: 30 },
  "black-obelisk": { level: "G", x: 40, y: 18 },
  "lion-hunt": { level: "G", x: 57, y: 16 },
  "shiva-nataraja": { level: "L1", x: 61, y: 45 },
  "tang-tomb-figures": { level: "L1", x: 73, y: 58 },
  "admonitions-scroll": { level: "L4", x: 62, y: 47 },
  "nereid-monument": { level: "G", x: 71, y: 28 },
  "parthenon": { level: "G", x: 80, y: 49 },
  "portland-vase": { level: "L3", x: 20, y: 57 },
  "lewis-chessmen": { level: "L3", x: 18, y: 23 },
  "sutton-hoo": { level: "L3", x: 31, y: 18 },
  "mold-gold-cape": { level: "L3", x: 46, y: 18 },
  "astrolabe": { level: "L3", x: 27, y: 37 },
  "cyrus-cylinder": { level: "L3", x: 61, y: 20 },
  "royal-game-ur": { level: "L3", x: 80, y: 45 },
  "standard-of-ur": { level: "L3", x: 70, y: 36 },
  "flood-tablet": { level: "L3", x: 78, y: 24 },
  "oxus-treasure": { level: "L3", x: 59, y: 34 },
  "hunefer-book-dead": { level: "L3", x: 63, y: 72 },
  "gebelain-man": { level: "L3", x: 77, y: 67 },
  "mummy-katebet": { level: "L3", x: 46, y: 79 },
  "hoa-hakananai-a": { level: "G", x: 72, y: 75 },
  "benin-bronzes": { level: "B2", x: 51, y: 52 },
  "double-headed-serpent": { level: "G", x: 51, y: 82 },
  "holy-thorn-reliquary": { level: "G", x: 20, y: 76 },
  "david-vases": { level: "L5", x: 70, y: 32 },
  "korean-moon-jar": { level: "L2", x: 66, y: 48 },
  "samurai-armour": { level: "L5", x: 51, y: 65 },
};

export const OFFICIAL_MUSEUM_MAP = "https://www.britishmuseum.org/visit/museum-map";
