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

const csdnArchive = {
	131615809: [6, 2, 0, 0],
	131840270: [14, 1, 1, 0],
	131876383: [18, 0, 0, 0],
	132427658: [1, 0, 2, 0],
	132591446: [4, 0, 5, 0],
	133445337: [0, 0, 3, 0],
	136062305: [11, 1, 1, 0],
	144224970: [1, 3, 3, 39],
	144721085: [2, 2, 11, 17],
};
for (const [id, [code, localImages, imageNotes, formulas]] of Object.entries(csdnArchive)) {
	const slug = `csdn-${id}`;
	const page = read(`blog/${slug}/index.html`);
	const raw = readFileSync(new URL(`../src/content-archive/csdn/${id}.html`, import.meta.url), 'utf8');
	assert.ok(blogIndex.includes(`href="/blog/${slug}/"`), slug);
	assert.ok(feed.includes(`/blog/${slug}/`), slug);
	assert.match(page, /<time datetime="202[34]-\d{2}-\d{2}"/, slug);
	assert.ok(page.includes(`href="https://blog.csdn.net/zcw_jszs/article/details/${id}"`), slug);
	assert.equal([...page.matchAll(/<pre\b/g)].length, code, `${slug}: code blocks`);
	assert.equal([...page.matchAll(/<math\b/g)].length, formulas, `${slug}: formulas`);
	assert.equal([...raw.matchAll(/class="archive-image-note"/g)].length, imageNotes, `${slug}: image notes`);
	const images = [...page.matchAll(/<img\b[^>]*src="(\/assets\/blog\/csdn\/[^"]+)"/g)];
	assert.equal(images.length, localImages, `${slug}: local images`);
	for (const [, src] of images) assert.ok(readFileSync(new URL(src.slice(1), dist)).length, src);
	assert.doesNotMatch(raw, /<(?:script|style|iframe|object|embed|form)\b|<(?:img|a)\b[^>]*\son\w+=/i, slug);
}
console.log('CSDN archive paths, original links, code blocks, local images and formulas verified.');

const papers = {
	'01-clustering': { figures: 6, references: 4 },
	'02-latency': { figures: 3, references: 1 },
	'03-pose-sync': { figures: 2, references: 3 },
	'04-validation': { figures: 3, references: 3 },
	'05-scheduling': { figures: 2, references: 4 },
	'06-delivery': { figures: 3, references: 2 },
};
for (const [part, { figures, references }] of Object.entries(papers)) {
	const slug = 'ros1-performance-' + part;
	const path = '/blog/' + slug + '/';
	const page = read(path.slice(1) + 'index.html');
	assert.ok(blogIndex.includes('href="' + path + '"'), slug);
	assert.ok(feed.includes(path), slug);
	assert.match(page, />Abstract\.<\/strong>/, slug);
	assert.match(page, />Index Terms\.<\/strong>/, slug);
	assert.match(page, /aria-label="ROS 1 性能优化系列"/, slug);
	const expectedFigures = Array.from({ length: figures }, (_, i) => String(i + 1));
	const expectedReferences = Array.from({ length: references }, (_, i) => String(i + 1));
	const outlines = (kind) => [...page.matchAll(new RegExp('id="' + kind + '-(\\d+)"', 'g'))].map((m) => m[1]);
	const inText = (kind) => [
		...new Set([...page.matchAll(new RegExp('href="#' + kind + '-(\\d+)"', 'g'))].map((m) => m[1])),
	];
	assert.deepEqual(outlines('fig'), expectedFigures, slug);
	assert.deepEqual(inText('fig'), expectedFigures, slug);
	assert.deepEqual(outlines('ref'), expectedReferences, slug);
	assert.deepEqual(inText('ref'), expectedReferences, slug);
	assert.equal([...page.matchAll(/<figcaption\b/g)].length, figures, slug);
	for (const [, imagePath] of page.matchAll(/<img\b[^>]*src="(\/assets\/blog\/ros1-performance\/[^"]+)"/g)) {
		assert.ok(readFileSync(new URL(imagePath.slice(1), dist)).length, imagePath);
	}
}
const clustering = read('blog/ros1-performance-01-clustering/index.html');
assert.match(clustering, /<strong>这一轮的约束：<\/strong>/);
assert.match(clustering, /baseline_accepts/);
const delivery = read('blog/ros1-performance-06-delivery/index.html');
assert.match(delivery, /更正说明。/);
assert.doesNotMatch(delivery, /L 逐输入事务 768 次/);
assert.match(blogIndex, /aria-label="研究路线"/);

console.log('Six ROS 1 papers: archive/RSS entries, abstract, index terms, figures and citations verified.');

assert.match(blogIndex, /aria-label="笔记分区"/);
assert.match(blogIndex, /class="blog-index-nav"[^>]*>[\s\S]+?data-search-open/);
const archiveCount = notes.filter((slug) => /^(?:csdn|cnblogs)-/.test(slug)).length;
assert.ok(blogIndex.includes('共 ' + archiveCount + ' 篇'), 'archive count is derived from published entries');
const archive = blogIndex.split('id="blog-archive-heading"')[1];
assert.equal((archive.match(/<details\b[^>]*\bopen\b/g) || []).length, 1, 'open only the latest archive year');
for (const slug of notes) {
	const page = read('blog/' + slug + '/index.html');
	const isArchive = /^(?:csdn|cnblogs)-/.test(slug);
	const isPaper = slug.startsWith('ros1-performance-');
	assert.match(page, new RegExp('data-article-kind="' + (isArchive ? 'archive' : isPaper ? 'paper' : 'note') + '"'));
	const header = page.split('class="blog-entry-header"')[1]?.split('</header>')[0];
	assert.ok(header, slug);
	assert.match(header, /Kerwin Zhang/, slug);
	assert.match(header, /<time datetime="\d{4}-\d{2}-\d{2}"/, slug);
	if (isArchive) {
		assert.match(header, /原发/, slug);
		assert.match(header, /https:\/\/(?:blog\.csdn\.net|www\.cnblogs\.com)\//, slug);
		assert.ok(page.includes('href="/blog/#blog-archive-heading"'), slug);
	}
	if (isPaper) assert.ok(page.includes('href="/blog/#ros1-performance-series"'), slug);
}
console.log('Blog index groups, archive disclosure and shared article metadata verified.');

// The offline evidence and synthetic replay remain distinct, but discoverable in both indexes.
const f001Path = '/projects/ros1-f001-replay/';
const projectsIndex = read('projects/index.html');
assert.ok(projectsIndex.indexOf('href="/projects/ros1-lts-final/"') < projectsIndex.indexOf('href="' + f001Path + '"'));
assert.ok(
	projectsIndex.indexOf('href="' + f001Path + '"') < projectsIndex.indexOf('href="/projects/weibo-sentiment-analysis/"')
);
assert.ok(blogIndex.includes('href="' + f001Path + '"'));
assert.match(blogIndex, /F001 合成教学回放/);

const f001Project = read('projects/ros1-f001-replay/index.html');
for (const token of [
	'route_version',
	'proof_version',
	'effective_consumptions',
	'pending',
	'skipped',
	'synthetic_teaching',
])
	assert.match(f001Project, new RegExp('<code>' + token + '</code>'));
