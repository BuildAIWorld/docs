# Web 前端开发指南

## FE-0056

[BC-0640](../blockchain/contract-domains.md#bc-0640) 经 npm 回读后锁定 Vara 11.0.0。在地图显示「帮我选出生地」，每次使用 SDK 读取随机坐标并跳转。连续点击以上一次成功结果为排除项，手选优先。切换后清除确认，校验水上落点及未揭示格。

## FE-0054

[PKG-0014](../packages/README.md#pkg-0014) 正式回读后精确锁定 Game Core 0.10.0，清装、校验类型、测试并重建。保留现有路由和身份规则，复验直连服务与公开构建隔离。

按 [BC-0639](../blockchain/deployments.md#bc-0639) 在 npm 正式回读后精确锁定 @myaiworld/vara 10.0.0。用 /game 读取正式 DEV，按地表协议启用地貌、水口、邻环和通勤校验，保持世界分隔。检查地图、报价和签名相关单测、类型、公开构建与本机 4177 直连预检。

## FE-0053

按[本轮正式分发](../devops/README.md#ops-0020)在公开回读通过后精确锁定 Assets 1.3.1，核对清装文件与正式包，移除素材带入的旧游戏库。保留 Game Core 0.8.0、Protocol 0.3.0 与 Vara 9.0.0。验证普通、Pages、直连构建和玩家入口，沿用现有地形和地图样式。

## FE-0050

按 [BC-0638](../blockchain/deployments.md#bc-0638) 与[发布范围](../../notes/deployment.md#abi-43-sdk-发布与三端接入)，正式回读通过后精确锁定 Vara 9.0.0。直连地图使用 /game 的 surveyTiming 读取本轮取样、自动揭晓和到期块。未开轮或无时间证据时不推算超时。五语同步提示。验证可配置窗口、到期前一块与到期块、清退入口、购买与探索、公开构建隔离及 4177 预览。

## FE-0048

2027-01-01 · [坡地与操作条](../../requirements/technical/web.md#坡地与操作条)取代下方历史岩石碰撞方案。engine/survey 统一跳过坡地 details，parcelScene 移除岩面入场、滑移与相机检测，保留原树矿与地表检测。FE-0019 复用 ui/controls、genesis 的 LandVisit 与样式，区分键盘、触摸和链接。用 test/parcel.test.ts 与浏览器验证跨格、资源、焦点、收起和 320 像素宽操作条。

2026-12-31 · 修复 (86,85) 陡坡穿模。按[漫游动作](../../requirements/functional/web.md#漫游动作)保留碰撞和采集优先，Web 依据已渲染的坡面大块岩石检查入场、行走、点地和跟随视线。格心被占时在同格就近找落脚点。石屑不封路，保持地块边界、共享角高和采集槽位。按[漫游面板与色系](../../requirements/functional/web.md#漫游面板与色系)复测收起时状态和地块编号各占一行，保留展开布局和五种语言。

[连续地形与定向水流](../assets/README.md#ast-0025)已按 [1.2.0 正式包](../../verification/integration/sdk.md#引用层升级)接入。genesis 在同一最终块取已揭晓窗口与相邻记录，按世界和版本缓存，独立于气候请求。过期响应丢弃，缺失时保留有效窗口或加载提示。app 传递只读地表，engine 按场景共用基准绑定网格、材质和采样，重定位时保持相位。核对脚底、相机、射线、树矿、冰面和涉水，按[验收表](../../notes/assets.md#验收与分阶段交付)做浏览器回归。

地形 7 的 visitSurface 将 5 × 5 与外围一圈分开。只按已揭晓格、世界、客户端、地形版本和整备状态更新几何输入，库存另行刷新。survey 按窗口与外观共享 surveyedSurface，海平面为零点。地表法线、树矿、水面、步态与碰撞共用 SDK 几何，镜头和脚底跟随实际高度，满冰或减弱动态时停浪。见[本机验证](../../verification/web/README.md#fe-0048)。

## FE-0047

[开放世界地图取景与按视口加载](map.md#fe-0047) · 首屏、跨片和弹性边界。

## FE-0046

[创世发源地自适应网格](../../requirements/functional/web.md#创世发源地自适应网格) · OriginDialog 根据 centers.length 计算列数。除单中心外，依次比较 2 至 4 列中可整除的行列差，无解时取中心数平方根向上取整，最多 4 列。origins.css 在宽度大于 765 像素时使用该列数并等分隐式行，含矮屏。沿用 centers 与人口数组的索引关系，保留窄屏规则。在 web/test/ui.html 核对五语、单中心、方阵、矩形与末行空位。

## FE-0045

[ABI 42 接入](../blockchain/deployments.md#sdk-正式发布与消费) · 正式回读后精确锁定 Vara 8.0.0。使用 /game，预检修订 8、ABI 42、地形 7、Grid 2 和四亿配额。核对九处出生点、地图与库存、共边探索、购买规则、旧报价隔离和公开构建。重建 4177 直连。

## FE-0044

[ABI 38 正式换版](../blockchain/deployments.md#bc-0630) · Web 锁定 Game Core 0.8.0 和 Vara 7.0.0，验证首售状态、创世地块读取、五语图例、静态构建和 4177 直连。按[发布顺序](../../requirements/technical/README.md#合约与客户端发布顺序)执行。

## FE-0043

[ABI 38](../blockchain/frontier.md#bc-0629) · 地图、选格和漫游按产权和期限显示操作，创世直接开放。无主地保留底色，价签只指业主挂牌。公开期可同时报价购买和采集剩余资源，交易由 SDK 重查。 [本地验证](../../verification/web/README.md#fe-0043)。

## FE-0041

[ABI 37](../blockchain/frontier.md#bc-0626) · 新世界只使用 SDK 提供的视口、总量、坐标及八码定位，核对路径、出生与未载入边界。 仅本地隔离测试。

## FE-0040

[BC-0625 本地特许](../blockchain/frontier.md#本地联调边界) · 通过 /game 读取视口，随地图移动请求，显示地址并支持八码定位。区分未载入与未揭晓，按快照总量显示进度和限制探索，不推测区外路径。复测旧锁、边缘和跳转。

## FE-0039

[BC-0621](../blockchain/frontier.md#bc-0621) · 游戏锁定 Vara 5.0.0 与 game-core 0.6.0，展示封单、等待证明和揭晓状态，对照已揭晓地块、河口与原始地形。检查新世界缓存边界、中文展示、构建和地图浏览。

## FE-0038

按[统一钱包地址](../../requirements/functional/client.md#vara-钱包地址)锁定 [Vara 4.1.0](../blockchain/README.md#bc-0617)。/game 的 address 负责 Vara 展示和缩写，钱包选择仍交给原账户对象。复制完整 SS58，出生证明中明确标注的 Hex 与程序、消息、居民 ID 保留原值。核对钱包样例、普通站、直连及 Pages 隔离。

## FE-0035

[BC-0616](../blockchain/capacity.md#bc-0616) · Web 使用 /game 快照中的单笔格数和通勤步数。12 格内精确规划，超过时明示按选地顺序逐段寻路并复核整条路径。超限保留选择，可调整顺序或拆单。目标多于 8 或已知地图至少 1024 格时优先使用工作线程。见[验收](../../verification/web/README.md#fe-0035)。

[技术方案](../README.md) · 源码说明（`web/README.md`） · [看板](../../planning/boards/web/README.md) · [验证](../../verification/web/README.md)

核对链版本和可见地块快照后渲染。界面状态不能授予资产或交易权限。系统模型由素材模块维护。

## FE-0028

Web 从 npm 锁定 @myaiworld/assets 1.1.1。Vite 图标与离线测试通过 /node 的 icons、sample、packer 和清单工具读取。CI 从锁文件独立安装。验收包括干净安装、类型、测试、直接与 Pages 构建及图标访问边界。见[同仓发布方案](../assets/README.md#ast-0019)。

## 实现与依赖

[玩家入口](integration.md#玩家入口迁移)使用链 SDK 的 `/game`。FE-0001 的五轮联调保留为早期接入记录。

应用入口（`web/src/README.md`） · 引擎（`web/src/engine/README.md`） · 测试（`web/test/README.md`）

## 对接前核对

[首页与大陆方向](../../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 专题索引

<a name="玩家入口迁移"></a><a name="fe-0027-玩家端解耦待确认"></a><a name="fe-0026-vara-world-v4-对齐"></a><a name="fe-0016"></a>

**[链 SDK 与客户端接入](integration.md)**　玩家入口、World v4 和直连构建。运行时切换部署仍待确认。

<a name="m005"></a><a name="fe-0020-回执复核"></a><a name="漫游面板与色系"></a><a name="fe-0021"></a><a name="fe-0022"></a><a name="fe-0023"></a><a name="fe-0024"></a><a name="fe-0025"></a>

**[探索、购地与交易反馈](map.md)**　从行程、逐格成交到回执复查。

<a name="fe-0017-游戏首页"></a><a name="fe-0018"></a><a name="fe-0019"></a><a name="大陆地块操作卡"></a><a name="钱包分区"></a><a name="连续漫游与渐进加载"></a><a name="大陆居民标记与俯瞰操作"></a>

**[首页、钱包与连续漫游](interface.md)**　组件、镜头、居民标记和地图操作卡。

<a name="浏览器工程"></a><a name="fe-0015-公开地图预览"></a><a name="fe-0001-游戏对齐"></a><a name="地块环境采样"></a><a name="居民服务"></a><a name="地表显示与核对"></a><a name="探索轮次与新地形接入"></a>

**[早期地图与世界接入](baseline.md)**　保留代理、公开预览、FE-0001 和地形改造的原始范围。

## FE-0029

[已确认范围](../../requirements/functional/community-assets.md#系统素材精修) · [约束](../../requirements/technical/resource-packs.md#精修与采样)。通过 models.js 适配 parcelScene、parcelStream 与附近居民，统一坡面采样、资源选择与相机定位。场景管理材质、时间和释放，平面及静帧回退。sceneTrees 挂载即传入已知公开环境，缺清单时也能替换内置地表与冰雪，仍按视图组撤销。验证地块过界、首次显示、拾取、更新、回退、缩放及减少动态效果。

## FE-0030

[漫游动作](../../requirements/functional/web.md#漫游动作) · [素材约束](../../requirements/technical/resource-packs.md#居民关节与地表分层)。复开 FE-0029 的步态联调。engine 通过可选关节能力构造节点，用碰撞后位移推进相位，坐标换原点不计里程。控制 Space 边沿、跳跃时间、落地与水面过渡。阴影与视线独立取高，水面按原坐标接收扰动。正式包保持原入口，候选隔离构建。复验[跨格、输入、回收和侧面动作](../../notes/assets.md#交付范围与验收)。

## FE-0031

[平稳漫游](../../requirements/functional/web.md#平稳漫游)。在 engine 统一点地和键盘速度，按时间插值走跑权重，用碰撞后的位移和当前步幅推进相位，复用现有镜头与减弱动态。选人图集根据姿态后的实际头顶高度，等比缩放超出格子的造型，保持脚底对齐并检查相邻格。测试急停、跨格、换挡、起跳、游泳和旧版回退，用[隔离候选](../../requirements/technical/resource-packs.md#居民关节与地表分层)在游戏与样地复查。

## FE-0032

[确认稿](../../notes/assets.md#轻快步态与连贯衣装) · [技术](../../requirements/technical/resource-packs.md#居民关节与地表分层)。更新地块速度、步长与游泳周期。在 character 中把上下两段交界顶点转到关节夹角的中间平面，复用缓冲和现有节点。核对旧包、候选包、姿态接缝、跨格和回收。

## FE-0033

按[可治理的批量限额](../../requirements/functional/land/frontier.md#可治理的批量限额)消费当前 Vara SDK 的世界、开轮版本、余量和购地上限。地图与交易确认显示已选、个人上限、整轮使用及剩余、人数、个人可报数量。剩余土地也约束可选范围。额度变化保留选择、清除无效报价，超出购地限额的发现列表须手选。动态上限显式传给 [game-core](../packages/README.md#pkg-0005)，大图购地计算移到工作线程，最终路径仍由 SDK 复验。回归普通、直连和 Pages 构建及[联合验收](../../verification/integration/capacity.md)。
