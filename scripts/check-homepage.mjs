import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const heading = /<h1\b[^>]*>([^<]+)<\/h1>/g;
assert.deepEqual(
	Array.from(html.matchAll(heading), ([, name]) => name.trim()),
	['Kerwin Zhang']
);
assert.match(html, /data-pagefind-body/);
assert.match(html, /id="works"/);
assert.doesNotMatch(html, /data-selected-project|class="[^"]*project-list/);
assert.match(html, /data-search-open/);
assert.match(html, /rel="canonical"/);
assert.match(html, /id="contact"/);
assert.match(html, /href="mailto:[^"]+"/);
assert.match(html, /https:\/\/github\.com\/zhangjszs"/);
for (const href of [
	'/projects/',
	'/blog/',
	'/about/',
	'/resume/',
	'/rss.xml',
	'/projects/ros2-lts-final/',
	'/projects/physvis/',
	'https://huat-kerwin-labwork.pages.dev/projects/',
	'https://zhangjszs.github.io/kerwin-lab-os/',
]) {
	assert.ok(html.includes(`href="${href}"`), `missing homepage destination: ${href}`);
}
assert.doesNotMatch(html, /<canvas\b|SEE THE|data-perception-scene|\.bin["']/i);
console.log('Homepage contract: name, prose links, contacts, search, canonical, RSS and no 3D scene verified.');
