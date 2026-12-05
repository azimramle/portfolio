// `npm run photos`: turns every .jpg/.jpeg/.png in public/images into web copies
//   public/images/name.webp     (up to 1400px wide, for the full-screen viewer and project pages)
//   public/images/sm/name.webp  (up to 800px wide, for slideshows and cards)
// and removes the original from public/images (keep your full-size originals in the images/ folder).
// Needs ffmpeg (https://ffmpeg.org), e.g. `winget install ffmpeg`.
import { readdirSync, mkdirSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const dir = 'public/images';
mkdirSync(`${dir}/sm`, { recursive: true });
const files = readdirSync(dir).filter(f => /\.(jpe?g|png)$/i.test(f));
if (!files.length) console.log('No new .jpg/.png photos in public/images.');
for (const file of files) {
  const name = file.replace(/\.[^.]+$/, '');
  const run = (width, quality, out) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${dir}/${file}`,
    '-vf', `scale='min(${width},iw)':-2`, '-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '6', out]);
  run(1400, 76, `${dir}/${name}.webp`);
  run(800, 74, `${dir}/sm/${name}.webp`);
  unlinkSync(`${dir}/${file}`);
  console.log(`✓ ${file} → ${name}.webp + sm/${name}.webp`);
}
