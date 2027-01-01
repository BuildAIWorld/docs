# 游戏素材验证

## AST-0027

### 解耦正式发布

2027-01-02 · [本轮授权](../../notes/assets.md#assets-131-发布与四端更新)下，将 18 个素材文件提交到 [4769a93](https://github.com/BuildAIWorld/assets/commit/4769a935da7be53e09b494ea5e50527e3d327be9)。本机 35 项及独立审包复验通过。[main 检查](https://github.com/BuildAIWorld/assets/actions/runs/53163744693)、[只读演练](https://github.com/BuildAIWorld/assets/actions/runs/53163774025)同提交通过，演练跳过 publish、verify。管理员按授权新建受保护标签 assets-sdk-v1.3.1，远端记录管理员创建例外，未调整规则。[标签检查](https://github.com/BuildAIWorld/assets/actions/runs/53163952316)、[正式发布与 verify](https://github.com/BuildAIWorld/assets/actions/runs/53163952231)通过。

[npm 1.3.1](https://www.npmjs.com/package/@myaiworld/assets/v/1.3.1) 的 latest、[来源证明](https://registry.npmjs.org/-/npm/v1/attestations/@myaiworld%2fassets@1.3.1)已可见。开始时注册表仍显示 1.3.0，短暂未命中 1.3.1。等待同步后刷新元数据，独立安装、严格类型、浏览器构建及 sdk-check.mjs verify 通过，未重发。空项目只安装 Assets 与 earcut 3.3.0，应用保留各自满足范围的锁。两次 Actions 归档和 npm 均与下列本机候选逐字节一致。见[四端引入](../integration/sdk.md#解耦正式包四端接入)。

### 解耦本机候选

2027-01-02 · [本机解耦候选](../../development/assets/README.md#ast-0027)通过。Node 24.18.0、npm 11.16.0。在素材仓执行 npm ci --offline、npm run check（35/35）、npm run sdk:check 和 npm run sdk:pack。独立副本不带 dist 和 node_modules，重装、构建及 35 项测试通过，重打的 @myaiworld/assets 1.3.1 与原候选逐字节一致。209 文件、473354 字节，SHA-512 为 `sha512-5ldmkOKQHYI2V9cvmuteY3Uwu9nf8ioBVIKBRT2jm+gsViiAqiM3VptDatKPha1lQMQTbDGkdlYDvMFPgS4BMA==`。

- sdk-inputs.json 复核 126 个输入，新增 system/grid.ts，更新两处 island.ts、geometry.ts、house.ts、cottage.d.mts 的摘要。沿用原系统素材，未引入外部素材。SDK 清单、工作区锁、独立安装树、JS 和声明均无两项游戏库依赖。仅安装候选和 earcut 3.2.5，React 仍为可选。临时副本插入嵌套 Protocol 依赖，sdk-check.mjs 如期拒绝。严格 NodeNext 蓝图与原调用、Vite 库构建、内容替换与回退通过。
- 核对 [1.3.0](https://www.npmjs.com/package/@myaiworld/assets/v/1.3.0) 的 npm 摘要和 207 个文件，17 个导出映射及 React 条件一致。以 wilderness、solara、island 各跑一遍 x,z 在 −5 至 5 的 121 格。按 z 再 x 递增，从零编号 i，木矿取 i 余 5 和余 3，偶数为私产，海拔取 i 余 8 减 3。取 x 为 −5 或 z 为 5 的格作为 plots，整地 −5,1。记录高度表和几何调用，再绘制所有格的资源并解析两个 cottage 样本。两版均为 3228 次 box、465 次 face、1634 次 tier、21 次房屋回调，三份高度表与两份预览一致。按顺序对各记录 JSON 行求 SHA-256，均为 `6fb60c3ab4cb758de4bb02306b23d1bf69c172c8581bfc931586f12948d7daef`。
- [四端隔离回归](../integration/sdk.md#ast-0027)通过。未做实机画面对比、正式发布或应用迁移。

## AST-0026

### 地图素材正式发布

2027-01-01 · 按 [OPS-0020](../../development/devops/README.md#ops-0020) 发布 [@myaiworld/assets 1.3.0](https://www.npmjs.com/package/@myaiworld/assets/v/1.3.0)。[提交 ea7ed78](https://github.com/BuildAIWorld/assets/commit/ea7ed7831a1f59799de8ef540ce9a75bcfce8fc5) 通过 [main 检查](https://github.com/BuildAIWorld/assets/actions/runs/53153193732)和[只读演练](https://github.com/BuildAIWorld/assets/actions/runs/53153203236)，演练只运行 build。管理员在同一提交创建 assets-sdk-v1.3.0。[标签检查](https://github.com/BuildAIWorld/assets/actions/runs/53153536325)、[发布与独立回读](https://github.com/BuildAIWorld/assets/actions/runs/53153536382)均通过，已生成[来源证明](https://search.sigstore.dev/?logIndex=4694962846)。

- 本机 34 项测试、sdk:check、正式 npm 独立安装、类型及浏览器构建通过。与 1.2.0 保持公开入口和原 drawTile 调用，增加可选地图绘制能力，按兼容新增升次版本。与 1.3.0-rc.0 相比，仅 README.md 和 package.json 不同。
- 本机、演练、标签及 npm 四份归档均为 472,957 字节、207 文件，逐字节相同。SHA-512 为 `sha512-TR9MWm2cXHcM+KBwyQp/HVgnWZ1hGsRYpQP5ldXtR1iQXnYOpS1n3u6jamIwSw1G7INT5qIedW/2MqY7/R5AFw==`。注册表同步期间短暂返回 404，随后 latest、指定版本与独立缓存下载均通过，无重发。应用接入与回退见[四端联验](../integration/sdk.md#ast-0026)。

### 隔离候选记录

2027-01-01 · [四种地图画法](../../development/assets/README.md#ast-0026) 已在 1.3.0-rc.0 验证，待视觉验收。mapArt.js 新增 drawAtlasTile、AtlasLayer、AtlasStyle，原 drawTile 继续兼容旧版坡地与雪色。原二维坡纹候选淘汰，保留三维贴地碎石。system/maps 的 atlas、canopy 和 tiles 分管光照与水陆、树冠、公共符号，system/terrain/appearance 复用地表材质与连续干湿色带。

- 仅使用已有系统素材和原创 Canvas 绘制。核对 sdk-inputs.json 与 sdk-package.mjs，npm run check 通过 34 项，含坡地木矿、权属、耗尽、整地、定向水流、负高程和鞍部跨边。npm run sdk:check 完成隔离安装、类型与浏览器构建。sdk:pack 复打 SHA-512 与审包相同，见[联合验证](../integration/sdk.md#ast-0026)。未发布，未升级正式消费端。

## 坡地隔离候选

2027-01-01 · AST-0025 重开。[坡地表达](../../requirements/functional/community-assets.md#坡地表达)在 @myaiworld/assets 1.2.1-rc.0 验证，未发布或接入应用。[Web 临时通行方案](../web/README.md#坡地通行与控件复测)使用 1.2.0。

- system/maps/tiles.ts 在 17 像素以上含阈值使用两道与三道坡纹，相邻同类坡地横向衔接。system/terrain/mountains.ts 移除原二维峰形内部绘制。cover.ts 按原坐标在一个三角面内绘制碎石，近景每格最多 28 个，远景为子集。保留贴地岩纹。仅使用已有系统素材。sdk-inputs.json 核对三个源码摘要。sdk-package.mjs 仅标隔离候选，沿用现有签名和调用。对照正式版的包入口、models.js 的 75 项运行时导出及 models.d.ts 一致。
- assets.test.mjs 覆盖阈值、雪色、权属、整备、坡纹数、碎石高度、复现和远近。npm run check 通过 33 项，sdk:check 通过审包、空项目安装、声明、浏览器构建与回退，sdk:pack 复打摘要一致。SHA-512 为 `sha512-a97vHNjgrh2126NQKGZQzaTvafPxgaAYWbk9RU3LkJR07NSbUp1jK2FkL4PyScjZLRa+bQSeRNKsklGzqhL6cw==`。
- 以最终归档独立安装，在 Chrome 绘制 DEV 区块 142509 的已揭晓局部地块和单颗碎石放大图。示意图只展示素材，不含应用叠加的河道连线、迷雾、交易和选区。区块 142574 全部 342 格回放，269 块未平整坡地共检查 97860 个碎石面顶点（含重复），最大离地约 10.50 厘米。待用户目视验收，未替换线上素材或验证正式消费端。

[验收索引](../README.md) · [看板](../../planning/boards/assets/README.md) · [实现边界](../../development/assets/README.md) · 源码说明（`assets/README.md`）

在 `assets/` 运行 `npm run check`。各次复测的版本、环境和未覆盖项见对应记录。

- [素材、玩家节点与多人同步实现清单](assets.md)
- [A1.1 至 A1.6 验收用例与设备实测](resource-packs.md) · [M002 本地子集与限制](resource-packs.md#m002-最终验收)

## AST-0002

assets 根提供模型、岛屿、地图、界面和样式入口。schemas/cottage.mjs 统一校验，pack.mjs 生成两版样例。测试覆盖重复键、非法编码、未知能力、数值舍入、材质和尺寸越界。Vite 仍直接挂载官方静态图标，实验与无源码独立构建不在本轮。见[同构建联验](../integration/resources.md#m002)。

## AST-0003

严格 JSON 和内容写入已从小屋格式与命令入口分离。原打包、修订冲突和输入限制测试通过。 [第二轮联验](../integration/resources.md#m002-第二轮)。

pack-group.mjs 与 collection.mjs 已接通 1 至 16 项稳定 ID 的有序清单，重复 ID、路径形式 ID、未知字段、冲突长度和旧修订均拒绝。见[多变体联验](../integration/resources.md#m002-第二轮)。

## AST-0004

system/resources/trees.ts 集中内置配色，schemas/trees.mjs 与 collection.mjs 严格校验官方用途、唯一条目、颜色数量、视图白名单、深度及大小。pack-trees.mjs 生成绿色和金色两版。web/test/trees.test.ts 与 world-node/test/resources.test.ts 通过重复键、越界、错误用途、跨格式引用与修订检查。只覆盖库存树木现有画法，未开放新树种、树形或四季。见[第四轮联验](../integration/resources.md#m002-第四轮)。

## AST-0005

assets/schemas/trees.mjs 与 collection.mjs 校验轮廓、ID、范围和能力。pack-models.mjs 和小屋打包器共用 pack-collection.mjs。system/resources/treeModel.ts 从公开坐标和稳定 ID 选择模型。pine.json、maple.json 提供分层样本。web/test/trees.test.ts 复测 1024 个坐标、增删与重排、轮廓缺失、颜色和几何边界。未开放自由网格或季节。见[第五轮联验](../integration/resources.md#m002-第五轮)。

## AST-0006

2026-12-21 · 品牌末词在原基线上放大 25%，扩展 viewBox。核对手机与桌面字形、语言选择器间距、游戏原字形和独立仓副本，[联验记录](../integration/resources.md#议事厅场景)。待验收。

2026-12-21 · 双厅入口牌与地貌。检查暖金地块和游戏同字形字标、羽笔与圣殿插画、织带和肩甲、神殿柱头与垂幡。四个 SVG 通过 xmllint 解析。五份文件逐字节[联验](../integration/resources.md#议事厅场景)，待验收。

2026-12-21 · 沉浸式首页修订。核对两份品牌 SVG 和场景模块的发布副本，原有游戏图标和字标不变。检查衣甲、头饰、手指与柱廊的多尺寸显示。见[联验](../integration/resources.md#议事厅场景)。

2026-12-21 · `assets/system/scenes/olympus.ts` 与 Council 发布副本一致，macOS、Node 24，父工程检查和独立场景测试见[联验](../integration/resources.md#议事厅场景)。无外部模型加载或组织投稿执行。

## AST-0007

2026-12-21 · schemas/trees.mjs、collection.mjs 与 pack-models.mjs 校验和生成 tree-model/2。system/resources/treeModel.ts、island.ts 使用 maple-seasonal.json 与 pine-seasonal.json 的分层外观。web/test/trees.test.ts 覆盖拒绝非法字段、选种、缺项、落叶、挂雪、融雪、无木与隐藏输入。未覆盖地表积雪或其他树形。见[第七轮本机联验](../integration/resources.md#m002-第七轮)。

## AST-0008

2026-12-21 · assets/schemas 的 landscape.mjs、collection.mjs、pack-landscape.mjs 和 system 下的 ground.json、slate.json、ochre.json 接入五种画法。web/test/landscape.test.ts 复核角色、色组、数值、按原坐标选种、整地优先与耗尽。只改平原地表和库存矿石，山水、散石和装饰林未迁移。见[第八轮本机联验](../integration/resources.md#m002-第八轮)。

## AST-0009

2026-12-21 · assets/schemas 中的 landscape.mjs、collection.mjs 和 pack-mountains.mjs 校验与打包山体。system/terrain 中 mountains.ts、spire.json、mesa.json 供五视图取样。web/test/landscape.test.ts 对照两个品种、雪线、湿润、稳定选择及整地排除。未涉及导航插画和装饰山脉。见[第九轮本机联验](../integration/resources.md#m002-第九轮)。

## AST-0010

2026-12-21 · assets/schemas 的 landscape.mjs、collection.mjs 与 pack-water.mjs 对应水面解码、清单与打包。system/terrain/water.ts 读取五份样本所定义的波纹和色组，五个视图共用水域分层规则。web/test/water.test.ts 对照陆地、未知格、原始坐标、冰雪阈值和消融。背景海与导航装饰未纳入。见[第十轮本机联验](../integration/resources.md#m002-第十轮)。

## AST-0011

2026-12-21 · assets/schemas/official.mjs 提供成品校验、摘要复核和本地批量投放。publish.mjs 保留单件入口，在同一写锁内检查所有修订和正文后逐份切换。web/test/preview.test.ts 核对八种清单、链接、错误用途、共享正文、预览变化及冲突。按 assets/schemas/README.md 的示例从空目录复现 14 件成品。未接投稿或跨清单事务。见[批量更新](../integration/resources.md#m002-第十一轮)与[性能复测](../integration/resources.md#m002-第十二轮)。

## AST-0012

2026-12-21 · 独立构建、2 项测试和二次 npm pack 字节比对通过。受信入口和 schemas 分开导出，静态目录只打包 SVG。A4 远端与发布未授权。[联合证据和限制](../integration/repositories.md#m003-本地拆仓复验)

2026-12-22 · [assets 9190f96](https://github.com/BuildAIWorld/assets/commit/9190f96) 公开 main 从 HTTPS 全新检出，2 项测试及[CI](https://github.com/BuildAIWorld/assets/actions/runs/50839180582)通过。[联合交接](../integration/repositories.md#m003-公开交接复验)

## AST-0013

2026-12-22 · 本地通过，待验收。assets/system/scenes/valley.ts 在 Node 24.18.0 下 npm run check 通过类型检查、构建及两项已有测试。website 的 node test/sync-art.mjs 核对独立副本通过。专属画面以[官网浏览器检查](../devops/website.md#ops-0008)为准，未验证真机性能。

## AST-0014

2026-12-22 · 本地通过，待验收。assets/system/scenes/planet.ts 与 valley.ts。Node 24.18.0 的 npm run check 通过类型检查、独立构建和两项现有测试。官网 node test/sync-art.mjs 比对通过，球面到平面的美术连续性、无道路雾团及过桥画面见[官网录屏检查记录](../devops/website.md#ops-0010)。未测真机。

## AST-0015

2026-12-22 · assets 根 npm run check 通过，三项测试含日照、雨雪和转晴。Web 组合测试验证积雪优先于霜、海湖河分型、原始材质独立和球面状态。[浏览器证据及合成天气边界](../integration/world.md#fe-0001-五轮联验)。未更新公共发行包。

### 地块地界

2026-12-23 · AST-0002 · [方案](../../development/assets/README.md#地块地界)。assets 的 npm run check 类型、构建和 4 项测试通过。assets.test.mjs 检查 landscape 默认输出与显式俯瞰一致，漫游去除虚线及界桩。Chrome #walk 同格漫游、俯瞰、漫游时主地形顶点数依次为 14274、16274、14274。仅为本次模拟场景，未测真机。待验收。

## AST-0016

2026-12-23 · [方案](../../development/assets/README.md#ast-0016)已实现，待用户验收。Node 24.18.0，assets 的 npm run check 通过类型、构建与 5 项测试。assets.test.mjs 核对混合地权、公共底色和自有旗帜。Web 模拟地图观察角标和悬浮定位标，见[联调](../web/map.md#fe-0021)。未逐一检查所有地貌和自定义资源组。

## AST-0017

2026-12-23 · [方案](../../development/assets/README.md#ast-0017)已实现，待用户验收。Node 24.18.0，assets 的 npm run check 通过类型、构建及 6 项测试，assets.test.mjs 覆盖落沙、翻转及重启时点。模拟场景观察错峰汇聚、翻转与绽放，见[Web 验证](../web/map.md#fe-0022)。未测低端设备帧率。

## AST-0018

2026-12-23 · [方案](../../development/assets/README.md#ast-0018)已实现，待用户验收。Node 24.18.0，assets 的 npm run check 通过，8 项测试全部通过。assets.test.mjs 覆盖自有旗帜、三类地色和 system/maps/markers.ts 的首售无价签，以及 system/characters/gestures.ts 的休息姿态。7、16 号角色已随 [Web 联验](../web/map.md#fe-0023)，未逐一目测全部模型，当前没有真实私人挂牌输入。

## AST-0016 地图图例

2026-12-23 · [方案](../../development/assets/README.md#ast-0016)已实现，待用户验收。Node 24.18.0，assets 的 npm run check 通过类型检查、构建及 9 项测试。system/maps/markers.ts 与 models.ts 共享旗盾路径，assets.test.mjs 核对四类符号导出、金色挂牌与首售无角标。使用模拟地图进行 [Web 联验](../web/map.md#fe-0021-地图图例)，未测真实业主挂牌。

## AST-0019

2026-12-26 · [Assets 1.0.1 自动发布与三端回归](../integration/sdk.md#素材-sdk-自动发布)通过。

2026-12-26 · [Assets 1.0.0 正式包](../integration/sdk.md#素材-sdk-正式发布)。14 项测试与隔离消费通过，精修版首次发布 npm。

[候选验收范围](../../development/assets/README.md#ast-0019)。本节开头记录隔离候选，后续应用接入见[三端联调](../integration/sdk.md#素材-sdk-三端联调)。

2026-12-26 · 候选本机通过，待验收。Node 24.18.0，npm 11.16.0。在 assets 运行 npm ci --ignore-scripts、npm run check（9/9）、npm run sdk:pack 与 npm run sdk:check。私有工作包 0.2.0，候选 @myaiworld/assets 1.0.0 共 175 文件。两次独立构建一致，完整性为 `sha512-CnlOJRj3+6sJMbCV4SHXcBjrXujarSn9YxRdI041JHoKv7ETFiU8N3YTbeg9y0Murj97GKbcxbVQWxkP/htHGg==`。

- sdk-package.mjs 依据 sdk-inputs.json 校验 115 项输入并独立编译，未读取工作区 dist。错误地表摘要触发拒绝。sdk-check.mjs 在临时项目先不装 React 验证 /node 与模型，再装 UI 工具验证严格 NodeNext 类型、样式和 Vite 浏览器构建。初测山体与水面推导类型错误引用相对路径，改为公开声明后通过。
- 使用地表与板岩打包并安装，修订 1 原色、2 换色、3 恢复原色。错误预览摘要、重复修订、非法样例路径及内部模块导入均拒绝。现有兼容纯数据可独立迭代。未测试远程托管、真机热更新或生产回滚。
- [跨仓回归](../integration/sdk.md#ast-0019)。未执行 GitHub 推送、npm 发布、真实应用切换或后端迁移。

2026-12-26 · 追加授权后复跑 npm run check（9/9）、sdk:check 和 sdk:pack，175 文件和 SHA-512 与上述候选一致。两次 npm publish 浏览器验证均过期，npm view @myaiworld/assets@1.0.0 返回 E404。当前没有待处理的发布会话。保留 Web 与主仓原依赖，待账户验证成功后复核注册表再迁移。

2026-12-26 · 追加本地联调。旧 175 文件候选已被替代。新候选仍为未发布的 @myaiworld/assets 1.0.0，共 179 文件。sdk-package.mjs 从已审输入生成 /branding 六个 SVG 数据 URL 与 /gateway 星球入口，另导出 /council。Node 24.18.0、npm 11.16.0 本地及干净副本重建一致。该轮完整性 `sha512-0CH+9RND9MBHf3uKO2LvGIfNN5VTEf6WNi8VHnjYTyAHxhzT1CHZQaBNb53LQQ8nlpc81BLBnRbPFtTgFYA6Zw==`。npm run check 9/9、sdk:check 的类型、浏览器、内容修订与回退检查通过。发布时只允许使用与三端锁匹配的新包，先核验注册表再换源。见[联验](../integration/sdk.md#素材-sdk-三端联调)。

## AST-0020

2026-12-26 · [方案](../../development/assets/README.md#ast-0020) · [候选、三端和五视图数据](../integration/sdk.md#系统素材精修)。核对 assets/system 的受信源码和 sdk-inputs.json。复用原系统素材和公开样例，不增添第三方贴图或投稿。npm run check 14/14，sdk:check 完成独立审包、隔离工程安装、类型解析、浏览器构建、内容替换和回退，sdk:pack 重建摘要一致。

- terrain 与 resources 共用 16 × 16 网格，逐一比对 512 个面的重心与绘图顶点。四边每 0.125 米抽样接平，坡雪不改变高度，整地后归零。松枫、板岩和赭石同场核对，根部、碎石和矿晶随近景细化，远景保留轮廓。另测静态命中几何与可见几何分离。
- effects 与 terrain 的水面用河、湖、浅海、深海各测开放、冰量 999、1000、5000、10000 和解冻。Chrome 分别在 1.11、2.84 秒读取画布，满冰两次相同，其他阶段有变化，解冻与初始同相位逐像素一致。每轮释放后网格和材质归零。验证未揭晓方向无湿岸，雪只覆盖达到阈值的冰片。
- characters 的 24 款编号及五类动作回落自动测试通过。固定相机对照林地、河岸、全员、峰形、人物及冬季树冠，在离线对照页复核正侧背转动和动作切换。村落、帆船、动物、粒子、地图与插画通过编译或消费端回归。证件、品牌、网络及信任标志保留原件。逐款审美、遮挡和所有天气组合仍待人工验收。

## AST-0021

2026-12-26 · [全身关节与地貌](../../development/assets/README.md#ast-0021)。复开 [AST-0020](#ast-0020) 的侧视倒步。1.0.1 贴地脚向前、抬脚向后，24 款走跑均复现。修复原四肢姿态的抬脚相位，新增 stride.ts 关节链和以实际位移为基准的支撑期。近景细化下颌、眉眼、发束、帽边、衣领、背包、掌指和鞋底。appearance、parcel、expedition、mountains 与 surface 共同处理沙地、草地、坡肩、岩台、雪线与水纹。

Node 24.18.0，npm run check 共 16 项通过。逐款从关节位置与角度还原足底，走与跑每周期取 31 个支撑样本，平地前后漂移与高度误差都在 0.000001 米内。另验抬腿向前、相对划臂、姿态复位、已知地表优先和地貌选择。npm run sdk:check 通过含隔离安装、类型与浏览器构建的检查。候选版本、实景与限制见[联验](../integration/sdk.md#漫游姿态与地貌联验)。

## AST-0022

2026-12-26 · [方案](../../development/assets/README.md#ast-0022)。复开 [AST-0021](#ast-0021) 外观与步态。head.ts、explorer.ts 和 stride.ts 保留 24 款编号，用连贯的后脑、侧发与宽刘海重塑头脸，简化掌指、鞋面、衣襟。分开求解上身高度与髋膝伸展，降低脚部抬升，调整跳落、游泳与旧姿势。gestures 保留原四肢调用。

Node 24.18.0，npm run check 17 项通过。assets.test.mjs 每款取 33 条射线检查耳上水平截面的鬓角到后脑覆盖。两种步态各取 360 个相位，检查鞋跟、鞋尖净空、对侧摆臂、步频与头部高度，支撑期另验落脚。旧的摆动脚一律高于 9 厘米改为鞋底最小净空的峰值走 5 至 8 厘米、跑 15 至 23 厘米。npm run sdk:check 隔离安装、类型和浏览器构建通过。见[真实关节测量](../integration/sdk.md#可爱居民与平稳步态联验)。

## AST-0023

2026-12-27 · 发布 Assets 1.1.0，CI、演练、标签和 npm 回读通过。见[素材发布联验](../integration/sdk.md#素材正式版与四仓升级)。

2026-12-27 · [方案](../../development/assets/README.md#ast-0023)。复开 [AST-0022](#ast-0022) 的步态与服装。explorer 和 garments 使用连续截面制作外套、背包、手套、袖裤和靴子，保留头脸、职业标志与旧调用。侧面回放发现跨步时裤腿穿出后摆，收窄髋部并给后摆留出空间，复查同一帧已遮住。stride 分腿计算伸展限制和后跟、前掌的支撑点，肩髋反向转动，肘腕跟随。

Node 24.18.0，npm run check 17 项通过，npm run sdk:check 审包、隔离安装、类型与构建通过。assets.test.mjs 覆盖 24 款的支撑点、净空、头高、摆臂和步频。每周期取 360 个相位，1 号左膝局部屈伸角相邻采样最大变化量走路从 6.18° 降到 1.24°，跑步从 6.70° 降到 2.32°。这是等相位采样，实际帧间变化还受帧率影响。逐款生成正背面、走、跑、跳、游、挥手、庆祝及三种劳作姿态。见[联合验证](../integration/sdk.md#轻快步态与连贯衣装联验)。

## AST-0024

2026-12-27 · [七轮计划](../../notes/assets.md#系统素材与建模全面优化计划) · [功能范围](../../requirements/functional/community-assets.md#ast-0024) · [技术预算](../../requirements/technical/resource-packs.md#ast-0024) · [开发依据](../../development/assets/README.md#ast-0024) · [看板](../../planning/boards/assets/README.md#ast-0024) · [四仓、性能和回退](../integration/sdk.md#ast-0024)。

**本机验证通过，已按授权发布。** 素材仓 4c7f0a0 加本次工作树。正式 1.1.0 与本地 1.1.1 共用 Web 3d1ff53 的合成样地。证据保存在仓外目录 `01a2b73e-b892-7030-9b2f-20a2d78bd84e`。入口 `index.html` 含 66 组对照，`roam.html` 可在 Chrome 离线漫游，`checks/` 含逐项清单、计时和测试日志。目录名是此次交付标识，不是构建输入。

### 固定样地与回归

按 Web 的 `test/roam.ts` 生成 7 × 7 格。夏天、河流、无冰和内置素材，起点 (0, 0) 周围半径 2，关闭地界测绘。按 `deposits` 的稳定槽位绘制。按索引数除以三计数，排除命中壳、角色、选圈及临时特效。

| 版本与区域 | 地表 | 树木 | 矿石 | 合计 |
| --- | ---: | ---: | ---: | ---: |
| 1.1.0 中心九格 | 14,673 | 7,139 | 2,762 | 24,574 |
| 1.1.0 外圈 | 26,268 | 1,903 | 6,662 | 34,833 |
| 1.1.1 中心九格 | 15,602 | 8,621 | 2,888 | 27,111 |
| 1.1.1 外圈 | 21,257 | 1,903 | 2,434 | 25,594 |

外圈减少 26.5%，低于 26,124 上限。25 格从 59,407 降至 52,705，减少 11.3%。起点 4 棵树近远为 2,165 和 227 面，2 个矿点为 580 和 170 面，命中壳合计仍为 1,171 面。五处焦点按各自窗口遍历，累计 392 次槽位、命中网格顶点与索引检查，包含重复出现的对象。各地块的坡面三角形和 17 × 17 高度、坡度采样也纳入联合 SHA-256，两版均为 `0daa2a3ec748f4b2d5b1571415412da3ca2bb416c0e3bbea8f7ee0d0f8e8791d`。

### 制作与核验

| 轮次 | 交付和观察 | 仓外证据 |
| --- | --- | --- |
| 0 | 正式包对照。固定视口、镜头、动作、时刻与光照。桌面 1280 × 720 和 390 × 844 浏览器模拟，像素比 1。 | `baseline/`、各版 `stills.log`、`detail.log` |
| 1 | 林间从树冠分簇、草尖和帽饰看结构。树根、矿脉和背包检查遮挡。俯瞰查边界，低角度游泳看流纹和碎光，冬坡看雪岩转折。外圈 24,572 面，全窗 50,661 面，六组 P95 通过后再推广。 | 依次为 `baseline/`、`geometry/`、`pilot/`、`final/` 下同名 `face`、`root`、`vein`、`survey`、`shore`、`ridge` 等 PNG。前两阶段用于归因，最终版另含后续各轮改动。 |
| 2 | 草甸疏密取原坐标，近远保留同一批主色块。坡向冷暖、碎石、沙脊、沟槽、枝下留空、冬季落叶和两种矿石。内置与目录对照。 | `grove`、`seasons`、`ores`、`sand`、`prepared`，专项测试 54 项 |
| 3 | 湿边限于已知陆岸。四种水纹、冬季冰量 0、999、1000、5000、10000 和解冻，另查雨、雪、黄昏、夜晚与减少动态。光点分层、分段选圈和收势都沿用宿主时钟，出生 2.4 秒及采集 1.6 秒总时长未变。 | `extra.log`、`birth.log`、`static-*`、`checks/web-targeted.log` |
| 4 | 发束亮面、帽下阴影、镜片、手套、下摆、背包及鞋面均复用关节。羊按对角步行走，海鸥交替拍翼与滑翔。 | `sheet-*` 12 张 24 人图集、`gestures.mp4` 半速转身和三种采集、`motions.mp4`、`checks/trial-joints.log` |
| 5 | 匹配的瓦顶才叠瓦，保留玻璃顶。窗楣、桥墩、码头、灯塔、风车与双帆保留原位置和轴线。对照群岛、导航地球、官网星球、六位守望者、神殿和静态回退。 | `village`、`cottage`、`mill`、`sail`、`bridge`、`globe`、`archipelago`、`website*`、`council*` |
| 6 | 同一九格比较漫游、地块预览、岛屿、探索、二维地图。检查资源耗尽、雪线、地界、产权及 16、17、18、40 像素标记。出生地、居民卡等高线和账户全景独立出图。品牌、证件模板、信任标记与组织投稿未改。 | `summer`、`winter`、`thresholds`、`cards` 及[联验数据](../integration/sdk.md#ast-0024) |

两版 `walk.mp4` 均为 30 帧每秒、31 秒。开场环绕后从林地跑跳入水，到沙地俯瞰，原路返回再向北登山。`trajectory.json` 的 930 帧位置和相机高度逐字节一致。走跑稳态分别为 2 和 4.2 米每秒。通过实际指针处理器点选，约 0.579 可见度的树木命中槽 1，矿石命中槽 0。保持宿主原有深度遮挡规则，可见度不高于 0.4 时不强制拾取。首轮试录转镜低于拖动阈值，已改用超过阈值的输入并对沙岸、折返、跳水和山顶坐标加断言后重录。冰量临界图在隔离脚本补入 999 和 1000 选项并核对水面坐标。

24 款各步态采 360 相位，头部世界高度峰谷差走路 1.145–1.267 厘米、跑步 3.179–3.518 厘米。左膝相邻相位最大变化 1.241° 和 2.316°。支撑区间脚底高度与前后位置误差均小于 0.000001 米。脚底和动作数据仅覆盖固定输入，复杂遮挡与穿插仍需结合连续片段目视验收。

`npm run check` 通过 21 项，包括新增的双轴远近抽样、内置矿石与命中分离、地图阈值与耗尽、冻融及承雪。执行 `npm run sdk:pack`、`npm run sdk:check`，临时空项目安装、类型、浏览器构建、内容更新和回退通过。

正式提交 72fdb02 再跑 21 项测试、审包与安装，内容与本地验收包相同。见 [1.1.1 发布及四仓升级](../integration/sdk.md#ast-0024)。目视验收保留上述对照与限制。

## AST-0025

2026-12-30 · [连续地形与定向水流](../../development/assets/README.md#ast-0025)，本机隔离候选，待目视验收。素材仓 models.ts、system/terrain/{channel,survey}.ts、system/effects/current.ts 和 system/resources/parcel.ts。新增绘制与着色代码由项目制作，沿用已收录的系统色板、树矿和测试几何。没有新增第三方美术或投稿输入。sdk-inputs.json 复核 122 项，更新 2 项、新增 3 项。

- Node 24.18.0 下 npm run check 通过类型、构建和 28 项测试。assets.test.mjs 覆盖四向共口、连续高地、整备、涉水采样、转向、双入汇流、无中心池、三种蓄水、入海、深海边界、冰态、树矿与命中高度。缺上游和矛盾共边拒绝。独立于旧场景调用。
- npm run sdk:check 与隔离安装的 @myaiworld/assets 1.2.0 候选一致，完整性为 `sha512-8gR42y+tbdiqk7x7/jbbEVLRHQuzLm9b4FpChsXZZn4YtmO0NV+jnpIV1dmAZVGd7hCzxtUq7DpE/qYuR5y+0A==`。归档清单、错误摘要拒绝、旧入口和新入口、NodeNext 严格类型、Vite 浏览器构建通过。未上传、未发布。
- 独立离线抽查用工作树 replayTerrain7 单中心 (0,0)，每组从 3 × 3 扩到 13 × 13，每次加一圈。组号 n 为 0 至 59，以逗号连接 x、z、n 的十进制文本取 SHA-256，字节 12 小于 40 时改为 0 以增加水源覆盖。仅作合成回归。候选包每 0.25 米比较共边两侧的地面、水深、流速向量，18,720 边全部一致，最大绝对差小于 1e−12。早期海岸交点和入海干侧误差已修正。
- Chrome WebGL2、Babylon.js 9.40.0 隔离渲染。四向测试每次两个平顶格，角高 600 分米，中心 600、599，出口 599、598。512 方形视口垂直俯视共边，镜头距水面 7.5 米，视场角 0.78 弧度。8 对帧间隔 60 毫秒，中心 72 × 72 像素比较红通道平移 6 像素的绝对差总和。顺流误差与逆流误差之比，西、东、北、南分别为 0.237、0.379、0.262、0.374。仅为方向检查。
- 7 × 7 合成坡地、两支汇流转弯，含模拟树矿。静态网格 183,045 三角形、13 个网格。10 次混合视角绘制共 86 次绘制调用。每视口预热 8 帧后各取 60 帧，960 × 540 与 390 × 844 窗口的帧间隔 P95 分别为 17.6、17.4 毫秒。销毁后场景网格和材质均为零。0、50%、100% 冰分别在 0.42 与 1.38 秒对照，只有满冰完全静止，解冻同相位复原。隔离预览 highland-river.mp4 为 1280 × 720、30 帧每秒、15 秒，SHA-256 为 `e54eff920a2cdbbeb2afde283709816815d1b5f8b2c9940180278b94ee40e001`，视频保留在交付附件中。
- 上述浏览器和大样本检查为一次性隔离验证。未接正式 Web、未做链上漫游、真机或旧版整场景性能对测。跟随镜头、人物跨格与入水、实际采集、资源刷新、网络失败和换区回归待 [FE-0048](../../planning/boards/web/README.md#fe-0048)。不把素材测试视为客户端验收。

### 自然环境精修与正式归档

2026-12-31 · [七轮精修](../../development/assets/README.md#自然环境七轮精修)在上一候选上继续制作。下列归档取代 12 月 30 日未发布的隔离包。保留 1.1.1 正式包和旧路径。

- 在原有模块加入 system/terrain/cover.ts，细化地表色带、草花、湿岸、山石和雪层。system/resources 的树冠、树根、晶簇与矿脉使用原槽位。system/effects 调整风动、浅滩碎石、泡沫和雾色。源码均由项目制作，无外部图像、投稿或私有预览输入。复核 sdk-inputs.json 的 123 项，相对 1.1.1 更新 6 项、新增 4 项。
- Node 24.18.0 下工作区和仅含暂存树的干净副本均通过 npm run check、npm run sdk:check，31 项测试通过。新增近远景抽稀、地表覆盖、坡向和雪、整备、稳定槽位、零晶体、拾取与顺序无关性检查。隔离安装通过归档检查、错误摘要拒绝、严格 NodeNext 和 Vite 构建。
- 对照 npm 1.1.1 的包导出映射和 models.js 的 73 个运行时导出，保留旧接口，新增 surveyedSurface 和 currentShader，故升次版本。x 取 −4 至 3，z 为 1，槽位 0 至 7，木矿各三种细节级别，旧调用的 384 组绘制参数完全一致。沿用上面的 60 组合成输入，18,720 条共边中地面、水深及两个流速分量的最大误差为 3.56 × 10⁻¹⁵ 以内。
- 同上 WebGL2 方向测试，西、东、北、南误差比分别为 0.238、0.379、0.262、0.373。复核无冰、半冰、满冰和释放。新版 7 × 7 合成场景共 178,977 个三角形、13 个网格，10 帧共 86 次绘制调用。960 × 540 和 390 × 844 各 60 帧 P95 均为 17.2 毫秒。释放后网格和材质计数为零。这是本机浏览器隔离测量，未在手机上实测。
- 复核河口、岸边、草地、矿石、树林和雪坡近远景。附件 highland-nature.mp4 为 1280 × 720、30 帧每秒、23 秒，SHA-256 为 `e37277fec9446b434743ea41b738e8f9008c1279964b3cb29a984ed20e1bce2e`。用户目视验收另记。真实链上数据与人物交互归 [FE-0048](../../planning/boards/web/README.md#fe-0048)。

#### 1.2.0 发布与回退

依据 [OPS-0020](../../development/devops/README.md#ops-0020) 只发布 @myaiworld/assets。[提交 b997a7c](https://github.com/BuildAIWorld/assets/commit/b997a7cba38e7d35a2023f822449a3b0432d94ea) 的 [main 检查](https://github.com/BuildAIWorld/assets/actions/runs/52791625912)和[只读演练](https://github.com/BuildAIWorld/assets/actions/runs/52791634620)通过，下载演练归档确认字节一致。管理员创建受保护标签 assets-sdk-v1.2.0，GitHub 记录了管理员创建标签的规则例外。[标签检查](https://github.com/BuildAIWorld/assets/actions/runs/52791820106)和 [OIDC 发布及回读](https://github.com/BuildAIWorld/assets/actions/runs/52791820078)全部通过。

公共注册表的 latest 和[精确版本](https://www.npmjs.com/package/@myaiworld/assets/v/1.2.0)均为 1.2.0。本地、演练、标签、npm 下载的四份归档各 467,792 字节、203 项，逐字节相同。SHA-512 为 `sha512-LUDF00y04AFIKrhmZpT6t2zUkW0d1nlrjOVL0blMjw+MmUodEMDs0ZgtKdKa3BUPK9sdFdsfmWDw0od8bz1CKQ==`。[npm 来源证明](https://registry.npmjs.org/-/npm/v1/attestations/@myaiworld%2fassets@1.2.0)中的提交、标签、工作流和 SHA-512 一致。发布后注册表起初返回 404，等待同步，无重复发布。

GitHub verify 独立安装成功。本机第一次安装因元数据仍未更新返回 ETARGET。切换全新临时 npm 缓存，执行 sdk-check.mjs verify，安装、摘要、类型与 Vite 构建全部通过。另见 [Web 旧接口隔离复验](../integration/sdk.md#ast-0025)。

消费端仍可使用 1.1.1 及其原锁。迁移须从公共 npm 精确安装 1.2.0，将带邻域的共享角高与水口传入 surveyedSurface，绑定 currentShader 并共用采样。只更新依赖不会切换绘制路径。回退时恢复旧调用、旧版本和对应锁文件，不修改已发布内容。
