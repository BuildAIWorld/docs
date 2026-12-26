# Web 前端验证

## FE-0028

2026-12-26 · Web 安装锁定候选。Vite 仅挂载 SDK 图标，离线测试改用公开 sample、packer、inspectOfficial 和 installOfficial。去除三份旧本地归档。npm run check 137/137，build:static 与 build:pages 通过。四种视口各通过 569 项浏览器断言。五组资源共 19 个文件的 SHA-256 与迁移前逐个一致。 [三端联调](../integration/README.md#素材-sdk-三端联调)。

## FE-0027

2026-12-26 · [玩家入口](../../development/web/README.md#玩家入口迁移) · [联合验收](../integration/README.md#共享-sdk-分阶段验收)。锁定 npm Vara 1.0.0、Game Core 0.3.0 和 assets 45cf296c，移除钱包别名和 CI 链仓检出。仓外仅 Web 与素材归档，npm ci、npm run check（137 项）、build:static 通过。修改公开清单后拒绝构建。Pages 离线检查通过。Chrome DEV 块 795，108 格，规则 1。五语分别在 1366 和 390 宽读取 12 个出生地，无横向溢出或页面异常。链仓 foundation-clients.mjs --running 验证错误世界、断网重连、余额与出生交易拒签。节点对退役地址返回 8000 队列错误，适配测试后重新连接成功。钱包成功签名、交易与交接由[隔离适配器](../blockchain/README.md#bc-0611)另验。浏览器模拟用例 test/ui.html 覆盖交接、报价、出生地、钱包与五语，320×568、390×844、844×390、1280×800 各 569 项通过。真机待验。

[验收索引](../README.md) · [看板](../../planning/boards/web/README.md) · [实现边界](../../development/web/README.md) · 源码说明（`web/README.md`）

从工作区根运行 `npm run build -w @myaiworld/web` 作为基础检查。专项复测按具体记录执行，标明环境、版本、结果和未验证项。

自动化测试（`web/test/README.md`）覆盖会话、地图、导航和角色等场景。[原有素材迁移](../assets/assets.md#本地迁移验证)有本机浏览器检查记录。下一轮须明确桌面、手机和目标链部署环境。

## FE-0002

浏览器端构建通过。开发服务器与实验站的边界测试已覆盖新路径，原网页交互及新版链协议适配另验。见[联合核验](../integration/README.md#浏览器与世界节点)。

## FE-0003

src/engine/cottage.ts 复核目录、摘要与本机版本，world.ts 单独替换小屋批次。test/cottage.test.ts 覆盖损坏缓存重取、超限、断网、冲突、降版、切换与取消。原地图手势和会话测试通过。未连接真实钱包或实测移动设备。见[同构建联验](../integration/README.md#m002)。

## FE-0004

resources.ts 从小屋适配分离。web/test/resources.test.ts 用真实两份小屋数据和隔离 HTTP 响应验证同摘要一次读取、增量复用、坏件整组拒绝、长度冲突与取消。 [第二轮联验](../integration/README.md#m002-第二轮)。

首页已接入整组替换。验证首次从旧入口升级、仅取新增内容、重排和删除零下载、坏件整组拒绝、迟到目录及禁止退回旧入口。见[多变体联验](../integration/README.md#m002-第二轮)。

## FE-0005

web/vite.config.ts 生成预压缩副本。src/main.tsx 与 Continent.tsx 按路由加载大陆，保留原入场动画。src/engine/resources.ts 共享复查与取消，collection.ts 和 resourceCache.ts 按场景选择资源，以 IndexedDB 保存当前组公共字节，版本下限单独保留。仅接入原有小屋格式。

web/test/resources.test.ts 覆盖原场景单次复查、按需选件、旧缓存迁移、单件修复、旧内容淘汰、多订阅共用、最后退出取消与迟到结果隔离。生产构建在 Chrome 中复测导航、损坏恢复与限速加载。未实测移动设备、真实钱包、GPU 内存回收或其他媒体格式。见[联合验证](../integration/README.md#m002-第三轮)。

## FE-0006

通用资源读取、组校验和缓存从 engine 移入 src/app 的 sceneResources.ts、sceneCollection.ts 与 sceneResourceCache.ts。sceneTrees.ts 供二维和三维共用。test/trees.test.ts 覆盖同版降级、原图元和库存、隐藏格、地图标注、降版、冲突、坏件与迟到更新。Chrome 复测挂载、换色、同一槽位命中和退出。未做真实链交易、移动端和显存压力测试。见[第四轮联验](../integration/README.md#m002-第四轮)。

## FE-0007

src/app/sceneTrees.ts、sceneCollection.ts 共用缓存和复查，优先新目录并防止自动降版。src/engine/parcelScene.ts 保留内置拾取网格和槽位，换树只更换可见外观。探索使用原始地块坐标，地图与预览按同一 ID 选取。test/trees.test.ts 覆盖增量取件、别名复用、坏件拒绝、版本冲突、迟到更新、隐藏地块与同版回退。浏览器固定输入另测点击、复访和释放。见[第五轮联验](../integration/README.md#m002-第五轮)。

## FE-0008

2026-12-21 · [第六轮](../../planning/milestones/M002-dapp-resources.md#第六轮更新可靠性) · [联验步骤与限制](../integration/README.md#m002-第六轮)

- 在工作区根执行 `node --import tsx --test web/test/{resources,trees,cottage}.test.ts`。src/app/sceneResources.ts、sceneCollection.ts 和 sceneTrees.ts 及 src/engine/cottage.ts 共用有界下载、暂存与订阅切换。新增四项回归，覆盖 16 件乱序、取消与损坏暂存、换版不淘汰原缓存、准备与提交失败后加入新视图及恢复。退出后断网重进不能复用上次活动版本。
- src/engine 下的 geometry、parcelScene、atlasRelief、expedition、island、world 及 features/genesis/atlasMap 用现有数据复测。同步失败时撤销各视图更换，版本下限仍拒绝降版。离线单测不能证明实际 GPU 状态，另见 Chrome 和 IndexedDB 联验。

## FE-0009

2026-12-21 · src/app 的 useGame.ts 提供 setTreeEnvironment。sceneTrees.ts 选择新版与兼容清单，sceneCollection.ts 保持独立版本下限，sceneResources.ts 复用整组切换。test/trees.test.ts 覆盖环境替换、去重、失败撤销、迟到订阅、退订清空及目录防降版，plots.test.ts 核对资源绘制依赖。正式页面未接入气候数据。见[第七轮本机联验](../integration/README.md#m002-第七轮)。

## FE-0010

2026-12-21 · src/app 中 sceneLandscape.ts 复用组校验与缓存，sceneEnvironment.ts 与 sceneTrees.ts 经 watchScene 共同交付四个三维场景和 atlasMap.ts。test/landscape.test.ts 覆盖角色、缓存、拒绝降版、快照撤销和地图阈值。Chrome 检查切换零请求、原采集槽位与损坏回退。固定输入，未接入真实气候。见[第八轮本机联验](../integration/README.md#m002-第八轮)。

## FE-0011

2026-12-21 · src/app 下 sceneLandscape.ts 分开加载两个地形清单，sceneEnvironment.ts 与 sceneTrees.ts 合并交付最新有效外观和公开快照。test/landscape.test.ts 验证缓存、去重、回放和五视图。Chrome 复测跨视图更新、选中环、采集和上传失败撤销。未接真实气候。见[第九轮本机联验](../integration/README.md#m002-第九轮)。

## FE-0012

2026-12-21 · src/app 的 sceneEnvironment.ts 校验完整环境快照，sceneLandscape.ts 复用分组订阅，sceneTrees.ts 组合水面与已有三组。test/water.test.ts 验证增量缓存、回放、错误快照与撤销。Chrome 联验真实绘图、选格、无采集目标与故障恢复。未连接实际气候源。见[第十轮本机联验](../integration/README.md#m002-第十轮)。

## FE-0013

2026-12-21 · web/test/preview.ts 和 thumbnail.ts 复用正式图元生成无脚本样稿。preview.test.ts 验证产物、兼容版和回退。实测两批样稿、生产首页、五视图密集场景、反复切换与释放。未验证移动真机或线上网络。见[批量更新](../integration/README.md#m002-第十一轮)与[性能复测](../integration/README.md#m002-第十二轮)。

## FE-0014

2026-12-21 · Vite 从安装包挂载图标。92 项测试通过，含模型、代理、交互及更新。1280 和 390 宽离线导航与钱包面板取消通过。未接入真实钱包。[联合证据和限制](../integration/README.md#m003-本地拆仓复验)

2026-12-22 · [web 8db8f1e](https://github.com/BuildAIWorld/web/commit/8db8f1e) 公开 main 从 HTTPS 全新检出，92 项测试及[CI](https://github.com/BuildAIWorld/web/actions/runs/50839865399)通过。[联合交接](../integration/README.md#m003-公开交接复验)

## FE-0015

2026-12-22 · [地图提交](https://github.com/BuildAIWorld/web/commit/49ec0d9ccb4231f625b293aa8d3c9e2eea016c6c) · [检查和发布](https://github.com/BuildAIWorld/web/actions/runs/50847307315)。Node 24.18.0 与 npm 11.16.0 下普通构建、类型检查与 92 项测试通过。专用构建 npm run build:pages 核对入口、资源前缀与大陆代码排除。公网 Chrome 在 1280×800、390×844 验证地图绘制、五语、点击 Vara 后提示和关闭、刷新与官网地址。无站外、API、WebSocket 请求或脚本异常。地图按需加载的 Babylon.js 分块超过 Vite 默认提示阈值。未上线完整游戏、钱包与链服务。

## FE-0001

使用临时部署对应的本地 Vara 和 Game Core 构建包，Web 接入当前位置、查看与通勤、连续探索和最新订单。Node 24.18.0，web 根执行 `npm run check`，类型检查、生产构建、93 项测试通过。Vite 提示大分块及 Polkadot 依赖循环。[隔离链实测](../integration/README.md#fe-0001-隔离世界)。公开锁定包仍是旧版，浏览器与全流程尚在联验。

环境采样、局地时间与途经点接入后，主仓 build:client 通过 Web 类型、生产构建及 95 项测试。Chrome 独立测试会话使用公开 DEV 测试账户，1280×800 与 390×844 均完成签名登录、地图定位、进入异地 3D 漫游、查看链上时间和通勤报价。桌面签名 0.00015 TVARA 通勤并刷新后保持在 (-31,-92)。未覆盖实体手机、其他语言、完整气象表现或首页过渡。[联合记录](../integration/README.md#fe-0001-隔离世界)

2026-12-22 · 关联 [AST-0015](../assets/README.md#ast-0015) 与 [BC-0501](../blockchain/README.md#bc-0501)。本地构建 98 项 Web 测试通过，覆盖球面旋转和返回、窄屏标签、地表和天空取样。Chrome 出生、十格合并通勤、工坊预留释放、查历史单、交接后核对、昼夜及模拟天气、首页旋转与大陆进入见[五轮联验](../integration/README.md#fe-0001-五轮联验)。静态 Pages 构建通过。没有在主网、真实钱包、实体移动设备或已发布的版本组合上验证。

## FE-0016

2026-12-22 · [方案](../../development/web/README.md#fe-0016) · [双端证据](../integration/README.md#静态游戏直连)。直连构建用 app/direct.ts、useDirectWallet、useGenesis 和 useNeighbors 对接 SDK。atlasMap、LandVisit、Neighborhood 和 engine/neighbors 绘制人数、通勤、揭晓、库存、格内漫游与消息。角色模型受预算限制，名单不截断。确认依据为最后序号之后的同人、同控制代次、同格、同文本和有效区块记录。

Web 类型检查、101 项测试、普通生产构建和独立 Pages 检查通过。普通和 Pages 构建在临时副本中执行，避免覆盖已运行的 web/dist。新增 direct.test.ts 覆盖路径、跳过历史与确认误判。Chrome 1280×800 和 390×844 使用独立浏览器上下文，测试交易签名器只使用 DEV 身份。访客、钱包恢复、断开、重连、留言、屏蔽与异地禁发通过。模拟钱包拒签后对端没有收到留言，再次报价期间撤销账户，签名入口与本地选择清除。动效只表示已确认的变化，未逐帧验收所有地形、采集特效和不同真机钱包。

2026-12-22 · [独立 Message 联验](../integration/README.md#独立-message-联验)。Neighborhood 读取独立程序的记录，显示当地时间与核验高度。收件匹配增加位置版本检查。普通、直连、无钱包 Pages 构建和 101 项测试通过。

2026-12-22 · [慢响应与重连](../integration/README.md#慢响应与重连)。修复每到新区块就取消居民、对话和天气查询的问题。blockReads.ts 分别合并等待中的高度，切换视图时取消旧读取。direct.test.ts 补充慢响应、跳块、去重、错误恢复和切换视图后的迟到结果。用完整依赖副本隔离运行 Web 的 npm run check，103 项通过，直连及无钱包 Pages 构建通过。Vite 仍有大分块和依赖循环提示。浏览器限速针对居民与对话，天气走同一调度并保留独立采样测试。

## M004 客户端联验

2026-12-22 · 基于 `49ec0d9` 的本机工作树，未提交。执行 `npm run check` 和独立 DEV 构建。103 项测试、类型检查、常规及直连构建通过。v27 复用现有游戏界面，检查地图、气候、恢复连接及出生报价拒签。[复现与限制](../integration/README.md#m004-客户端联验)。

2026-12-22 · 同一联验补充。组合通勤的即时反馈和最近回执只在实际扣除路费时显示抵达后登记失败。出发前拒绝且全部退款归为失败。[链包对账验证](../blockchain/M004.md#bc-0608-行程回执与订单查询)区分两种结果。Web 103 项测试及 v27 声明类型检查通过。浏览器仅在持久世界验证公开读取和拒签，未在该世界制造失败订单。

2026-12-22 · 本地 build:static 默认使用十程序钱包，保留通勤全退与仅退登记费的区分。[复现与结果](../integration/README.md#m004-本地入口统一)

## FE-0016 居民服务重复显示

2026-12-22 · [居民服务](../../development/web/README.md#居民服务)。未出生账号打开钱包，原版 12 秒内从一栏增到七栏。ResidentPanel 的居民服务和交接组件使用相同钱包作为同级 React key。现按服务和交接分别加前缀，保留切换钱包时重置的行为。

主仓重新运行 `npm run preview:direct`，Chrome 直连 4177，使用不签交易的测试钱包，不替换浏览器响应。在 375 和 1440 像素宽度展开“工坊与治理”，从 41,346 到 41,353 读到六次不同的最终块快照。观察面板 DOM，始终只有一个原始服务节点，展开状态保持。收起等候刷新后仍收起，重新展开正常。Web `npm run check` 与静态构建通过，103 项测试通过。未重启 9944 或提交交易。

## FE-0016 暂缓工坊和治理

2026-12-22 · 游戏内不再挂载工坊与治理，保留余额、出生和交接。[验证范围与限制](../integration/README.md#暂缓工坊和治理)

## FE-0017

2026-12-22 · [星空与球面入场](../../development/web/README.md#fe-0017-游戏首页) 本地待验收。web/index.html 的星空样式单独 gzip 后 445 字节。WorldMap.tsx 与 atlas.css 先排好界面，scene.ts、world.ts 和 official/globe.ts 共用圈径并以球面实际绘制触发入场。Node 24.18.0 下 npm run check 通过类型检查、构建和 106 项测试，build:pages 通过静态入口检查。构建仍提示部分分块超过 500 kB。

浏览器另测普通构建的地球模块延迟 10 秒、模块返回 503、无链数据和直连 DEV 刷新。等待时星空和图标可见，语言切换有效，场景操作禁用。无链数据仍出球，503 可见重试。1280×720 比较数据前后时钟、半球和按钮位置一致。1280×800、390×844 和 320×568 检查弧光及入场，修正上升时双轮廓与光晕下缘接缝，验证中途拖动到 BSC、平面地图和返回。未实测实体手机、系统减少动态效果、独立缓存命中率或线上网络。

2026-12-22 · 手机间距复测。调整 web/src/features/world/atlas.css 后，浏览器实测 390×844 和 320×568 的指南针为 46×46 CSS 像素，与切换行相隔 24 像素。844×390 横屏与右箭头水平相隔 196 像素。npm run check 通过，106 项测试通过。未用实体手机。

2026-12-22 · [首页地球](../../development/web/README.md#fe-0017-游戏首页)，本地通过，待用户验收。Node 24.18.0，Web 的 npm run check 通过类型检查、生产构建和 106 项测试。worldControls.test.ts 覆盖整圈拖动、打断定位、减少动态效果、未开放入口和返回，climate.test.ts 覆盖同块高度、四季反转、日出日落和跨日。VITE_WEBSITE_URL=https://buildaiworld.github.io/ npm run build:pages 静态入口检查通过，构建仍提示部分分块超过 500 kB。

内置浏览器直连本机 Vara DEV，检查 1280×800、390×844、320×568 和 844×390。VARA 在 Gear #42,590 显示 02:21、北半球、东半球、春季、黑夜。切至 BSC 显示 10:21、南半球、西半球、秋季、白天，以太坊显示 18:21、北半球、西半球、春季、黑夜。两个预览不显示高度且禁入。实测三个原始图标、水平拖动、箭头、指南针、平面返回和窄屏五语切换。未覆盖实体手机、断链重连、所有语言与尺寸组合、性能量化对比及公网。候选经纬度为示意，未接入对应网络。

## FE-0018

2026-12-22 · [共享控件](../../development/web/README.md#fe-0018) 本地验证通过，待用户验收。Web 的 src/ui/controls.tsx、controls.css、ripple.ts 供首页、语言、账户、土地、护照和创世相关面板使用。两个入口从 style.css 引入样式，Node 可直接导入组件。npm run check 通过类型检查、构建及 109 项测试，含 test/ripple.test.ts 三项。设置 VITE_WEBSITE_URL 后 npm run build:pages 通过静态资源和入口检查，仍有大于 500 kB 的构建分块提示。

内置浏览器直连本机 DEV，检查鼠标与空格激活、预览大陆禁用、地图切换及返回。390×844 下退出时按钮与地图指南针分开显示。独立表单中回车、空格和点击各提交一次，核对选择、勾选、焦点、错误态和长地址换行。320×568 下三列选项左右各留 20 像素。未覆盖实体触屏滚动取消、系统减少动态效果、全部语言组合和真实钱包交易。

## FE-0019

2026-12-22 · [公共组件与钱包](../../development/web/README.md#fe-0019) 三阶段已接入，按[本轮范围](../../requirements/functional/README.md#fe-0019)完成浏览器模拟，待用户验收。Node 24.18.0，在 web 运行 `npm run check` 通过类型检查、生产构建和 113 项测试，含 test/shared-ui.test.ts、direct.test.ts 与 session.test.ts。运行 `VITE_WEBSITE_URL=https://buildaiworld.github.io/ npm run build:pages` 通过静态入口与资源检查，`npm run build:static` 通过直连构建。普通入口 gzip 体积对比本轮改造前，JS 从 87.19 到 87.21 kB，CSS 从 7.87 到 9.10 kB。部分分块仍有超过 500 kB 提示。

内置浏览器实测 320×568、390×844、844×390、1280×800。在开发服务器打开 /test/ui.html，test/ui.browser.tsx 每种尺寸均通过同一组 176 项断言。覆盖简中、繁中、英、日、韩。减少动态效果和强制颜色使用测试页局部模拟，原生键盘与页面另测。

- P0　src/ui 的 Dialog、Sheet、按钮与复制反馈，src/features/auth 的钱包入口、选户、状态和余额。验证无扩展、多扩展、拒绝授权、无账户、同名长地址、签名等待、拒签、过期、余额重试、复制失败手选、Esc、拒绝关闭、焦点返回和遮罩拖入不误关。额外用临时模拟适配器对 useDirectWallet、usePlayer、Balance 做 9 项浏览器检查，直连免登录、账户移除、迟到连接、只读恢复、按地址恢复、拒签、切回不重发、过时余额和隐藏金额通过。临时模拟未纳入自动化套件。
- P1　直连本机 Vara DEV，实测地图选地与返回、3D 访问、网络与钱包面板、出生预览。出生图库和表单依次退出，横竖切换保留输入，窄屏与横屏核对工具与底部操作。四尺寸五语共 20 种组合检查出生地预览和导航间距。MapTray 展开后地图按钮仍可用。ResidentTransfer 注入模拟撤销报价，等待时连点仅提交一次，模拟超时、拒签和确认，切回及折叠再展开均保留反馈且未重发。
- P2　src/ui 的 fields、display、layout 组合用于出生、野外、交接、采集、土地与护照。核对长整数、错误关联、高对比焦点、折叠、单次提交和禁用。Pages 本地静态预览用键盘打开提示、返回地图并恢复焦点，核对预览标识与指南针间距。

未发送真实交易，未用真实钱包扩展、线上结算或具备权限的旧国家、土地及护照账户走完全流程。iOS Safari、Android Chrome 真机、系统软键盘及实体触屏手势按约定留作后续回归。

### 钱包弹窗复测

2026-12-22 · [FE-0019 修订](../../notes/web-ui.md#钱包弹窗修订)本地通过，待用户验收。web/src/ui/App.tsx 单独挂载 features/auth/WalletSheet.tsx，WalletButton 提供定位，account.css 负责进出和安全区，genesis/resident.css 保持深色档案背景。关闭按钮、Esc 与遮罩收起完整面板，业务退出可直接卸载。

内置浏览器、本机 Vara DEV 游客页，1280×800 的钱包与按钮右边缘均为 1240.32 px，按钮底边 60 px，面板顶边 72 px。网络弹窗中心仍在 (640, 400)。390×844、320×568、844×390 切换后面板底边分别为 844、568、390 px。验证 Esc 返回入口、继续浏览和连续打开。

在上述四个视口运行 web/test/ui.html，各通过 189 项断言。ui.browser.tsx 使用模拟连接和真实 ResidentPanel，不连接余额读取器。抽查退出动画中点的正文、渐变背景、移动方向和高度，验证重复关闭、重开、长内容滚动与无过渡遮罩关闭。Node 24.18.0 的 npm run check 通过类型检查、生产构建和 113 项测试，build:pages 静态入口检查及 build:static 通过。仍有分块超过 500 kB 提示。未操作用户扩展、签名或交易，未测实体手机。

### 大陆浮动控件复测

2026-12-22 · [FE-0019 修订](../../notes/web-ui.md#大陆浮动控件与关闭键)已接入 web/src/ui 的 App、controls、dialog 和样式，features/auth/WalletButton 及 genesis、land 相关关闭操作。浏览器模拟通过，待用户验收。候选弹窗与按钮材质未接入正式页面。

内置浏览器访问本机 Vara DEV，320×568、390×844、844×390、1280×800 配合五语共 20 组。实测页头控件无交叠，空白不接管指针，手机钱包隐藏文案且显示区块高度。点击标志返回地球。检查创世发源地、网络、游客钱包的 44×44 无边关闭触区和 16 px 图标。网络弹窗桌面与手机退出后 display 为 none，高度为 0，过渡为 0 秒。web/test/ui.html 各尺寸通过同一组 206 项断言，包括模拟钱包三状态、无地址、输入与静态文字光标差异、关闭首帧和钱包退场。Node 24.18.0 的 npm run check 通过类型、构建和 113 项测试，build:pages 和 build:static 通过，仍有超过 500 kB 的分块提示。未使用用户扩展或真实签名，未实测实体手机、系统光标浏览模式和旧国家权限流程。

### 深海柔光复测

2026-12-23 · [FE-0019](../../notes/web-ui.md#深海柔光与网络钱包组合)已接入，待用户验收。web/src/ui 的 App、tokens、components、style 负责面板主题和组合按钮，features/auth、genesis 负责钱包、居民档案、创世发源地。公共组件基线为 web 7bb963a 与 docs bc2d227，此轮验证使用本地工作树。

- 内置浏览器实测 320×568、390×844、844×390、1280×800，web/test/ui.html 各通过 230 项。包含 5 种语言的发源地卡片、选中勾、模拟账户、网络与钱包交界两侧各 1 px 的按钮命中、关闭键居中以及退出中间帧。Vara DEV 游客页四种视口与五语共 20 组，入口无横向溢出，钱包与网络相邻并独立开窗，手机 Esc 后焦点分别返回。未请求真实扩展或交易，iOS Safari 与 Android Chrome 真机留待回归。
- 在 /test/ui.html#resident 使用模拟居民档案复测「创建角色」。排除居民通用按钮悬停颜色后，静止、悬停、按住和波纹中间帧的文字与图标均为 #063535。按渐变较暗端 #83f3cf 估算，默认对比度约 10:1，按下 94% 亮度约 9.1:1。小屏复核标题、装饰和关闭键。
- npm run check 通过，含类型检查、构建与 113 项测试。Pages 构建和静态入口检查、build:static 均通过。Vite 仍提示部分分块超过 500 kB。

### 大陆离线复测

2026-12-23 · [FE-0019 大陆离线状态](../../notes/web-ui.md#大陆离线状态)已接入，待用户验收。web/src/features/genesis 的 Wilderness、copy 和 wilderness.css 仅改变首次进入的提示，已有地图沿用原断开限制。

- 本地 Vara DEV 复用现有数据，SDK 只读快照返回部署 27、108 个地块。内置浏览器连接本地 5198 页面看到区块高度从 45,911 增至 45,912，最终回归看到 45,999 和 12 个创世发源地。
- web/test/ui.browser.tsx 在 320×568、390×844、844×390、1280×800 各通过 301 项。五语模拟等待、检查会话、网络离线和世界快照读取失败，检查首次连接不报错、重试回调各执行一次、按钮至少 44 像素、横竖屏布局与减少动态效果。/test/ui.html#offline 以模拟数据单独展示离线组件。未停止运行中的 DEV 做真实断网切换，未接入真实钱包，真机后续回归。
- npm run check 通过，含 113 项测试。Pages 构建及静态入口检查、build:static 均通过。Vite 仍提示部分分块超过 500 kB。

### 统一加载与地块访问复测

2026-12-23 · [FE-0019 统一加载与地块访问](../../notes/web-ui.md#统一加载与地块访问)已接入，待用户验收。web/src/main.tsx、ui/WorldStatus、Country、features/genesis/Wilderness 和 LandVisit 共用加载画面。App 提供返回位置，LandVisit 保留返回和忙时保护。i18n 区分通用等待、地图、地形、连接与会话。

- 本地 Vara DEV，内置浏览器访问 5198 的 /#/vara 及 /#/vara/land/-31/85，刷新首屏显示星空、Vara 标志、等待图标与加载地图文案。地块 #54625 显示 16 × 16 m、高度 26.7 m、起伏 0.3 m、坐标 -31, 85、木材 7 和矿石 2。居民对话打开时卡片隐藏，关闭恢复。俯瞰和 /walk 的返回入口均回到 /#/vara，看到 12 个发源地。
- 320×568、390×844、844×390、1280×800 各检查五语，标志与返回键中心对齐，返回、语言、钱包及地块卡与方向控件无重叠。320 宽保留 44 像素返回箭头及可读名称，390 宽中文显示完整按钮。web/test/ui.browser.tsx 在四种视口各通过 336 项，含模拟等待、离线、失败与重试、减弱动画和独立地形等待视图。
- npm run check 通过，含 113 项测试。Pages 构建与静态入口检查、build:static 通过，DEV 构建保留独立 Continent 与 parcelScene 分块。Vite 仍提示部分分块超过 500 kB。未断开实际节点、发起签名或实测交易中的禁用状态。iOS Safari 与 Android Chrome 真机列入后续回归。

### 地块视角工具精简复测

2026-12-23 · [FE-0019 地块视角工具精简](../../notes/web-ui.md#地块视角工具精简)已接入 web/src/features/genesis/LandVisit.tsx 和 visit.css，待用户验收。

- 5198 直连本地 Vara DEV。地块 #54625 的俯瞰和漫游仅保留三个相机按钮，点击放大、缩小看到视野相应变化，漫游点击总览返回俯瞰。直接点场景虚线外相邻地块，页面从 -31,85 切换到 -31,84，编号变为 #54369。
- 浏览器模拟 320×568、390×844、844×390、1280×800 和五语，20 组中工具顶端与信息卡对齐，右边与钱包对齐，距上方控件至少 10 像素。横屏 844×390 为横排，其他三种竖排。web/test/ui.browser.tsx 每种视口各通过 336 项。未测真机、签名与交易。
- npm run check 通过，含 113 项测试。Pages 和静态直连构建通过，保留 Vite 分块超过 500 kB 的提示。未改首页、引擎或链上业务。

提交核对 · web ca7c31c 的独立快照复用本地已安装依赖，通过 npm run check（105 项测试）、Pages 构建及入口检查，四种视口的组件用例各通过 336 项。上文的 113 项、直连构建、气候和地表读数、居民对话实测基于完整本地工作区。直连、气候与邻地互动模块另行开发，未随本次界面提交发布。

### 萤光凝聚与文字选取复测

2026-12-23 · [FE-0019](../../notes/web-ui.md#萤光凝聚与文字选取) 已接入，待用户验收。完整本地工作区包含同期直连、天气和邻地改动。

- web/src/engine/parcelScene.ts、features/genesis 下 Wilderness、LandVisit、Birth、ceremonyCopy 和样式负责场景与记录，src/ui/style.css 管理操作文字选区。web/test/ui.browser.tsx 的 /test/ui.html#arrival 和 /test/ui.html?night#arrival 用模拟居民和真实地块渲染器检查明暗背景。居民出生区块 46,718，当前区块 47,073，显示前者。记录自动消失，减少动态时直接呈现，点击文字所在位置命中画布。直接进入 5198 本地 Vara DEV 地块 -31,85 漫游未重播。
- Chrome 模拟 320×568、568×320、844×390、1024×768、1280×800 各通过 359 项，390×844 减少动态通过 358 项，覆盖五语。实测拖选库存、移动提示和禁用按钮选区为空，坐标可选。短横屏文字分列角色左右，避免挡住操作栏。
- npm run check 含 113 项测试、Pages 入口检查及静态构建通过。Vite 仍提示部分分块超过 500 kB。未签名、未执行真实出生交易，iOS Safari 和 Android Chrome 真机长按与动画待回归。

提交核对 · web 22a6347 独立快照通过 105 项测试、Pages 构建与入口检查，六种视口组件检查通过，模拟出生显示区块、坐标、时间及欢迎语。快照复用本地依赖副本，夜间天气和静态直连依赖同期工作区实现，未随本次提交发布。

### 连续漫游与渐进加载复测

2026-12-23 · FE-0016 与 FE-0019 [确认范围](../../notes/web-ui.md#连续漫游与渐进加载)和[开发方案](../../development/web/README.md#连续漫游与渐进加载)。基于本地完整工作区，含直连、天气和邻地改动，待用户验收。

- web/src/app/sceneParcel、engine/parcelLayout、parcelStream 和 parcelScene 负责已揭晓窗口、移动边界和场景复用。ui/App、features/genesis/Wilderness、LandVisit、Neighborhood、useClimate、useGenesis 和 visit.css 负责切换、状态、重试及点按。web/test/parcel.test.ts 和 ui.browser.tsx 提供边界、缓存及模拟走廊检查。
- 本地 Vara DEV 5198 访客，原地块 #54625 按住 Shift+W 经 #54881 到 #54882，反向回到 #54625。俯瞰点邻地，再切换漫游。地址和卡片同步，同一画布，未观察到二次全屏等待。浏览器关闭该会话的 9944 连接，观察离线到恢复出块，画布保留。
- /test/ui.html#walk 无链模拟，连续经过水面、陡坡到第四格并返回原格。390×844 模拟触控点击邻格成功，包括居民按钮旁透明空白。NullEngine 检查单帧一个邻地、窗口最多 25 格、相同快照零重建、折返重用、远格释放和失败保留旧网格。
- 将 3D 模块延迟 2.1 秒，原大陆画布留到场景就绪。首次请求拦截失败，原图仍在，局部重试后成功。返回地图再次进入、放大、缩小和归位均未重播全屏等待。
- npm run check 含 118 项通过，Pages 及静态直连构建通过，保留 Vite 大分块警告。Chrome 模拟 320×568、568×320、844×390、1024×768、1280×800 各 359 项，390×844 减少动态 358 项。未做真机、长时帧率与显存测试，未签名、切换真实钱包或执行交易。

### 大陆居民标记与俯瞰操作

2026-12-23 · FE-0016 / FE-0019 · [需求](../../requirements/functional/README.md#大陆居民标记与俯瞰操作) · [方案](../../development/web/README.md#大陆居民标记与俯瞰操作) · 本地通过，待验收。

- web 的 npm run check 通过类型、构建和 121 项测试。test/atlasData.test.ts 覆盖本人同格、相邻单人、远近聚合与空数据。
- 桌面 Chrome 运行 atlasMap 和六名模拟居民，近景单人无数字、同格显示 3，远景合计 6。切换身份清除本人光效。模拟公开通勤时光效跟随单个位置，减少动态效果时直接显示终点，无呼吸动画。卸载后光效节点已移除。
- test/ui.html#walk 的 LandVisit 与 parcelScene 复测。桌面俯瞰 Shift+D 由平地过水到山地，Shift+A 折返，画布保留。方向键有效，输入框或弹窗打开时无位移。旋转缩放后跨格，角度和倍率不变。390 × 844 触摸模拟，本格点地有位移，点邻格到水面角色仍可见，可切回跟随。
- 未做真机、真实链通勤交易或满载人群压力测试。本轮未单独复测资源交易。

### 俯瞰镜头连续跟随

2026-12-23 · FE-0016 / FE-0019 · [修订](../../notes/web-ui.md#俯瞰镜头连续跟随) · [实现](../../development/web/README.md#大陆居民标记与俯瞰操作) · 本地通过，待验收。沿用[原俯瞰复测](#大陆居民标记与俯瞰操作)的移动和视角切换边界，替代越界回中行为。

- Chrome 运行 web/test/ui.html#walk，在测试浏览器响应中临时采样 parcelScene.ts 每次 scene.render 后的角色与相机水平位置，加上地块坐标乘 16 米，比较相邻帧的世界位移。修复前，四次跨格的最大单帧位移分别为镜头 2.515 米、角色 0.113 米，停步后镜头仍滑动。
- 修复后，5198 direct 模式桌面 1100 × 730 先旋转缩放再步行、跑步，穿过水面到山地并折返。385 个格内移动帧和 4 个跨格帧的最大位移差小于 1e-12 米，40 个停步帧镜头位移均为零。朝向、倍率和镜头高度保持不变。刷新大陆页可进入访客地图。
- 390 × 844 触屏模拟开启减少动态效果，点地移动后按键跑步与折返。410 个移动帧、4 个跨格帧同样满足位移差阈值，41 个停步帧无滑动。未做手机真机和真实链交易测试。
- web 的 npm run check 通过类型检查、构建和 122 项测试。

## M005

2026-12-23 · 地图和 3D 到场购买、逐格回执、前缀重连与余额。见[本地 DEV 复验与边界](../blockchain/M005.md)。

### FE-0020 回执复核

2026-12-23 · [复核范围](../../development/web/README.md#fe-0020-回执复核) · Web 基线 d00414a 加工作区修订，blockchain 87c158b。使用本机 game-core 与链包构建。按世界与原付款人分别保留最近一次观察到的探索、购地编号，避免其他操作覆盖。历史查询使用同一最终块。初储待交付时保留只读画面，购地回执迟到时提示先查原单。

- Web 的 `npm run check` 和主仓 `preview:direct` 重建均通过 125 项测试。新增用例核对封单、等待结算、超时、居民永久编号、部分成交与售罄、刷新及换付款人或世界。Vite 提示部分分块大于 500 kB。
- 持久 9944 沿用原数据库启动，4177 重启。比对静态产物与 [M005 清单](../blockchain/M005-evidence.json)，首块、Registry、世界和 7 个程序代码 ID 一致。桌面 Chrome 1440 × 960 在 #49418 读取 v28、108 格与 12 个发源地。断网重连、错链拒绝、通用地址恢复、Vara 地址复制、可用余额、隐藏工坊治理及模拟拒签通过。390 × 844 触屏模拟在 #49424 打开地图与 3D 地块 10719，地表 4，坐标 (95, −87)，无页面异常。
- 以 [隔离 DEV 记录](../blockchain/M005.md#八项核对)中 6 单回放五种语言的实际展示函数。#219 两格购入，路费 0.0004、应退 1 TVARA。#223 全部售罄后仍到场，路费 0.00015。#227、#231 原地不动。应退独立于付款明细的待支付、已发送与已入账。
- 本次未新增链上订单，未使用玩家钱包。历史订单与过期场景用测试数据和既有记录复算，未再次注入节点故障或延迟交付。浏览器记录仅覆盖本设备观察到的最近一笔同类订单。未验证手机真机、跨设备找回或全部生态素材与原生树群的一致性。

### 漫游面板与色系

#### 跨格面板稳定性

2026-12-23 · FE-0019 · [连续漫游](../../requirements/functional/README.md#连续漫游与渐进加载)及[面板规则](../../requirements/functional/README.md#漫游面板与色系)。LandVisit.tsx、visit.css 保留天气、高程、连片土地与通勤区空间，采样前不复用旧格读数。

Chrome 在 test/ui.browser.tsx 的 ?owned#walk 中模拟 300 ms 延迟。逐帧记录 #32896 → #32895 → #32896 → #32897，修复前桌面高度 343 → 298 → 343 px。修复后 1280 和 320 px 视口展开分别保持 264 × 362、208 × 324 px，资源行偏移分别保持 210、186 px。390 px 视口收起保持 194 × 128 px。npm run check 通过，含 125 项测试。未用真实链路和手机真机复测。

#### 面板与色系初验

2026-12-23 · FE-0019 · [规则](../../requirements/functional/README.md#漫游面板与色系) · [方案](../../development/web/README.md#漫游面板与色系)。web 的 npm run check 类型、构建和 125 项测试通过。Chrome direct 模式 test/ui.html 桌面 374 项断言通过，覆盖 controls 的色系继承、覆盖、加载与已有组件回归。

test/ui.html?owned#walk 在 1180×760、390×844、740×360 检查自有地徽标和通勤回调。按下态为深棕文字和橙色渐变，桌面跨入公共地变回深海色。手机默认收起，展开后无横向溢出，短横屏可纵向滚动，帮助可打开。test/ui.html?owned#resident 在桌面和手机显示库存木材 24 与矿石 8。实测[视角显隐](../assets/README.md#地块地界)。未做真机、真实链通勤和签名，待验收。

2026-12-23 · FE-0019 地块标题悬停复测。visit.css 取消折叠按钮的背景滤镜和提亮。桌面 Chrome 下 #walk 及 ?owned#walk 标题悬停前后截图逐字节一致，点击均可收起。仅复测 CSS 交互。

### 钱包分区与无边框焦点

2026-12-23 · FE-0018、FE-0019 · [钱包分区](../../requirements/functional/README.md#钱包分区) · [共享控件](../../requirements/functional/README.md#游戏共享控件)。

- web/src/features/genesis 的 ResidentPanel、ResidentTransfer 和 LandVisit 接入钱包分区、四步交接与盾形小屋徽标。web/src/ui 共享样式、地图与护照去除焦点外圈。Chrome 检查实际语言选择及 test/ui.html?owned#walk 的视角切换，常规模式两者无外圈，Tab 有内部反馈，强制高对比语言控件保留系统描边。
- web/test/ui.browser.tsx 在 1280×800、390×844、320×568、844×390 各通过 439 项断言。五语覆盖档案凭证、库存、设置、四步交接、未勾选禁签、返回复核及模拟待签收。另测撤销报价、重复提交、超时和拒签提示，?incoming#resident 模拟签收与拒收。未发真实交易，未验实体手机或浏览器钱包插件。
- Web 类型检查、常规构建、125 项单测、Pages 构建及入口隔离检查通过。构建有分块体积提示。

### 居民档案位置卡

2026-12-23 · FE-0019 · [钱包分区](../../requirements/functional/README.md#钱包分区)。web/src/features/genesis 的 ResidentPanel、residentCopy 和 resident.css 用无边框卡片分开地块、更新区块、位置版本和控制权版本，凭证保留全值。web/test/ui.browser.tsx 以地块 11356、更新区块 50583、位置版本 4、控制权版本 1 校验五语显示。Chrome 1280×800、390×844、320×568、844×390 各通过 444 项断言，桌面与 320 像素窄屏另用模拟剪贴板验证 137 字符的 ID 原样复制，无横向溢出。Web 类型检查、构建、125 项单测通过。未连接真实钱包或真机。

### 居民档案出生证常显

2026-12-23 · FE-0019 · [需求](../../requirements/functional/README.md#居民档案出生证常显) · [方案](../../development/web/README.md#钱包分区)。web/src/features/genesis/ResidentPanel.tsx 和 resident.css 移除出生证收起状态和出生地行底色，编号下增加所属钱包。web/test/ui.browser.tsx 使用不同的当前地址与原签名地址，验证出生记录独立折叠、缩略图和返回出生地路由。Chrome 五语，1280×800、390×844、320×568、844×390 各 474 项断言通过。桌面与窄屏模拟剪贴板核对编号及两类完整地址，320 像素拒写时可手选全部 64 字符。同步工作区配套客户端依赖后，类型检查、构建与 126 项单测通过，5198 直连 DEV 游客地图可打开。未使用真实钱包或手机真机。

## FE-0021

2026-12-23 · [方案](../../development/web/README.md#fe-0021)已实现，待用户验收。Node 24.18.0，主仓 npm run build:client 依次构建共享包、素材、Vara 与客户端。类型、生产构建及 Web 127 项测试通过。atlasData.test.ts 验证顺序、折返、删除和报价线。开发服务 test/ui.html#atlas 使用模拟居民和地表，内置浏览器 1280×720 连加三点、重连、报价实线与编辑，390×844 检查重排与清空。test/ui.html?night#atlas 检查满云午夜实色、待售价签、旋转锚点和单点报价。未使用真实钱包或提交交易。真机、五语逐屏、真实账户切换及减少动态效果未逐项实测。

## FE-0022

2026-12-23 · [方案](../../development/web/README.md#fe-0022)已实现，待用户验收。Node 24.18.0，主仓 npm run build:client 依次构建共享包、素材、Vara 与客户端，类型检查、生产构建及 Web 129 项测试通过。atlasData.test.ts 覆盖已公开格排除、单格与跨边界整批定位。内置浏览器 test/ui.html?survey#atlas 使用模拟快照，1280×720 核对等待格坐标、整批定位、跨块取样、等待结算、断线待同步、超时退款入口、重载、切换居民和逐格揭晓，390×844 核对定位与底栏。未实测真机、系统减少动态效果、全部语言、真实链上登记和清退。

## FE-0023

2026-12-23 · [方案](../../development/web/README.md#fe-0023)已实现，待用户验收。Node 24.18.0，主仓 npm run build:client 通过，包含 Web 类型检查、构建及 130 项测试。web/test/atlasData.test.ts 覆盖跨界插值、转向和到达，已有 direct 与 character 测试覆盖行程连续性及 24 款角色。

本地 Vite 的 test/ui.html?actor#atlas 在 1280 × 720 查看 7 号模型，首售格无价签，模拟通勤可见沿路线迈步、转向、到达后休息，点角色选中脚下地块，缩远恢复图标。?actor&crowd&model=16#atlas 在 390 × 844 复测定位本人可见模型、同格总数 2 及到达后分开。未使用真实钱包或链上通勤，手机真机、减少动态与 WebGL 故障回退未实测。当前无业主挂牌数据。[素材验证](../assets/README.md#ast-0018)

## FE-0021 地图图例

2026-12-23 · [方案](../../development/web/README.md#fe-0021)补齐原稿图例，待用户验收。Node 24.18.0，主仓 npm run build:client 通过，包含 Web 类型检查、生产构建和 131 项测试。atlasData.test.ts 核对五语与素材键、首售与挂牌文案。Wilderness 在 AtlasPreview 外保留 AtlasLegend，atlas.css 处理窄屏和短屏。

本地 Vite 的 test/ui.html#atlas 模拟地图核对简繁中、英、日、韩标签，1280 × 720 和 1024 × 660 核对旗盾、色样、金色价签与预览位置。390 × 844 检查关闭预览后图例保留，375 × 667、320 × 568 核对上下布局及操作卡滚动空间，844 × 390 查看横屏。未逐一实测全部语言与尺寸组合、手机真机或真实链上挂牌。图例不读取挂牌数据。[素材记录](../assets/README.md#ast-0016-地图图例)

## 大陆地块操作卡

2026-12-23 · [FE-0019 方案](../../development/web/README.md#大陆地块操作卡)已实现，待用户验收。Node 24.18.0，web 的 npm run check 通过类型、生产构建和 131 项测试。Wilderness.tsx、copy.ts 和 wilderness.css 调整单格标题、所有者地址、地形与资源、导航与生产按钮分组，复用原关闭规则。

本机 Vite 的 test/ui.html?panel#atlas 使用 ui.browser.tsx 模拟地址、2.7 m 海拔、0.6 m 高差和无签名报价。桌面核对单格坐标、定位入口、他人私地、公共与首售动作，添加途经点后查看路线、费用和禁签状态，点右上 × 关闭。两块首售地的选中和逐个取消可切换多选与单选。390 × 844 检查五语、土地清单和长文案换行。375 × 667 核对自有地六项操作，320 × 568 和 844 × 390 检查卡片内滚动及空间。未用真机、真实钱包、链上签名或真实资产测试。

## FE-0024

2026-12-23 · [地图购地报价卡](../../development/web/README.md#fe-0024)已实现，待用户验收。Node 24.18.0，web 的 npm run check 通过类型检查、生产构建和 131 项测试。Wilderness.tsx 接入 PurchaseQuote.tsx 和 purchase.css，签名入口沿用原报价。

本地 Vite 的 test/ui.html 在 1280 × 720 和 390 × 844 各通过 519 项界面断言。ui.browser.tsx 新增五语报价检查，包含长小数、路线展开、说明弹层、焦点返回、报价替换、余额不足和零步行程。首次检查发现回到旧报价后弹层重开，改为切换时清理后复测通过。

test/ui.html?panel#atlas 模拟单格、多格、原地购买及加 low 参数的余额不足。核对坐标标签与箭头、展开不重复、地价和网络费分列、截止块、附款和最高支出。问号再次点击、外部点击及 Esc 仅关闭帮助，未触发选格或签名。320 × 568 需在卡内滚动。未使用真实钱包、链上支付或手机真机。

## FE-0025

2026-12-23 · 待验收。[方案](../../development/web/README.md#fe-0025)。web/src/features/genesis 的 Wilderness、LandVisit、TravelLog、useGenesis、PurchaseQuote、purchase.css、transaction.ts，测试见 web/test/travel.test.ts 与 ui.browser.tsx。Node 24.18.0 下 npm run check 类型、构建与 132 项测试通过。Vite test/ui.html 浏览器 539 项断言通过，覆盖五语报价和混合回执。?panel&demo#atlas 在 1280 × 720 核对通勤费用与阶段，360 × 720 核对购地等待按钮、地价与路费及关闭。未用真实钱包或链，未手动逐项模拟恢复、采集、开荒与超时处理。

FE-0025 补测 · 2026-12-23。Wilderness、useOrderNotice、PurchaseReceipt 和 purchase.css 接入通勤回执。npm run check 通过，132 项测试。test/ui.html 共 559 项断言通过。模拟行程 -36,-83 到 -34,-82 显示路费 0.0003 TVARA，在 1280 和 320 像素宽检查排版，窄屏关闭正常。未连接钱包，未实测延迟回执。

## FE-0026

2026-12-26 · [World v4 方案](../../development/web/README.md#fe-0026-vara-world-v4-对齐) · [SDK](../blockchain/README.md#fe-0026) · [共享包](../packages/README.md#fe-0026)。Node 24.18.0，`npm --prefix my-ai-world run build:client` 顺序构建依赖、Web 类型检查、生产构建及 137 项测试通过。`web/test/fees.test.ts` 与 `travel.test.ts` 覆盖金额精度、分成边界、缓存地形重新计费、跨区和容量。

Chrome 独立窗口启用减少动画，三个尺寸各通过 563 项浏览器断言。单步变价通勤显示 0.0002 TVARA；组合探索显示 0.0001 路费、0.01 预付、合计 0.0101 TVARA（模拟网络预留为零）。集成浏览器未通过键盘焦点断言，独立 Chrome 复测通过。

Chrome 模拟 1280×800、375×667、320×568，在 `test/ui.html` 核对五语控件、连接、交接、出生、报价和回执。另查首页、大陆离线、居民档案、待签收、漫游、降临、探索各阶段、余额不足、不可报价和模拟购地回执。`?panel&slow#atlas` 请求报价时切换规则，旧响应未恢复签名。工坊、治理和质押入口按原决定不开放。

切换前直连检查：本机 9944 响应 Development，但当前游戏钱包包仍为 World v3，代码标识与 `d9e43e2` 不符。验证构建拒绝旧包；以独立模拟 11 程序 pin 验证直连内存构建，不写入部署产物。未在真实 v4 世界验证交易、最终回执或钱包签名。未连接世界节点在线素材，浏览器场景使用降级资源。待匹配的 DEV 部署和用户验收。

### 本机 DEV 切换复测

2026-12-26 · [持久链新世界](../blockchain/README.md#fe-0026-持久-dev-部署)。停止旧 5173 前端，沿用 9944 数据库重启，`npm --prefix my-ai-world run preview:direct` 重新生成钱包、编译客户端和五份资源目录，在 `http://127.0.0.1:4177/#/vara` 提供直连游戏。生成脚本内仅有 v4 世界标记和新 pin。已逐文件核对 Web 安装的 protocol、game-core、Vara SDK、assets 编译 JS 与本机各仓产物一致。

`npm --prefix blockchain/vara run foundation:clients -- --running` 验证错误网络、首块、世界及退役入口均被拒绝；在线读取地图、断线重连、未出生余额、出生报价及钱包拒签通过。出生交易目标为本次 Resident，附款 1 TVARA，未在持久世界创建测试角色。独立 Chrome 1280×800 和 375×667 实测地图、统计、选地与 3D 漫游，访问 `-93,-91`，无页面异常和 HTTP 失败。日后重启在两个终端分别运行 `npm --prefix blockchain/vara run node` 和 `npm --prefix my-ai-world run preview:direct`；同一世界无需重新部署。
