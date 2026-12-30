此目录存放由同一份双语数据 src/data/resume.ts 生成的正式简历 PDF：
- resume-zh.pdf  中文版
- resume-en.pdf  英文版

更新方法：
1. 在 Linux/WSL 中安装 WeasyPrint（首版使用 70.0）及 Noto Serif CJK SC（OFL）字体。
2. 修改并核对 src/data/resume.ts，从仓库根目录运行 node scripts/render-resume.mjs。
3. 检查两份 A4 PDF 的页数、字体嵌入、文本提取及证据链接后提交。

模板为 Kami（MIT）设计规范启发的自定义 HTML/CSS，PDF 使用 WeasyPrint 本地排版，无外部字体 CDN。
设计参考：https://github.com/tw93/Kami
