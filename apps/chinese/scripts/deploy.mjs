// Builds the site and publishes it to <repo root>/docs/ (GitHub Pages: main branch, /docs folder, custom domain skilldev_chinese.khoozo.com).
// Only that one folder is replaced; nothing else in the repo is touched.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const here = import.meta.dirname;
const app = resolve(here, '..');
const target = resolve(app, '../../docs');
if (!target.endsWith('/docs') || target === app) throw new Error('Refusing to deploy: unexpected target ' + target);

execSync('npm run build', { cwd: app, stdio: 'inherit' });
const dist = resolve(app, 'dist');
if (!existsSync(resolve(dist, 'index.html'))) throw new Error('Build produced no index.html');
const html = readFileSync(resolve(dist, 'index.html'), 'utf8');
if (!html.includes('src="/assets/')) throw new Error('Built index.html does not reference /assets/ (wrong base?)');

rmSync(target, { recursive: true, force: true });
cpSync(dist, target, { recursive: true });
writeFileSync(resolve(target, '.nojekyll'), '');
writeFileSync(resolve(target, 'CNAME'), 'skilldev_chinese.khoozo.com\n');
console.log('Published to', target);
