import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import { type Plugin } from 'vite';
import postcssConfig from '../postcss.config.mjs';

/**
 * Keeps `import './styles.css'` in the built JS modules instead of bundling all CSS into one file,
 * and writes every imported stylesheet (plus everything it @imports or url()-references) next to
 * the module, processed by postcss. The consumer's bundler then pulls in only the CSS of the
 * components that are actually imported, so CSS is tree-shaken together with JS.
 */
export function preserveCss({ srcDir, outDir }: { srcDir: string; outDir: string }): Plugin {
  const stylesheets = new Set<string>();

  const collect = async (file: string) => {
    if (stylesheets.has(file)) {
      return;
    }
    stylesheets.add(file);
    const css = await readFile(file, 'utf-8');
    for (const [, ref] of css.matchAll(/@import\s+(?:url\()?['"]?([^'")\s;]+)/g)) {
      await collect(path.resolve(path.dirname(file), ref));
    }
  };

  return {
    name: 'wb-preserve-css',
    enforce: 'pre',
    apply: 'build',

    async resolveId(source, importer) {
      if (!importer || !source.endsWith('.css')) {
        return null;
      }
      const resolved = await this.resolve(source, importer, { skipSelf: true });
      if (!resolved) {
        return null;
      }
      await collect(resolved.id);
      const relative = path.relative(path.dirname(importer), resolved.id).replaceAll('\\', '/');
      return { id: relative.startsWith('.') ? relative : `./${relative}`, external: true };
    },

    async closeBundle() {
      const processor = postcss(postcssConfig.plugins);
      const assets = new Set<string>();

      for (const file of stylesheets) {
        const target = path.join(outDir, path.relative(srcDir, file));
        const result = await processor.process(await readFile(file, 'utf-8'), { from: file, to: target });
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, result.css);

        for (const [, ref] of result.css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
          if (!/^(data:|https?:|#)/.test(ref)) {
            assets.add(path.resolve(path.dirname(file), ref));
          }
        }
      }

      for (const asset of assets) {
        const target = path.join(outDir, path.relative(srcDir, asset));
        await mkdir(path.dirname(target), { recursive: true });
        await copyFile(asset, target);
      }
    },
  };
}
