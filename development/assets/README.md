# 游戏素材开发指南

## AST-0027

2027-01-02 · 本地候选通过后按[正式分发](../devops/README.md#ops-0020)发布 1.3.1。为兼容修复，保留 1.3.0 的 17 个入口及类型使用方式。四端各自声明仍需的游戏库，避免依赖素材间接安装的旧包。恢复 1.3.0 与对应锁文件可回退。

[独立构建约束](../../requirements/technical/resource-packs.md#ast-0027)承接[解耦方案](../../notes/assets.md#assets-与游戏基础库解耦)。system/grid.ts 仅为场景与资源按十进制 x,z 索引同一高度表，保留负坐标。islands.js 的 landscape 读取坐标及地块的 private、elevation，models.js 的 drawResources 读取坐标及 wood、ore。schemas/cottage.d.mts 描述 preview 的 tiers/1 只读八元组，示例和 DrawStructure 共用这一类型。校验规则、游戏编码及应用数据流不变。

清除清单和锁里的旧依赖，复核 sdk-inputs.json 变更摘要。运行 npm ci、npm run check、sdk:check、sdk:pack。用独立安装检查依赖树、归档脚本与声明、旧调用的严格 NodeNext 类型及浏览器构建。对照正式 1.3.0 的入口、负坐标高度表、木矿、房屋和几何调用。兼容修复以 1.3.1 作本机候选，保留原应用正式锁。[进度](../../planning/boards/assets/README.md#ast-0027)。

## AST-0026

[绘图接口](../../requirements/technical/resource-packs.md#ast-0026)在 system/maps 组合底色、角高光照、等高线、河口与资源符号，system/terrain 提供独立地表配色。新增 mapArt.js 导出，保留 drawTile 签名。assets.test.mjs 回放已知和缺失高程、库存、整备、坡地与水流。更新 sdk-inputs.json 和 sdk-package.mjs，以 1.3.0-rc.0 做隔离审包和联验。[正式阶段](../devops/README.md#ops-0020)保留旧入口、声明与使用方，新增地图接口按次版本 1.3.0 发布。

[技术方案](../README.md) · 源码说明（`assets/README.md`） · [看板](../../planning/boards/assets/README.md) · [验证](../../verification/assets/README.md)

仅发布获准公开的素材。场景渲染归前端，玩家原件由世界节点隔离。不得执行投稿脚本。

## AST-0019

2026-12-26 · 已授权将 AST-0020 审核内容随基础库补丁更新打包。先核对文件清单、摘要、类型和隔离安装，由维护者首次公开发布 @myaiworld/assets 1.0.0。只有 npm 归档与候选一致且安装通过，才将 Web、Council、官网锁定该精确版本，移除三端 CI 和主仓现行客户端的本地归档准备，保留历史重建和 world-node。分别回归构建、测试与浏览器入口。

按[业务 SDK 分发](../../requirements/technical/resource-packs.md#业务-sdk-分发)实施。复用仓根的 models、interface、mapArt、islands、样式与 schemas 入口，不搬迁系统美术。保留私有工作包，单独生成 1.0.0 候选清单。以已审核的 45cf296c 素材为基线，限定文件及摘要，隔离编译，禁止夹带旧 dist、投稿和未审文件。提供 Node 公开入口定位图标、样例及打包器，浏览器继续按子路径使用模型与校验器。对齐 Web 所用 game-core 0.3.1 和 protocol 0.2.1。system/terrain 山体和水面返回的模型类型引用公开 landscape 声明，严格 NodeNext 消费不得依赖源码相对路径。

验收覆盖独立 npm 安装、严格声明检查、浏览器打包、预览校验及独立内容修订，另在隔离 Web 副本回归。本轮先用候选包替换旧 Web 私包，复用已审核输入导出 /council 场景与 /branding 六个 SVG 数据 URL 与 /gateway 官网星球入口，删除 Council 同字节副本。渲染交互留在应用。[正式发布](../../verification/integration/sdk.md#素材-sdk-正式发布)核实后，主仓和三端 CI 已移除本地制包步骤。应用不得读取素材内部路径。world-node 已按 [WN-0013](../world-node/README.md#wn-0013) 迁移。

## 按任务阅读

- [动态资源十二轮实现](M002.md) · [加载与安全停用](resource-lifecycle.md) · [联合复验](../../verification/integration/resources.md)
- 创作者先读[哪些内容能独立更新](../../requirements/functional/community-assets.md#哪些内容能独立更新)，再看[小屋蓝图](resource-packs.md#单室小屋示例)和[装饰、模型、动画与特效示例](resource-packs.md#外观状态和动画示例)。
- 维护者以[技术要求](../../requirements/technical/resource-packs.md)为准。组织授权与建国规则见[发布方案](community-assets.md)。跨仓归属见[模块分工](../../architecture/repositories.md#素材独立仓规划)。字段示例和具体选型以实施评审为准。
- 测试前对照[当前实现](../../verification/assets/assets.md)，逐项保存[验收证据](../../verification/assets/resource-packs.md)。看板中的设计完成仅覆盖文档。

| 设计项 | 约束 | 实施入口 | 验收用例 |
| --- | --- | --- | --- |
| A1.1 | [格式准入](../../requirements/technical/resource-packs.md#a11-格式准入) | [容器与解码](resource-lifecycle.md#从字节到场景) | A1.1-01 至 04 |
| A1.2 | [声明式能力](../../requirements/technical/resource-packs.md#a12-声明式能力) | [构件与表现](resource-packs.md#官方提供的接口) | A1.2-01 至 03 |
| A1.3 | [版本与安全停用](../../requirements/technical/resource-packs.md#a13-版本与安全停用) | [停用与恢复](resource-lifecycle.md#安全停用与恢复) | A1.3-01 至 04 |
| A1.4 | [性能预算](../../requirements/technical/resource-packs.md#a14-性能预算) | [设备实测](../../verification/assets/resource-packs.md#设备实测) | A1.4-01 至 02 |
| A1.5 | [下载与缓存](../../requirements/technical/resource-packs.md#a15-下载与缓存) | [增量加载](resource-lifecycle.md#版本选择与增量加载) | A1.5-01 至 03 |
| A1.6 | [投稿与自动化权限](../../requirements/technical/resource-packs.md#a16-投稿与自动化权限) | [审核与隔离](resource-lifecycle.md#投稿预览与自动化隔离) | A1.6-01 至 04 |

## 实现与依赖

官方首页小屋、库存树木、平原地表、矿石、山体和水域可按清单独立更新。见[离线预览与批量更新](M002.md#m002-第十一至十二轮)、[本地联验](../../verification/integration/resources.md#m002-第十一轮)和[逐项边界](../../verification/assets/resource-packs.md#m002-最终验收)。季节和覆盖使用公开快照，未接实际气候。

[资源包与小屋示例](resource-packs.md) · [组织发布](community-assets.md) · [技术约束](../../requirements/technical/resource-packs.md) · 系统索引（`assets/system/README.md`） · 组织边界（`assets/organizations/README.md`）

## 对接前核对

[素材实现与迁移](../../verification/assets/assets.md) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## AST-0013

[官网河谷](../devops/website.md#ops-0008-官网河谷)使用固定种子生成地块、林地、河桥及建筑分层，复用 explorer、gestures 和官方 cottage。仅输出几何描述，官网负责时间、镜头和释放。核对 SDK 导出并运行 npm run check。

## AST-0014

[官网星球](../devops/website.md#ops-0010-官网星球开场)沿用河谷地块、木桥与路面，调整海岸轮廓，增加分面海洋和边缘云层。移除居民前方雾团。保持纯几何接口，官网负责球面投影与生命周期。核对 SDK 导出、素材检查及远近景过渡。

## AST-0015 游戏天气与球面

配合 [FE-0001 第四、五轮](../web/baseline.md#fe-0001-游戏对齐)，按[气候](../../requirements/functional/world/climate.md#后续前端与-3d-素材)与[大陆选择](../../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端)补齐游戏外观。system/effects 提供光色、风雨雪和球面着色器，system/terrain 在已有地表上叠加薄霜，schemas 仅扩展可选运行时环境。models.js 导出，无网络访问和地图判定。按当前地图海岸绘制示意球面，不读取未揭晓地块。验证日出日落、雨夹雪、雪优先于霜、地面与树冠独立、移动端批次与低动态降级、球面方向和未开放区域。

大陆远景在现有 system/maps 的已绘制图层叠加日照和云层，再画选择框和路径。按视口中心及四角取公开天气，不对未揭晓格调用地表接口。球面与大陆均由同一块的当地日内时间与日长决定日出、日落和太阳方向。

### 地块地界

[漫游面板与色系](../../requirements/functional/web.md#漫游面板与色系)要求漫游无地界。terrain/parcel 的 landscape 增加可选末参控制界桩和虚线，默认显示。保持接缝、连续地产和既有调用兼容，验证两种绘制输出。

## AST-0016

[地图](../web/map.md#fe-0021)的 drawTile 接受归属类别并保留旧布尔参数兼容。覆盖色位于地形和资源之间。地图角标与图例共用旗盾路径和覆盖色计算。公共山形与金色价签仅作图例说明，保持[私人挂牌规则](../../requirements/functional/web.md#fe-0023)。模型按每格归属设置底色、旗帜，独立导出定位标几何，Web 控制旋转和悬浮。用混合归属和无主中心测试。

## AST-0017

通过 models.js 输出 Canvas 星尘、揭晓和沙漏绘制接口。按格尺寸与时间采样，青蓝弧线和粒子汇聚到中心，四芒星脉冲。落沙结束后翻转半圈，默认周期 3.6 秒。静止时使用固定采样。Web 持有帧循环和[状态](../web/map.md#fe-0022)。

## AST-0018

地图角标仅按自有或其他私有绘制旗与盾。当前无有效挂牌数据，去掉其余价签。保留 24 款角色编号与已有动作，追加地图专用重心变化供[Web](../web/map.md#fe-0023)使用，核对首售状态无角标和静止姿态。

## AST-0020

[已确认范围](../../requirements/functional/community-assets.md#系统素材精修) · [约束](../../requirements/technical/resource-packs.md#精修与采样)。在 system 的 materials 与 geometry 复用色阶、面和枝干。terrain 按原地块构造分片线性坡面，按同一对角线取样。resources 分离命中与显示，characters 复用关节，effects 提供风和水纹。近景精修，远景压低面数。联验内置、目录、撤销与冰雪，按变更逐项审核 sdk-inputs.json，执行独立构建、审包及空项目复验。

## AST-0021

[需求](../../requirements/functional/community-assets.md#居民动作与分层地貌) · [技术边界](../../requirements/technical/resource-packs.md#居民关节与地表分层)。复开 AST-0020 的倒步回归。models.js 的 drawExplorer 保留 limb，增加可选分段绘制和姿态驱动。用支撑区间及步长确定鞋底轨迹，逐足采样，反求髋膝角，踝部补偿，手臂对侧摆动。跳跃和水深控制连续混合。原坐标驱动地表分区，既有品种和环境覆盖独立应用。水纹在原坐标采样，宿主传入可选人物扰动。校验 24 款、首尾相位、旧手势、地貌、精确摘要和隔离安装。

## AST-0022

[角色修订](../../requirements/functional/community-assets.md#可爱居民与平稳步态)。在 explorer 生成连贯发层、圆脸与服饰细节，stride 和 gestures 调整步幅、支撑与上身节奏。利用膝部弯曲和骨盆前后转动满足落脚距离，限制上身起伏。保留可选参数与旧四肢调用。更新受审输入摘要，单独制包。验证 24 款轮廓、足底和头部轨迹、旧动作及[本地联调](../../notes/assets.md#可爱居民与平稳步态)。

## AST-0023

[确认稿](../../notes/assets.md#轻快步态与连贯衣装) · [技术](../../requirements/technical/resource-packs.md#居民关节与地表分层)。更换衣装与袖裤截面，由可选接缝回调关联肘膝两侧，旧宿主有静态包覆。分别求腿长限制，支撑足滚动，臂腕分相。审包，逐款测足迹、关节与头高。

## AST-0024

[功能](../../requirements/functional/community-assets.md#ast-0024) · [约束](../../requirements/technical/resource-packs.md#ast-0024) · [七轮交付](../../notes/assets.md#制作顺序)。复用 Geometry、现有分段关节和 Babylon.js 9 WebGL 受信材质钩子。系统素材集中在 system，客户端保留现有灯光、相机、拾取和时钟。已发布兼容补丁 1.1.1。公开入口、声明式格式和游戏规则不变。

1. 以 1.1.0 为基准在仓外用原漫游样地留存对照。parcel 的最大轴偏移超过 16 米时抽稀细小地表装饰，保留主形与原随机位置，内置矿石按 near、far、hit 分绘。先比造型、面色和接触阴影，再比受信水纹与风动。样板通过后才推广。
2. 在 resources、terrain、materials、effects 和 characters 按原坐标、稳定槽位和时钟驱动外观，保留雪线、冰量、满冰与减弱动态回退。按原接缝和脚底验证 24 款。建筑、船、动物、群岛、神殿和二维表现复用既有构件、传入的图元和宿主变换。
3. 按[验收与交付](../../notes/assets.md#验收与交付)用 assets.test.mjs 复测稳定性、预算和兼容，审核 sdk-inputs.json，独立构建、打包、隔离安装。记录最终归档摘要、浏览器截图和计时。失败则停用候选，保留旧正式包与原锁。

当前系统图元、材质、插画、动作与细节分级已按上述方案接入 1.1.1。姿势和光点在已有时钟内变化，客户端继续控制采集、出生、淡出和拾取。见[七轮交付](../../verification/assets/README.md#ast-0024)及[跨仓验证](../../verification/integration/sdk.md#ast-0024)。

2026-12-27 · 按后续授权完成 [1.1.1 正式发布与应用引入](../devops/README.md#ops-0020)。保持验收包内容与公开接口。测试说明放在 system 指南，避免根 README 进入归档后改变已核验摘要。

## AST-0025

2027-01-01 · [坡地表达](../../requirements/technical/resource-packs.md#坡地表达)在 system/maps/tiles 按地类区分底色与坡纹，system/terrain/cover 按坐标稳定取样、沿坡附着。assets.test.mjs 验证绘制、起伏上界、远近和稳定性。更新 sdk-inputs.json 与 sdk-package.mjs，以兼容视觉修复 1.2.1-rc.0 隔离审包及预览。不发布。

[需求](../../requirements/functional/community-assets.md#ast-0025) · [约束](../../requirements/technical/resource-packs.md#ast-0025) · [看板](../../planning/boards/assets/README.md#ast-0025)

在 models.js 增加可选 surveyedSurface 入口，输入坐标、整备状态、四角、流向和邻域查询。terrain 以统一米制网格构建地表和水位，按水深裁切岸线，输出与三角面一致的采样及共享法线。effects 提供沿流场平移的 GLSL，沿用 Web 的 Babylon.js WebGL 渲染路径，宿主管理时钟、网格、材质与释放。详见[衔接约定](../../notes/assets.md#高度和水口如何衔接)。保留旧地块和官网接口。根测试覆盖几何与水文，校验 sdk-inputs.json，运行 npm run check、npm run sdk:check 和隔离预览。相对 1.1.1 兼容新增。[1.2.0 已发布并回读](../../verification/assets/README.md#自然环境精修与正式归档)。

### 自然环境七轮精修

2026-12-31 · [已确认画面](../../requirements/functional/community-assets.md#连续地形自然环境精修)沿用 [AST-0025 技术边界](../../requirements/technical/resource-packs.md#ast-0025)。复用 system/terrain、resources 和 effects。按以下次序验收。

1. 地表根据原坐标连续分区，草甸有成片的草丛、灌木、花和露土。沙地有风纹与砂砾，雪盖和泥土抑制草花。整备保留平整核心。
2. 树木用现有稳定槽位变化枝干和冠幅，保留官方树种与冬季挂雪。树根、树冠有接触阴影和风动层次。
3. 山体依坡度、实际海拔、雪线与公开积雪做岩层、断面、山脊、碎石和背光。共边顶点、法线、颜色一致。
4. 岩矿沿断面显露矿脉，晶簇有不同朝向和高光，零晶体品种不长晶体。采集和远景仍复用原槽位。
5. 河岸与湖海边缘按岸距分布湿石、砂砾和芦苇。浅水保留水底层次，急段强化落水和泡沫。复测四向水纹及冻融。
6. 受信材质保留固定树根和分层风动，日照、环境遮蔽和远处雾色与现有天气输入协作。保持减弱动态和旧调用。
7. 相同输入对照近远景，远景裁减细节并保持地形、水位和采样一致。以 1.1.1 对比导出、旧调用和旧路径，候选按实际近景、全景、窄屏对照测试与独立安装。SDK 限定 @myaiworld/assets 1.2.0。本轮授权测试后提交、推送 Assets，按 [OPS-0020](../devops/README.md#ops-0020) 在 main 同一提交通过 CI 和只读演练后推送 assets-sdk-v1.2.0，检查正式归档、来源、独立安装和 npm latest。保留旧包，应用不随发布部署。

2026-12-31 · 按用户确认更新引用层。四仓在核对正式摘要和独立安装后从 npm 锁定 1.2.0。[Web](../web/README.md#fe-0048) 接入漫游，[Council](../council/README.md#co-0034)、[world-node](../world-node/README.md#wn-0024) 与官网保留原公开入口，分别跑完整检查，官网另测浏览器。按[联验记录](../../verification/integration/sdk.md#ast-0025)归档，回退时还原各自调用和原锁。
