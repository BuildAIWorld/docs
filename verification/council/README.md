# 世界议事厅验收计划

## CO-0038

2027-01-02 · Vara 11.0.0、55 项测试与两种构建通过。4178 浏览器检查覆盖五语言、六个区段、断网及重连。验证 GeographyView.Territory 查询四列、九中心、TileRegion 首项与越界空值、分区路由、资源账和同一世界绑定。[联合实测](../integration/sdk.md#bc-0640)。

## CO-0037

2027-01-02 · [e09a983](https://github.com/BuildAIWorld/council/actions/runs/53172885863) 已部署 Pages。复验 55 项、两种构建、浏览器及 4178 直连均通过。按同一最终块核对 ABI 44、地表 8、生成量与分项守恒，五语、断线重连通过。该端不依赖 Game Core。

2027-01-02 · [Vara 10.0.0 三端联验](../integration/sdk.md#bc-0639)，本机基线 d90ed4c，精确锁版、清装、类型与构建通过。55 项通过。公开构建、浏览器模拟钱包、五语言十尺寸、无 WebGL 回退和断线处理通过。4178 直连检查同块地表 8、采样 6、九中心、资源定义、累计生成和地表、持有、托管、安装、消耗守恒。六栏目、地块、订单、治理、五语言与重连通过。未对真实账户发交易。

## CO-0036

2027-01-02 · [Assets 1.3.1 正式安装](../integration/sdk.md#解耦正式包四端接入)。55 项测试、普通与 build:council 双构建、test:browser 和 test:dev 通过。现有 4178 和 9944 上只读检查 ABI 43、固定块、治理、土地和订单。五语十视口、模拟钱包、权限隔离、过期预览拒绝、断线与恢复通过。

## CO-0035

2027-01-01 · [Vara 9.0.0](../../development/council/README.md#co-0035) · [三端联验](../integration/sdk.md#bc-0638)。npm ci --ignore-scripts、npm run check（55 项）、build:council、test:dev、test:browser 通过。4178 实链核对七项窗口 200、4、600、5、120、4、8，创世两次取样 #127450 和 #127453、活动摘要版本 3 与地形种子。规则页展示 17 项，消息只比较两项。模拟表单、五语十视口、权限、旧预览拒绝、断线和重连通过。未签署治理请求。

## CO-0034

2027-01-01 · [Assets 1.3.0 四端回归](../integration/sdk.md#ast-0026)。npm ci --ignore-scripts、npm run check 的 55 项测试、类型和普通构建、build:council、test:browser 通过。覆盖五语十视口、WebGL 降级、模拟钱包、回执与导航，未发起真实签名。

2026-12-31 · [Assets 1.2.0](../../development/council/README.md#co-0034) 与[四仓引入验证](../integration/sdk.md#引用层升级)通过。npm run check 的 54 项测试与普通构建、build:council 通过。使用本机 4178 和共享 DEV 运行 npm run test:dev，固定块、六个分区、公开地块、订单、治理、五语、断线和恢复通过。未签名或部署。

## CO-0033

2026-12-30 · [三端联合回读](../integration/sdk.md#bc-0636) · [项目厅](http://127.0.0.1:4178/#/project) · npm ci、check 54 项、build:council、test:browser、test:dev 通过。五语十档视口、模拟钱包、区块固定、九中心定位、分区路由、地权与库存覆盖、历史待处理项、创世信标、权限和断线恢复均已检查。公共构建无 DEV 绑定。

## CO-0032

2026-12-29 · [同链联验](../integration/sdk.md#bc-0630) · [议事厅](http://127.0.0.1:4178/#/project) · 正式锁 npm ci、check 53 项、专用构建、test:browser、test:dev 通过。覆盖五语十档视口、模拟钱包、故障恢复、同一终局块下的七字段创世地块、首储、六个治理区和断线重连。未签署治理操作。

## CO-0031

2026-12-29 · [隔离联验](../integration/sdk.md#bc-0629) · [查询结果](https://github.com/BuildAIWorld/council/tree/main/src/project/explorer)使用隔离候选 SDK，`npm run check` 53 项和 `npm run build:council` 通过。未在 4178 执行新版本真实查询。

## CO-0030

2026-12-29 · [联合验证](../integration/sdk.md#bc-0628)。npm ci、check 53 项及治理构建通过。test:dev 在真实 4178 上核对同块 WorldTiles.Cells 与土地详情的坐标键、四向水路和轮次见证入口。批读 u64 字符串与详情数字按十进制比较。六个页面、五种语言、离线、重连和公开构建隔离检查通过。

## CO-0029

2026-12-28 · [候选 SDK 地块地址与查询](../../development/council/README.md#co-0029) · [隔离条件](../integration/sdk.md#bc-0626)。LandView 与 plotLookup 通过候选 CouncilClient 取得必备地址工具，输入校验保留前导零，坐标查询独立可用。修正公开客户端类型后 `npm run check` 53 项与 build:council 通过。没有使用钱包或变更治理权限。

## CO-0028

2026-12-28 · [坐标与地址互查](../../development/council/README.md#co-0028) · [隔离环境与限制](../integration/sdk.md#bc-0625)。land/LandView.tsx 和 plotLookup.ts 通过现有 SDK 客户端定位，保留坐标输入。原锁和隔离候选的 `npm run check` 各 53 项通过，含坏码和前导零。候选治理构建通过。未签名。

## CO-0027

2026-12-28 · [议事厅](../../development/council/README.md#co-0027) · [同链联验](../integration/sdk.md#bc-0621)。Vara 5.0.0。npm ci --ignore-scripts、npm run check（52 项）、build:council、test:browser、test:dev 均通过。使用本机 4178 与 9944，对 ABI 32 十一角色、固定快照、两项只读查询、六栏、五语、断网恢复和公开构建隔离复验。另查第 1 轮信标 35197037 及格号 9756 的趋势。包含共同工作树既有会话实现。未签治理交易。

## CO-0026

2026-12-28 · [钱包恢复](../../development/council/project-council.md#co-0026) · [看板](../../planning/boards/council/README.md#co-0026)。本机验证通过，待真实扩展体验验收。

- Council 的 session/useWallet 通过 @myaiworld/vara 4.4.0 的 connect、address.equals 与 selectAccount 恢复选择，ui/WalletMenu 仅在成功后显示已连接。npm run check（52 项、类型检查及普通构建）、npm run build:council、npm run test:browser、npm run test:dev 通过，Vite 仍提示部分分块超过 500 kB。
- test/duties.fixture.tsx 与 duties.mjs 在 React StrictMode、Chrome 下验证首访、刷新、切号后刷新、同一客户端不重复请求、断线和恢复、主动断开、异网络、异世界、固定块、账户顺序及 SS58 别名变化、权限撤销、扩展缺失和拒绝、错误记录与存储不可写、超时及取消后的迟到回调。失去原账户时清除选择和表单，不自动改选。已修正直接打开规则编辑器时撤权后的断言，确认原面板显示连接入口。
- 现有 4178 和 DEV 9944 额外只读验证。注入仅提供公开 G1 和模拟普通账号的测试扩展，刷新后颠倒列表顺序，确认 G1 仍能看到编辑入口。从公众厅返回恢复成功，切至普通账号后刷新无编辑入口，断开后重载无新请求。合计四次账户访问，零签名请求。五语、320、390、1280 宽检查通过。未使用真实 SubWallet，无法验证其授权提示策略。未提交交易、部署或推送。

## CO-0025

2026-12-27 · [世界规则](../../development/council/project-council.md#co-0025) · [正式回读](../integration/sdk.md#bc-0620) · [看板](../../planning/boards/council/README.md#co-0025)。本机通过，待用户验收。

- Node 24.18.0，npm ci --ignore-scripts、npm run check（52 项、类型与普通构建）、npm run build:council、npm run test:browser、npm run test:dev 通过。Vite 有超过 500 kB 的分块提示。沿用本机 4178 和同一 DEV 9944。
- governance/ruleChanges、RuleComparison、RuleHistory、RuleWorkspace、RuleStatus 与 duties/RulePanel 区分链上变更和交易结果。test/rules.test.tsx 核对权限、固定块、收录和排程标识、错误高度、错误版本、部分失败、提案和未知结果。test/duties.fixture.tsx、duties.mjs 以隔离数据覆盖 40000 → 40120，在 40072 显示 60% 和 48 块，个人探索 1 → 2，目标块仍在核对，生效后本轮仍用 1。费用组同时剩余 88 块，四项差异含零值，缺失与冲突不合并。覆盖提案未排程、发言提前、刷新重建、换号、拒签和断线。五语在 320、390、768、1440 宽检查两组等待时的布局与数值对齐。
- test/dev.mjs 只读验证六栏、五语、历史侧栏按版本定位、三份原始记录和权限隔离。额外浏览器回查 v2 → v3，购地费 0 → 1 TVARA，购地、出生、转让三项销毁比例 50% → 0%。拦截本页 WebSocket 模拟停刷后断线，Gear 40832 保留四项，恢复到 40837 后保持分组。模拟扩展选用公开 G1 地址预览探索费 0.01 → 0.02，14 项未改，未请求签名。未接触真实钱包、提交交易、部署合约或推送应用。真实新排程完整等待过程未实单验证。

## CO-0024

2026-12-27 · [办理流程](../../development/council/project-council.md#co-0024) · [正式回读](../integration/sdk.md#bc-0619) · [看板](../../planning/boards/council/README.md#co-0024)。本地通过，待体验验收。

- npm ci --ignore-scripts、npm run check（50 项、类型及普通构建）、npm run build:council、npm run test:browser、npm run test:dev 通过。Vite 仍有大分块提示。只运行已有 DEV 9944 与本地预览 4178。
- session/useWallet、Dashboard、duties、ui 使用选中账户与同块权限。test/duties.fixture.tsx 和 duties.mjs 检查原始 SS58、选址不请求登录、切换账号、失败与迟到回调、无权直达、岗位变化、过期、拒签及结果核查。规则预览前后均零签名，首次提交才调用模拟 submit。rules.test.tsx 和 contractExplorer.test.tsx 核对只读可见性和办理链接。
- DEV 六栏、五语、固定块、断线重连及普通包隔离通过。直连构建另注入只有账户列表和拒签函数的模拟扩展，用公开的 G1 地址和合成普通账户切换。五语下 320、390、1280 宽访客表格和连接后钱包无整页或面板横向溢出。G1 预览将探索费从 0.01 改为 0.02 TVARA，其他 14 项不变，显示 v2 到 v3 和建议 Gear 39837。没有请求签名，没有提交交易。未实测 SubWallet 弹窗、实际签署、收录或生效。

## CO-0023

2026-12-27 · [世界规则自动准备排程](../../development/council/project-council.md#co-0023) · [SDK 回读联验](../integration/sdk.md#bc-0618) · [看板](../../planning/boards/council/README.md#co-0023)。本地 Council 基于 835fab0，保留此前的程序卡片和加载动画，macOS、Node 24.18.0、Chrome。

- npm ci --ignore-scripts、npm run check（49 项、类型与普通构建）、npm run build:council、npm run test:browser、npm run test:dev 全部通过。保留既有分块体积提示。9944 与 4178 的直连回归覆盖固定块、六栏、断线及恢复，未向真实合约提交。
- duties/RuleTiming.tsx 与 RuleForm.tsx 以 SDK 返回值准备草稿，useSubmission.ts 复核公告期。test/rules.test.tsx 和 management.test.tsx 检查五语、缺失数据、合法范围太窄与无合法高度。内存测试 test/duties.mjs 只改探索费，核对 1 项变动和 14 项保留。模拟 Gear 从 9 升至 130，原 141 失效，明确更新至 262。自定义 141 被拒，200 通过。新增销毁比例后保留 13 项，退回和拒签复用原标识。放弃后重建生成新标识，未知结果显示请求标识并收起提交表单。
- 用同一内存夹具在 Chrome 检查五语的自动安排、自定义高度与展开标识，320、390、1280 宽度无横向溢出。未验证真机钱包、真实签名及实际生效。待体验验收。

## CO-0022

2026-12-27 · [项目厅居中载入动画](../../development/council/project-council.md#co-0022) · [看板](../../planning/boards/council/README.md#co-0022)。基于 Council 4629889 的本地工作树，含 CO-0021 卡片。macOS、Node 24.18.0、Chrome、Vara SDK 4.1.0，复用 4178 预览与 9944 DEV。

- `src/project/ui/ProjectLoading.tsx` 与 `project.css` 供 ProjectCouncil 和 Dashboard 共用。`npm run check` 通过 47 项、类型检查和普通构建，`npm run build:council` 通过。保留已有分块体积提示。`npm run test:browser` 普通站回归通过。
- `npm run test:dev` 通过。`test/dev.mjs` 分开延迟模块与首个连接，1280 × 800、390 × 844、320 × 568 下状态组件两轴中心偏差小于 1 像素。验证页头切换栏目、五语状态、减少动态停转、手动刷新保留正文、断线提示及恢复。
- 另用 Chrome 逐个刷新六个栏目并延迟首个连接，复核上述三种尺寸和 740 × 360 横屏。矮屏在页头下方居中，公开回应指南与徽章无重叠。观察真实自动刷新时原生高度从 36266 升至 36270，正文未插入载入组件。未使用真实移动设备，待用户体验验收。

## CO-0021

2026-12-27 · [已部署程序卡片](../../development/council/project-council.md#co-0021) · [看板](../../planning/boards/council/README.md#co-0021)。Council 基于 4629889 的本地工作树，macOS、Node 24.18.0、Chrome、Vara SDK 4.1.0，复用 9944 DEV 与 4178 预览。

- `npm run check` 通过 47 项、类型检查及普通站构建。`test/overview.test.tsx` 覆盖动态和缺失 ABI、同角色地址冲突、目录缺失、方法去重与新模块回退。`npm run build:council` 通过，保留已有分块体积提示。
- `npm run test:dev` 通过。`test/dev.mjs` 在同一快照核对 Registry 描述符、SDK 部署及 `src/project/overview/Programs.tsx` 的 11 组 Program ID 与 Code ID，卡片均显示 SDK 核验后的世界 ABI 31。核对读写数量、键盘展开、完整标识复制（剪贴板替身）、金库接口跳转、固定世界和区块。五语在 320、390、768、1024、1440 像素宽度下通过列数和溢出检查。
- `npm run test:browser` 普通站回归通过，覆盖五语十种视口和模拟钱包。未签名、未部署，未验证其他网络或真实系统剪贴板。待用户体验验收。

## CO-0020

2026-12-27 · [Vara 地址展示与职责识别](../../development/council/project-council.md#co-0020) · [联合环境](../integration/sdk.md#bc-0617)。npm run check 通过 44 项、类型检查和构建。npm run build:council、test:browser、test:dev 全部通过。五语、十种视口、六个直连栏目、投票质押地址检索、钱包切号失效、固定快照与断线恢复均通过。test/duties.mjs 使用模拟扩展核对原值登录、Hex 展开与复制完整 SS58。另在 4178 以只读扩展替身提供公开账户别名，读取真实链上快照，识别技术审核、G1、财务控制与金库财务，观察到 22 个候选链接，签名请求 0 次。320、375、1440 宽度未溢出。未调用真实 SubWallet 或签署交易。

## CO-0019

2026-12-27 · [钱包设计](../../development/council/project-council.md#co-0019) · [看板](../../planning/boards/council/README.md#co-0019)。Council 本地工作树含 CO-0018，macOS、Node 24.18.0、Chrome、Vara 4.0.0、ABI 31，待用户体验验收。

- 复用本机 9944，未连接钱包。原生块 34527 的在任岗位地址直接传入 SDK permissions，读出 G1、技术审核、代理财务、金库财务，含两组规则排期候选。只能证明公开地址的角色。已核对安装包中 connect 保留扩展返回文本、permissions 按地址字符串比较、login 验证 10 分钟专用消息、preview 与 submit 检查会话以及独立交易签署。
- `npm run check` 43 项、额外 TypeScript 未使用项检查、`npm run build:council`、`npm run test:browser`、`npm run test:dev` 通过。直连 Dashboard 约 281 kB，沿用既有图表、三维场景与入口体积提示。
- 4178 无扩展实测五语 320 与 1440 宽下的 WalletMenu、键盘关闭与焦点恢复，核对原业务链接不变、固定块禁用、断线恢复。test/duties.fixture.tsx 与 duties.mjs 用内存替身覆盖 320、390、1440 宽，切换规范地址、未知格式、无登录调用的职责预览、验证拒绝、换号后迟到结果、验证到期、断开、职责入口与规则详情单层弹窗、原有交易核对及回执。
- 未使用个人扩展、真实登录或交易签名。实际 SS58 账号免签匹配仍需 SDK 提供规范标识。未改 SDK、合约及部署。

## CO-0018

2026-12-27 · [概览与菜单](../../development/council/project-council.md#co-0018) · [看板](../../planning/boards/council/README.md#co-0018)。基于 Council `57f21f7` 的本机工作树。macOS、Node.js 24.18.0、Chrome、Vara SDK 4.0.0、ABI 31，共用 9944 DEV 与 4178 预览。待用户体验验收。

- `npm run check` 43 项测试、类型检查与普通构建通过。额外检查未使用的 TypeScript 声明通过。新增 overview.test.tsx 核对起点并列和空集、极小比例、零值和缺失、金额相对长度、开轮版与现行版及近期记录范围。
- `npm run build:council` 通过。普通入口约 402 kB，直连 Dashboard 从约 266 增至 275 kB。ECharts 6.1.0（Apache-2.0）按需图表约 508 kB，gzip 约 172 kB。图表、原有三维场景及直连入口保留体积提示。普通构建不含图表，直开岗位栏目不取图表。
- `npm run test:dev` 只读联调通过。起点切换、按人数查看、坐标跳转、六栏、自动刷新暂停、展开标识、固定哈希、历史只读、Esc 焦点恢复、断线重连、错误世界和拦截图表后的列表回退通过。五语在 320、390、768、1024、1440 宽核对溢出，390 × 844 主图、1440 × 900 下方摘要和六个栏目可见。简体中文实测 12 个起点、1 名登记居民、148 块已揭晓地、业务收款 14.40575 TVARA，数值为当时读取。
- `npm run test:browser` 普通包五语十尺寸、降级、钱包替身与规则流程通过。另用 Chrome 模拟 390 宽触摸切换图表、展开来源与进入规则，1440 宽以 CSS zoom 200% 检查五语主要板块横向溢出。未覆盖实际手机、读屏器、真实签名、G2/G3 实链数据。未部署。

## CO-0017

2026-12-27 · [世界规则和项目厅布局](../../development/council/project-council.md#co-0017) · [看板](../../planning/boards/council/README.md#co-0017)。基于 Council `35b7510` 的本地工作树，macOS、Node.js 24.18.0、Chrome、ABI 31、npm Vara 4.0.0。复用本机单节点 9944 及 Council 4178，待用户体验验收。

- `npm run check` 38 项测试、类型检查、普通构建通过。额外的 TypeScript 未使用项检查与 `npm run build:council` 通过。公开入口约 402 kB，治理构建中的 Dashboard 约 266 kB，三维分块约 609 kB，直连入口约 1491 kB。后两者保留 Vite 体积提示。新增 Radix Dialog 1.3.8 和 React Hook Form 7.94.0，许可 MIT，已检查 React 19 对等依赖和锁文件。
- `test/rules.test.tsx` 核对零金额、精度边界、0–10000 基点互转、两组同时等待与独立恢复、权限收窄、直排消息与 World 五项和生效版本匹配。已接受且版本号相同的费用回执不能直接显示本次生效。
- `npm run test:dev` 只读联调通过，含固定块、六栏、世界与程序绑定、土地、结算、三账本、两种版本检索、无钱包打开与关闭面板、焦点和筛选恢复、断线重连。五语在 320、390、768、1024、1440 宽检查规则页，390 × 844 和 1440 × 900 首屏覆盖两组。按查询控件上下沿误差不超过 1 CSS 像素检查，改前偏移见[问题实测](../../notes/council-integration.md#问题实测)。
- `npm run test:browser` 通过五语十尺寸、公开子路径、加载与降级、触摸、缩放和键盘回归。内存测试 `test/duties.fixture.tsx` 与 `test/duties.mjs` 覆盖单改探索费、追加销毁比例、核对两项差异及另 13 项、拒签和未知结果防重复提交。
- 未请求个人扩展授权、真实签名或提交链上交易。G2/G3、延迟生效、跨账本异常、实际设备软键盘及辅助技术仍需按环境验证。费用与时间需手填标识和 Gear 高度，三账本记录由 SDK 目录查询，无法关联原请求时保留待核验。

## CO-0016

2026-12-27 · [目录与治理操作](../../development/council/project-council.md#co-0016) · [工作项](../../planning/boards/council/README.md#co-0016) · Council 本地提交 `35b7510`，基于 `188c4da`，待用户体验验收。macOS、Node.js 24.18.0、Chrome 159、Vara SDK 4.0.0。沿用[单节点部署](../../development/blockchain/deployments.md#bc-0616)，回环 9944 与 4178。无链端改版。

1. 对照[本机基线和最终块](../../notes/council-integration.md#本机核对)。ABI 31 修订 4 的 11 个程序代码标识、239 项方法目录与合约清单相符。Gear 28370 和 28454 分别抽查 22 和 10 项读取。32 个管理写入口映射 36 种业务动作，加 6 个原生代理动作。该对照验证目录和读取，未执行写交易。
2. 纯迁移后原 26 项、类型、公开构建、直连构建及两套浏览器检查通过。最终 `npm run check` 33/33、`npm run build:council` 和额外的 TypeScript 未使用项检查通过。入口改为 `src/main.tsx`、`src/app/App.tsx` 与 `src/project/ProjectCouncil.tsx`。根目录下源码归入 14 个已授权目录。三维模块约 609 kB，直连入口约 1490 kB，Vite 有大分块提醒。
3. `npm run test:browser` 通过公开站子路径、导航、刷新、五语十尺寸、键盘、触摸、缩放、加载中断、减少动态和 WebGL 降级。曾有一次日语 1920 × 1080 首页断言失败，单独复测四轮未复现，改为等待字体及图标解码后测量，整套复测通过。
4. `test/governance.test.tsx`、`test/limits.test.tsx`、`test/duties.fixture.tsx` 与 `test/duties.mjs` 覆盖 42 个任务的类型、分组及五语文案，G2/G3、延迟 73 块、版本与五项参数、零值、三账本不一致、岗位代次、取消、换号、过期、拒签保留草稿、延迟回复、超时不重发、部分签批和未知回执。最新编号 15 时检索第 7 号并进入投票，核对编号与筛选恢复。用内存替身，未请求钱包授权。
5. `npm run test:dev` 以当前 SDK 连接同一个 G1 世界，通过六栏、五语、岗位长地址、空委员会、无动议、限额历史、规则三账本对照、质押与居民查询、工坊、地图、订单、旧程序链接、固定块、错误世界、失联恢复和公开包隔离。另在 320、720、1440 像素宽度五语检查六栏及治理、财务子页，未见整页横向溢出。简中 390 × 844 首屏中阶段摘要距顶部约 293 像素，提案标题从约 2491 降到 580 像素，1440 × 900 标题从约 1594 降到 449 像素。

未做真实账号签名、广播、非空动议的链上执行、物理移动设备测试或发布。实际 G2、G3 和多签链上结果仍需对应世界和单独授权。公开站继续提供离线说明。

## CO-0015

2026-12-27 · [188c4da](https://github.com/BuildAIWorld/council/commit/188c4da26b0f5596182a8fd14427c18a0c49257f) · [CI 与 Pages](https://github.com/BuildAIWorld/council/actions/runs/52053961556)。26 项测试、公开和直连构建、五语十尺寸、test:dev 通过。读取五项上限、当前版本、历史与治理，覆盖断线和重连。见[联合验收](../integration/capacity.md#bc-0616)。

## CO-0014

2026-12-27 · [单钱包联合启用](../integration/sdk.md#单钱包联合启用)。26 项测试、类型检查、普通与直连构建、test:dev 通过，覆盖六栏、五语、固定快照、错误世界、断线重连与普通站隔离。待用户验收。

[验证索引](../README.md) · [独立仓](https://github.com/BuildAIWorld/council/blob/main/README.md) · [看板](../../planning/boards/council/README.md) · [开发方案](../../development/council/README.md)

**[六轮 DEV 联调](contracts.md#六轮-dev-联调)完成本机自检，待用户验收。** [第四轮](../blockchain/round-4.md)仅证明部分链端能力。以下是未来 CO 的验收条件。每次记录构建版本、网络、程序摘要、钱包类型、最终块与公开凭证。不得上传助记词、会话材料或私人钱包文件。

| 工作项 | 待验证场景 | 通过条件 |
| --- | --- | --- |
| CO-0001 | 未安装钱包，分别从首页、两厅直达链接进入 | 无登录墙，能切换并查看公开资料。切换不改变身份，链接参数不能授予职权 |
| CO-0007 | 未出生的普通钱包签名建议，在另一台设备打开 | 不检查护照、土地或项目岗位。签署人与原文可复核。签名后断线不显示发布成功，相同签名不重复创建 |
| CO-0007 | 登录签名重用、替换建议正文、切换钱包 | 无法把登录签名当建议或将建议变成投票与批准。新作者重新确认后才能签名 |
| CO-0008 | 开发者个人建议、在任者回应、岗位移交后重试 | 个人建议不带官方身份。历史回应可核查，离任者无权代表原岗作新决定。财务权限不自动授权代表项目发言 |
| CO-0008 | 采纳后未排期、局部交付、正式治理被拒绝 | 两厅共享原建议与处理理由，排期、发布和链上生效分别标明。建议热度不能直接执行或更改既有产权 |
| CO-0001 | 无扩展浏览器访问，关闭游戏后台 | 不提示登录。按同一最终块核对居民记录、容量和已揭晓格数。示例初始 108 格，两人争抢相同 10 格后为 118 格，居民转移不增加人口 |
| CO-0002 | 访客通过分享链接核查提案和公告 | 可对照目标、摘要、审批、时间与生效状态。空委员会、无章程、权限未知和历史缺页分别显示，不捏造提案正文 |
| CO-0003 | A 同时担任 G1、技术、财务。普通钱包登录，切链、切号或撤权 | A 可分别预览三项职责。普通钱包没有岗位批准权。旧预览失效，钱包拒签不提交，退出登录仍能监督 |
| CO-0004 | A 仅移交技术岗给 B | 公示 6 个 Gear 块（约 18 秒），自批准第 100 块（约 5 分钟）截止。执行前旧人履职，执行后 B 只取得审核权，A 保留 G1 与财务。重复执行无效，过期和撤销正确展示 |
| CO-0004 | G1 工坊准入、撤销和参数修改 | 缺一轨批准时不能生效。普通构建不允许调价或暂停。执行后核对目标账本，撤销不得抹掉存量资产 |
| CO-0005 | 1/1 转 2/3，再替换一人，旧组有未完成多签 | 当前门槛和公告到期前不能行权。复用有在途记录的组被工具拒绝。P 与其他岗位不变。否决组未授权时不显示为有效保护 |
| CO-0005 | 同一块既有退款又有额外转入，归档 RPC 部分缺失 | 能区分订单、退款、业务到账和其他转入。余额不被当作累计收益。缺失明细显示覆盖区间，不重发付款 |
| CO-0006 | 静态子路径直接打开、刷新、断网和恢复 | 不访问游戏后端或私人服务。断网时禁写且标记旧快照，恢复后重新验权。产物无私钥、DEV 签名脚本或生产环境未授权入口 |

每项以后单独追加证据和未覆盖范围。静态托管成功不等于主网授权。

<a name="co-0011"></a><a name="co-0010"></a><a name="六轮-dev-联调"></a><a name="m004-客户端联验"></a><a name="m005"></a><a name="合约管理台"></a>

**[治理入口与合约演练](contracts.md)**　SDK 迁移、六轮 DEV 及管理台验证。

<a name="渐进加载与缩放"></a><a name="游戏按钮外观"></a><a name="开场与游戏入口"></a><a name="双厅入口牌与地貌"></a><a name="沉浸式首页"></a><a name="三维首页"></a><a name="五语切换"></a><a name="双厅静态预览"></a><a name="co-0009"></a><a name="co-0006-临时公开交付"></a><a name="项目厅顶部导航"></a>

**[双厅预览与独立构建](preview.md)**　静态预览、语言、交互、场景与降级。

## CO-0012

2026-12-27 · Council 835fab0 锁定素材 1.1.1，干净副本 44 项测试、双构建及浏览器通过。含并行改动的工作树另过 47 项和只读 DEV。见[正式包联验](../integration/sdk.md#ast-0024)。

2026-12-27 · 从 npm 锁定 Assets 1.1.0，双构建、导航、布局、加载恢复和 Pages 通过。见[素材发布联验](../integration/sdk.md#素材正式版与四仓升级)。

2026-12-26 · [守望者与神殿](../../development/council/README.md#co-0012)使用[同一候选](../integration/sdk.md#系统素材精修)的 /council。npm run check 22/22、build:council 和 test:browser 通过。Chrome 1440、375 宽检查场景加载、暂停、双厅导航与刷新，五语十尺寸无滚动溢出。WebGL 不可用、重试、超时、延迟完成与首页缩放降级通过。未连接治理网络，未替换静态海报。

## CO-0013

2026-12-27 · 五语限额、G1 预览拒签、G2/G3 离线差异及历史回读通过，公开预览已部署。 [执行记录、环境与未覆盖项](../integration/capacity.md) · [工作项](../../planning/boards/council/README.md#co-0013)。
