# 素材、玩家节点与多人同步实现清单

2026-12-21 · [文档导航](../../README.md) · [产品规则](../../requirements/functional/community-assets.md) · [发布方案](../../development/assets/community-assets.md) · [存储与联机选型](../../notes/world-services.md)

本表依据工作区源码，未验证在线部署。下列三类状态分开维护。

## 已有代码接入客户端

| 官方外观 | 运行中可独立更新 | 限制与实测入口 |
| --- | --- | --- |
| Vara 首页小屋 | 单件及多件组合 | 受限方台与内置材质，见[第二轮](../integration/resources.md#m002-第二轮) |
| 已揭晓地块的库存树木 | 配色、分层树形、兼容品种、近远精度、四季和林冠积雪 | [第四轮](../integration/resources.md#m002-第四轮)与[第五轮](../integration/resources.md#m002-第五轮)覆盖五种视图。采用模型后改模型内配色，旧配色目录仅供兼容。[第七轮](../integration/resources.md#m002-第七轮)用固定环境输入验证落叶、常绿与挂雪。采集仍用内置命中轮廓 |
| 已揭晓高程 1、2 的平原地表 | 草地、泥土、沙地的色组，草高和季节、湿润、积雪覆盖 | [第八轮](../integration/resources.md#m002-第八轮)覆盖五视图。整地锁定泥土，无公开环境时使用基础色。无自动气候 |
| 已有库存矿石 | 岩体和晶体的配色、尺寸、面数及品种 | [第八轮](../integration/resources.md#m002-第八轮)保留采集槽位和内置命中，仅新增二维详细标记。未增加散石资源 |
| 已揭晓且未整地的高程 3、4 山体 | 山型、岩层、色组、坡面雪线与雪色 | [第九轮](../integration/resources.md#m002-第九轮)覆盖五视图，近景保留平面，独立坡雪由公开输入控制 |
| 已揭晓高程 0 至 −3 的水面 | 通用水面、河流、湖泊、浅海与深海的波纹、配色、冰雪色 | [第十轮](../integration/resources.md#m002-第十轮)覆盖五视图。分类与冰雪来自公开输入，无分类取通用水面 |
| 背景海、装饰山脉、装饰林、超远景及其他美术 | 仍随 Web 构建交付 | [已开放用途](resource-packs.md#m002-最终验收)以外的装饰、角色、护照样例、图标、特效等未迁为动态包 |

- 系统素材索引（`assets/system/README.md`） 按场景与对象列出入口。现有居民与动物、近景树矿、地形、村落与房屋、导航地标、帆船、地图图层、程序化特效、证件和插画均由开发团队维护。
- 渲染适配（`web/src/engine/README.md`） 负责图元转网格、材质绑定、相机、交互、动画与释放。地形分配、储量、交易和权属不随画面迁移。官方房屋（`assets/system/buildings/house.ts`） [仍经蓝图解释器](https://github.com/BuildAIWorld/packages/blob/b1b2e0d4f0c242f9ec171713cbe8e8ea7d9c50a4/game-core/src/blueprints/structure.ts)展开。
- 护照样例（`assets/system/templates/passport/README.md`） 与签发映射（`web/src/features/passport/catalog.ts`） 分离。Aurora、Solara 沿用旧版展示逻辑。当前没有正式组织包，新增正式组织尚不能自动接入。
- Vite（`web/vite.config.ts`） 的公开静态根仅为 `assets/system/static`。开发服务器排除组织投稿目录（`assets/organizations/README.md`），见静态目录测试（`web/test/asset-boundaries.test.ts`）。仓库不保存玩家私有作品。

## 本地迁移验证

- 日常回归运行 `npm run check` 和 `node scripts/check-directories.mjs`。重点查看系统模型（`web/test/public-assets.test.ts`）、居民动作（`web/test/character.test.ts`）、地面拾取与资源（`web/test/plots.test.ts`）及静态目录测试。
- 本次迁移在本地对照迁移前的输出。17 组场景几何、颜色、索引或高度结果一致，24 款居民各自的 6 种动作状态下模型与变换矩阵一致。对照基线仅用于本次核验，后续升级美术时允许改变外观。
- 浏览器检查覆盖首页大陆、群岛、岛屿、探索底图、漫游、人物图集、二维地图缩放、区域预览、独立沙盘和两套护照示例。使用本地数据，没有连接真实钱包或提交链上交易。

## 独立模块和实验

- 独立沙盘（`experiments/simulation/world-evolution/README.md`） 使用地图绘图素材（`assets/system/maps/README.md`）。运行 `npm run experiments:test` 验证推演逻辑，执行 `npm run experiments:world` 后在[独立沙盘](http://127.0.0.1:5174/)检查图层。
- 账户原件（`world-node/src/accounts/originals.ts`）、外景缓存（`world-node/src/public/cache.ts`）和存储测试（`world-node/test/storage.test.ts`）已有独立实现。玩家节点说明（`world-node/README.md`）记录接入限制。
- [邻里模拟](../../experiments/infrastructure/neighborhood.md)供离线演算，不能证明互联网可达率、持久副本数或多人容量。

## 资源包接入差距

2026-12-21 静态核对。人物选择仍按 24 款枚举（`web/src/features/genesis/Birth.tsx`），模型从系统源码导入（`web/src/engine/character.ts`）。护照按两组旧编号映射。当前公开图标路径、内置程序绘图和按需加载应用模块均不能证明第三方包能动态更新。

`assets/schemas` 已提供上述官方 JSON 的校验、打包和批量投放。web/test/preview.ts 生成[离线样稿](../integration/resources.md#m002-第十一轮)，`assets/organizations` 仍为预留。世界节点缓存只复核基础蓝图内容，不能替代组织授权、通用格式检查或客户端目录选择。受限模型与增量缓存已做本地样本验证，[本机测量](../integration/resources.md#m002-第十二轮)不覆盖移动真机、上线预算、安全停用或 AI 审核隔离。见[分项测试计划](resource-packs.md)。

## 资源包验收

2026-12-21 核对源码和设计，并用 Python 读取文档中的 JSON 样例，核对 6 个构件的唯一标识、父件引用、墙顶和屋脊高度、门窗范围与 500 毫米越界计算。这里只做数据检查，未运行建模器。[现有基础](../../development/assets/resource-packs.md#现有基础与缺口)支持内置程序绘图、预览图元和样例护照。以下为后续验收条件，均未执行端到端验证。

| 阶段 | 通过条件 |
| --- | --- |
| A1 接口 | 非开发者按目录写出[小屋](../../development/assets/resource-packs.md#单室小屋示例)，与编辑器输出的相同数据得到一致结构。屋脊高 4,400 毫米，门偏移越界时准确定位。无法通过构件数据修改产权、费用或碰撞规则 |
| A2 构建 | 去除兄弟仓源码后，Web 和实验仍可独立构建。官方图标、24 人物、房屋及旧护照样例保留，测试依赖稳定入口 |
| A3 包校验 | 正例复现摘要。拒绝伪装脚本、样式、嵌入事件、外链、未知字段、重复键、路径穿越、循环、展开超限、越权覆盖与私人依赖。检查本地、CI 和运行时使用同版测试向量 |
| A4 拆仓 | 干净检出独立验证授权和发布清单。基础包安装与动态包加载分别验证，发布任务不执行投稿代码 |
| A5 更新 | 无需重发 Web 即可呈现同协议的新模型与护照。模拟断网、坏镜像、解码失败、缓存丢失和旧客户端，验证去重、原子切换、占位及获准历史版本恢复 |
| A6 授权 | 仅合并 PR、跨组织签名、投票后换图、仅有摘要无资源均不得冒充已验证的正式版本。换发证件不改旧记录，更新模型不增发资产，私人作品与公共缓存相互隔离 |

## 未实现与验证入口

| 待开发 | 上线前至少验证 |
| --- | --- |
| 组织投稿、审核、联署与版本加载 | 无需修改客户端即可加载新国家，拒绝越权与私人依赖，恢复旧版本 |
| 私人原件接入、备份和恢复 | 换机恢复演练、密钥丢失提示、清缓存不伤原件 |
| 住宅外景托管、镜像、可选邻居传输 | 屋主离线且访客无缓存，验证可用、损坏和缺失三种情况 |
| 多人分区、房间、授权与重连 | 验证断线、撤权、跨区切换、延迟和多人容量，漫游不移动链上居民 |
