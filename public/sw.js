const CACHE_NAME = "bm-family-guide-v5";
const SCOPE = self.registration.scope;
const SHELL_URL = new URL("./", SCOPE).href;
const EXHIBIT_IMAGE_IDS = [
  "great-court", "rosetta-stone", "ramesses-ii", "black-obelisk", "lion-hunt",
  "shiva-nataraja", "tang-tomb-figures", "admonitions-scroll", "nereid-monument",
  "parthenon", "portland-vase", "lewis-chessmen", "sutton-hoo", "mold-gold-cape",
  "astrolabe", "cyrus-cylinder", "royal-game-ur", "standard-of-ur", "flood-tablet",
  "oxus-treasure", "hunefer-book-dead", "gebelain-man", "mummy-katebet",
  "hoa-hakananai-a", "benin-bronzes", "double-headed-serpent", "holy-thorn-reliquary",
  "david-vases", "korean-moon-jar", "samurai-armour",
  "olduvai-handaxe", "gayer-anderson-cat", "winged-bull", "lachish-reliefs",
  "sophilos-dinos", "discobolus", "mausoleum-halicarnassus", "ife-head",
  "tree-of-life", "akan-drum", "yaxchilan-lintel", "xipe-totec-mask",
  "amaravati-sculptures", "gandhara-buddha", "indus-seal", "pieces-of-eight",
  "mechanical-galleon", "lycurgus-cup", "jade-terrapin", "hinton-st-mary-mosaic",
  "mildenhall-dish", "basse-yutz-flagons", "lindow-man", "ain-sakhri-lovers",
  "queen-of-night", "nebamun-paintings", "mummified-cat", "sphinx-taharqo",
  "warren-cup", "ru-ware-bowl",
];

async function cacheAppShell() {
  const cache = await caches.open(CACHE_NAME);
  const shellResponse = await fetch(SHELL_URL, { cache: "reload" });
  await cache.put(SHELL_URL, shellResponse.clone());

  const html = await shellResponse.text();
  const urls = new Set([
    new URL("./manifest.webmanifest", SCOPE).href,
    new URL("./favicon.svg", SCOPE).href,
    ...EXHIBIT_IMAGE_IDS.map((id) => new URL(`./exhibits/${id}.jpg`, SCOPE).href),
  ]);

  for (const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
    const url = new URL(match[1], SHELL_URL);
    if (url.origin === self.location.origin) urls.add(url.href);
  }

  await Promise.all(
    [...urls].map(async (url) => {
      try {
        const response = await fetch(url, { cache: "reload" });
        if (response.ok) await cache.put(url, response);
      } catch {
        // A single optional asset should not prevent the rest of the guide caching.
      }
    }),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(cacheAppShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))),
      self.clients.claim(),
    ]),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then(async (response) => {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(SHELL_URL, response.clone());
          return response;
        })
        .catch(async () => (await caches.match(SHELL_URL)) || Response.error()),
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const refreshed = fetch(event.request)
        .then(async (response) => {
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => cached);
      return cached || refreshed;
    }),
  );
});
