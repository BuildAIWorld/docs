# 议事厅管理台与 SDK 分期

[返回草稿与讨论](README.md) · 查阅最初的接口风险、分期和验收范围。实际接入见[治理入口](../development/council/README.md#治理入口迁移)。

## Council 目录与治理操作

2026-12-27 · **已确认实施并批准下列 14 个目录。** 本节保留评审原稿，现行方案见 [CO-0016](../development/council/project-council.md#co-0016)。 范围为 Council 本地前端、测试和配套文档。按顺序先拆目录并保持行为，再补治理流程和页面。保留[双厅与项目厅导航](../requirements/functional/governance/project-console.md#项目厅导航)、[岗位分工](../requirements/functional/governance/project-roles.md)、[查询与写入约束](../requirements/technical/project-console.md#查询与写入)、[治理入口](../development/council/README.md#治理入口迁移)和[五项限额](../development/council/README.md#co-0015)。原[联调范围](../verification/council/contracts.md#co-0010)与[最近验收](../verification/council/README.md#co-0015)继续回归。

### 本机核对

- Council `188c4da` 已锁定 npm `@myaiworld/vara@4.0.0`。本地合约与 SDK 分别对照 `vara-contracts-v31-solo`、`vara-sdk-v4.0.0`，合约目录与 SDK 目录各自无后续差异。清单与绑定文件 SHA-256、锁文件完整性与[发布记录](../verification/blockchain/releases.md#bc-0616)一致。
- 复用 9944，通过已安装的 `/council` 读取[修订 4](../development/blockchain/deployments.md#bc-0616)。原生块与 Gear 高度均为 28370，最终块 `0x56b9781965c2ca162d0ae90aebe2ed811528f0c636a8f5d740a8df44d1a90a6a`。管理能力已启用，G1、技术岗同人，委员会空缺，无动议或交接。限额 v1 为个人 20 格、整轮 64 格次、8 人、每单 12 格、每次通勤 256 步。这里只记录一次观测，页面不得设为默认值。
- 11 个程序的代码标识与链仓 `vara/scripts/foundation-contracts-v31.json` 一致。对比程序名和方法名，SDK 目录 239 项无遗漏或多余，含 125 个读取、32 个管理写入口、40 个程序回调、19 个游戏入口、12 个部署入口、11 个构造器。32 个入口对应 36 种业务动作，另有 6 种原生代理动作。多个账本会提供同名方法，同一方法也可有多个动作。
- 在上述块用 `inspect` 抽查 22 个读取，范围为 Governance、Voting Bond、Treasury 三程序全部读取，加 Admission.Status、WorldExploration.SurveyLimits、Succession.State 和 History。验证空记录时使用未命中键。另用 `limitVersion` 读回 v1。未连接个人钱包，无签名或广播。G2、G3、非空动议和实际写入仍需独立验证。
- 在 Gear 28454 补查 10 项，含三个账本的 `RuleStatus` 与 `RuleByVersion`、居民控制权、World 用量和历史、消息窗口。三个账本的 v1 规则读取结果一致。SDK 的 42 个动作都有对应文案，仍需逐项检查入口、输入、资格和回执。
- 改动前的 26 项测试、类型检查及已有两套产物的浏览器回归通过。Chrome 简体中文无钱包访问 `#/project?section=2` 时，390 × 844 下有 7 个快捷入口，“治理提案”标题距页面顶部约 2491 像素，1440 × 900 下约 1594 像素。两者都要滚动多屏才能确认没有提案。

### 先拆目录

目前 `council/src/` 下 39 个文件平铺。`WorldViews.tsx` 的 1043 行混合土地、财务、表决和交接，`Duties.tsx` 同时处理登录、表单、签署及回执。以下 **14 个拟建目录** 均位于已有的 `council/src/`，逐项列明拆分理由。现有 `test/` 继续使用，保留测试发现规则。无需新建文档目录。

| 拟建路径（相对 council/src/） | 职责及拆分原因 | 说明位置（相对 council/src/） |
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

### 页面与办理流程

保留首页场景、原六栏顺序、品牌色与公开站离线说明。改造重点为项目厅。现状下，无动议、空委员会仍能看到“执行决议”“投票推进治理阶段”，手机上控件排在岗位事实之前。新布局让访客先看到状态与依据，登录后在正在查看的记录旁办理。

| 位置 | 首屏与交互 |
| --- | --- |
| 共用页头 | 保留品牌、六栏、语言和钱包。将网络、同步状态和最终块压成一行，保留刷新、固定快照及来源。详情显示完整世界、哈希、原生高度与 Gear。固定块和断线常显只读原因。 |
| 世界概览 | 先看世界、居民、揭晓进度和可核实的财务摘要。待办按期限列出并链接记录，注明覆盖范围。无记录时只显示一次空态。 |
| 提案与规则 | 以“决议、限额与费用、表决与质押、工坊”分区。先展示阶段、待处理记录与期限，列表可按状态筛选和按编号查找。无决议时直接提供现行规则入口。选中后核对原文、差异、门槛、审批、公示、派发和实际生效。 |
| 岗位与交接 | 按岗位列现任者、代次和待交接事项，再列历史创始人、委员空缺与代理。技术提名关联同一交接记录。公示期间显示现任者及拟接替者。 |
| 项目财务 | 分开金库、销毁单、原生代理与业务结算。由具体单据进入后续办理，显示单位和时间域。锁存、已销毁、业务到账和账户余额各自列明。 |
| 居民与土地、公开回应和公众厅 | 保持地图、轮次和订单关联，游戏操作回游戏。统一检索、空态及未开放说明。保留现有发布边界，链上消息不代表正式回应。 |

桌面以列表和选中记录并排呈现，手机先列表后详情，返回恢复筛选和焦点。五项限额在窄屏按指标分行。地址默认缩写，可展开与复制。常规操作放到对应记录旁，合约浏览器默认折叠，旧程序链接直达并展开。保留金色选中态、玉色主操作、深蓝页头和象牙白内容区。状态配文字，键盘可达，减少动态时取消位移。

“我的职责”按岗位和任务分组，取代所有动作混在同一下拉框。未登录只提供查看条件和主动连接。登录后由 SDK 的 `permissions` 提供候选动作，结合记录解释缺失条件。按“填写 → 核对差异与费用 → 明确签名 → 查证结果”办理，每次只确认一个动作。拒签保留可编辑草稿，换账号清空。链接只定位对象，不能预填收款人或金额，不能直接唤起钱包。

### 治理接口与页面对应

| 业务 | 现有合约与 SDK | 本轮前端补齐 |
| --- | --- | --- |
| 限额 | `Governance.UpdateLimits`、`Propose`、`Approve`、`Vote`、`Execute`，World 的 `Usage`、`Version` | 沿用五项表单和动态上下界。G1 直接排期与 G2/G3 动议分开。展示父版本、开轮值、当前值、待生效值和历史，回读匹配的决策标识与五项参数。 |
| 世界规则 | `ScheduleWorldRules`、三账本 `Settlement.RuleStatus`、`RuleByVersion`、`Conversation.Windows` | 将已支持的五种价格、销毁占比和五个窗口在阅读页完整展示。按版本对照 Resident、World、Land，消息窗口单列。缺少证据标明待核，禁止把派发当作全部生效。 |
| 表决与工坊 | `Stake.Position/Terms`、`Residents.Controller`、`Governance.Voter/Ballots/Motion`、`Review.Preimage`、`Admission.Status`、`Governance.Transition/Writer`、`Succession.State/History` | 按地址或居民编号核对质押、控制版本、登记、轮次和期限。分列阶段表决与动议投票，空委员会解释限制。从当前动议带入编号，展示准入、撤销、接替及送达证据。 |
| 岗位 | `Offices.Current/Change/Schedule/Finish`、`Review.Nomination`、`Governance.TransferReview` | 从岗位或记录进入指定、辞职、技术提名、取消或完成，核对岗位、代次、公示、截止与实际在任者。 |
| 金库和原生代理 | `Vault.Summary/BurnOrder`、入金、支出、财务移交、确认和执行销毁，治理排程或取消销毁，SDK 原生代理动作 | 从查到的销毁单带入摘要。区分 G1、金库财务与代理组。公告延迟读 SDK 已验证的组信息，移除页面写死的 30 块。未提供的配置说明限制。 |
| 恢复与诊断 | `order`、`inclusion`、`transfers`、`catalog`、`inspect` 与恢复动作 | 保留按账本和订单核验、恢复、补发与关闭。由 SDK 目录限定读取，程序回调、部署、未知写和游戏操作不提供管理签名。 |

链接保留原 `section`、`item`、`world`、`at`、`id`、`program`、`ledger`、`duties`、`action` 和业务查询参数，新增分区及筛选只控制阅读。实时快照和固定快照分开缓存。由 SDK 读取同一最终块，切换世界、账户、记录或版本时丢弃过时响应和预览。更改输入、失权、到期或断线禁止用旧预览提交。只显示 SDK 已提供的结构化依据。程序收录、接受及目标状态分步核对，超时先查证，禁止自动重发。

### 验收与授权范围

1. 先验证纯目录迁移，后验证交互。复用 `council/test/`，执行 `npm run check`、`npm run build:council`、`npm run test:browser`、`npm run test:dev`。用当前 SDK 的动作类型和目录检查遗漏，未知动作默认不可签。普通构建无 DEV 地址、RPC 和钱包签署入口。
2. 在实际 G1 空委员会环境，未登录首屏应能直接读到阶段、现任和限额，不显示可执行的无对象决议、交接或阶段投票。固定块、错误世界、断线重连与旧链接回归。五语桌面和手机均检查键盘、长地址、缩放、焦点、无整页横向溢出。
3. 用测试替身覆盖 G2/G3、非默认代理延迟、非最新动议、权限变化、取消、空值与零值、延迟回复、部分生效及未知回执。真实 DEV 只读验证，签名和广播须另获明确授权。无可核对资料时保留未知，不能伪造历史记录。
4. 确认后将采纳内容归入[功能](../requirements/functional/governance/project-console.md)、[技术](../requirements/technical/project-console.md)、[项目厅方案](../development/council/project-council.md)和[看板](../planning/boards/council/README.md)，同步[变更](../changes/README.md)、[验收](../verification/council/README.md)与迭代。核对文档链接、目录覆盖和各仓差异。

**已确认边界**　本地重构与界面调整，批准上表 14 个项目目录。沿用已发布的 SDK，不改链仓、合约、游戏、节点、部署或 npm 版本。不涉及公众建议发布、运行时换部署、提交或推送。先前轮次的授权只适用于原范围。

## Council 管理台与当前合约

2026-12-26 · 已确认实施，见[管理台](../development/council/project-council.md#合约管理台)。衔接[项目厅六轮](../development/council/project-council.md#六轮-dev-实施)、[功能](../requirements/functional/governance/project-console.md)、[信任边界](../requirements/technical/project-console.md)及[原验收](../verification/council/README.md)。

**先恢复可信连接。** blockchain d9e43e2 的 foundationHeaders 列出 11 个程序，foundation 要求 11 个地址槽，foundationCouncil 仍要求 10 个代码且逐项非空，旧技术文档为 27，浏览器脚本要求 28。槽数不等于实际启用数。按实际清单、代码、服务、授权与同一最终块逐项验证；未部署模块明确缺失，绑定不符停写，不跳过校验，不自行部署或迁移。

| 现有入口 | 读取和操作目标 |
| --- | --- |
| 首页与概览 | 保留双厅、岛屿和游戏入口。显示世界、最终块、同步时间、程序状态和可直达的待办；天气带坐标。 |
| 岗位与职责 | 在任者、任期、交接、提名、审核权与委托分列；支持任免、取消、完成及审核移交。按当前钱包显示资格和缺少的条件。 |
| 决议 | 原文、摘要、表决轮次、选民、质押和送达时间线；登记、锁定与提取、投票、提案、批准、执行和转送。G1 世界规则逐项比较五组价格、销毁比例、窗口、父版本及生效块。 |
| 财务 | 分开金库、原生代理和业务订单。查询 Vault.Summary、BurnOrder、收据与流水；入金、支出、财务移交、确认和执行销毁。排程与取消经 Governance，不让钱包直调只收程序消息的 Vault 方法。 |
| 居民与土地 | 账户、身份、地块、轮次、行程、资源、订单与恢复状态关联检索；目录、环境、工坊及注册中心按程序下钻。玩家操作关联游戏，不冒充管理权限。 |
| 公众厅与回应 | 完善检索、关联记录、空态及不可用原因。Conversation 消息不等于正式建议或回应，不伪造发布和官方身份。 |

**实现与核验。** blockchain/vara/sdk、scripts、test 负责公开类型、调用与回执验证；按程序、服务、方法逐条对照生成头和合约，列调用来源、参数、读写、页面和用例。所有公开读可检索；钱包可办的管理写有专用表单；玩家、构造器、程序回调及未部署项逐项说明去向或阻断原因。禁止任意载荷入口。council/src、test 复用六栏编号、五语、深海蓝、象牙白、金色与玉色，统一摘要卡、筛选列表、详情、签名前差异及结果。桌面并排，手机单列；键盘可达，长地址可复制，保留减少动态效果偏好。

**验收。** 普通构建离线，不唤起钱包。本机 DEV 无钱包可查，固定块只读，换号、过期、断线或参数变化废弃预览。拒签不重发，收录、程序成功与账本生效独立核对。检查接口遗漏、错误权限、精度、空数据、历史缺失及恢复；运行 SDK 测试、两种构建、五语桌面与手机浏览器回归，隔离 DEV 复核可执行动作。不使用真实资金。已授权跨仓实施和必要的新增目录。

## Council 业务与合约 ABI 解耦计划

2026-12-26 · 原始草稿。第 1–4 期后续按[治理入口迁移](../development/council/README.md#治理入口迁移)实施，第 5 期仍待评审。依据[管理台](../development/council/project-council.md#合约管理台)、[信任边界](../requirements/technical/project-console.md#合约管理台)和[原验收](../verification/blockchain/clients.md#合约管理台)。本轮仅记录分析与计划，后续沿用现有目录。以本地工作树为准：[Web FE-0027](../development/web/integration.md#fe-0027-玩家端解耦待确认)仍标待确认，且[玩家部署信任](deployment.md#fe-0027-部署信任待确认)明确不覆盖 Council。可复用设计与底层校验，不把玩家清单当治理授权。

补充：两端共用[发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)，取代本稿对正式交付不发包的假设。下列分期仅描述治理业务改造顺序，SDK 先独立验证并发布，之后才能改 Council。运行时换部署仍单独评审。

### 当前耦合与风险

- 已分离：`blockchain/vara/sdk/foundationCouncil.ts` 校验部署与章程，`councilPlan.ts`、`councilFoundationPlan.ts` 生成白名单交易，`council.ts` 签前重验，`councilEffects.ts` 验证程序回复和账本效果。保留这些边界，合约仍是唯一裁决者。
- 构建：`council/vite.config.ts` 解析两套清单，判断 ABI / 部署 28、7/10/11 个程序并扫描 SDK 源码字符串，`liveProject.ts` 消费编译时注入的地址。地址变化也得重建。两份类型副本目前逐字节一致，但靠人工同步；`Pin` 必填章程和代理，实际七程序世界没有这些字段。
- 页面：`App.tsx`、`Dashboard.tsx`、`WorldViews.tsx` 按章程、槽号、数组长度和数字状态推导能力；原生公告加固定 30 块；未知提案类型会落入工坊接替。`Duties.tsx` 重复推导岗位、审批与阶段权限，按 ABI 开关，解析预览内部 JSON。`ManagementFields.tsx` 根据版本填创世分成和窗口，遇到新规则可能误导签名。
- 浏览器：`ContractExplorer.tsx` 按方法名、`Vec`、`u128` 等决定交互与单位，`explorerResults.ts` 手排元组字段。宽整数不一定是金额。`councilExplorer.ts` 还承担页面栏目编号。应双向拆开：链仓不决定导航，页面不解释 ABI。

### 分期与交付门槛

1. **先冻结业务接口，不动部署。** `blockchain/vara/sdk` 单一维护版本化 Council 端口，`scripts` 输出无链依赖的声明与本地适配器。`council/src` 只留一处加载与版本协商，使用可独立构建的生成声明，CI 检查漂移，替代手抄类型。用只读世界和治理世界的可区分类型替代通用 Pin。区分 SDK 接口版本、清单修订、底层 ABI、链上规则版本；版本仅在诊断页显示。为现有 7/10/11 程序、旧链接和缺字段保存离线对照用例。
2. **先读后写。** SDK 输出同一最终块的世界、业务状态、具名角色与账本、金额单位、期限和能力，明确未部署、不可核验、无权限、待生效与可用，未知值不作零。页面只负责排序、五语、路由和可视化。保留 `section`、`item`、`at`，旧数字 `program`、`ledger` 经兼容映射转稳定业务标识，不作授权。先并行比较新旧读取，严禁双提交。
3. **职责和签名。** SDK 根据世界、账户、最终块返回动作、资格、缺失条件和输入限制。表单只提交业务意图；SDK 返回结构化差异、费用、目标、证据和不可编辑的预览引用，不再由页面解析授权 JSON。签名前及广播前复核部署、规则、任期和签名人。换号、断链、切世界或撤权使相关预览失效。固定块禁写，失败不自动重发；收录、程序接受、账本生效分别展示。参数缺失只阻断依赖它的动作，不编造默认值。
4. **独立诊断入口。** SDK 保留原始 ABI 只读展示，提供具名字段、标量或列表、单位、风险提示、业务域与允许的动作标识。Council 按业务域映射栏目；新增只读方法不要求改业务页。未知写操作不自动生成表单，回调、部署和玩家操作保持原边界。用[现有覆盖](../verification/blockchain/clients.md#合约管理台)对照 228 个程序方法、116 个公开查询、31 个管理写接口及 6 种原生代理动作，未来以生成头逐项分类，不固定总数。
5. **单独评审运行时换部署。** 前四期可以保持构建绑定。若批准，再复用 FE-0027 的可信清单校验，链仓生成 Council 专用签名范围，绑定网络、首块、世界根、代码与角色、章程、代理来源、名单及演练环境。固定同源清单和受信适配器；禁止 URL 指定 RPC 或动态加载远端代码。打开、重连、签名前复核有效期、单调序号和链上绑定。换世界需明确确认，清除会话、在途查询和预览，按世界隔离历史。清单异常停写，不自动降级；回退签发更高序号清单。只换兼容地址不重建 JS；不兼容 ABI 或新代码超出信任集合需发布适配器；新业务语义才改页面。

**验证与范围。** `blockchain/vara/test` 检查同一业务场景在不同 ABI 映射下的语义、精度、资格与回执；`council/test` 以业务替身覆盖非默认延迟、零费、未知状态、过期预览和异步旧响应。运行链仓 `npm test`、Council `npm run check`、`test:browser`、`build:council` 和 `test:dev`，复测五语桌面与窄屏。第五期另验同一 JS 摘要切换两份兼容部署，错误签名、降序、过期、错链、错误名单和缺失程序都不得产生签名。普通静态站保持离线。默认不改合约、不发布包、不重置节点；缺少规则查询时与玩家 SDK 共用后续查询，不另造规则。

**待确认。** 第 5 期涉及发布密钥、名单与回退策略，单独确认。复用链仓与 Council 现有目录，不新增后端或依赖 Web 的运行时。
