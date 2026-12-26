# 游戏素材验证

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

2026-12-27 · [方案](../../development/assets/README.md#ast-0023)。复开 [AST-0022](#ast-0022) 的步态与服装。explorer 和 garments 使用连续截面制作外套、背包、手套、袖裤和靴子，保留头脸、职业标志与旧调用。侧面回放发现跨步时裤腿穿出后摆，收窄髋部并给后摆留出空间，复查同一帧已遮住。stride 分腿计算伸展限制和后跟、前掌的支撑点，肩髋反向转动，肘腕跟随。

Node 24.18.0，npm run check 17 项通过，npm run sdk:check 审包、隔离安装、类型与构建通过。assets.test.mjs 覆盖 24 款的支撑点、净空、头高、摆臂和步频。每周期取 360 个相位，1 号左膝局部屈伸角相邻采样最大变化量走路从 6.18° 降到 1.24°，跑步从 6.70° 降到 2.32°。这是等相位采样，实际帧间变化还受帧率影响。逐款生成正背面、走、跑、跳、游、挥手、庆祝及三种劳作姿态。见[联合验证](../integration/sdk.md#轻快步态与连贯衣装联验)。
