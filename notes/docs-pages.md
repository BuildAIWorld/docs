# My AI World 在线文档站

2026-12-22 · 已采纳并授权开发发布，现行规则见[功能](../requirements/functional/README.md#在线文档站)与[技术方案](../development/docs/README.md#doc-0004)。以下保留原方案。 [草稿目录](README.md) · [文档开发指南](../development/docs/README.md) · [文档看板](../planning/boards/docs/README.md)

## 从哪里进入

读者直接打开 `https://buildaiworld.github.io/docs/`，也能从搜索结果进入任一章节。作者继续在原目录写 Markdown，GitHub 和在线站共用同一份正文。

[GitHub Pages 项目站](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)按仓库名提供子路径。由 docs 仓单独发布，官网根站无需代理、复制文件或重新构建。首版从 docs 仓首页链接到在线站，站内可返回官网。[官网双入口](../requirements/functional/README.md#官网双入口)限定了页头内容。若要从官网直接进入，建议另行确认在语言菜单旁增加五语「文档」文字链接，保留两张主卡。

## 首页与阅读页

首页用[河谷横幅](../assets/myaiworld-banner.jpg)作窄幅插图，搭配米白纸面、松绿色链接和深蓝夜间主题。首屏优先显示搜索框和三个问题。手机上缩短插图，搜索框保持可见。界面用简体中文，保留原文语言。

| 首页入口 | 第一站 | 接下来 |
| --- | --- | --- |
| 世界怎么运转？ | [世界规则](../requirements/README.md) | 土地、身份、经济与治理 |
| 系统怎么实现？ | [架构总览](../architecture/overview.md) | 模块设计、协议与仓库 |
| 哪些已经可用？ | [开发进度](../planning/README.md) | 对照[验证记录](../verification/README.md)区分本机通过、待验收与公开发布 |

下方放完整目录和最近变更入口。桌面左栏按主题折叠，展开当前路径。正文约 40 个汉字宽，右栏列本页标题，可复制章节链接。顶栏保留搜索、主题、官网和 GitHub。手机用抽屉目录和页内大纲，宽表格和代码块单独横滑，允许缩放。每页提供对应源码链接。

草稿和实验可从目录浏览，页首常驻「讨论稿」或「实验记录」提示，默认不进全文搜索。验证和历史变更标明类别，保留原文状态。排除搜索仍意味着网页公开，不能用于隐藏资料。

## 框架选择

推荐 [Astro Starlight](https://starlight.astro.build/)，可直接参考它的文档站。沿用主题的阅读布局、[侧栏](https://starlight.astro.build/guides/sidebar/)和[内置 Pagefind](https://starlight.astro.build/guides/site-search/)，只定制首页、色彩和状态提示。搜索索引随静态站发布，无需外部服务。代价是需要在构建时补齐标题元数据并转换路径。

备选 [VitePress](https://vitepress.dev/reference/default-theme-search) 的默认主题也有浏览器端 MiniSearch。两者都需处理原有 README 链接。优先试 Starlight，主要看重可按页排除草稿和现成阅读导航。中文短词及中英混排命中率以生产构建实测为准。

## 构建与发布

1. 独立构建，站点根为组织域名，base 为 `/docs`。按[文档树](../README.md#directory-map)列出公开内容目录，仅处理已跟踪的 Markdown 和获准配图。排除 AGENTS、自动化文件、站点工程及本地产物。禁用正文脚本、事件属性和可执行组件，保留安全的锚点和表格。遵守[同源公开展示约束](../requirements/technical/README.md#官网公开发布与轮播)。
2. 生成临时内容副本，从首个一级标题提取标题并避免重复显示。根 README 映射到 `/docs/reference/`，首页单独生成。其他 README 映射到目录首页，普通文档按文件名生成目录式 URL。路径冲突或缺失目标时构建失败。
3. 先建源文件到网址的映射，再按原文件位置解析链接和图片。保留查询串、中文片段和手写锚点，兼容 GitHub 标题编号。比如 [功能需求](../requirements/functional/README.md#官网双入口) 进入 `/docs/requirements/functional/#官网双入口`。指向工作流等未展示文件的链接回到 GitHub 源文件。代码示例不改写。
4. 保留[原 CI](../.github/workflows/README.md)的只读离线检查。另设 Pages 工作流，拉取请求仅构建和检查，main 推送或从 main 手动触发才可部署。锁定依赖，仅上传静态产物，部署任务单独授予 Pages 与 OIDC 权限。首次发布前确认 docs 仓 Pages 来源为 GitHub Actions，检查公开文件清单。失败时保留上次站点，回退时重新部署已验证版本。

## 验收与待确认项

- 原仓链接检查通过。对生产产物逐页检查站内链接、锚点、图片、搜索索引及资源前缀。直接刷新深层地址仍能阅读，根站、游戏和议事厅互不覆盖。
- 在桌面和 390 像素宽手机上检查明暗模式、键盘搜索、目录、表格和复制链接。搜索「土地」「世界议事厅」「Vara」「OPS-0003」能打开对应正文，草稿和实验未混入结果。
- 待确认框架、公开目录、搜索范围和官网入口。确认后再更新正式需求、技术方案及看板，列明实际工程目录申请授权。上线与本地预览分别验收。

## 官网页头图标

2026-12-22 · 已采纳，见[功能](../requirements/functional/README.md#官网页头图标)与[实现](../development/devops/README.md#ops-0014)。沿用[已发布的文档入口](../verification/docs/README.md#doc-0004)，在语言选择左侧依次放置 [GitHub 组织](https://github.com/BuildAIWorld)和[文档站](https://buildaiworld.github.io/docs/)。品牌、语言选择、游戏和议事厅双卡保持原有功能。只改组织官网。

- 桌面端显示 GitHub 标志和 GitHub 字样、文档图标和本地化文字。手机仅显示两个约 20 像素的图标，保留可访问名称、键盘焦点和至少 44 × 44 像素的点击区域。在宽度不足 768 像素或触屏横屏高度不超过 500 像素时隐藏文字。
- website/src/ 内使用本地 SVG 和响应式样式。沿用同页跳转，不附加参数。website/test/ 验证五语、320 和 390 像素窄屏、手机横屏、断点两侧及桌面布局。检查图标与文字、跳转地址、语言切换和无横向溢出。无需新目录。
