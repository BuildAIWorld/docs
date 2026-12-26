# 探索、报价与交易回执

[返回 Web 前端验证](README.md) · M005、FE-0020 至 FE-0025 及同期面板回归。

## M005

2026-12-23 · 地图和 3D 到场购买、逐格回执、前缀重连与余额。见[本地 DEV 复验与边界](../blockchain/M005.md)。

### FE-0020 回执复核

2026-12-23 · [复核范围](../../development/web/map.md#fe-0020-回执复核) · Web 基线 d00414a 加工作区修订，blockchain 87c158b。使用本机 game-core 与链包构建。按世界与原付款人分别保留最近一次观察到的探索、购地编号，避免其他操作覆盖。历史查询使用同一最终块。初储待交付时保留只读画面，购地回执迟到时提示先查原单。

- Web 的 `npm run check` 和主仓 `preview:direct` 重建均通过 125 项测试。新增用例核对封单、等待结算、超时、居民永久编号、部分成交与售罄、刷新及换付款人或世界。Vite 提示部分分块大于 500 kB。
- 持久 9944 沿用原数据库启动，4177 重启。比对静态产物与 [M005 清单](../blockchain/M005-evidence.json)，首块、Registry、世界和 7 个程序代码 ID 一致。桌面 Chrome 1440 × 960 在 #49418 读取 v28、108 格与 12 个发源地。断网重连、错链拒绝、通用地址恢复、Vara 地址复制、可用余额、隐藏工坊治理及模拟拒签通过。390 × 844 触屏模拟在 #49424 打开地图与 3D 地块 10719，地表 4，坐标 (95, −87)，无页面异常。
- 以 [隔离 DEV 记录](../blockchain/M005.md#八项核对)中 6 单回放五种语言的实际展示函数。#219 两格购入，路费 0.0004、应退 1 TVARA。#223 全部售罄后仍到场，路费 0.00015。#227、#231 原地不动。应退独立于付款明细的待支付、已发送与已入账。
- 本次未新增链上订单，未使用玩家钱包。历史订单与过期场景用测试数据和既有记录复算，未再次注入节点故障或延迟交付。浏览器记录仅覆盖本设备观察到的最近一笔同类订单。未验证手机真机、跨设备找回或全部生态素材与原生树群的一致性。

### 漫游面板与色系

#### 跨格面板稳定性

2026-12-23 · FE-0019 · [连续漫游](../../requirements/functional/web.md#连续漫游与渐进加载)及[面板规则](../../requirements/functional/web.md#漫游面板与色系)。LandVisit.tsx、visit.css 保留天气、高程、连片土地与通勤区空间，采样前不复用旧格读数。

Chrome 在 test/ui.browser.tsx 的 ?owned#walk 中模拟 300 ms 延迟。逐帧记录 #32896 → #32895 → #32896 → #32897，修复前桌面高度 343 → 298 → 343 px。修复后 1280 和 320 px 视口展开分别保持 264 × 362、208 × 324 px，资源行偏移分别保持 210、186 px。390 px 视口收起保持 194 × 128 px。npm run check 通过，含 125 项测试。未用真实链路和手机真机复测。

#### 面板与色系初验

2026-12-23 · FE-0019 · [规则](../../requirements/functional/web.md#漫游面板与色系) · [方案](../../development/web/map.md#漫游面板与色系)。web 的 npm run check 类型、构建和 125 项测试通过。Chrome direct 模式 test/ui.html 桌面 374 项断言通过，覆盖 controls 的色系继承、覆盖、加载与已有组件回归。

test/ui.html?owned#walk 在 1180×760、390×844、740×360 检查自有地徽标和通勤回调。按下态为深棕文字和橙色渐变，桌面跨入公共地变回深海色。手机默认收起，展开后无横向溢出，短横屏可纵向滚动，帮助可打开。test/ui.html?owned#resident 在桌面和手机显示库存木材 24 与矿石 8。实测[视角显隐](../assets/README.md#地块地界)。未做真机、真实链通勤和签名，待验收。

2026-12-23 · FE-0019 地块标题悬停复测。visit.css 取消折叠按钮的背景滤镜和提亮。桌面 Chrome 下 #walk 及 ?owned#walk 标题悬停前后截图逐字节一致，点击均可收起。仅复测 CSS 交互。

### 钱包分区与无边框焦点

2026-12-23 · FE-0018、FE-0019 · [钱包分区](../../requirements/functional/web.md#钱包分区) · [共享控件](../../requirements/functional/web.md#游戏共享控件)。

- web/src/features/genesis 的 ResidentPanel、ResidentTransfer 和 LandVisit 接入钱包分区、四步交接与盾形小屋徽标。web/src/ui 共享样式、地图与护照去除焦点外圈。Chrome 检查实际语言选择及 test/ui.html?owned#walk 的视角切换，常规模式两者无外圈，Tab 有内部反馈，强制高对比语言控件保留系统描边。
- web/test/ui.browser.tsx 在 1280×800、390×844、320×568、844×390 各通过 439 项断言。五语覆盖档案凭证、库存、设置、四步交接、未勾选禁签、返回复核及模拟待签收。另测撤销报价、重复提交、超时和拒签提示，?incoming#resident 模拟签收与拒收。未发真实交易，未验实体手机或浏览器钱包插件。
- Web 类型检查、常规构建、125 项单测、Pages 构建及入口隔离检查通过。构建有分块体积提示。

### 居民档案位置卡

2026-12-23 · FE-0019 · [钱包分区](../../requirements/functional/web.md#钱包分区)。web/src/features/genesis 的 ResidentPanel、residentCopy 和 resident.css 用无边框卡片分开地块、更新区块、位置版本和控制权版本，凭证保留全值。web/test/ui.browser.tsx 以地块 11356、更新区块 50583、位置版本 4、控制权版本 1 校验五语显示。Chrome 1280×800、390×844、320×568、844×390 各通过 444 项断言，桌面与 320 像素窄屏另用模拟剪贴板验证 137 字符的 ID 原样复制，无横向溢出。Web 类型检查、构建、125 项单测通过。未连接真实钱包或真机。

### 居民档案出生证常显

2026-12-23 · FE-0019 · [需求](../../requirements/functional/web.md#居民档案出生证常显) · [方案](../../development/web/interface.md#钱包分区)。web/src/features/genesis/ResidentPanel.tsx 和 resident.css 移除出生证收起状态和出生地行底色，编号下增加所属钱包。web/test/ui.browser.tsx 使用不同的当前地址与原签名地址，验证出生记录独立折叠、缩略图和返回出生地路由。Chrome 五语，1280×800、390×844、320×568、844×390 各 474 项断言通过。桌面与窄屏模拟剪贴板核对编号及两类完整地址，320 像素拒写时可手选全部 64 字符。同步工作区配套客户端依赖后，类型检查、构建与 126 项单测通过，5198 直连 DEV 游客地图可打开。未使用真实钱包或手机真机。

## FE-0021

2026-12-23 · [方案](../../development/web/map.md#fe-0021)已实现，待用户验收。Node 24.18.0，主仓 npm run build:client 依次构建共享包、素材、Vara 与客户端。类型、生产构建及 Web 127 项测试通过。atlasData.test.ts 验证顺序、折返、删除和报价线。开发服务 test/ui.html#atlas 使用模拟居民和地表，内置浏览器 1280×720 连加三点、重连、报价实线与编辑，390×844 检查重排与清空。test/ui.html?night#atlas 检查满云午夜实色、待售价签、旋转锚点和单点报价。未使用真实钱包或提交交易。真机、五语逐屏、真实账户切换及减少动态效果未逐项实测。

## FE-0022

2026-12-23 · [方案](../../development/web/map.md#fe-0022)已实现，待用户验收。Node 24.18.0，主仓 npm run build:client 依次构建共享包、素材、Vara 与客户端，类型检查、生产构建及 Web 129 项测试通过。atlasData.test.ts 覆盖已公开格排除、单格与跨边界整批定位。内置浏览器 test/ui.html?survey#atlas 使用模拟快照，1280×720 核对等待格坐标、整批定位、跨块取样、等待结算、断线待同步、超时退款入口、重载、切换居民和逐格揭晓，390×844 核对定位与底栏。未实测真机、系统减少动态效果、全部语言、真实链上登记和清退。

## FE-0023

2026-12-23 · [方案](../../development/web/map.md#fe-0023)已实现，待用户验收。Node 24.18.0，主仓 npm run build:client 通过，包含 Web 类型检查、构建及 130 项测试。web/test/atlasData.test.ts 覆盖跨界插值、转向和到达，已有 direct 与 character 测试覆盖行程连续性及 24 款角色。

本地 Vite 的 test/ui.html?actor#atlas 在 1280 × 720 查看 7 号模型，首售格无价签，模拟通勤可见沿路线迈步、转向、到达后休息，点角色选中脚下地块，缩远恢复图标。?actor&crowd&model=16#atlas 在 390 × 844 复测定位本人可见模型、同格总数 2 及到达后分开。未使用真实钱包或链上通勤，手机真机、减少动态与 WebGL 故障回退未实测。当前无业主挂牌数据。[素材验证](../assets/README.md#ast-0018)

## FE-0021 地图图例

2026-12-23 · [方案](../../development/web/map.md#fe-0021)补齐原稿图例，待用户验收。Node 24.18.0，主仓 npm run build:client 通过，包含 Web 类型检查、生产构建和 131 项测试。atlasData.test.ts 核对五语与素材键、首售与挂牌文案。Wilderness 在 AtlasPreview 外保留 AtlasLegend，atlas.css 处理窄屏和短屏。

本地 Vite 的 test/ui.html#atlas 模拟地图核对简繁中、英、日、韩标签，1280 × 720 和 1024 × 660 核对旗盾、色样、金色价签与预览位置。390 × 844 检查关闭预览后图例保留，375 × 667、320 × 568 核对上下布局及操作卡滚动空间，844 × 390 查看横屏。未逐一实测全部语言与尺寸组合、手机真机或真实链上挂牌。图例不读取挂牌数据。[素材记录](../assets/README.md#ast-0016-地图图例)

## 大陆地块操作卡

2026-12-23 · [FE-0019 方案](../../development/web/interface.md#大陆地块操作卡)已实现，待用户验收。Node 24.18.0，web 的 npm run check 通过类型、生产构建和 131 项测试。Wilderness.tsx、copy.ts 和 wilderness.css 调整单格标题、所有者地址、地形与资源、导航与生产按钮分组，复用原关闭规则。

本机 Vite 的 test/ui.html?panel#atlas 使用 ui.browser.tsx 模拟地址、2.7 m 海拔、0.6 m 高差和无签名报价。桌面核对单格坐标、定位入口、他人私地、公共与首售动作，添加途经点后查看路线、费用和禁签状态，点右上 × 关闭。两块首售地的选中和逐个取消可切换多选与单选。390 × 844 检查五语、土地清单和长文案换行。375 × 667 核对自有地六项操作，320 × 568 和 844 × 390 检查卡片内滚动及空间。未用真机、真实钱包、链上签名或真实资产测试。

## FE-0024

2026-12-23 · [地图购地报价卡](../../development/web/map.md#fe-0024)已实现，待用户验收。Node 24.18.0，web 的 npm run check 通过类型检查、生产构建和 131 项测试。Wilderness.tsx 接入 PurchaseQuote.tsx 和 purchase.css，签名入口沿用原报价。

本地 Vite 的 test/ui.html 在 1280 × 720 和 390 × 844 各通过 519 项界面断言。ui.browser.tsx 新增五语报价检查，包含长小数、路线展开、说明弹层、焦点返回、报价替换、余额不足和零步行程。首次检查发现回到旧报价后弹层重开，改为切换时清理后复测通过。

test/ui.html?panel#atlas 模拟单格、多格、原地购买及加 low 参数的余额不足。核对坐标标签与箭头、展开不重复、地价和网络费分列、截止块、附款和最高支出。问号再次点击、外部点击及 Esc 仅关闭帮助，未触发选格或签名。320 × 568 需在卡内滚动。未使用真实钱包、链上支付或手机真机。

## FE-0025

2026-12-23 · 待验收。[方案](../../development/web/map.md#fe-0025)。web/src/features/genesis 的 Wilderness、LandVisit、TravelLog、useGenesis、PurchaseQuote、purchase.css、transaction.ts，测试见 web/test/travel.test.ts 与 ui.browser.tsx。Node 24.18.0 下 npm run check 类型、构建与 132 项测试通过。Vite test/ui.html 浏览器 539 项断言通过，覆盖五语报价和混合回执。?panel&demo#atlas 在 1280 × 720 核对通勤费用与阶段，360 × 720 核对购地等待按钮、地价与路费及关闭。未用真实钱包或链，未手动逐项模拟恢复、采集、开荒与超时处理。

FE-0025 补测 · 2026-12-23。Wilderness、useOrderNotice、PurchaseReceipt 和 purchase.css 接入通勤回执。npm run check 通过，132 项测试。test/ui.html 共 559 项断言通过。模拟行程 -36,-83 到 -34,-82 显示路费 0.0003 TVARA，在 1280 和 320 像素宽检查排版，窄屏关闭正常。未连接钱包，未实测延迟回执。
