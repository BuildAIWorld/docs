# 在线文档构建

[文档首页](../README.md) · [发布流程](../.github/workflows/README.md)

在此目录使用 Node.js 24，执行 `npm ci` 和 `npm run build`。先将新增正文加入 Git 清单。用 `npx astro preview` 在 /docs/ 下预览生产构建，检查移动目录、主题和搜索。源码检查在仓库根执行 `python3 .github/check-links.py`。

- prepare.mjs 从可发布目录读取 Markdown，生成临时内容和导航。generated/、.astro/ 和 dist/ 均不提交。
- astro.config.mjs 负责站点基址、主题和搜索。[src/](src/README.md) 包含内容集合与样式，Hero.astro 维护独立首页。正文只在上级文档树维护。
- verify.mjs 核对产物和本地链接。搜索使用浏览器加载的 Pagefind 索引，仅在生产构建后可测。不会自动翻译原文。
