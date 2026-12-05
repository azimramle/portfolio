import { defineConfig } from 'vite';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

// A list of the photos in public/images, so the site knows which ones exist
// without having to try loading each possible file name first.
//   { "utem-2": { e: "webp", v: "a1b2c3d4", s: 1 }, ... }
//   e = file type, v = short fingerprint (changes when the photo changes, so browsers can cache it safely),
//   s = 1 when a smaller copy exists in public/images/sm
const IMAGES = 'public/images';
const EXT = ['webp', 'jpg', 'jpeg', 'png'];
function imageList() {
  const list = {};
  for (const file of readdirSync(IMAGES)) {
    const m = file.match(/^(.+)\.(webp|jpe?g|png)$/i);
    if (!m) continue;
    const [, name, ext] = m;
    const e = ext.toLowerCase();
    if (list[name] && EXT.indexOf(list[name].e) <= EXT.indexOf(e)) continue;   // prefer webp
    const v = createHash('md5').update(readFileSync(`${IMAGES}/${file}`)).digest('hex').slice(0, 8);
    list[name] = { e, v, s: existsSync(`${IMAGES}/sm/${name}.webp`) ? 1 : 0 };
  }
  return list;
}

const ID = 'virtual:image-list';
const imageListPlugin = {
  name: 'image-list',
  resolveId: id => (id === ID ? '\0' + ID : null),
  load: id => (id === '\0' + ID ? `export default ${JSON.stringify(imageList())};` : null),
  // While developing: adding, changing or removing a photo refreshes the page with the new list
  configureServer(server) {
    const refresh = file => {
      if (!file.replace(/\\/g, '/').includes('/public/images/')) return;
      const mod = server.moduleGraph.getModuleById('\0' + ID);
      if (mod) server.moduleGraph.invalidateModule(mod);
      server.ws.send({ type: 'full-reload' });
    };
    server.watcher.on('add', refresh).on('change', refresh).on('unlink', refresh);
  }
};

// Published on GitHub Pages at https://azimramle.github.io/portfolio/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/portfolio/' : '/',
  plugins: [imageListPlugin]
}));
