# 官网入口与分享讨论

[返回历史评审清单](open-questions.md) · 对照[官网功能](../requirements/functional/sites.md)，探索动画仍是构想。

## 静态官网与入口

后续再规划独立官网。方向为 GitHub Pages 静态首页，介绍世界和开源仓库，提供「进入游戏」与「进入世界议事厅」两个平级链接。两者可独立访问，不经官网转发钱包凭据。公众查看治理不要求担任委员。官网名称、正式域名、导航和界面未定，本轮不设官网工程。

[公开管理平台](../requirements/functional/governance/project-console.md)已选定目录 council，暂定名「世界议事厅」。名称应让访客理解可旁观和监督，避免让玩家误以为运营方能随意改动世界。

### 官网首屏新构想（部分采纳）

[官网独立初始化](../development/devops/website.md#ops-0003-官网独立初始化)已获授权，包括公开建仓与首版推送。[静态双入口](../requirements/functional/sites.md#官网双入口)已采纳。以下为原稿，[玩法黑板与公开发布](../development/devops/website.md#ops-0004-官网公开发布与玩法黑板)另获确认，[临时入口](../development/devops/website.md#ops-0007-pages-临时入口与域名迁移)已接通，动态场景已确认本地实施，正式域名待确认。

沿用上面的双入口关系。拟使用 GitHub Pages 组织站 `https://buildaiworld.github.io/`，只做一屏。透明页头左侧沿用游戏原版地块图标与 My AI World 字标，右侧沿用游戏的语言下拉，支持跟随浏览器、简体中文、繁體中文、日本語、English 和 한국어。两张卡片分别打开游戏世界地图和 [Council 首页](../requirements/functional/governance/project-console.md#一个平台两个公开入口)。公众议事厅与项目议事厅留在 Council 内选择。两个站点继续允许直达，官网不接钱包。

背景拟用与游戏一致的 Babylon.js 和获准公开的游戏素材，在浏览器里模拟探索、人物漫游、人物互动和建房。建议用同一处河谷串起镜头。高处看迷雾沿地块边缘散开，镜头跟随探路者过桥，在工地与另一位居民碰面、递交木料。木屋从立柱到封顶，傍晚窗灯亮起，镜头升高时能在地图上认出刚落成的小屋。用本地演示数据驱动画面，避免将编排动作当成线上玩家活动或已上线玩法。页头与双卡先可用，弱网、无 WebGL 或减少动态时仍可进入两站。

### 官网实时河谷演示（已采纳）

用户确认分镜、独立暂停、素材复用与本地实施。[功能](../requirements/functional/sites.md#官网实时河谷演示) · [技术](../requirements/technical/sites.md#官网场景加载) · [工程](../development/devops/website.md#ops-0008-官网河谷)。初稿授权限本地，后续随[长版演示](../verification/devops/website.md#ops-0011)发布。

### 官网星空与星球开场（已采纳）

星空、星球推进和下方界面淡入已确认本地实施。按最新意见移除道路探索雾团和沿途揭地。见[分镜](../requirements/functional/sites.md#官网实时河谷演示)、[加载](../requirements/technical/sites.md#官网场景加载)与[实现](../development/devops/website.md#ops-0010-官网星球开场)。

### 探索动画构想（仅记录）

独立设计候选。星球视角先看到一块中心方块，周边是透明、发光的数字方块，随后由中心向外快速铺开，一下显露整个星球，再拉近到地表。待考虑方块与球面的衔接、数字含义、展开速度，以及是否单独用于探索教学。与实际地块解锁规则无关。本轮不制作 Demo，不接入开场，也不在居民前方放探索云雾。

### 官网河谷的一天（已采纳）

用户确认两分钟河谷分镜，允许官网独立建模，优先还原六格参考图中的人物、住宅、交易与雨夜。[功能](../requirements/functional/sites.md#官网实时河谷演示) · [加载](../requirements/technical/sites.md#官网场景加载) · [实施与验收](../development/devops/website.md#ops-0011-河谷的一天)。后续已获提交与推送授权，见[发布验证](../verification/devops/website.md#ops-0011)。

### 官网分享封面与五语搜索

2026-12-22 已采纳，授权本地实施。[功能](../requirements/functional/sites.md#官网分享与介绍) · [技术](../requirements/technical/sites.md#官网搜索与分享) · [实现](../development/devops/website.md#ops-0016)。后续已获[上线授权并发布](../verification/devops/website.md#ops-0016)，微信 SDK 和站长平台留待另议。改造前以 Twitterbot 和 MicroMessenger 标识请求官网根页均返回 200。原始 HTML 仅有品牌标题和启动壳，未提供分享图、描述、规范网址或项目正文，robots.txt 和 sitemap.xml 均返回 404。缺少 robots.txt 不代表禁止抓取。保留[官网双入口](../requirements/functional/sites.md#官网双入口)与[加载边界](../requirements/technical/sites.md#官网场景加载)。

**分享。** 复用官网公开河谷、木桥、居民和品牌字标设计 1200×630 JPEG 横幅。桥上人物和品牌靠近中央，兼顾宽幅与中心方裁，小图仍能识别，去掉界面控件。目标不超过 300 KB，仅由分享端按需获取。静态输出 [Open Graph](https://ogp.me/) 和 X 大图卡 summary_large_image，写入本地化标题、简介、图片说明、绝对 HTTPS 图址、尺寸和页面地址。图片更新时更换文件指纹。标题单独可读，不依赖平台展示摘要。

- 中文候选标题「My AI World｜人类定规则，AI 造世界，区块链记账」。简介「如果一片大陆还没有国家，你会先建什么？看居民过桥、建房、交易，预览世界地图，走进世界议事厅。」
- 英文候选标题「My AI World — An AI World-Building Game」。简介「What would you build on a continent with no borders? Watch a village take shape, preview the map and visit the World Council.」繁中、日、韩按同一含义本地化。区分愿景、场景演示、地图预览与已开放入口，不承诺收益或主网上线。
- 微信直接粘贴网址可能仅显示文本。另备适合手动转发的方形配图与短文案。微信内菜单定制分享另需具备权限的公众号、JS 接口安全域名和服务端签名，留待单独确认。此轮不接 SDK、不放密钥、不代发帖。旧帖缓存、客户端排版、收录和流量不作保证。

**搜索。** 官网 / 默认英文元数据，仍按浏览器和已存偏好显示界面。另在构建根输出 /zh-Hans.html、/zh-Hant.html、/ja.html、/ko.html，直达时以网址语言优先，不覆盖已存偏好。手选语言同步当前网址且不重启场景，自动模式回到 /。各版自指 canonical，按 [Google 多语言指南](https://developers.google.com/search/docs/specialty/international/localized-versions) 互链 hreflang，x-default 指向 /。各版有独立标题、描述、语言、WebSite 和 WebPage 结构化数据。生成仅列官网规范页的 sitemap.xml 和允许抓取的根 robots.txt，保留其他子站抓取。无跟踪脚本。

**读者可见内容。** 原版页头品牌作为「关于 My AI World」展开入口，键盘可操作、可关闭，不额外占用手机首屏。向用户和爬虫提供同一份静态 HTML 正文，包括一级标题、玩法愿景、当前能体验什么、如何参与开源，以及地图预览、议事厅、文档与 GitHub 的真实链接。无脚本也可读可导航，入口按实际构建配置显示。保留星空、黑板、场景和双卡布局。

**范围与验收。** website/ 的 index.html、Vite 构建、README、已有 src/ 和 test/ 负责元数据、封面、介绍、语言和验证。静态产物直接输出至现有 dist/，不新建项目目录，不改其他站点或部署配置。确认后同步现有 docs 需求、运维方案、看板、变更及验证。测试五语原始 HTML、无脚本阅读、链接和图片响应、裁切、站点地图、结构化数据、语言切换、移动端布局与首屏无封面请求。发布另行授权，发布后复查公网抓取。搜索站长平台验证与提交需站点权限，后续再按曝光、点击和搜索词评估。

### 官网紧凑黑板与双入口

已采纳。用户确认手机入口并排，见[实施方案](../development/devops/website.md#ops-0015)。调整[官网玩法黑板](../requirements/functional/sites.md#官网玩法黑板)和手机入口。用户截图对应约 392×650 的可用网页视口。现有英文黑板和两张纵排卡合计约 364 像素，挤占了河谷画面。

- 手机竖屏把两张等宽入口改为一排，缩小原图标、切角和字级，去掉重复的尾箭头。保留青绿和琥珀色区分、地图预览标识、完整无障碍名称、未配置提示和目标地址。窄屏可用五语短名称，例如 My AI World 与 World Council。横屏也收紧间距，桌面入口不改。
- 黑板保留木框与粉笔质感，收薄边框，去掉右侧控制栏。木框左右边缘各设一个金色翻页箭头，触控热区至少 44×44。正文使用对称留白，按完整句子排版、垂直居中，逐字出现时不挪动已显示文字。以本语言六句中的最长排版预留高度，无裁字和按钮跳动。
- 所有屏幕的黑板只保留上一条、下一条。移除黑板暂停与点正文补全。每条从头逐字播放，写完停约 5 秒自动进入下一条。手动切换立即从目标句开头播放，首尾循环。换语言保留主题，页面隐藏停计时，减少动态时直接显示整句、手动翻页。保留右上角独立的 3D 场景暂停。
- 沿用 website/src/ 的黑板、五语文案与样式，website/test/ 验证五语、连点、键盘、自动翻页、减少动态和布局。按 392×650 英文公开预览配置，黑板和双入口合计目标约 180 像素，核对 320×568、375×667、390×844、手机横屏及桌面，不遮挡页头和 3D 焦点。同步官网 README 和现有 docs 文档。无需新增目录，不改变游戏、议事厅或发布配置。

### 官网加载过场与缩放（已采纳）

用户确认按草案实施。[现行功能](../requirements/functional/sites.md#官网实时河谷演示) · [技术约束](../requirements/technical/sites.md#官网场景加载) · [实施](../development/devops/website.md#ops-0012-官网加载与缩放)。

沿用[星球开场](../requirements/functional/sites.md#官网实时河谷演示)，参考[议事厅加载与缩放](../requirements/functional/governance/project-console.md)和游戏首页。只改官网及对应文档，不新增目录，不改游戏或议事厅。

- 首个 HTML 在原星空中央显示游戏图标、金色转动光芒。主脚本迟迟未到时约 8 秒提供重新加载。页头就绪即可切语言，五语提示区分加载世界与准备场景，不编造百分比。星球首帧就绪后动效退场、黑板和双卡同步淡入，快速加载不额外等待。
- 等候时提供可点击或按 Escape 触发的跳过，直接开放入口。页头就绪 3 秒超时也先开放入口。主动跳过或超时后迟到的场景直接从河谷开始，不重遮入口。减少动态、无 WebGL 及加载失败保留原静态降级。
- 仅官网限制网页可拦截的双指、双击、触控板、组合滚轮和 Ctrl 或 Command 加减及重置缩放。保留单指纵向滚动、正常键盘操作和系统辅助功能。浏览器菜单与系统强制缩放由设备决定。
- 按[连续运镜](../development/devops/website.md#ops-0010-官网星球开场)修复手机俯视时画面跳水。测试手机横竖屏多次刷新、地标连续性、桌面回归、五语、弱网、跳过、重试、缩放和降级。仅在 website/index.html、src/、test/、README 与现有 docs 文档中实施。后续已获授权并[发布](../verification/devops/website.md#ops-0012)。

### 两个入口的地址（讨论稿）

**分阶段处理。** 用户选择购域名前先沿用 GitHub Pages 仓库路径。拆分后游戏实仓为 web，临时路径按仓名使用 `/web/`，议事厅使用 `/council/`。见[临时入口和域名迁移](../development/devops/website.md#ops-0007-pages-临时入口与域名迁移)。下文作为购域名后选项保留，具体主机名尚未决定。

候选方案是保留组织站，游戏和议事厅分别使用同一注册域名下的 play 与 council 子域。没有自有域名时也可先用各自的托管主机名。官网两张卡直接打开目标首页，站内再用路径或哈希导航。同一主机的 /game 和 /council 路径不足以满足[站点来源隔离](../development/assets/resource-lifecycle.md#浏览器与静态部署)。游戏在自己的主机下转发 /api 和 /ws，认证 Cookie 限当前主机。实际域名、托管和上线时间待确认。只记录讨论，不改[发布变量](../development/devops/website.md#ops-0004-官网公开发布与玩法黑板)。
