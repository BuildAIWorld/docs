# 区块链开发指南

[BC-0640 · 全地形出生与随机定位](contract-domains.md#bc-0640) · [地址簿修订 11](deployments.md#bc-0640)

[BC-0639 · 地块初储与累计生成量](contract-domains.md#bc-0639) · [地址簿修订 10](deployments.md#bc-0639)

[BC-0638 · STDiff 多人自主揭晓](frontier.md#bc-0638) · [部署与 SDK 9.0.0](deployments.md#bc-0638)

[BC-0637 · 旧世界退出与工具清理](deployments.md#bc-0637)

[BC-0636 · ABI 42 正式 DEV 与 SDK](deployments.md#bc-0636)

[BC-0635 · 世界、地权与资源职责](contract-domains.md#bc-0635)

[BC-0634 · 多中心创世](frontier.md#bc-0634)

[BC-0633 · 合约坐标边界](frontier.md#bc-0633)

[BC-0632 · 统一世界分区重构](frontier.md#bc-0632) · [协议](../../architecture/protocols.md#分区世界)

## BC-0631

### ABI 42 取证

按[九中心清单](deployments.md#bc-0636)用公开测试账户在原链隔离部署 check-42-positions。由 vara/scripts/diffusion42-run.mjs 记录轮次与分区快照，activity-evidence.mjs 限定测试环境。在最终块从分区读取封存的地理与轮次。热查询为空时先核对封存记录、回执与历史头，再继续下一轮。用 diffusion42-audit.mjs 离线复核及比对后续回读。见[十轮实测](../../verification/blockchain/releases.md#bc-0631)。

### ABI 38 原记录

为 [EXP-0009](../../experiments/simulation/activity.md#exp-0009) 在唯一 9944 Development 链上用已有 ABI 38 锁与公开开发账户签名部署独立 check-38，复用已核验信标程序，拒绝控制钱包、正式地址簿和其他清单。隔离日志按世界和运行号排他创建。首轮单格，随后多人同环扩张至满批，穿插出生、独立行程，另设单格续推、无证明超时与恢复。取最终块、采样、指定信标、回执、费用、地形与存量快照，逐字段复算。超时保留，不复用签名重试。不发布、不切换正式绑定。

[BC-0630 · ABI 38 正式 DEV 与地址簿修订 7](deployments.md#bc-0630)

[BC-0629 全地形首售、4 亿格与公开采集](frontier.md#bc-0629)

[BC-0626 · ABI 37 单版地形与坐标](frontier.md#bc-0626)

[BC-0625 · World 坐标寻址与分块读取](frontier.md#bc-0625)

[BC-0624 · World ABI 35 直接计算、编号与回包精简](frontier.md#bc-0624)

[时间与空间算法的整体结构](frontier.md#时间与空间算法的整体结构) · [地表与气象字段](climate.md#3-区块时钟与天气输入)

[BC-0623 · STDiff 正交因子](frontier.md#正交因子与还原) · [坐标与展示编号](frontier.md#编号写入与查询) · [验收条件](frontier.md#合约验收)

[BC-0621 渐进地形与封单后信标](frontier.md#bc-0621) · [登记、封单与揭晓](frontier.md#封单与随机输入) · [BC-0622 独立 ABI 33](frontier.md#bc-0622)

[ABI 31 与地址簿修订 4](deployments.md#bc-0616) · [五项限额与交付顺序](capacity.md#bc-0616) · [发布验证](../../verification/blockchain/releases.md#bc-0616)

[BC-0616 探索、购地与通勤限额](capacity.md) · [M005 探索生成与到场购地](M005.md)

[技术方案](../README.md) · [源码说明](https://github.com/BuildAIWorld/blockchain/blob/main/README.md) · [看板](../../planning/boards/blockchain/README.md) · [验证](../../verification/blockchain/README.md)

[M004 合约与性能方案](M004.md) · [目标架构](../../architecture/world-contracts.md) · [基线与验收](../../verification/blockchain/M004.md)

校验签名、路径、报价和权限，保留唯一账本与结算证据。路径搜索交给共享包。

## BC-0620

[验证](../../verification/blockchain/releases.md#bc-0620) · [约束](../../requirements/technical/project-console.md#bc-0620) · [接口评审](../../notes/council-integration.md#费用与时间版本对照接口) · [消费端](../council/project-council.md#co-0025)

Vara SDK 4.4.0 在 4.3.0 基础上为 /council 新增只读 ruleComparison(at, version)。foundationCouncil 复用固定快照缓存，foundationRules 按既有编解码读取 RuleStatus 和 RuleByVersion。版本对照按账本聚合当前、目标、上一版，返回结构化记录、阶段、差异和单独的 Message 窗口。价格转 TVARA 字符串，销毁比例基点和窗口块数用整数。失败按账本隔离。验证金额零值、冲突、时间边界、未知和历史版本，审包、隔离安装和现有 DEV 同块测试。ABI 31、部署、地址簿修订 4 及签名流程不变。

## BC-0619

[选址约束](../../requirements/technical/project-console.md#bc-0619) · [消费端](../council/project-council.md#co-0024) · [看板](../../planning/boards/blockchain/README.md#bc-0619)

[4.3.0 已正式回读](../../verification/blockchain/releases.md#bc-0619)，兼容 4.2.0，ABI 31、部署及地址簿修订 4 不变。CouncilClient.selectAccount(address) 异步返回规范账户字符串。只允许当前扩展的兼容原始地址，connect 要求 signPayload。显式 login 仍需 signRaw，两种方式均未选择账户时拒绝预览。每次选择先清空旧预览和账户，异步读取后核对世代、连接及站点。只读世界拒绝选址。签名前后沿用最新计划和 16 原生块预览限制，发送前核对签名人和调用。用模拟扩展检查签署次数、过期、变更、断开、拒签和旧登录，审包、隔离安装和单节点只读核验后按 [OPS-0020](../devops/README.md#ops-0020) 单独授权发布。

## BC-0618

[规则排程约束](../../requirements/technical/project-console.md#bc-0618) · [Council 接入](../council/project-council.md#co-0023) · [看板](../../planning/boards/blockchain/README.md#bc-0618)

@myaiworld/vara [4.2.0 已正式回读](../../verification/blockchain/releases.md#bc-0618)，沿用 4.1.0 的 ABI 31、部署和地址簿。只在 /council 导出 prepareRuleSchedule(world, transferTtl, previous?)。foundationCouncil 将已核验 timing[6] 放入 rules.notice。以当前 G1 可排程快照、草稿转移有效期和可选的前次结果离线准备。返回 parent、hash、gear、deadline、notice、earliest、latest、recommended。复用前次标识时验证父版本和 H256，拒绝无效输入，不补造缺失的链上数据。

councilManagement 与预览共用高度边界。earliest 取 gear 加 notice 与 deadline 的较大值，latest 为 u32 最大值减 transferTtl。最早加 120 超过上限时 recommended 为 null。区间为空、版本溢出、存在排期或随机源异常则失败。调用方管理草稿生命周期。沿用现有签名与提交时复核、链上判重和按请求追踪。

链仓 npm test 检查随机失败、判重边界、重复准备、两种下限、上限及预览。sdk-types.mts 验证隔离安装的导出与类型，sdk-smoke.mjs 在同一 DEV 最终块只读复核。按 [OPS-0020](../devops/README.md#ops-0020) 独立授权发布，回读前应用保持原锁，回退可沿用 4.1.0。

## BC-0617

[统一账户标识](../../requirements/technical/client.md#vara-账户标识) · [工作项](../../planning/boards/blockchain/README.md#bc-0617)

@myaiworld/vara 4.1.0 在 4.0.0 基础上增加地址接口，[已正式发布](../../verification/blockchain/releases.md#bc-0617)。沿用 [ABI 31 与修订 4](deployments.md#bc-0616)，无需合约变更、部署或存储迁移。三个业务入口导出同一实现的只读 address 工具，离线可用。

| 接口 | 行为 |
| --- | --- |
| address.toSS58(value) | 展示和复制用的完整 Vara 地址 |
| address.toHex(value) | 合约账户及比较用的 AccountId32 |
| address.equals(a, b) | 同一账户为真，任一无效为假 |
| address.isValid(value) | 只判断编码和长度，不判断账户是否存在 |
| address.shorten(value) | 先转 Vara 地址，再取前六位与末五位，以 … 分隔 |

转换和缩写遇到无效输入抛错。保留 varaIdentity.normalize 及钱包原始签名映射。Council 的 permissions 将选址规范化后与快照 Hex 匹配，无效或全零按未选址处理。治理写入仍拒绝空位，登录和交易验证不变。

链仓运行 npm test，以 sdk-package.mjs 审包，空项目校验类型、普通与 DEV 导出，再用 sdk-smoke.mjs 同块只读核对职责。正式 npm 回读后 Council 已替换仅识别 Hex 的临时判断，Game 和节点已独立锁版回归。回退保留原锁与 4.0.0 行为。

## 合约先行与共享 SDK

按[交接顺序](../../architecture/protocols.md#合约发布与客户端升级)实施。本节已确认实施。以下为新增只读接口，字段顺序按表锁定，不改变原写入、费率、存储和权限。沿用现有 contracts、scripts、sdk 与 test 目录。

| 服务与方法 | 数据来源与返回约定 |
| --- | --- |
| Resident、World、Land 的 `Settlement.RuleStatus()` | `shared/funds.rs` 按查询块的 Gear 高度返回当前规则与下一生效高度 `Option<u32>`。无排期为 None。 |
| 同三账本的 `Settlement.RuleByVersion(id: u32)` | 从 `shared/rules.rs` 的追加账本按编号读取 `Option<规则>`。零和不存在的编号返回 None，已排期版本可查但不能提前用于报价。 |
| Message 的 `Conversation.Windows()` | 读取实际生效的冷却与证明有效期，按顺序返回两个 u32 块数，与计划值分别展示。 |

规则依次含 id、start（u32）、proposal、digest（各 32 字节）、Prices、Burns、Windows。前两组按探索、购地、出生、交接、通勤排列，分别为五个 u128 最小单位金额和五个 u16 销毁基点。末组为优先期、轮次、交接、发言冷却、证明有效期五个 u32 块数。创世零摘要按既有初始化核对完整字段。后续沿用原规则摘要。保留 `Rounds.RoundTerms` 的在途轮次版本，历史交接按订单引用的版本读取。不得以当前价格反推。

### 同块读取与签名前复核

```text
固定最终块哈希
  ├─ Resident、World、Land → 当前规则、下一生效高度
  ├─ Message → 实际冷却与证明窗口
  └─ 历史订单 → 按引用版本查询
          ↓
核对相关账本、版本和摘要
  ├─ 缺失或不一致 → 禁止相关操作，保留独立查询
  └─ 可核验 → 展示报价 → 签名前复读，变化则重新确认
```

零价是有效值，缺失字段不能当零处理。[BC-0610 的读回](../../verification/blockchain/releases.md#bc-0610)中，发言窗口先于定价切换生效，依赖同一生效高度推算会给出错误结果。

**合约阶段。** 当前十一程序走 `scripts/foundation-build.mjs` 和 `foundation-abi.mjs`，旧 genesis 脚本不作为本轮部署入口。将合约候选元数据与经评审的合约基线放在链仓现有 scripts 范围，独立比较服务顺序、方法头、回复路由、代码 ID 和长度。先证明旧基线等价，再审查新增差异。保留只读检查和篡改失败测试，不按新构建自动覆写基线。部署工具以受审合约元数据核验和读回，解除对新版 `dist` 和 `sdk/foundationHeaders.ts` 的前置依赖。部署号和 ABI 修订随候选清单明确，不沿用旧 28 冒充兼容。ABI 29 首次验收曾分两条本机链执行。后续按[单节点规则](../../requirements/technical/README.md#本地只运行一套-dev)在同链核验合约版本，不另起节点或重置已有链。取得链上和 GitHub 对应证据才进入 SDK 阶段。

**SDK 阶段。** 按已发布元数据生成并复核 SDK 绑定，恢复合约与 SDK 逐项一致性检查。固定同一最终块读取各依赖账本，核对版本、生效高度、摘要及实际窗口。规则不一致或缺字段时返回受影响动作和原因，其他独立能力保持可用。金额用 bigint 或无损十进制串，零值与未知分开。输出快照标识、业务限额、可用动作、报价依据及失效原因。签名前重新读取并核验，改变时先废弃旧请求。三个入口按[联合验收](../../verification/integration/sdk.md#共享-sdk-分阶段验收)验证。

## 多网络与世界地址簿

[SDK 地址簿](deployments.md) · [联合验收](../../verification/integration/sdk.md#网络与世界地址簿验收)。2.0.0 已将单 DEV 的公开信任记录移至同一个 Vara 包。新增 `/networks` 入口，保留网络级 `/node`，移除应用传入地址的接口。

## BC-0611 三入口 SDK

依据[三端共用链 SDK](../../requirements/technical/README.md#三端共用链-sdk)，从 [ABI 29 发布清单](../../verification/blockchain/releases.md#bc-0610)生成头，保留旧包 0.2.0 的独立安装路径。首次公开包按 1.0.0 验证。三个子路径分别提供业务实现和声明，发布目录只包含允许的运行依赖、类型与使用说明。按已审核接口和角色校验构建清单，连接后检查链与程序。旧 ABI 28 的地址和程序需拒绝签名。玩家与治理分别适配实际窗口和跨版本报价，保留原回执含义。正式发行不含本机清单、注入账户、部署或测试入口。验证按[阶段 3](../../verification/integration/sdk.md#共享-sdk-分阶段验收)执行。

## FE-0027 玩家 SDK（待确认）

以下保留最初提案。只读查询与构建绑定已按 [BC-0611](#bc-0611-三入口-sdk) 交付，待确认范围见[运行时换版](../../notes/deployment.md)。

`blockchain/vara/contracts` 在结算和消息服务提供只读查询，覆盖生效版本、五类价格及分成、业务时限、发言窗口、下一生效高度和历史订单所需依据。`sdk` 在同一最终块读取、校验各相关账本版本和规则摘要，结合通勤及探索清单生成业务能力、限额与报价；移除按创世默认值猜测的逻辑。分账本过渡期只禁用受影响操作。`scripts` 生成并复核 ABI、代码标识及[可信部署清单](../../notes/deployment.md#fe-0027-部署信任待确认)，打包不含目标世界地址的玩家 SDK。新增查询可能改变方法头和代码 ID，须重建、隔离联验；不得覆盖旧世界或自动导入历史。

## 实现与依赖

Vara 已完成[四轮隔离 DEV 评审](../../verification/blockchain/round-4.md)，含单人创世演练。正式章程与发布仍受阻。按[合约分工](contract-domains.md)分别维护游戏世界规则、项目权限与原生财务。

[Vara 接口与部署](vara/README.md) · [基础接口](foundations.md) · [环境](climate.md) · [大陆与行程](frontier.md)

## 对接前核对

[基础协议](../../verification/blockchain/foundations.md#第四轮验收基线) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 独立仓接入

在仓库根执行 npm ci 和 npm test。Vara 工作区从本仓 npm 锁解析共享协议，测试无需外部文档和游戏源码。合仓联调由父工程提供共享协议并单独校对文档。签名和部署脚本仅从显式环境或链仓自身的 .env 读取配置。参见[两仓方案](../devops/workspace.md#两仓独立检出)。

## 专题索引

<a name="bc-0501"></a><a name="公开天空"></a><a name="居民业务与岗位"></a><a name="bc-0502-council-浏览器适配"></a><a name="bc-0503"></a>

**[早期游戏与议事厅适配](integrations.md)**　BC-0501 至 BC-0503 的接入范围。当前接入见[三入口 SDK](README.md#bc-0611-三入口-sdk)。
