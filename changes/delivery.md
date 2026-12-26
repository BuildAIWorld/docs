# 网站、客户端与素材变更

[返回需求与技术变更记录](README.md) · M002、官网、议事厅和游戏交互。

## CO-0001 项目厅导航

2026-12-22，待验收。[需求](../requirements/functional/governance/project-console.md#项目厅导航)将项目厅直接换厅改为经首页选择，移除重复标题和正文标签栏以增加阅读空间。公众厅不变。[工程](../development/council/project-council.md#顶部导航)将四个栏目扩为六个并移入页头，保留旧编号，新增可分享的核对项。无需数据迁移，未开放链上操作。[本地验证](../verification/council/preview.md#项目厅顶部导航)。

## OPS-0007 临时公开预览

2026-12-22 · 需求及工程 · 待验收。为在购域名前体验两站，官网原先不可用的双卡改为[公开预览](../requirements/functional/sites.md#购域名前的公开预览)，议事厅增加返回官网和预览地图的路径。按仓名发布 /web/ 和 /council/，前者单独构建内置地图，后者保留哈希路由。[同源限制](../requirements/technical/sites.md#pages-临时来源)不允许认证和签名。普通游戏构建与数据不变。正式运行前按[域名迁移方案](../development/devops/website.md#ops-0007-pages-临时入口与域名迁移)重新配置并复测。[联合验证](../verification/integration/repositories.md#ops-0007)

## OPS-0005 组织主仓更名

2026-12-21 · 工程变更。为统一项目名称和开发入口，BuildAIWorld/workspace 改为 [BuildAIWorld/my-ai-world](https://github.com/BuildAIWorld/my-ai-world)。已有检出更新目录名和 origin 即可，保留 Git 历史与五仓版本。个人仓同名且仍是游戏启动入口，不能混用远端。主仓已同步，未迁移游戏源码或结束个人仓维护。[方案](../development/devops/workspace.md#ops-0005-组织主仓更名) · [验证](../verification/devops/builds.md#ops-0005)

## OPS-0004 官网公开发布与玩法黑板

2026-12-21 · 需求与技术 · 待验收。接续[独立初始化](#ops-0003-官网独立初始化)，用户改为保持官网上线，并在双卡上方加入[五语玩法黑板](../requirements/functional/sites.md#官网玩法黑板)。使用[本地预写文案与静态构建](../requirements/technical/sites.md#官网公开发布与轮播)，由 main 检查后发布 dist，避免直接提供 TSX。无数据迁移，游戏与 Council 正式目标仍未配置。[证据](../verification/devops/website.md#ops-0004)

## OPS-0003 官网独立初始化

2026-12-21 · 需求与工程 · 待验收。[官网双入口](../requirements/functional/sites.md#官网双入口)从草稿进入静态首版，访客可在游戏与 Council 间选择。两厅选择仍在 Council 内。为独立维护入口，新增[公开仓库](../architecture/repositories.md#官网独立仓)和单独构建，正式链接须配置，无游戏数据迁移。自动部署已撤下。[验证](../verification/devops/website.md#ops-0003)

## M002 官方素材校验与收尾

2026-12-21 · AST-0011、FE-0013、WN-0011。本地工程实现与验证，待验收。

此前按用途直接打包，需启动场景检查结果。为落实[已有独立预览与批量更新需求](../requirements/functional/community-assets.md#m002-最终验收目标)，增加从成品重建静态样稿、按批次摘要确认本地字节和写入前统一预检。继续用原 API、修订与单清单切换规则。原打包命令和客户端无需迁移。未增加线上授权、清单协议或业务输入。[实现依据](../development/assets/M002.md#m002-第十一至十二轮) · [逐项验证](../verification/assets/resource-packs.md#m002-逐项核对)

## M002 第十轮水域与冰雪覆盖

2026-12-21 · AST-0010、WN-0010、FE-0012，本机联验通过，待验收。

- 需求变更　此前水面随 Web 构建发布。为支持同一地块在五个视图同步换水色、水纹、结冰和消融，新增[水域外观与冰雪](../requirements/functional/community-assets.md#m002-水域与冰雪覆盖)。只覆盖已揭晓水格，冻结不改变玩法。
- 技术变更　新增[独立水域清单](../requirements/technical/resource-packs.md#m002-水域与冰雪覆盖)和 water/1。公开快照可指定 waterStyle、waterIce、iceSnow。不推算水体类型或天气。原有清单无需迁移，旧客户端沿用内置水面。[设计](../development/assets/M002.md#m002-第十轮) · [验证](../verification/integration/resources.md#m002-第十轮)

## Council 渐进加载与缩放

2026-12-21 · CO-0001、CO-0006。[本地验证](../verification/council/preview.md#渐进加载与缩放)完成，待验收。

**需求。** 为减少慢网等待时的空白，按[首页与世界动态](../requirements/functional/governance/project-console.md#首页与世界动态)先显示星空、品牌和加载反馈，开放页头操作。原本需等待开场的访客可以直接跳过，三维启动超时也可进入两厅。限制页面缩放仅在首页生效，阅读页恢复浏览器默认。

**技术。** [渐进加载方案](../development/council/home.md#渐进加载与缩放)将初始视觉放在 HTML，应用样式随主入口安装，三维代码和着色器单独准备。常规开场取消与三维包并行的后备图下载，保留减少动态和失败分支。静态子路径、授权与数据不变，无需迁移。未发布。

## M002 第九轮山体与坡面积雪

2026-12-21 · AST-0009、WN-0009、FE-0011，本机联验通过，待验收。

- 需求变更　原山地外观随 Web 发布。为支持同一山地跨视图换型、季节配色和局部融雪，新增[山体和独立坡雪](../requirements/functional/community-assets.md#m002-山体与坡面积雪)。仅适用已揭晓且未整地的高程 3、4 地块。漫游保留平面与原采集位置。
- 技术变更　[独立山体清单](../requirements/technical/resource-packs.md#m002-山体与坡面积雪)使用 mountain/1。新增可选 slopeSnow，外观、版本和环境分开处理。旧客户端仍用内置，无需重新打包平原与矿石。未接气候服务或变更链上数据。[设计](../development/assets/M002.md#m002-第九轮) · [验证](../verification/integration/resources.md#m002-第九轮)

## Council 游戏按钮外观

2026-12-21 · CO-0001，延续[开场与游戏入口](#council-开场与游戏入口)。[本地验证通过](../verification/council/preview.md#游戏按钮外观)，待验收。

**需求。** 为区分游戏与治理，将[首页](../requirements/functional/governance/project-console.md#首页与世界动态)的扁平手柄按钮改为绿色切角按钮，复用原版游戏地块，增加厚边、悬停与按压反馈。其他控件保持原样。

**技术。** 按[按钮方案](../development/council/home.md#游戏按钮外观)在独立仓分发原版 SVG，CSS 分层绘制按钮，保留减少动态和无地址降级。文案、路由、游戏地址和权限不变，无需迁移。

## Council 开场与游戏入口

2026-12-21 · CO-0001、AST-0006，延续[双厅入口牌与地貌](#council-双厅入口牌与地貌)。[本地验证](../verification/council/preview.md#开场与游戏入口)完成，待验收。

**需求。** 为强调议事厅身份并方便玩家进入游戏，[首页](../requirements/functional/governance/project-console.md#首页与世界动态)将 Council 字形放大 25%，新增明确标示游戏的五语入口。首页从近景直出改为先推镜再展示文案和双牌。原水平拖动扩为全方向旋转，球外滚动改为相机回弹，避免露出页面底色。

**技术。** [开场与操控](../development/council/home.md#开场与操控)以三维相机推进、四元数累计旋转和阻尼回弹实现。滚动接管仅限可完整容纳的首页。回访、减少动态和降级跳过运镜。按[游戏链接边界](../requirements/technical/project-console.md#首页游戏链接)配置 VITE_GAME_URL，正式站缺失地址时显示不可用。无需数据迁移，不新增钱包授权或游戏运行依赖。

## M002 第八轮地表与矿石

2026-12-21 · AST-0008、WN-0008、FE-0010，本机联验通过，待验收。

- 需求变更　原平原地表和矿石外观随 Web 更新，二维只画木材。为支持同一地块跨视图换季与更换品种，新增[三类地表、干湿与积雪、岩体与晶体](../requirements/functional/community-assets.md#m002-地表与矿石外观)。地图在详细层显示已公开的剩余矿石。保留采集与整地规则。
- 技术变更　[独立清单](../requirements/technical/resource-packs.md#m002-地表与矿石外观)共用 catalog/2，分件校验角色。公开环境按原坐标扩展，跨视图一起切换或撤销。旧客户端不读取该清单，未配置保留内置。更新需递增本组修订，不迁移账户、链或钱包数据。[设计](../development/assets/M002.md#m002-第八轮) · [验证](../verification/integration/resources.md#m002-第八轮)

## Council 双厅入口牌与地貌

2026-12-21 · CO-0001、AST-0006，延续[沉浸式首页](#council-沉浸式首页)。本地验证通过，[待用户验收](../verification/council/preview.md#双厅入口牌与地貌)。

**需求。** 为延续游戏品牌并区分两个入口，[首页](../requirements/functional/governance/project-console.md#首页与世界动态)采用暖金色原地块与 My AI World Council，主标题改为 Our World Council 并同步五语。界面去除立体高光，原有两个按钮换为羽笔和圣殿插画牌，支持悬停、键盘及触控。小屏优先并排，空间不足才显示扁平按钮。星球从大面积橙红调整为蓝海、草地、林带、局部岩区和雪峰。

**技术。** [渲染与布局](../development/council/home.md#沉浸式布局)按湿度、高度、坡度和季节变化表现地貌，细化实时人物及建筑。新增两个本地 SVG 插画副本，导出四份后备图并用 picture 按视口选择。原路由、语言偏好、钱包权限和链上数据范围保持不变，无需迁移。

## Council 沉浸式首页

2026-12-21 · CO-0001、AST-0006。为区分管理台和游戏，按[首页要求](../requirements/functional/governance/project-console.md#首页与世界动态)将游戏品牌和独立导航栏换成金橙色太阳徽标、Council 字标与透明页头。首页保留两厅入口，厅内提供互相切换。钱包图标仅说明可用状态。页面路径、钱包权限与数据来源不变。

[技术方案](../development/council/home.md#沉浸式布局)将固定比例画布改为按视口排布，按投影判断拖动范围，更新四种后备图。移除两条装饰环，细化人物与柱廊，采用原创异星地形着色。无需迁移数据。[本地验证](../verification/council/preview.md#沉浸式首页)后待验收。

## Council 三维首页

2026-12-21 · CO-0001、AST-0006，待验收。[联验](../verification/integration/resources.md#议事厅场景)。

- 需求由静态双入口改为可暂停、能响应指针和拖动的[三维世界](../requirements/functional/governance/project-console.md#首页与世界动态)，与游戏风格一致。项目与公众说明移入各厅，保留路径、语言和权限。后续世界指标须有同一最终块的[合约证据](../requirements/technical/project-console.md#首页事实来源)，本次未读取。
- 技术从静态插画改为[按需加载 Three.js](../development/council/home.md#首页动画组件)，以独立关节、浮岛和着色器表现空间和天气。无 WebGL 2 时使用同场景截图，无数据迁移。

## M002 第七轮树木季节

2026-12-21 · AST-0007、FE-0009、WN-0007。为验证同地块跨季识别与独立挂雪，按[已确认范围](../notes/assets.md#m002-树木季节与林冠积雪)推进。

- **需求**　静态品种增加[四季与林冠覆盖](../requirements/functional/community-assets.md#m002-树木季节与林冠积雪)，相邻地块可不同。保持原命中与库存，正式气候输入另排。
- **技术**　用[第二版树形](../requirements/technical/resource-packs.md#m002-树木季节与林冠积雪)声明有限颜色、落叶与雪色。独立清单保留旧版兼容。采用后禁止退回旧目录。升级时保留品种 ID，无链或玩家数据迁移。[本地联验通过](../verification/integration/resources.md#m002-第七轮)，待验收。

## M002 第六轮更新可靠性

2026-12-21 · FE-0008 技术修复。针对逐视图应用失败、串行下载超时及复查前淘汰旧组，改为[同步准备与撤销、组内有限并行和复查后替换缓存](../development/assets/M002.md#m002-第六轮)。沿用既有外观规则、版本下限及接口，旧缓存无需迁移。[本地联验通过](../verification/integration/resources.md#m002-第六轮)，待验收。

## Council 五语切换

2026-12-21 · CO-0001。为对齐游戏，[双厅界面](../requirements/functional/governance/project-console.md#界面语言)从简体中文扩展到五语和浏览器自动模式。[技术方案](../development/council/home.md#语言解析)用原生下拉框和同源偏好，首次访问可能随浏览器显示其他语言。原链接、栏目编号和权限保持不变，无需迁移。[自检通过](../verification/council/preview.md#五语切换)，待验收。

## Council 双厅静态预览

2026-12-21 · CO-0001、CO-0006 技术变更。独立仓从项目说明扩展为 [React 与 Vite 静态应用](../development/council/home.md#独立前端初始化)，便于在无游戏服务和钱包时验证两个入口。独立安装并使用片段路由，无数据迁移或授权变更。[本地自检通过](../verification/council/preview.md#双厅静态预览)，待验收，未发布。

## M002 DApp 资源独立更新

- **M002 第五轮 · 需求**　从仅换色扩展到[树形与品种](../requirements/functional/community-assets.md#m002-树木造型与品种)，保持跨视图身份与原采集命中。
- **M002 第五轮 · 技术**　新增[受限树形轮廓](../requirements/technical/resource-packs.md#m002-树木造型与品种)，旧版配色独立兼容。已采用新清单后使用更高修订回退外观，删除新目录不能恢复旧版。[运行方案](../development/assets/M002.md#m002-第五轮) · [本地联验待验收](../verification/integration/resources.md#m002-第五轮)。

- **M002 第四轮 · 需求**　首页小屋之外，开放[库存树木跨视图更新配色](../requirements/functional/community-assets.md#m002-树木配色)，避免逐个场景改色。保留原造型、采集与可见性。
- **M002 第四轮 · 技术**　新增[独立树木清单](../requirements/technical/resource-packs.md#m002-树木配色)与严格颜色格式，隔离版本与缓存。小屋双入口保持兼容。未配置继续内置，旧客户端无需迁移。见[方案](../development/assets/M002.md#m002-第四轮)与[本地联验，待验收](../verification/integration/resources.md#m002-第四轮)。

- **M002 第三轮 · 实现**　为减少首页下载，改为[分场景加载与构建预压缩](../development/assets/M002.md#m002-第三轮)，节点协商 gzip 和原件。多件公共缓存从同步 JSON 迁移至 IndexedDB，版本下限与目录协议不变，保留旧缓存兼容。[本地联验待验收](../verification/integration/resources.md#m002-第三轮)。

- **M002 第二轮 · 实现**　为同场景提供多种外观，新增 [catalog/2](../development/assets/M002.md#m002-第二轮)，旧版单件入口继续可用。已接受新版的客户端不再自动退回旧清单。仅限本地首页小屋，[联验待验收](../verification/integration/resources.md#m002-第二轮)。

- **M002 第二轮 · 需求**　从首页单件演示扩展到[仅维护官方素材数据即可持续升级](../requirements/functional/community-assets.md#m002-最终验收目标)。跨视图身份、多精度与季节覆盖纳入最终验收，不在本轮重制美术。
- **M002 第二轮 · 技术**　为减少每次新增兼容品种对程序的依赖，确立[多资源共用加载与组合边界](../requirements/technical/resource-packs.md#m002-跨视图资源)。保留首轮入口，分轮记录[验收证据](../verification/assets/resource-packs.md#m002-最终验收)。

- **2026-12-21 · 本地实现**　为让公开外观独立更新，首页小屋从整块大陆网格拆出，支持同源可选清单与受限预览数据。未配置沿用内置。旧客户端无需迁移，节点运行时需保留工作区校验器。未改变权属或链上协议。[本地联验待验收](../verification/integration/resources.md#m002)。

- **2026-12-21 · 工程顺序**　为尽早验证游戏内效果，暂缓独立 assets 仓与公开分发，先在现有工作区推进[三端联调](../planning/milestones/M002-dapp-resources.md)。A5 的本地官方资源更新先于 A4，沿用已确认的安全边界。
- **影响**　不修改链与合约、共享算法包或议事厅。首轮验证以同一份 Web 构建加载两版外观为准，进展见[看板](../planning/README.md)。

## AST-0001 资源包安全与升级

- **2026-12-21 · 需求**　延续[声明式创作](#ast-0001-声明式资源包)，明确[免升级内容及例外](../requirements/functional/community-assets.md#哪些内容能独立更新)。增加有限的外观状态映射、声音与特效表达，区分作者工具、素材投稿和正式程序贡献。
- **技术**　从禁止脚本细化为[六项边界](../development/assets/README.md#按任务阅读)。覆盖格式子集、可信界面、审核与 AI 权限隔离、设备预算、缓存切换及停用恢复。转换在签署前完成。旧证件和资产保留原引用，危险内容可停止展示。现有程序、链上数据及仓库结构未改动。
- **验收**　[设计文档已确认](../planning/boards/assets/README.md#ast-0001)，[产品验收用例](../verification/assets/resource-packs.md)待实施。[设备限额、正式授权和恢复门槛](../notes/assets.md#资源包首版待评审)待定。

## AST-0001 声明式资源包

- **2026-12-21 · 需求**　从组织投稿禁止脚本扩展到[统一的创作接口](../requirements/functional/community-assets.md#创作者可以做什么)。官方提供建模能力，第三方用数据组合构件，让兼容外观可以独立更新。
- **技术**　[纯数据边界](../requirements/technical/resource-packs.md)覆盖官方动态包、社区投稿与预览。原有程序化样例保留在受信构建中。[接口方案](../development/assets/resource-packs.md)区分程序、构件版本和作品修订，迁移时保留旧编号与历史证件。
- **状态**　[设计待评审](../planning/boards/assets/README.md#ast-0001)。仅更新文档，[拆仓、导入、治理与动态更新](../verification/assets/assets.md#资源包验收)尚未验收。

## OPS-0008 官网场景

2026-12-22 · 已确认本地实施。[静态背景改为连续河谷演示](../requirements/functional/sites.md#官网实时河谷演示)，展示探索和协作。[按需加载与静态回退](../requirements/technical/sites.md#官网场景加载)保持入口独立，无数据迁移或发布变更。[方案](../development/devops/website.md#ops-0008-官网河谷)

## OPS-0010 星空与星球开场

2026-12-22 · 用户确认本地实施。为减少首屏传输及近景突变，[河谷演示](#ops-0008-官网场景)改为[星空开场](../requirements/functional/sites.md#官网实时河谷演示)，双卡与黑板从立即显示改为随星球淡入，取消地表探索雾团。[加载](../requirements/technical/sites.md#官网场景加载)改用内联星空、3 秒等待上限与连续球面投影。无数据迁移、导航或发布变更。[探索动画](../notes/gateway.md#探索动画构想仅记录)留待讨论。

## OPS-0011 河谷的一天

2026-12-22 · [已发布，待验收](../verification/devops/website.md#ops-0011)。为呈现建造、价值差异、交易和昼夜变化，[单屋短片](#ops-0010-星空与星球开场)扩展为[三栋住宅和模拟交易](../requirements/functional/sites.md#官网实时河谷演示)。用户允许官网独立制作精细模型，改用[分批加载和独立编排](../development/devops/website.md#ops-0011-河谷的一天)，无游戏数据迁移或实际交易。

## CO-0001 至 CO-0005 六轮 DEV

2026-12-22，[本机自检通过，待验收](../verification/council/contracts.md#六轮-dev-联调)。[需求](../requirements/functional/governance/project-console.md#六轮-dev-联调)从静态说明扩展到真实公开查询和受权履职。[技术](../development/council/project-council.md#六轮-dev-实施)增加仅本机可用的 SDK 与独立部署清单，兼容原栏目链接，不迁移既有游戏数据，不在临时公开站签名。

## OPS-0012 官网过场

2026-12-22 · [已发布，待验收](../verification/devops/website.md#ops-0012)。[功能](../requirements/functional/sites.md#官网实时河谷演示)从星空静候改为品牌过场、五语阶段提示、跳过和重试，首页限制页面缩放，与游戏和议事厅统一。[技术](../requirements/technical/sites.md#官网场景加载)改为跳过或超时后直接从河谷开始，保留三秒上限和降级。同步修复手机过顶翻转。无数据迁移，不影响两个目的站。[方案](../development/devops/website.md#ops-0012-官网加载与缩放)

## 早期静态游戏

2026-12-22 · 合约边界调整。为使聊天迭代独立于居民账本，将 Say、历史与冷却从 Genesis 的可选服务迁至[独立 Message](../development/blockchain/integrations.md#bc-0503)，增加在场核验、区块时间和部署绑定。旧合并版继续留在原世界，独立版新建部署，不迁移旧留言。

2026-12-22 · [独立 DEV 验证通过](../verification/integration/world.md#静态游戏直连)，公网待联验。功能从只显示本人及依赖登录扩展到[居民共处、动作和公开互动](../requirements/functional/client.md#静态游戏与居民互动)。为降低初期运维依赖，[独立游戏入口直连链](../requirements/technical/client.md#游戏直连)，以最终块同步，扩展能力按新代码绑定。旧站点、旧部署和已存会话无需迁移。

## 在线文档站

2026-12-22 · 已确认。[功能](../requirements/functional/sites.md#在线文档站)从仅浏览仓库扩展为官网五语入口及可检索阅读站，便于分享章节。[技术](../requirements/technical/sites.md#在线文档发布)在原离线检查外增加独立静态构建和 Pages 部署，无需迁移原文或更改根站路由。[进度](../planning/boards/docs/README.md#doc-0004)。

## 官网页头图标

2026-12-22 · 已确认。[官网页头](../requirements/functional/sites.md#官网页头图标)从单个文档文字链接改为 GitHub 组织与文档两个入口，手机隐藏文字以留出触控空间。文档地址、语言偏好和双卡不变，无需迁移。[工程方案](../development/devops/website.md#ops-0014)。

## OPS-0015 紧凑黑板与手机双入口

2026-12-22 · [已发布，待验收](../verification/devops/website.md#ops-0015)。[交互](../requirements/functional/sites.md#官网玩法黑板)从点正文补全和暂停改为左右翻页，写完等约 5 秒继续。手机入口由纵排改为并排，减少对场景的遮挡。[技术](../requirements/technical/sites.md#官网公开发布与轮播)保留整句空间和完整读屏名称，双向控件至少 44×44。无地址和数据迁移。[方案](../development/devops/website.md#ops-0015)

## OPS-0016 官网分享与五语搜索

2026-12-22 · [已发布，待验收](../verification/devops/website.md#ops-0016)。为使分享平台和搜索引擎可读，[功能](../requirements/functional/sites.md#官网分享与介绍)由单一加载页扩展为五语网址、可展开介绍和双比例配图。[技术](../requirements/technical/sites.md#官网搜索与分享)增加预渲染、规范链接、卡片、站点地图和抓取规则。根页及已有偏好兼容，无数据迁移。[方案](../development/devops/website.md#ops-0016)

## FE-0017 游戏首页

2026-12-22 · 已确认首屏优化。[需求](../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端)将等待引擎时的空背景改为星空、完整界面与日出弧光，避免控件跳位。[技术](../development/web/interface.md#fe-0017-游戏首页)以球面首帧触发单次入场，独立于链查询。无素材格式、链协议或数据迁移。

2026-12-22 · 已确认本地实施。[需求](../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端)从固定 Vara 说明改为 360° 视角联动、原始图标、当地时间和区块高度，减少文字遮挡。[技术](../development/web/interface.md#fe-0017-游戏首页)共用投影锚点和最终块样本，候选仅预览。保留平面入口，无链或数据迁移。[评审稿](../notes/world-home.md)。

## FE-0018 游戏共享控件

2026-12-22 · 已确认本地实施。[交互](../requirements/functional/web.md#游戏共享控件)将首页缩放和突变改为触点波纹、柔和退出，共用选项和表单反馈。[技术](../development/web/interface.md#fe-0018)用 Web 内部 UI 入口与原生控件替代页面重复样式。不新增发行包，不迁移数据，不改变原动作与权限。

## FE-0019

2026-12-22 · 已确认。[需求](../requirements/functional/web.md#fe-0019)从表单反馈扩展到钱包、弹层、移动操作与展示，减少重复行为。[技术](../requirements/technical/web.md#fe-0019)统一原生组件、焦点与身份隔离，沿用现有入口和交易接口，无数据迁移。

2026-12-22 · FE-0019 验收调整。当前可用浏览器仅能模拟移动视口，经确认本轮以浏览器模拟验收，真机操作转入后续回归，不影响交互要求。

2026-12-22 · FE-0019 钱包弹窗修订已确认。为恢复入口与面板的对应关系，桌面由居中改为钱包按钮下方右对齐，手机由底部展开。钱包独立控制退出时机，消除清空内容后残留白条。复用原生弹窗，无接口与数据迁移。[需求](../requirements/functional/web.md#fe-0019) · [方案](../development/web/interface.md#fe-0019)

2026-12-22 · FE-0019 已确认。大陆由整行导航改为浮动标志与状态操作，钱包入口隐藏身份，扩大地图可见范围。关闭键去圈，通用弹窗关闭时避免空壳，普通文字消除插入光标，保留输入和复制。无接口与数据迁移。[需求](../requirements/functional/web.md#fe-0019) · [方案](../development/web/interface.md#fe-0019)

2026-12-23 · FE-0019 视觉修订已确认。为减轻边线和浮动控件的割裂感，网络、钱包、居民档案及创世发源地改用深海柔光，右上两入口由分开改为共用底板。独立按钮、连接与弹层行为不变，无数据或接口迁移。[需求](../requirements/functional/web.md#fe-0019) · [方案](../development/web/interface.md#fe-0019)

2026-12-23 · FE-0019 离线画面已确认。为避免初次连接误报并让玩家看懂故障，原有统一错误框改为区分连接中、网络离线和数据不可用的状态画面。无业务、权限与数据迁移。[需求](../requirements/functional/web.md#fe-0019) · [方案](../development/web/interface.md#fe-0019)

2026-12-23 · FE-0019 加载及地块访问修订已确认。白色岛屿占位改为统一的 Vara 状态画面，返回操作移至标志右边，改善地块信息层级与对话可读性。保留坐标协议、路由、签名与恢复策略，无数据迁移。[需求](../requirements/functional/web.md#fe-0019) · [方案](../development/web/interface.md#fe-0019)

2026-12-23 · FE-0019 地块视角工具精简已确认。为减少遮挡，移除指南针与可通过 Tab 聚焦的邻地按钮，上移缩放和归位。保留场景点击邻地、键盘行走与手势，不涉及数据迁移。[需求](../requirements/functional/web.md#fe-0019) · [方案](../development/web/interface.md#fe-0019)

2026-12-23 · FE-0019 已确认[萤光凝聚与文字选取](../notes/web-ui.md#萤光凝聚与文字选取)。旧俯冲和白底提示改成原地显现与分行出生记录，减少遮挡。禁止选择游戏控件文字，保留正文和输入复制，避免拖动误选。不改坐标协议、合约和钱包。

2026-12-23 · FE-0016 / FE-0019 [连续漫游](../requirements/functional/web.md#连续漫游与渐进加载)已确认。为消除格边阻挡和重复等待，格内限制与逐格重建改为连续移动和按需更新。新增[渲染与状态隔离约束](../requirements/technical/web.md#连续漫游与渐进加载)，无协议或数据迁移。

2026-12-23 · FE-0016 / FE-0019 [居民标记与俯瞰操作](../requirements/functional/web.md#大陆居民标记与俯瞰操作)已确认。为区分本人和群体，单人数字圈改为人像，远景聚合。为恢复俯瞰行动，[镜头与移动分离](../development/web/interface.md#大陆居民标记与俯瞰操作)，不改变通勤或位置协议，无数据迁移。

2026-12-23 · FE-0016 / FE-0019 [俯瞰连续跟随](../notes/web-ui.md#俯瞰镜头连续跟随)已确认。为消除越界瞬移，[交互](../requirements/functional/web.md#大陆居民标记与俯瞰操作)从格内固定、越界回中改为全程等速随行。[实现](../development/web/interface.md#大陆居民标记与俯瞰操作)改用角色水平坐标，取消独立回中补间。主动查看邻地与链上位置不变，无数据迁移。

2026-12-23 · FE-0019 / AST-0002 [漫游面板与色系](../requirements/functional/web.md#漫游面板与色系)已确认。为减少画面遮挡，通勤与库存移出底栏，归属联动配色。[地界绘制](../development/assets/README.md#地块地界)新增可选开关，默认行为保留，Web 须同步构建资产包。无数据迁移。

## 系统素材精修

2026-12-26 · 已确认。[功能](../requirements/functional/community-assets.md#系统素材精修)从平面山地和静态水纹扩展到贴地漫游和动态水岸，使模型与环境协调。[技术](../requirements/technical/resource-packs.md#精修与采样)增加公共表面采样、分层绘制和运动参数。三端同步替换本地候选及锁，旧版成套保留，JSON 和链数据无需迁移。[方案与依赖](../development/assets/README.md#ast-0020) · [本地联验](../verification/integration/sdk.md#系统素材精修)，待用户验收。
