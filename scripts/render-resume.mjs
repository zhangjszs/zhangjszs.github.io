import { existsSync, mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { RESUME as r } from '../src/data/resume.ts';

const escape = (s) =>
	s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const scratch = mkdtempSync(join(tmpdir(), 'kami-resume-'));
const output = resolve('public/assets/resume');
const python = process.env.PYTHON || 'python3';
const font = '"Noto Serif CJK SC", "Source Han Serif SC", Georgia, serif';
const css = `@page { size: A4; margin: 12mm 15mm; }*{box-sizing:border-box}body{font-family:${font};font-size:9.7pt;line-height:1.43;color:#141413;margin:0;background:white}a{color:#1b365d;text-decoration:none}h1,h2,h3{margin:0;font-weight:500}h1{font-size:26pt;line-height:1.14;color:#141413}header{padding-bottom:7pt;border-bottom:.5pt solid #d8d5c8}.lead{color:#1b365d;font-size:12pt;margin:2pt 0 5pt}.contact{font-size:9pt;color:#504e49}p{margin:0}.summary{margin:7pt 0 0}section{margin-top:9pt}h2{font-size:12pt;line-height:1.2;color:#1b365d;border-bottom:.5pt solid #d8d5c8;padding-bottom:3pt;margin-bottom:4pt}article{break-inside:avoid;margin-bottom:4pt}.entry-top{display:flex;justify-content:space-between;align-items:baseline;gap:8pt}h3{font-size:10.1pt;line-height:1.35}.date,.org{font-size:9pt;color:#504e49}.date{white-space:nowrap}.org{margin:1pt 0 2pt}ul{padding-left:13pt;margin:2pt 0 0}li{margin:0 0 1pt}.skills{font-size:9pt}html[lang="en"] body{font-size:9.5pt;line-height:1.38}html[lang="en"] section{margin-top:7pt}html[lang="en"] article{margin-bottom:3pt}html[lang="en"] li{margin-bottom:.5pt}html[lang="en"] .org{margin-bottom:1pt}`;
const text = (pair, lang) => escape(pair[lang]);
function entry(e, lang) {
	const title = text(e.title, lang);
	const link = e.projectId ? `<a href="${r.contact.website}/projects/${e.projectId}/">${title}</a>` : title;
	return `<article><div class="entry-top"><h3>${link}</h3><span class="date">${text(e.period, lang)}</span></div><p class="org">${text(e.org, lang)}</p>${e.bullets.length ? `<ul>${e.bullets.map((b) => `<li>${text(b, lang)}</li>`).join('')}</ul>` : ''}</article>`;
}
function section(title, entries, lang) {
	return `<section><h2>${title}</h2>${entries.map((e) => entry(e, lang)).join('')}</section>`;
}
try {
	mkdirSync(output, { recursive: true });
	for (const lang of ['zh', 'en']) {
		const zh = lang === 'zh';
		const html = `<!doctype html><html lang="${zh ? 'zh-CN' : 'en'}"><meta charset="utf-8"><title>${escape(r.name)} – ${zh ? '简历' : 'Resume'}</title><style>${css}</style><body><header><h1>${zh ? escape(r.nameLocal) + ' &nbsp;' : ''}${escape(r.name)}</h1><p class="lead">${text(r.title, lang)}</p><p class="contact"><a href="mailto:${r.contact.email}">${r.contact.email}</a> &nbsp; · &nbsp; <a href="${r.contact.website}">zhangjszs.github.io</a> &nbsp; · &nbsp; <a href="${r.contact.github}">GitHub</a></p><p class="summary">${text(r.summary, lang)}</p></header>${section(zh ? '教育背景' : 'Education', r.education, lang)}${section(zh ? '工程经历' : 'Engineering Experience', r.experience, lang)}${section(zh ? '代表项目' : 'Selected Projects', r.projects, lang)}<section><h2>${zh ? '奖项与成果' : 'Awards & Honors'}</h2><ul>${r.awards.map((a) => `<li>${text(a, lang)}</li>`).join('')}</ul></section><section><h2>${zh ? '技术栈' : 'Technical Skills'}</h2><p class="skills">${r.skills[lang].map(escape).join(' · ')}</p></section></body></html>`;
		const src = join(scratch, `resume-${lang}.html`),
			pdf = join(output, `resume-${lang}.pdf`);
		writeFileSync(src, html);
		const out = spawnSync(python, ['-m', 'weasyprint', src, pdf], { encoding: 'utf8', timeout: 90000 });
		if (out.status !== 0 || !existsSync(pdf)) throw Error(out.stderr || `WeasyPrint failed for ${lang}`);
		console.log(`Rendered ${pdf}`);
	}
} finally {
	rmSync(scratch, { recursive: true, force: true });
}
