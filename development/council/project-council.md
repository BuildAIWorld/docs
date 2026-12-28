# 项目议事厅 · Project Council

## CO-0026

[已本地接入并验证](../../verification/council/README.md#co-0026) · [功能](../../requirements/functional/governance/project-console.md#co-0026) · [技术约束](../../requirements/technical/project-console.md#co-0026) · [看板](../../planning/boards/council/README.md#co-0026)

Dashboard 仅向 session/useWallet 传递已核验的可管理实时客户端。以该客户端的 deployment.network 与 root.origin 隔离选择。参考 Web 的 useDirectWallet，在客户端可用时读取 Council 专用的会话提示，按扩展名连接，以 address.equals 匹配别名，复用选址、账户订阅与 permissions。界面只在完成选址后显示已连接。断开清除提示，组件卸载释放订阅。用 test/duties 的浏览器模拟覆盖重载、取消、超时、权限和身份变化，另验普通站与现有 DEV 只读入口。不变更 SDK 和部署。

## CO-0025

[功能](../../requirements/functional/governance/project-console.md#co-0025) · [状态和验收用例](../../notes/council-integration.md#世界规则的变更和生效进度) · [看板](../../planning/boards/council/README.md#co-0025)

[4.4.0 正式回读](../../verification/integration/sdk.md#bc-0620)后已在 Council 精确锁版，[本机回归](../../verification/council/README.md#co-0025)通过。governance 统一分组、表格、进度、历史侧栏与证据，duties 保留草稿、逐项核对和提交结果，Dashboard 的本地跟踪与公开快照分开。限额百分比只用 scheduled 到 start 的有效区间，费用规则用分段进度和剩余 Gear。时钟以同一确认块为准，不外推。版本对照通过 SDK 只读接口，前端不读 ABI 元组。缓存按世界、块、分组和版本隔离。无权、断线和固定块保留公开信息。五语桌面及窄屏验证两组并行、单组异常、历史版本、刷新恢复、旧链接、拒签和未知结果。

## CO-0024

[功能](../../requirements/functional/governance/project-console.md#co-0024) · [SDK](../blockchain/README.md#bc-0619) · [验收](../../notes/council-integration.md#只在提交交易时签名)

[正式回读](../../verification/integration/sdk.md#bc-0619)后本地从 4.2.0 精确升级到 4.3.0。session 用 selectAccount 绑定当前选择，Dashboard 从同一快照计算候选。ui 与 duties 移除项目厅登录提示、登录调用和计时器。治理、履职、岗位与合约浏览器的入口已按权限和记录过滤，保留历史与结果追查。选择改变时清空旧草稿、拒绝迟到响应。覆盖五语、直达链接、访客、无权和换号、规则排程、拒签与未知结果。[两种构建、模拟钱包和 DEV 只读回归](../../verification/council/README.md#co-0024)已通过。回退时同时恢复旧锁、入口和验证流程。

## CO-0023

[功能](../../requirements/functional/governance/project-console.md#co-0023) · [SDK](../blockchain/README.md#bc-0618) · [验收范围](../../notes/council-integration.md#世界规则自动准备排程)

[4.2.0 已正式回读](../../verification/blockchain/releases.md#bc-0618)。Council 精确锁版，duties 的草稿按账户、世界、父版本隔离，接入 prepareRuleSchedule，governance 展示推荐与自定义范围及只读标识。核对后锁定高度，已发出或结果未知时禁止自动换号重试。验证五语、双构建、模拟签名流程及直连只读回归。

## CO-0022

[功能](../../requirements/functional/governance/project-console.md#co-0022) · [技术](../../requirements/technical/project-console.md#co-0022) · [设计与验收](../../notes/council-integration.md#项目议事厅居中载入动画)

ProjectCouncil 的 Suspense 和 Dashboard 无首份快照且未断线时复用 ProjectLoading。project.css 随应用入口包含居中布局及减少动态规则，图标使用现有 Globe2，状态文字沿用 t.loading。test/dev.mjs 分别等待模块和数据，检查桌面与窄屏位置、页头可用性、动态偏好及退出。

## CO-0021

[功能](../../requirements/functional/governance/project-console.md#co-0021) · [技术](../../requirements/technical/project-console.md#co-0021) · [验收标准](../../notes/council-integration.md#已部署程序卡片与合约说明)

overview 按 programs(view.pin) 枚举程序，按 role 汇总 client.catalog 的唯一方法和一致的实例地址，展示 view.pin.abi。只计 read 与 write。缺少目录时接口数未知，遇到新模块展示通用图标和说明。图标和五语说明随界面维护。复用 ui/Facts 的 PublicId 和 view.link。通过离线用例验证不同版本、缺失、冲突与重复记录，通过直连检查同块 Registry 描述符、复制值、深链、固定区块与多语言布局。

## CO-0020

[功能](../../requirements/functional/governance/project-console.md#co-0020) · [技术](../../requirements/technical/project-console.md#co-0020) · [SDK](../blockchain/README.md#bc-0617)

ui/Facts 提供账户专用展示，复用原有展开和复制反馈。钱包选项使用 Vara 文本并保留原值，duties 用 SDK 识别别名，复核时完整展示账户。概览、职务、治理、土地、财务与交易签署人按字段语义接入。程序、清单、摘要、哈希和原始证据不做转换。浏览器以合成账户验证同一职责、复制、原始选址和会话失效，直连只读核对公开岗位，普通构建检查隔离。

## CO-0019

[功能](../../requirements/functional/governance/project-console.md#co-0019) · [技术](../../requirements/technical/project-console.md#co-0019) · [看板](../../planning/boards/council/README.md#co-0019)

采用[本轮建议与验收](../../notes/council-integration.md#本轮建议与验收)。App 为钱包按钮提供独立挂载位置，Dashboard 保有唯一会话，ui 负责 Radix 钱包面板，session 处理选址与验证，duties 共享岗位、候选任务与回执。业务入口复用钱包内容，同一时刻只显示一层弹窗。旧链接仍定位业务，不自动打开扩展。后续地址转换见 CO-0020，登录变更见 [CO-0024](#co-0024)。

## CO-0018

[功能](../../requirements/functional/governance/project-console.md#co-0018) · [技术](../../requirements/technical/project-console.md#co-0018) · [看板](../../planning/boards/council/README.md#co-0018)

采用[页头与链概况](../../notes/council-integration.md#页头与链概况)、[指标口径与布局](../../notes/council-integration.md#数据大屏与阅读顺序)、[职责和验收](../../notes/council-integration.md#实现职责和验收)。App 提供菜单插槽，Dashboard 将同会话的 Radix 面板入口挂入顶栏。overview 使用独立的纯数据转换与动态加载的 SVG 图表，保留键盘选择与无图回退。仅更新直连视图和相关测试，不改 SDK、链、权限或数据存储。

## CO-0017

[功能](../../requirements/functional/governance/project-console.md#co-0017) · [约束](../../requirements/technical/project-console.md#co-0017) · [看板](../../planning/boards/council/README.md#co-0017)

采用[界面与流程](../../notes/council-integration.md#页面布局)、[字段与提交](../../notes/council-integration.md#参数与提交边界)、[状态核对](../../notes/council-integration.md#等待生效)、[组件](../../notes/council-integration.md#组件选型)及[第一、二、四步和验收矩阵](../../notes/council-integration.md#落地顺序与验收)。shared 提供字段控件，project/ui 统一布局，governance 管理版本与清单，duties 复用钱包、预览及提交。保留 ABI 31、Vara 4.0.0 和两种构建。限额按 World 记录核对，费用与时间只展示 SDK 可证明的状态和原有查询结果，缺少请求关联时保留待查。自动准备见 [CO-0023](#co-0023)，扩展 SDK 核对接口仍待评审。

## CO-0016

2026-12-27 · 已确认的实施范围。[功能](../../requirements/functional/governance/project-console.md#co-0016) · [技术](../../requirements/technical/project-console.md#co-0016) · [基线证据和目录授权](../../notes/council-integration.md#council-目录与治理操作) · [进度](../../planning/boards/council/README.md#co-0016)

### 目录迁移

改动前 `council/src/` 下 39 个文件平铺。`WorldViews.tsx` 的 1043 行混合土地、财务、表决和交接，`Duties.tsx` 同时处理登录、表单、签署及回执。以下 **14 个已授权目录** 均位于已有的 `council/src/`，逐项列明拆分理由。现有 `test/` 继续使用，保留测试发现规则。无需新建文档目录。

| 已授权路径（相对 council/src/） | 职责及拆分原因 | 说明位置（相对 council/src/） |
| --- | --- | --- |
| `app/` | 根路由、页头与应用装配，入口只负责挂载，避免首页管理所有路由 | `README.md` |
| `shared/` | 三页共用的语言、品牌、基础控件、样式变量与预览检索，隔离项目厅业务 | `README.md` |
| `home/` | 首页、游戏链接、三维场景与后备图，独立管理延迟加载和手势清理 | `home/README.md` |
| `forum/` | 公众厅阅读与建议说明，独立于正式治理权限 | `README.md` |
| `project/` | 六栏路由、静态说明、公开回应及 DEV 仪表盘装配，隔离两种构建 | `project/README.md` |
| `project/session/` | DEV 客户端、快照、缓存与钱包会话，切栏目不重复连接 | `project/session/README.md` |
| `project/ui/` | 仅项目厅使用的证据、状态、地址与金额展示，避免通用控件引入治理依赖 | `project/README.md` |
| `project/overview/` | 汇总公开数据与临近事项，不重复实现各栏明细 | `project/README.md` |
| `project/land/` | 地图、天气、坐标和轮次联查，独立管理地图查询 | `project/README.md` |
| `project/finance/` | 金库、原生代理、销毁单、业务订单和流水，区分账本及归因 | `project/finance/README.md` |
| `project/governance/` | 决议、表决、限额、世界规则和工坊，独立处理版本与执行证据 | `project/governance/README.md` |
| `project/offices/` | 岗位、任期和交接记录，与动议分开，防止编号混用 | `project/README.md` |
| `project/duties/` | 动作分类、分组表单、预览、确认、提交与回执，集中管理写操作 | `project/duties/README.md` |
| `project/explorer/` | 按需加载目录、只读查询及原始结果，避免诊断界面进入日常办理流程 | `project/explorer/README.md` |

保留 React、React Router、TanStack Query、Vite 和现有五语体系。应用装配各页，项目厅装配栏目和职责面板。各栏目借助路由和小型公共展示组件协作，不互相导入整页。查询、展示、表单分文件，业务文案和样式跟随功能。公共类型引用已安装 SDK，禁止复制 ABI、解析授权载荷或在 UI 自行推导链权限。移动时更新测试导入、静态资源、样式入口、`components.json` 别名、海报脚本和 README 引用，核对公开包与直连包隔离。

### 接口对照

| 业务 | 现有合约与 SDK | 本轮前端补齐 |
| --- | --- | --- |
| 限额 | `Governance.UpdateLimits`、`Propose`、`Approve`、`Vote`、`Execute`，World 的 `Usage`、`Version` | 沿用五项表单和动态上下界。G1 直接排期与 G2/G3 动议分开。展示父版本、开轮值、当前值、待生效值和历史，回读匹配的决策标识与五项参数。 |
| 世界规则 | `ScheduleWorldRules`、三账本 `Settlement.RuleStatus`、`RuleByVersion`、`Conversation.Windows` | 将已支持的五种价格、销毁占比和五个窗口在阅读页完整展示。按版本对照 Resident、World、Land，消息窗口单列。缺少证据标明待核，禁止把派发当作全部生效。 |
| 表决与工坊 | `Stake.Position/Terms`、`Residents.Controller`、`Governance.Voter/Ballots/Motion`、`Review.Preimage`、`Admission.Status`、`Governance.Transition/Writer`、`Succession.State/History` | 按地址或居民编号核对质押、控制版本、登记、轮次和期限。分列阶段表决与动议投票，空委员会解释限制。从当前动议带入编号，展示准入、撤销、接替及送达证据。 |
| 岗位 | `Offices.Current/Change/Schedule/Finish`、`Review.Nomination`、`Governance.TransferReview` | 从岗位或记录进入指定、辞职、技术提名、取消或完成，核对岗位、代次、公示、截止与实际在任者。 |
| 金库和原生代理 | `Vault.Summary/BurnOrder`、入金、支出、财务移交、确认和执行销毁，治理排程或取消销毁，SDK 原生代理动作 | 从查到的销毁单带入摘要。区分 G1、金库财务与代理组。公告延迟读 SDK 已验证的组信息，移除页面写死的 30 块。未提供的配置说明限制。 |
| 恢复与诊断 | `order`、`inclusion`、`transfers`、`catalog`、`inspect` 与恢复动作 | 保留按账本和订单核验、恢复、补发与关闭。由 SDK 目录限定读取，程序回调、部署、未知写和游戏操作不提供管理签名。 |

应用层按路由装配视图，以世界、固定块和连接代次隔离会话。依赖具体证据的查询再按最终块和业务键隔离。SDK 目录只供浏览与按需核验，诊断结果保留查询块。职责面板独立于栏目查询，通过动作、对象编号和账本定位表单。根据 SDK 预览核对差异和费用，提交结果与可重查事实分列。普通站按原路径独立回退。无需数据迁移、SDK 发布或合约改动。

### 当前接入

- `src/main.tsx` 挂载应用，`app/App.tsx` 装配三条路由。`project/ProjectCouncil.tsx` 保留原栏目编号与普通预览，直连时才加载 `Dashboard.tsx` 和 `live.css`。概览、岗位、财务、治理、土地及回应复用同一会话，程序目录首次展开时加载。
- `project/session/useSnapshot.ts` 管理连接和实时或固定块，`useWallet.ts` 处理主动连接、选址、换号和断开。业务读取键包含最终块与查询条件。按版本查询由 `project/ui/Evidence.tsx` 先检查 SDK 目录，再分别呈现各账本结果。单项失败保留其他证据。
- `project/governance/Records.tsx` 区分动议和交接。列表筛选限快照范围，较早编号按需读取。提名按技术岗待交接编号、候选人与截止高度核对。`parameters.ts` 让阅读、表单、差异和结果共用五项限额及费用字段顺序。
- `project/duties/tasks.ts` 按业务分八组，`Workbench.tsx` 根据 SDK 资格筛选动作。`intent.ts` 整理表单，`useSubmission.ts` 管理预览、明确提交和回执。程序接受、区块收录、目标状态分别呈现。持久化范围仅限本标签页每个世界最近十组公开块和交易哈希。验证范围见[本机记录](../../verification/council/README.md#co-0016)。

### 回归方式

1. 先验证纯目录迁移，后验证交互。复用 `council/test/`，执行 `npm run check`、`npm run build:council`、`npm run test:browser`、`npm run test:dev`。用当前 SDK 的动作类型和目录检查遗漏，未知动作默认不可签。普通构建无 DEV 地址、RPC 和钱包签署入口。
2. 在实际 G1 空委员会环境，未登录首屏应能直接读到阶段、现任和限额，不显示可执行的无对象决议、交接或阶段投票。固定块、错误世界、断线重连与旧链接回归。五语桌面和手机均检查键盘、长地址、缩放、焦点、无整页横向溢出。
3. 用测试替身覆盖 G2/G3、非默认代理延迟、非最新动议、权限变化、取消、空值与零值、延迟回复、部分生效及未知回执。真实 DEV 只读验证，签名和广播须另获明确授权。无可核对资料时保留未知，不能伪造历史记录。

[共享导航与链读取](README.md) · [公众议事厅](public-forum.md) · [链上权限](../blockchain/contract-domains.md) · [岗位与签收](../../requirements/functional/governance/project-roles.md)

公众可以查看与监督。成员只有在核验资格后才能代表项目履职。项目包括开发、审核、治理和财务等不同职责，进入本厅不要求担任任何职务。

## 顶部导航

CO-0001 在 council/src 的 App 中按路由选择项目页头，复用品牌、语言与钱包说明。ProjectCouncil 以稳定编号驱动导航、明细和相关栏目，展示顺序为 0、4、3、2、1、5。原 section=0 至 3 仍为概览、岗位、决议和财务，新增 4 居民与土地、5 公开回应。缺省或非法栏目回概览。可选 item 标识展开的核对项，切栏目清除。参数仅改变阅读位置。沿用本地圣殿插画和品牌色，窄屏选中项滚入可见区。普通构建保持未接入提示，不请求链或钱包。通过 council/test 核对旧链接、分享、历史导航、五语、键盘、桌面与触屏，以及经首页换厅。

## 页面组织

| 页面 | 访客 | 选址并具备对应资格后 |
| --- | --- | --- |
| 公开回应 | 建议原文、回应理由、后续排期及交付链接 | 具备回应资格后对指定版本发布意见，不能替代技术审批或世界批准 |
| 世界概览 | 网络、世界、最终块、居民、探索进度、项目业务款项、近期提案 | 增加「我的职责」和待办数量 |
| 居民与土地 | 看累计值、当前容量与分片地图，可定位地块和轮次 | 仍然只读，游戏操作回到游戏 |
| 项目财务 | 核对 P、余额、业务支付、预留、控制组、公告与执行 | 按原生角色发起付款、签批、执行、否决或轮换 |
| 提案与规则 | 查原文、差异、批准证据、时限、结果和实际生效版本 | 按章程提案、技术审核、治理批准或转发。仅指定演练环境支持部分参数修改 |
| 岗位与历史 | 看创始记录、现任、兼任、待交接与历史 | 逐岗办理换任、辞职、撤销和执行 |

本厅首页先呈现公开数据与临近截止的公示。选址后增加个人待办，保持公众看到的决议编号和事实不变。每个对象有可分享的只读链接，进入链接不发起签名。

## 一把钱包兼任三项职责

以初始 A 为例。钱包只负责证明签名人，具体职责与动作按当前世界分别解析。

| 当前身份 | 指向的对象 | 预览重点 |
| --- | --- | --- |
| G1 现任 | 注册中心 Governance 与 Offices，岗位 2 | 世界对业务准入或撤销的意见，G1 交接的目标与代次 |
| 技术审核人 | 同一注册中心的独立审核权限与 Offices，岗位 1 | 程序、代码摘要、接口、授权范围、技术签批或技术岗交接 |
| 财务代理 1/1 | 原生代理和收款账户 P | 收款方、金额、余额、公告摘要、延迟、当前代理与拟议配置 |
| 历史创始人 | Mandate 中的历史地址 | 仅作事实展示，不能据此恢复已交出的职权 |

**示例**　A 为同一个预留工坊先签技术批准，再切换到 G1 核对同一摘要并签世界批准。两步是同一程序的不同授权。付款则是独立的原生操作。后续 A 将技术岗交给 B，公示结束并执行后，A 仍持有 G1 和财务，B 只能以技术岗行权。旧代次的批准不可继续用于新交接。即使浏览器仍缓存旧界面，也须在签名前拒绝过时预览。

## 从公开回应到正式动作

将一条建议分解成零至多项工作。普通改进关联负责模块的看板编号、实现版本和验收证据。若需要业务准入，另建正式决议，标明程序地址、代码摘要、参数和批准记录。一个决议可以引用多个建议，但每一项引用只提供背景。拒绝、撤销、执行失败和部分交付必须回显至对应建议，不能用提案数量推断完成比例。

维护者可以从本厅发起普通建议，进入公众议事厅的同一提交表单。例行轮换、公告否决和到期执行保留协议原有路径，不依赖先获得社区热度。回应资格未定前只允许查看可核验的公开事实。

## 写操作

连接钱包并选址，按实际资格免签创建预览。预览固定世界、签名地址、所任岗位、版本或门槛、目标、参数、金额、有效范围与可核对的原文。切号、切链、目标变化或批准失效时必须重新生成。钱包拒绝不提交。提交后分开追踪最终区块、程序结果和实际账本状态。

- **岗位**　按[单席协议](../blockchain/vara/vara-v26-abi.md)追踪决定编号。执行后重读两岗及旧审批状态。
- **业务**　同时列出技术和治理两栏。明确合签为例外，默认分开。消息转发成功仍须核对目标账本的实际授权与生效高度。
- **原生财务**　按[财务策略](../blockchain/vara/vara-project-control.md)核验 Pure Proxy 与调用摘要。变更前对接任组复查旧公告和在途多签，拒绝脏记录、未知权限和意外缩短延迟。页面无法约束绕过平台的原生调用。
- **开发期配置**　分别展示上链规则、演练专用开关和链外素材配置。链外内容走对应仓库版本流程。没有授权接口时不提供自由编辑器。

## 六轮 DEV 实施

依据[功能](../../requirements/functional/governance/project-console.md#六轮-dev-联调)及[技术](../../requirements/technical/project-console.md#六轮-dev-信任边界)。CO-0001、0002、0005、0003、0004 依次接入。council/src 用已有路由组织概览、地图、岗位、决议、财务和职责。静态构建保留离线说明，专用本机构建按配置加载 SDK；世界以清单标识选取，禁止 URL 指定网络端点或交易。缓存和定时更新按世界和快照隔离，离开或切换即清理。各页保留加载、空、失败、过期和成功状态，详情标识进入片段链接。签名之前输出职责、条件、目标、费用与摘要，区分已提交、最终确认、实际生效与待查。浏览器测试覆盖刷新、断开、换号、链接和键盘操作。

BC-0502 在 blockchain/vara/sdk 提供独立浏览器入口及可分发类型。复用 registry、protocol、assets 和绑定校验，按最终块读取，动态分页和原生事件限定范围。调用仅通过 SDK 创建，重复读取授权和参数，验证审批与目标结果。scripts 复用 genesis 的单人章程和五项摘要，使用独立回环节点和本地公开清单，隔离游戏的部署文件。test 检查不匹配、权限、费用与状态迁移。复测现有 npm test、独立构建、浏览器与真实 DEV，保留证据和缺口。

已接入 Dashboard、WorldViews 和 Duties。构建模式 council 使用独立浏览器产物，world 选择清单中的世界，at 固定规范最终块并禁用履职。默认每 12 秒按世界刷新，地图每片 64 × 64，岗位和提案各取最近五条并支持序号直查，原生流水每页 12 块。待办据已加载记录汇总。签名预览有效 16 个原生块，登录有效 10 分钟。每标签页按链和世界缓存最近十对公开区块与交易哈希，查看时重新核对收录，业务结果仍查目标账本。记录见[六轮 DEV 联调](../../verification/council/contracts.md#六轮-dev-联调)。

### M004 本地项目厅

build:council 只消费链仓的 foundation.council.mjs、foundation.council.json 与同批世界标识，普通构建不读本机链包。对照[当前合约](../blockchain/M004.md#web-与-council-当前合约接入)，校验单一 v27 清单。来源栏展示实际回环 RPC 和 Resident，签名前按原有 SDK 核对权限。无提案、无交接历史和无订单时正常展示空状态。浏览器不得用旧双世界样品作为新世界前置条件。

断线核对依据[技术约束](../../requirements/technical/project-console.md#六轮-dev-信任边界)。首次连接中断可能不返回，导致页面停在加载状态。将一次连接和快照读取的等待限制在已有的 12 秒刷新周期内。超出时显示读取失败并停写，释放已打开或随后才返回的客户端。恢复按原有读重试与刷新按钮重连，不提交或重发交易。此界限只用于处理本地浏览器悬挂读取。

## 合约管理台

2026-12-26 · 已实施，隔离 DEV 部分实测，待用户验收。依据[功能](../../requirements/functional/governance/project-console.md#合约管理台)与[信任边界](../../requirements/technical/project-console.md#合约管理台)。 blockchain/vara/sdk、scripts、test 负责公开类型、调用与回执验证；按程序、服务、方法逐条对照生成头和合约，列调用来源、参数、读写、页面和用例。所有公开读可检索；钱包可办的管理写有专用表单；玩家、构造器、程序回调及未部署项逐项说明去向或阻断原因。禁止任意载荷入口。council/src、test 复用六栏编号、五语、深海蓝、象牙白、金色与玉色，统一摘要卡、筛选列表、详情、签名前差异及结果。桌面并排，手机单列；键盘可达，长地址可复制，保留减少动态效果偏好。

**验收。** 普通构建离线，不唤起钱包。本机 DEV 无钱包可查，固定块只读，换号、过期、断线或参数变化废弃预览。拒签不重发，收录、程序成功与账本生效独立核对。检查接口遗漏、错误权限、精度、空数据、历史缺失及恢复；运行 SDK 测试、两种构建、五语桌面与手机浏览器回归，隔离 DEV 复核可执行动作。不使用真实资金。

原演练记录（已由[本地单节点要求](../../requirements/technical/README.md#本地只运行一套-dev)取代，勿按此启动）。当时隔离验证使用已有测试节点工具的固定回环端口 19946，不占用或重置 9944；仅临时构建选择演练模式，停用指向共享游戏的链接。普通 DEV 清单仍仅用 9944。两种模式均验证首块与完整部署，不接受 URL、输入框或钱包指定节点。演练只用临时链、测试身份和公开清单，结束清除临时构建。按生成头逐项核对，并通过最终块重读、金库回执和拒绝重复付款用例检验写入边界。
