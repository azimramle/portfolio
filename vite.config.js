import { defineConfig } from 'vite';

// Published on GitHub Pages at https://azimramle.github.io/portfolio/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/portfolio/' : '/'
}));
