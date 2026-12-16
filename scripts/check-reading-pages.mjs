import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFileSync(new URL(file, dist), 'utf8');
const slugs = readdirSync(new URL('projects/', dist), { withFileTypes: true })
	.filter((entry) => entry.isDirectory())
	.map(({ name }) => name);
const notes = readdirSync(new URL('blog/', dist), { withFileTypes: true })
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
	...notes.map((slug) => `blog/${slug}/index.html`),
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
const blogIndex = read('blog/index.html');
const feed = read('rss.xml');
const archived = notes.filter((slug) => slug.startsWith('cnblogs-'));
assert.ok(archived.length >= 26, '2023 archive should retain its 26 verified posts');
assert.match(blogIndex, /旧文归档/);
for (const slug of archived) {
	const id = slug.slice('cnblogs-'.length);
	const page = read(`blog/${slug}/index.html`);
	assert.ok(blogIndex.includes(`href="/blog/${slug}/"`), slug);
	assert.ok(feed.includes(`/blog/${slug}/`), slug);
	assert.match(page, /<time datetime="2023-\d{2}-\d{2}"/, slug);
	assert.ok(page.includes(`href="https://www.cnblogs.com/jszs0013/p/${id}.html"`), slug);
}

console.log(
	`Single-column reading layout, canonical URLs, key project links and RSS verified across ${files.length} pages.`
);
