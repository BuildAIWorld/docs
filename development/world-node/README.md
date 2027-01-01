# 世界节点开发指南

## WN-0028

[BC-0640](../blockchain/contract-domains.md#bc-0640) 经 npm 回读后锁定 Vara 11.0.0。更新 /node 包与锁，保持原服务边界，验证健康检查与网络读取。

## WN-0027

[PKG-0014](../packages/README.md#pkg-0014) 正式回读后精确锁定 Game Core 0.10.0，清装、校验类型、测试并重建。保留现有路由和身份规则，复验直连服务与公开构建隔离。

按 [BC-0639](../blockchain/deployments.md#bc-0639) 在 npm 正式回读后精确锁定 @myaiworld/vara 10.0.0。用 /node 保持网络与身份核验，不选择世界。检查类型、会话隔离、服务构建及 3001 的健康与网络查询。

## WN-0026

按[本轮正式分发](../devops/README.md#ops-0020)在公开回读通过后精确锁定 Assets 1.3.1，核对清装文件与正式包，移除素材带入的旧游戏库。保留 Game Core 0.8.0、Protocol 0.3.0 与 Vara 9.0.0。复验资源校验、网络读取、登录与存储隔离。

## WN-0025

按 [BC-0638](../blockchain/deployments.md#bc-0638) 与[发布范围](../../notes/deployment.md#abi-43-sdk-发布与三端接入)，正式回读通过后精确锁定 Vara 9.0.0。保持与 Web 四项依赖一致。只通过 /node 核对 DEV 网络、地址和身份，不选择世界。回归会话、存储、资源隔离以及 3001 健康和网络接口。

## WN-0024

按[素材分发](../../requirements/technical/resource-packs.md#业务-sdk-分发)精确锁定[已回读的 Assets 1.3.0](../../verification/integration/sdk.md#ast-0026)。与 Web 对齐四个公开依赖，保留 /schemas 校验和数据隔离。检查网络、身份、存储和素材。

## WN-0023

[ABI 42 接入](../blockchain/deployments.md#sdk-正式发布与消费) · 正式回读后精确锁定 Vara 8.0.0。仅使用 /node，四个公开依赖与 Web 同版。检查 3001 健康、网络状态、匿名会话隔离和 RPC 终局推进。保留原数据和身份接口。

## WN-0022

[ABI 38 正式换版](../blockchain/deployments.md#bc-0630) · world-node 锁定 Game Core 0.8.0 和 Vara 7.0.0，验证 3001 健康、网络、会话隔离和 RPC 状态。按[发布顺序](../../requirements/technical/README.md#合约与客户端发布顺序)执行。

## WN-0020

[ABI 37](../blockchain/frontier.md#bc-0626) · 核对 /node 与新包的登录、网络和存储隔离，不引入地图业务。 仅本地隔离测试。

## WN-0019

[BC-0625 本地特许](../blockchain/frontier.md#本地联调边界) · 复核 /node 不依赖地块编号、聚合地图或 ABI 元组，验证登录、网络与存储隔离。无调用差异时保留原实现。

## WN-0018

[BC-0621](../blockchain/frontier.md#bc-0621) · 节点锁定 Vara 5.0.0 和 game-core 0.6.0，核对共享链身份与登录查询。/node 不选择游戏世界。旧记录仅在原世界有效。验证类型、测试及构建。

## WN-0017

按[账户技术边界](../../requirements/technical/client.md#vara-账户标识)与 Web 一起锁定 [Vara 4.1.0](../blockchain/README.md#bc-0617)。继续调用 /node 的 varaIdentity.normalize，核对 SS58 与 Hex 归一化一致。无需修改 API、挑战文本、会话或存储。

## WN-0016

[BC-0616](../blockchain/capacity.md#bc-0616) · 仅升级 npm 精确版本与锁文件。/node 保持网络和身份边界，不引入部署选择、订单、浏览器条件或会话迁移。见[验收](../../verification/world-node/README.md#wn-0016)。

[技术方案](../README.md) · 源码说明（`world-node/README.md`） · [看板](../../planning/boards/world-node/README.md) · [验证](../../verification/world-node/README.md)

原件与公开缓存使用独立存储边界。清除缓存须保留原件，不能将原件同步至公共仓库。

## 节点 SDK 迁移边界

### 地址簿迁移（BC-0612）

[链仓方案](../blockchain/deployments.md)首期保留 `src/api/network.ts` 使用的 `@myaiworld/vara/node` 网络级接口。按 `VARA_NETWORK` 获取网络状态，验证身份时不要求部署信息。DEV 与 Web、Council 共用回环 9944，测试网与主网分别使用 `VARA_TEST_RPC_URL` 和 `VARA_MAIN_RPC_URL` 的 HTTPS 约束。继续拒绝旧的 `VARA_RPC_URL` 和 `VARA_GENESIS_HASH` 覆盖。节点能读公网状态不代表可接入该网游戏。

2.0.0 首次接入后已按 [WN-0014](#wn-0014) 升级。独立核对锁文件与接口兼容性，回归网络、身份、会话与隔离存储，不迁移数据。将来有世界级读取需求时另行确认只读接口、权限和验收条件，不提前引入浏览器配置、钱包或世界清单。见[联合验收](../../verification/integration/sdk.md#网络与世界地址簿验收)。

### WN-0013

本轮为历史基线，当前锁版见 [WN-0022](#wn-0022)。world-node 与 Web 同样从 npm 精确锁定 @myaiworld/assets 1.1.1、[@myaiworld/vara 4.1.0](../blockchain/README.md#bc-0617)、@myaiworld/game-core 0.5.0、@myaiworld/protocol 0.2.1。保留 Vara 自身的传递依赖。网络适配仅使用 /node，API、登录挑战、会话、配置与存储不变。资源测试通过 Assets 的 /node 获取样例和打包工具，保留公开 schemas 校验。

节点 CI 只检出本仓并从锁文件安装。主仓 setup:game、check:game 仅对引用 game.json 固定旧包的历史检出复建、复制或检查旧包，当前版本验证 npm 锁。保留历史提交、摘要和重建能力。确认新依赖可用后只删除节点根两份 0.2.0 tgz。验收包括无归档 npm ci、类型、构建、测试、登录与网络读取、资源与存储隔离、主仓编排回归、全工作区归档扫描。不迁移数据，不部署，不改合约。

### 首轮范围

当前 `src/api/network.ts` 从旧包根入口使用 `varaConfig`、`VaraReader` 和 `varaIdentity`，对上提供 `ChainReader` 与 `IdentityProvider`。本轮不改 world-node 的代码、依赖、锁文件、配置和数据。保留原本地 0.2.0 归档、摘要及重建所需提交。

拟在[共享 SDK](../../requirements/technical/README.md#三端共用链-sdk)的 `/node` 提供上述三项接口，链仓用无浏览器的独立 Node 样例校验配置、读取、身份验证和错误处理。登录挑战、会话、账户存储继续归节点。新包样例通过不代表后端已迁移。未来另行确认后才改依赖和入口，复验登录、网络查询及存储隔离。[验收边界](../../verification/integration/sdk.md#共享-sdk-分阶段验收)

## Provider 节点与 Agent 服务

**设计目标，尚未接入。** 现有登录会话只标识玩家，不能代替玩家预算授权、Provider 账单签名或制造授权。见[多节点架构图](../../architecture/world-contracts.md#ai-agent-边路生产与四道安全防线)。

1. **受理请求**。节点通过链 SDK 核对 Provider 质押与准入、玩家授权及会话请求签名，检查玩家选择的 Provider、服务版本、报价、授权范围及可用预算。同一逻辑请求的各次尝试分别留痕。多个实例共用一笔授权时须共同约束在途预留并去重，现有每实例独立存储不能提供这项保证。
2. **执行与对账**。Agent 调用模型或工具，按请求归集用量和结果，向玩家返回输出、可复算账单和签名回执。节点保留核账所需的授权记录，不将私有上下文放入公开资产。保留原有上下文、回执和有序 Merkle 树算法。
3. **批量结算**。按授权维护有序回执、累计金额与已付状态。Provider 签署含根的累计账单，通过链 SDK 提交并回读结算事件。超时先查已结序号与金额，避免重复付款。玩家离线无需等待，关闭后仅在申领期内补结。向玩家提供可保存的账单、加密记录和核验材料，支持抽查与全量复算。见[结算核验](../../requirements/technical/architecture.md#at-预授权与结算核验)。
4. **按订单交付**。生产角色额外核对设计来源、玩家批准版本、规格、用料和接收人。签发组件从已确认的节点记录构造订单，通过链模块公开接口向对应 Factory 提交，按订单核对最终结果。超时先查原订单，避免重试重复扣料。禁止接受客户端替换的生产原件或让模型直接接触签名密钥。

验证时分别回放[重试与服务对账](../../requirements/functional/economy/phase-c-economy.md#模型服务对账)和[制造越权、重放](../../requirements/functional/land/phase-b-building.md#阶段验收)。节点发现、跨实例一致性方案和签发接口尚未选定。

## 实现与依赖

进程入口（`world-node/src/index.ts`）启动 Fastify（`world-node/src/api/server.ts`），提供签名登录（`world-node/src/api/auth.ts`）、玩家与会话记录（`world-node/src/api/players.ts`）、网络查询（`world-node/src/api/network.ts`）与在线人数。调用链适配与共享算法，数据库和缓存不能覆盖权威链上状态。

同一份节点代码可以独立部署。每个实例持有自己的 PGlite 和登录挑战，跨实例不会自动共享会话。账户原件与缓存作为独立库保留，未接入网络接口。自动发现、跨节点复制、远程选点和新版合约对齐另行设计。

## 本地布局迁移

停服务后将原服务源码移到 world-node/src/api，启动入口放在 src/index.ts。测试合并到 test，npm 使用 @myaiworld/world-node。原服务 .local 整体随迁，保留环境子路径及文件权限。目标已存在时停止，禁止覆盖。核对迁移前后相对路径和文件摘要，再执行根构建、登录测试和静态隔离验证。

账户原件（`world-node/src/accounts/originals.ts`） · 公共缓存（`world-node/src/public/cache.ts`） · [待审草案](../../notes/node-storage-design.md)

## 对接前核对

[登录与数据边界](../../architecture/legacy.md#登录验收) · [现有模块与实验](../../verification/assets/assets.md#独立模块和实验) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## WN-0014

[批量限额](../blockchain/capacity.md)只需升级 npm 直接依赖和锁文件，与 Web 保持四包同版。使用 Vara 的 /node 进行网络和身份验证，避免世界地址、额度计算、签名与数据迁移。回归网络、登录、资源、会话和存储，参见[联合验收](../../verification/integration/capacity.md)。
