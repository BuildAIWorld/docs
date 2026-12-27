# 区块链开发指南

[ABI 31 与地址簿修订 4](deployments.md#bc-0616) · [五项限额与交付顺序](capacity.md#bc-0616) · [发布验证](../../verification/blockchain/releases.md#bc-0616)

[BC-0616 探索、购地与通勤限额](capacity.md) · [M005 探索生成与到场购地](M005.md)

[技术方案](../README.md) · [源码说明](https://github.com/BuildAIWorld/blockchain/blob/main/README.md) · [看板](../../planning/boards/blockchain/README.md) · [验证](../../verification/blockchain/README.md)

[M004 合约与性能方案](M004.md) · [目标架构](../../architecture/world-contracts.md) · [基线与验收](../../verification/blockchain/M004.md)

校验签名、路径、报价和权限，保留唯一账本与结算证据。路径搜索交给共享包。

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
