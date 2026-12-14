import { createAddon } from './addon.js';
import { createCacheApiStore, createD1Store, createLayeredStore } from './cache.js';

let handle;

export default {
  fetch(request, env, ctx) {
    handle ??= createAddon({
      store: createLayeredStore([
        createCacheApiStore(caches.default),
        ...(env?.CACHE_DB ? [createD1Store(env.CACHE_DB)] : [])
      ]),
      tmdbApiKey: env?.TMDB_API_KEY || undefined,
      plexToken: env?.PLEX_TOKEN || undefined
    });
    return handle(request, { waitUntil: promise => ctx.waitUntil(promise) });
  }
};
