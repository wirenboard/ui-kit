// Files published as they are, for use outside of React: custom media for the consumer's own CSS,
// raw SVG icons (with LICENSE-tabler, which must travel with them) and brand images.
import { cpSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const copy = (from, to, filter) => cpSync(path.join(root, from), path.join(root, to), { recursive: true, filter });
const onlySvg = (src) => !path.extname(src) || src.endsWith('.svg'); // folders and licenses have no extension

copy('src/common/breakpoints.css', 'dist/breakpoints.css');
copy('src/assets/icons', 'dist/assets/icons', onlySvg);
copy('src/assets/images', 'dist/assets/images', onlySvg);
