# Web 前端验证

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

## M004 客户端联验

2026-12-22 · 基于 `49ec0d9` 的本机工作树，未提交。执行 `npm run check` 和独立 DEV 构建。103 项测试、类型检查、常规及直连构建通过。v27 复用现有游戏界面，检查地图、气候、恢复连接及出生报价拒签。[复现与限制](../integration/README.md#m004-客户端联验)。

2026-12-22 · 同一联验补充。组合通勤的即时反馈和最近回执只在实际扣除路费时显示抵达后登记失败。出发前拒绝且全部退款归为失败。[链包对账验证](../blockchain/M004.md#bc-0608-行程回执与订单查询)区分两种结果。Web 103 项测试及 v27 声明类型检查通过。浏览器仅在持久世界验证公开读取和拒签，未在该世界制造失败订单。

2026-12-22 · 本地 build:static 默认使用十程序钱包，保留通勤全退与仅退登记费的区分。[复现与结果](../integration/README.md#m004-本地入口统一)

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

## M005

2026-12-23 · 地图和 3D 到场购买、逐格回执、前缀重连与余额。见[本地 DEV 复验与边界](../blockchain/M005.md)。
