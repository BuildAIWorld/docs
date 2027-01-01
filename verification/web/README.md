# Web 前端验证

## FE-0053

2027-01-02 · [Assets 1.3.1 正式安装](../integration/sdk.md#解耦正式包四端接入)。169 项测试、普通构建、Pages 入口校验和保留资源目录的直连构建通过。verify-dev 在现有 9944 读到 ABI 43、9 个中心、374 格。4177 访客入口使用新构建，四种地图画法可切换，无页面报错。Chrome 的 test/ui.html 在 320×568、390×844、844×390、1280×800 分别通过 862、862、902、902 项断言。

## FE-0044

2026-12-29 · [同链联验](../integration/sdk.md#bc-0630) · [游戏](http://127.0.0.1:4177/#/vara) · 正式锁执行 npm ci、check、Pages 与直连构建。150 项通过，直连重建时再次测试，读取 ABI 38、修订 7、网格 2、地表 6 和 4 亿容量。Chrome 1366 × 900 与 390 × 844 实读共享 9944，12 个发源地、无主与挂牌图例、首个发源地的“公开出售 · 可采集”及合计库存 1558 / 550 一致。小屏上展开的预览工具会遮到部分地图，可关闭预览。无玩家写入。

## FE-0043

2026-12-29 · [隔离联验](../integration/sdk.md#bc-0629) · [地图与地块详情](https://github.com/BuildAIWorld/web/tree/main/src/features/genesis)使用隔离候选依赖，`npm run check` 150 项通过，含五语图例。Pages、静态直连构建通过，有大包体提示。未连接真实钱包，未做本轮手机截图或成交回执验收。

## FE-0042

2026-12-29 · [联合验证](../integration/sdk.md#bc-0628)。npm ci、check 150 项、Pages 和直连构建通过，预检 ABI 37、修订 6、网格 2 和地表 6。实际 Chrome 连接 9944，展示 12 个发源地。游客选择 (-91,-80) 后看到 9 格、地块码 7zzzzm92、地形及两类资源，未触发签名。快照 world 按创世哈希与注册表拼接核对，独立记录 SDK 世界根。

## FE-0041

2026-12-28 · [候选 SDK 视口、展示码和探索](../../development/web/README.md#fe-0041) · [隔离条件](../integration/sdk.md#bc-0626)。useGenesis、atlasData 和 Wilderness 直接读取候选视口、全局已揭晓数与地址工具。检查零键、越界选格、跨原中心区通勤、价格更新和剩余容量。更新旧坐标与总数夹具后 `npm run check` 150 项通过，build:pages 和 build:static 均通过。未对未部署的新世界做浏览器验收。

## FE-0040

2026-12-28 · [地块地址、视口和探索边界](../../development/web/README.md#fe-0040) · [隔离环境与限制](../integration/sdk.md#bc-0625)。useGenesis、atlasMap、Wilderness、travel 和 viewport.test.ts 覆盖合并请求、局部视口、全局数量与越界行程拒绝。原锁和隔离候选的 `npm run check` 各 150 项通过，候选另过 Pages 和直连构建。未对新合约做浏览器验收。

## FE-0039

2026-12-28 · [游戏端](../../development/web/README.md#fe-0039) · [同链联验](../integration/sdk.md#bc-0621)。Vara 5.0.0 与 Game Core 0.6.0，Node 24.18.0。npm ci --ignore-scripts、npm run check（148 项）、带 README 指定 VITE_WEBSITE_URL 的 build:pages 隔离检查与 preview:direct 静态构建均通过。首轮遗漏该构建变量，按说明设置后通过。Vite 仍有大分块提示。test/verify-dev.mjs 读到地表 5，(−100, −97) 河口向东，出口 2.8 m。

在 4177 使用 Chrome 简中访客，从创世发源地 01 到 (−102, −91)，五名居民。点击 (−104, −91)，桌面 1440 和窄屏 390 均读到河流、地面 2.6 m、起伏 0.3 m、水位向南从 2.6 到 2.5 m，页面宽度未超出视口。旅程测试覆盖第二次取样后待证、超时和跨客户端水口缓存隔离。另在 390 像素宽的合成页面切换五种语言和登记、取样、等待、离线、超时、揭晓六种状态，待证提示无水平溢出。浏览器本轮没有签名，3D 模型和旧世界没有迁移。

## FE-0038

2026-12-27 · [Game 钱包与账户展示](../../development/web/README.md#fe-0038) · [联合环境](../integration/sdk.md#bc-0617)。npm run check 通过 146 项、类型检查与普通构建，build:static 直连和 build:pages 隔离检查通过。test/direct.test.ts 验证钱包别名、完整复制值和原始证明字段。导航测试发现离线示例缩写需保留，已恢复兼容并复验。未使用真实钱包。

## FE-0035

2026-12-27 · [9d019f3](https://github.com/BuildAIWorld/web/commit/9d019f3b4f21ebf40c4f5f0772ec92eaa56b99fb) · [CI 与 Pages](https://github.com/BuildAIWorld/web/actions/runs/52053966362)。干净安装、类型、145 项测试、普通构建、指定官网地址的 Pages 构建和直连预检通过。覆盖精确 12 格、按顺序 13 格、步数超限和降额拒绝。见[联合验收](../integration/capacity.md#bc-0616)。

## FE-0034

2026-12-27 · [单钱包联合启用](../integration/sdk.md#单钱包联合启用)。类型检查、普通构建、145 项测试、直连构建、DEV 预检及 Chrome 游客选点通过。出生签名只验证预览与拒签。待用户验收。

[验收索引](../README.md) · [看板](../../planning/boards/web/README.md) · [实现边界](../../development/web/README.md) · 源码说明（`web/README.md`）

在 `web/` 运行 `npm run check`。各次复测的版本、环境和未覆盖项见对应记录。

自动化测试（`web/test/README.md`）覆盖会话、地图、导航和角色等场景。[原有素材迁移](../assets/assets.md#本地迁移验证)有本机浏览器检查记录。下一轮须明确桌面、手机和目标链部署环境。

<a name="fe-0028"></a><a name="fe-0027"></a><a name="fe-0026"></a><a name="本机-dev-切换复测"></a>

**[链 SDK、素材与世界版本](client.md)**　FE-0026 至 FE-0028，含部署切换与旧版本拒绝。

<a name="m005"></a><a name="fe-0020-回执复核"></a><a name="漫游面板与色系"></a><a name="跨格面板稳定性"></a><a name="面板与色系初验"></a><a name="钱包分区与无边框焦点"></a><a name="居民档案位置卡"></a><a name="居民档案出生证常显"></a><a name="fe-0021"></a><a name="fe-0022"></a><a name="fe-0023"></a><a name="fe-0021-地图图例"></a><a name="大陆地块操作卡"></a><a name="fe-0024"></a><a name="fe-0025"></a>

**[探索、报价与交易回执](map.md)**　M005、FE-0020 至 FE-0025 及同期面板回归、[FE-0036 漫游购地卡](map.md#fe-0036)、[FE-0037 地图选格上限](map.md#fe-0037)。

<a name="fe-0017"></a><a name="fe-0018"></a><a name="fe-0019"></a><a name="钱包弹窗复测"></a><a name="大陆浮动控件复测"></a><a name="深海柔光复测"></a><a name="大陆离线复测"></a><a name="统一加载与地块访问复测"></a><a name="地块视角工具精简复测"></a><a name="萤光凝聚与文字选取复测"></a><a name="连续漫游与渐进加载复测"></a><a name="大陆居民标记与俯瞰操作"></a><a name="俯瞰镜头连续跟随"></a>

**[首页、公共控件与连续漫游](interface.md)**　FE-0017 至 FE-0019 的视口、输入和动效复测。

<a name="fe-0001"></a><a name="fe-0016"></a><a name="m004-客户端联验"></a><a name="fe-0016-居民服务重复显示"></a><a name="fe-0016-暂缓工坊和治理"></a>

**[游戏接入与静态直连](world.md)**　FE-0001、FE-0016 与 M004 客户端联验。

<a name="fe-0002"></a><a name="fe-0003"></a><a name="fe-0004"></a><a name="fe-0005"></a><a name="fe-0006"></a><a name="fe-0007"></a><a name="fe-0008"></a><a name="fe-0009"></a><a name="fe-0010"></a><a name="fe-0011"></a><a name="fe-0012"></a><a name="fe-0013"></a><a name="fe-0014"></a><a name="fe-0015"></a>

**[资源更新与地图预览](resources.md)**　FE-0002 至 FE-0015 的浏览器覆盖。

## FE-0029

2026-12-26 · [地块表面与动态渲染](../../development/web/README.md#fe-0029) · [联验环境](../integration/sdk.md#系统素材精修)。npm run check 139/139，含类型与常规构建。build:static 与设置 VITE_WEBSITE_URL 为官网后的 build:pages 通过。parcel.test.ts 验证平地、斜射、左右脚、整地与岸线缓存。water.test.ts 验证首次环境快照先于清单、后续更新与撤销。保留树木、地表、水域及坏件撤销原断言。

- 在 940 × 530 的 Chrome 画布挂载实际 mountParcel，中心周围 25 格，水域零库存，其余每格 5 木 2 矿。点击木矿、切换俯瞰与跟随六次后网格和材质均恢复 70。按 Shift 与 D 由 (0,0) 经过 (1,0)、(1,−1) 两块高程 4，抵达 (2,−1) 整地，再用 Shift 与 A 返回。533 帧，帧间隔 P95 16.7 毫秒，定位点最高 1.773 米，逐帧与表面采样差为 0。跨格后缓存额外保留一个禁用的中心格，返程网格和材质各 76，卸载后引擎归零。减少动态效果时，加载稳定后半秒内帧号不变。
- 用本地 Vite 加载 test/ui.html?owned#walk 与 ?night#arrival，资源请求返回 404。1280 × 800 桌面版从 #32896 越过水面到 #32898，390 × 844 触屏视口检查减少动态效果和出生画面。均使用内置回退，无脚本报错。未连接真实服务、签名或改变库存。

## FE-0030

2026-12-26 · [实现方案](../../development/web/README.md#fe-0030)。复开 [FE-0029](#fe-0029) 的角色问题。character 适配可选关节，locomotion 和 parcelScene 按碰撞后、换原点前的水平距离推进。Space 与落脚、视线、阴影分别取高。scenery 绑定人物水纹，neighbors 根据实际行程驱动步幅。

正式 1.0.1 和隔离素材候选两次 npm run check 各 142 项通过，含类型、构建、跨格、触地、涉水及满冰测试。候选 build:static、build:pages、verify-dev 通过。新增 test/roam.html 与 roam.ts。Chrome 本地 950 × 600 采样，长按只跳一次，最大起跳高度约 0.862 米，影子高度偏差小于 0.000001 米。减少动态时约 0.276 米，水上静止后停止连续重绘。验证输入框、俯瞰固定高度、Shift 跑跳跨格入河、游泳禁止再跳和返回陆地。连续切换 4、13、20、24、1，加载完成后均为 63 网格、63 材质、1 引擎。另测 980 × 700、390 × 844 的样地与切换水型和冰量，未见页面或着色器错误。见[联合运行](../integration/sdk.md#漫游姿态与地貌联验)。

## FE-0031

2026-12-26 · [方案](../../development/web/README.md#fe-0031)。复开 [FE-0030](#fe-0030) 节奏。locomotion 和 parcelScene 共享速度和连续跑步权重，character 保留旧版适配。portrait 按头部实际边界缩放，修正 20 号帽尖进入 14 号格子。912 × 608 选人图集按每格 152 像素读回，24 款可见像素均从第 5 行或其后开始，鞋底均落在第 137 行，行号从零开始。

正式素材 1.0.1 与本轮隔离候选的 npm run check 各 143 项通过，parcel.test.ts 覆盖 24、60、120 次每秒更新下的起停、切换与稳态速度。候选以 README 中的 VITE_WEBSITE_URL 重跑 build:pages 通过，build:static、verify-dev 通过。构建仍提示部分分块超过 500 kB。Chrome 测试了点地、左右移、急停、跨格跳入河中、游回陆地、焦点、俯瞰、局部冰与满冰、减弱动态、伐木和 13、18、20 号坡地行走。正常跳跃峰值 0.862 米，减弱动态 0.276 米。连续切换 4、13、20、24、1 后各轮均为 63 网格、63 材质与 1 引擎，未见控制台或页面错误。见[本地联验](../integration/sdk.md#可爱居民与平稳步态联验)。

## FE-0032

2026-12-27 · Web e8aa823 锁定素材 1.1.1，146 项测试和三种构建通过。46 张固定镜头、拾取与 DEV 地图和漫游复验通过。见[正式包联验](../integration/sdk.md#ast-0024)。

2026-12-27 · 锁定 1.1.0 后接缝测试不再跳过。正式包样地复测点地、急停、坡面、跨格跳水、游回岸上、换人和减弱动态。见[素材发布联验](../integration/sdk.md#素材正式版与四仓升级)。

2026-12-27 · [方案](../../development/web/README.md#fe-0032)。复开 [FE-0031](#fe-0031) 的漫游速度与衣装联动。locomotion 调整走跑速度和划臂周期，character 在关节两侧复用顶点缓冲，按关节夹角的一半转动接缝。parcel.test.ts 检查移动、起停与换挡。character.test.ts 在 Babylon NullEngine 取 1 号角色 72 个姿态，双肘和双膝交界顶点的世界坐标配对距离小于 0.000001。npm run check 在正式素材 1.0.1 通过 144 项，旧包缺少分段关节，跳过该接缝用例。隔离候选通过全部 145 项。候选 build:pages、build:static 与 verify-dev 通过，仍有分块超过 500 kB 的构建提示。

Chrome 检查点地、反向、急停、跨格跳水与上岸、输入框焦点、俯瞰、冰面、伐木和 13、18、20 号坡面行走。正常和减弱动态下原地起跳峰值分别为 0.862 和 0.276 米。连续切换 4、13、20、24、1 号后每次均为 63 个网格、63 个材质、1 个引擎。选人图集 24 格最上方可见像素行号不小于 5，脚底均在第 137 行，行号从零开始。见[本地联验](../integration/sdk.md#轻快步态与连贯衣装联验)。

## FE-0033

2026-12-27 · 动态额度、保留选择、延迟报价和八目标购地已验证，公开预览已部署。 [执行记录、环境与未覆盖项](../integration/capacity.md) · [工作项](../../planning/boards/web/README.md#fe-0033)。
