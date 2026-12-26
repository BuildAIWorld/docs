# 链 SDK、素材与世界版本

[返回 Web 前端验证](README.md) · FE-0026 至 FE-0028，含部署切换与旧版本拒绝。

## FE-0028

2026-12-26 · [Assets 1.0.1 自动发布与三端回归](../integration/sdk.md#素材-sdk-自动发布)通过。

2026-12-26 · [Assets 1.0.0 正式包](../integration/sdk.md#素材-sdk-正式发布)。主仓 build:client 通过，139 项测试、常规、静态和 Pages 构建通过。Chrome 减少动画，1440 和 390 宽度各通过 563 项断言。

2026-12-26 · Web 安装锁定候选。Vite 仅挂载 SDK 图标，离线测试改用公开 sample、packer、inspectOfficial 和 installOfficial。去除三份旧本地归档。npm run check 137/137，build:static 与 build:pages 通过。四种视口各通过 569 项浏览器断言。五组资源共 19 个文件的 SHA-256 与迁移前逐个一致。 [三端联调](../integration/sdk.md#素材-sdk-三端联调)。

## FE-0027

2026-12-27 · [BC-0612 联验](../integration/sdk.md#网络与世界地址簿验收)。`vite.config.ts`、`useGenesis.ts`、`homeSky.ts` 和 `test/verify-dev.mjs` 使用 Vara 2.0.0。独立安装后 140 项通过，三种构建、浏览器订阅重连及拒签符合预期。本地通过，待用户验收。

2026-12-26 · [OPS-0020](../devops/builds.md#ops-0020) 发布后回归。Web 锁定 Protocol 0.2.1、Game Core 0.3.1、Vara 1.0.1。npm run check 139/139，通过 build:static。build:pages 首次缺少官网地址，按 README 设置 VITE_WEBSITE_URL=https://buildaiworld.github.io/ 后通过入口及静态资源检查。以工作树 package.json、package-lock.json 和本地 Assets 候选包在临时目录执行 npm ci --ignore-scripts 与 npm ls，依赖树通过。未复测钱包签名、广播或真实交易回执。

2026-12-26 · [玩家入口](../../development/web/integration.md#玩家入口迁移) · [联合验收](../integration/sdk.md#共享-sdk-分阶段验收)。锁定 npm Vara 1.0.0、Game Core 0.3.0 和 assets 45cf296c，移除钱包别名和 CI 链仓检出。仓外仅 Web 与素材归档，npm ci、npm run check（137 项）、build:static 通过。修改公开清单后拒绝构建。Pages 离线检查通过。Chrome DEV 块 795，108 格，规则 1。五语分别在 1366 和 390 宽读取 12 个出生地，无横向溢出或页面异常。链仓 foundation-clients.mjs --running 验证错误世界、断网重连、余额与出生交易拒签。节点对退役地址返回 8000 队列错误，适配测试后重新连接成功。钱包成功签名、交易与交接由[隔离适配器](../blockchain/releases.md#bc-0611)另验。浏览器模拟用例 test/ui.html 覆盖交接、报价、出生地、钱包与五语，320×568、390×844、844×390、1280×800 各 569 项通过。真机待验。

## FE-0026

2026-12-26 · [World v4 方案](../../development/web/integration.md#fe-0026-vara-world-v4-对齐) · [SDK](../blockchain/clients.md#fe-0026) · [共享包](../packages/README.md#fe-0026)。Node 24.18.0，`npm --prefix my-ai-world run build:client` 顺序构建依赖、Web 类型检查、生产构建及 137 项测试通过。`web/test/fees.test.ts` 与 `travel.test.ts` 覆盖金额精度、分成边界、缓存地形重新计费、跨区和容量。

Chrome 独立窗口启用减少动画，三个尺寸各通过 563 项浏览器断言。单步变价通勤显示 0.0002 TVARA；组合探索显示 0.0001 路费、0.01 预付、合计 0.0101 TVARA（模拟网络预留为零）。集成浏览器未通过键盘焦点断言，独立 Chrome 复测通过。

Chrome 模拟 1280×800、375×667、320×568，在 `test/ui.html` 核对五语控件、连接、交接、出生、报价和回执。另查首页、大陆离线、居民档案、待签收、漫游、降临、探索各阶段、余额不足、不可报价和模拟购地回执。`?panel&slow#atlas` 请求报价时切换规则，旧响应未恢复签名。工坊、治理和质押入口按原决定不开放。

切换前直连检查：本机 9944 响应 Development，但当前游戏钱包包仍为 World v3，代码标识与 `d9e43e2` 不符。验证构建拒绝旧包；以独立模拟 11 程序 pin 验证直连内存构建，不写入部署产物。未在真实 v4 世界验证交易、最终回执或钱包签名。未连接世界节点在线素材，浏览器场景使用降级资源。待匹配的 DEV 部署和用户验收。

### 本机 DEV 切换复测

2026-12-26 · [持久链新世界](../blockchain/clients.md#fe-0026-持久-dev-部署)。停止旧 5173 前端，沿用 9944 数据库重启，`npm --prefix my-ai-world run preview:direct` 重新生成钱包、编译客户端和五份资源目录，在 `http://127.0.0.1:4177/#/vara` 提供直连游戏。生成脚本内仅有 v4 世界标记和新 pin。已逐文件核对 Web 安装的 protocol、game-core、Vara SDK、assets 编译 JS 与本机各仓产物一致。

`npm --prefix blockchain/vara run foundation:clients -- --running` 验证错误网络、首块、世界及退役入口均被拒绝；在线读取地图、断线重连、未出生余额、出生报价及钱包拒签通过。出生交易目标为本次 Resident，附款 1 TVARA，未在持久世界创建测试角色。独立 Chrome 1280×800 和 375×667 实测地图、统计、选地与 3D 漫游，访问 `-93,-91`，无页面异常和 HTTP 失败。日后重启在两个终端分别运行 `npm --prefix blockchain/vara run node` 和 `npm --prefix my-ai-world run preview:direct`；同一世界无需重新部署。
