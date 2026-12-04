// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// ============================================================
	// 站点地址：GitHub Pages 用户页（根路径）
	//   部署地址：https://zhangjszs.github.io/
	//   - 仓库需命名为 zhangjszs.github.io（用户页约定）
	//   - 站内绝对路径经 src/utils/paths.ts 的 withBase() 拼接，
	//     无 base 时自动退化为根路径，组件代码无需改动
	//   - 若切到 Cloudflare Pages / 自有域名：仅改 site
	// ============================================================
	site: 'https://zhangjszs.github.io',
	// 保持 Astro 6 的模板空白规则，避免文本和 Pagefind 分词发生变化。
	compressHTML: true,
	// 全站样式内联进 HTML：静态站无 SPA 路由复用缓存，内联后消除两个 render-blocking
	// CSS 请求（GitHub Pages TTFB 高，首屏每个 RTT 都直接计入 LCP），@font-face 也随
	// HTML 立即可见，webfont 请求得以更早发起
	build: {
		inlineStylesheets: 'always',
	},
	integrations: [mdx(), sitemap()],
	markdown: {
		// 维持既有 Markdown/MDX 标点与表格渲染，避免更换解析器时改写已有作品。
		processor: unified({ gfm: false, smartypants: true }),
		shikiConfig: {
			theme: 'github-light',
		},
	},
});
