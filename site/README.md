# 在线文档构建

[文档首页](../README.md) · [发布流程](../.github/workflows/README.md)

先将新增正文加入 Git 清单。在文档仓根使用 Node.js 24 和 Python 3 复现发布检查。

```sh
python3 .github/check-links.py
npm ci --prefix site
npm run build --prefix site
```

在 `site/` 运行 `npx astro preview`，从 `/docs/` 进入首页，检查移动目录、主题和搜索。源码链接使用文档间的相对路径。构建后，根 README 对应 `/docs/reference/`，子目录 README 对应目录首页，专题文件对应小写路径。

- prepare.mjs 从可发布目录读取 Markdown，生成临时内容和导航。generated/、.astro/ 和 dist/ 均不提交。
- astro.config.mjs 负责站点基址、主题和搜索。[src/](src/README.md) 包含内容集合与样式，Hero.astro 维护独立首页。正文只在上级文档树维护。
- verify.mjs 核对产物和本地链接。搜索使用浏览器加载的 Pagefind 索引，仅在生产构建后可测。不会自动翻译原文。
