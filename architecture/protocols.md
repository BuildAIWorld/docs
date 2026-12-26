# 跨模块协议与版本

[架构](README.md) · [基础协议要求](../requirements/technical/protocol-foundations.md) · [联合验收](../verification/integration/README.md)

| 交接 | 生产与消费 | 核对依据 |
| --- | --- | --- |
| 坐标、路径、估价 | protocol 定义数据和编码，game-core 离线计算，Vara 校验最终输入并结算 | [共享包](../development/packages/README.md) · [行程边界](../development/blockchain/frontier.md) |
| 世界状态、身份与订单 | 合约返回权威状态，SDK 解码，前后端按部署版本消费 | [Vara 快照](../development/blockchain/vara/README.md) · [接口原则](../development/blockchain/foundations.md) |
| 项目观测与行权 | [链模块](../development/blockchain/contract-domains.md)提供查询、编码与验证，公开管理平台展示可复核快照、按岗位请求签名 | [静态平台约束](../requirements/technical/project-console.md) · [岗位交接](../development/blockchain/vara/vara-v26-abi.md) |
| 公共资源包 | 官方定义构件与字段，创作者交付纯数据，应用负责校验和渲染。链上版本、作品修订和渲染能力分别核对 | [安全约束](../requirements/technical/resource-packs.md) · [声明式接口](../development/assets/resource-packs.md) · [发布与更新](../development/assets/resource-lifecycle.md) |
| 地表与素材 | 链上标识和状态映射到授权素材，前端渲染，世界节点隔离私人数据 | [环境](../development/blockchain/climate.md) · [素材](../development/assets/README.md) · [节点](../development/world-node/README.md) |

## 合约发布与客户端升级

[发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)适用于两个前端。以下为已确认的实施方案。沿用 blockchain/vara/sdk 和现有仓库，拟以公共 npm 包 `@myaiworld/vara` 分入口导出玩家与治理业务接口和类型。共享包 protocol 继续负责通用数据，game-core 负责纯计算。首次迁移也按下表核实前置证据。

| 阶段 | 交接物与通过条件 |
| --- | --- |
| 合约 → SDK | 合约测试、Wasm 和 ABI 摘要核对通过。记录 GitHub 不可变版本对应的提交、目标网络与首块、世界、程序地址及代码 ID、ABI 与状态版本、部署交易和最终块复核结果。同一源码可复建对应产物。部署前判断旧客户端兼容性，若旧版不能安全工作，先隔离新部署或按已批准方案暂停相关写入。 |
| SDK → npm | 对照上述版本做真实部署读回、兼容和拒绝用例，在隔离环境测试交易和回执。用独立样例验证打包后的两个入口与声明，不提前修改前端。包内排除私钥、部署工具和本机世界配置。记录 SDK 提交、npm 版本、完整性摘要、支持的合约范围与迁移说明。破坏性业务变更升主版本。 |
| npm → 前端 | 两仓分别从注册表锁定准确版本和完整性，干净安装，不需要 blockchain 检出。用已核验的公开配置构建，普通站不带 DEV 签名入口。验证类型、构建、旧版兼容或拒签、规则变更与回执。Web 复测行程与报价，Council 复测只读、岗位预览及撤权。记录各端版本及未受影响的依据。主仓按验证结果更新联合版本。 |

GitHub 发布失败时保留部署证据并核对原产物，禁止为重试发布而重复部署。npm 未通过安装复验时前端保持原锁定。客户端回退前复核旧包与当前链的兼容性，不兼容则禁写。不得以链重置替代迁移。

### 三个消费入口与首次迁移

