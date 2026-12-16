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
// Original code and image counts by source post ID; do not silently trim an imported archive.
const expectedArchiveElements = {
	17068195: [1, 0],
	17069396: [1, 0],
	17070928: [1, 0],
	17090942: [1, 0],
	17091116: [2, 3],
	17100106: [0, 2],
	17114957: [1, 0],
	17124501: [0, 0],
	17136194: [1, 0],
	17231900: [16, 0],
	17399026: [16, 0],
	17529866: [0, 0],
	17530067: [9, 0],
	17533316: [11, 0],
	17536131: [16, 0],
	17537967: [7, 0],
	17541445: [3, 0],
	17542490: [2, 0],
	17546046: [8, 0],
	17549003: [5, 0],
	17555123: [2, 1],
	17561345: [0, 0],
	17566714: [3, 0],
	17569872: [2, 0],
	17624340: [0, 0],
	17646537: [2, 1],
};
for (const slug of archived) {
	const id = slug.slice('cnblogs-'.length);
	const page = read(`blog/${slug}/index.html`);
	assert.ok(blogIndex.includes(`href="/blog/${slug}/"`), slug);
	assert.ok(feed.includes(`/blog/${slug}/`), slug);
	assert.match(page, /<time datetime="2023-\d{2}-\d{2}"/, slug);
	assert.ok(page.includes(`href="https://www.cnblogs.com/jszs0013/p/${id}.html"`), slug);
	const expected = expectedArchiveElements[id];
	if (expected) {
		const original = page.split('>原文与代码</h2>')[1] ?? '';
		assert.equal([...original.matchAll(/<pre\b/g)].length, expected[0], `${slug}: restored code blocks`);
		assert.equal(
			[...original.matchAll(/<img\b[^>]*src="\/assets\/blog\/cnblogs\//g)].length,
			expected[1],
			`${slug}: restored images`
		);
	}
}

console.log(
	`Single-column reading layout, canonical URLs, key project links and RSS verified across ${files.length} pages.`
);
