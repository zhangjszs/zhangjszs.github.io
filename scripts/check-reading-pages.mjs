import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFileSync(new URL(file, dist), 'utf8');
const slugs = readdirSync(new URL('projects/', dist), { withFileTypes: true })
	.filter((entry) => entry.isDirectory())
	.map(({ name }) => name);
const files = [
	'projects/index.html',
	'blog/index.html',
	'about/index.html',
	'links/index.html',
	'resume/index.html',
	'404.html',
	...slugs.map((slug) => `projects/${slug}/index.html`),
];
for (const file of files) {
	const html = read(file);
	assert.match(html, /class="reading-page reading-width\b/, file);
	assert.equal([...html.matchAll(/<h1\b/g)].length, 1, file);
	for (const path of ['/', '/projects/', '/blog/', '/about/', '/rss.xml'])
		assert.ok(html.includes(`href="${path}"`), `${file} missing ${path}`);
	assert.match(html, /data-search-open/, file);
	assert.match(html, /rel="canonical"/, file);
	assert.doesNotMatch(html, /\bclass="[^"]*\b(?:project-card|overview-grid|detail-hero|post-row|skill-pill)\b/, file);
}
assert.match(read('projects/index.html'), /https:\/\/huat-kerwin-labwork\.pages\.dev\/projects\//);
assert.match(read('projects/ros2-lts-final/index.html'), /车队官网与教程/);
assert.ok(
	read('projects/ros2-lts-final/index.html').includes('https://zhangjszs.github.io/kerwin-lab-os/?open=perception')
);
assert.match(read('projects/maze-solver/index.html'), /查看本站的历史记录/);
assert.doesNotMatch(read('about/index.html'), /ghchart|待补充/);
assert.match(read('resume/index.html'), /data-lang-btn="en"/);
assert.match(read('rss.xml'), /<rss\b/);
console.log(
	`Single-column reading layout, canonical URLs, key project links and RSS verified across ${files.length} pages.`
);