按[三端协议](../requirements/technical/README.md#三端共用链-sdk)设计。上表两个入口指本轮实际迁移的前端，SDK 另验 Node 入口。每次发布记录每个入口的旧版和新版在目标部署上可读、可写、禁用及原因。首次无已发布旧版时使用现有锁定产物作对照，明确其实际支持范围，不能据此宣称 npm 跨版兼容。

- 玩家入口导出连接、地图和行程、规则与报价、签名和回执及其声明，替代 Web 的 `/wallet` 与 Vite 别名。治理入口提供已验证的角色、读取、业务动作、预览与状态。共用连接、精度、部署校验和编解码，不从聚合入口导入全部业务。
- 首次迁移保留构建时信任绑定。链仓交付按环境区分的公开清单及摘要，由受信发布记录固定，构建时调用 SDK 校验，连接后复核实际链与程序绑定。前端不扫描 JS 或从 URL 选择合约。原 FE-0027 运行时热切换及 Council 第五期另验，不作为本次发布前提。
- 主仓将 Web 新版注册表依赖与节点旧包分别编排。保留旧 `game.json` 对应提交、归档摘要和可复建路径，禁止用新包覆盖旧包或全局替换依赖。节点继续接入原兼容环境。详见[节点边界](../development/world-node/README.md#节点-sdk-迁移边界)与[联合验收](../verification/integration/README.md#共享-sdk-分阶段验收)。

### 现有实现差距

以下为迁移前基线。当前实现与旧版本回退限制见[联合验收](../verification/integration/README.md#共享-sdk-分阶段验收)。2026-12-26 本地工作树静态核对，含未提交修改。原 [Web 复测](../verification/web/README.md#本机-dev-切换复测)与 [Council 管理台](../verification/blockchain/README.md#合约管理台)未覆盖上述发布流程。

- **链仓工具。** `vara/scripts/contract.mjs` 生成头写入 sdk，`scripts/genesis.mjs` 可回写部署文件。需将合约验证和部署所需的生成件与对外 SDK 分开，合约阶段不得依赖提前修改消费端 SDK。
- **链上查询。** 已有轮次、出生、交接和通勤读取。`vara/sdk/foundationRules.ts` 仍按初始条件补出探索与购地价格、分成、优先期和发言窗口。按[查询方案](../development/blockchain/README.md#fe-0027-玩家-sdk待确认)补足权威数据，再让 SDK 读取，覆盖非默认、零值、跨版本订单和部分账本未生效情形。
- **分发。** `vara/package.json` 已有钱包与治理导出，但标为 private，混有节点入口。需验证浏览器发布范围、类型导出、兼容矩阵和独立安装。主仓 `game.json` 固定本地包摘要，`scripts/preview-client.mjs` 判断部署 28，需改为编排已发布依赖。
- **两端。** Web 锁定本地 tgz，Council 未声明 SDK 依赖。两端 Vite 仍读取链仓 dist、判断 ABI 和程序数并扫描源码。Web 的 travel、climate 等按部署号分支。Council 复制两份类型，Duties 按 ABI 开关，浏览器按方法签名解释字段。分别对照[玩家端](../development/web/README.md#fe-0027-玩家端解耦待确认)和[治理端草案](../notes/README.md#council-业务与合约-abi-解耦计划)改为消费能力、限额、动作与具名字段。

### 本轮边界

本轮 GitHub 使用版本标签及 Release 附产物摘要，npm 使用上述公开包名。合约代码发布执行完整顺序。仅已有规则值生效且接口兼容时，建议按链上版本刷新，不触发发包。仅地址变化时仍按现有信任模型核验并按需重建。玩家运行时签名清单与 Council 换部署分别评审，不随 npm 迁移自动启用。

## FE-0027 游戏分发（待确认）

链仓维护三个独立版本：SDK 业务接口、部署清单修订、链上规则版本。地址不编进玩家 JS，兼容部署更新清单即可；新代码超出信任集合或底层 ABI 不兼容时发布适配器并重建客户端，保持业务调用不变。仅规则值变化不发布 SDK。原本地打包仅用于隔离验证，正式交付按[合约发布与客户端升级](#合约发布与客户端升级)执行。链仓负责交易编码与验证；共享包仅接收已验证的纯计算参数。[玩家端验收](../development/web/README.md#fe-0027-玩家端解耦待确认)

修改公共接口前明确生产方、调用方、数据版本、失败语义和兼容范围。交接时同时记录各模块构建、目标程序地址与实际部署环境，保留可复现样本。区分接口修订、世界版本与存储 schema，单凭版本号大小无法确认接入情况。
