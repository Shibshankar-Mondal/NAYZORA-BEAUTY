import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-nayzora-site',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const rootDir = path.resolve(__dirname);
          const distDir = path.resolve(rootDir, 'dist');
          fs.mkdirSync(distDir, { recursive: true });

          // Copy all root HTML files
          for (const entry of fs.readdirSync(rootDir)) {
            if (entry.endsWith('.html')) {
              fs.copyFileSync(path.join(rootDir, entry), path.join(distDir, entry));
            }
          }

          // Copy pure static asset directories (css, js, assets)
          for (const folder of ['css', 'js', 'assets']) {
            const srcFolder = path.join(rootDir, folder);
            const destFolder = path.join(distDir, folder);
            if (fs.existsSync(srcFolder)) {
              fs.cpSync(srcFolder, destFolder, { recursive: true, force: true });
            }
          }

          // Copy generated photorealistic product images & brand logo (src/assets -> dist/src/assets)
          const srcGenAssets = path.join(rootDir, 'src', 'assets');
          const distGenAssets = path.join(distDir, 'src', 'assets');
          if (fs.existsSync(srcGenAssets)) {
            fs.cpSync(srcGenAssets, distGenAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
