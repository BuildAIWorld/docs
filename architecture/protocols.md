# 跨模块协议与版本

## 地图绘制

[FE-0051](../development/web/map.md#fe-0051) 由 Web 管理可见快照、四角高程缓存、投影、反算、叠加层和偏好。[AST-0026](../development/assets/README.md#ast-0026) 只从 mapArt.js 提供无网络的 Canvas 绘制。模式共用同一套地块、角点与水口。样式不改变坐标、世界状态或合约类型。四端从 npm 精确锁定 [Assets 1.3.0](../verification/integration/sdk.md#ast-0026)，隔离包只供隔离验证。

## BC-0639

[地表 8 与资源账本](../development/blockchain/contract-domains.md#bc-0639)保留不可变地理行和 World → Land 的累计投递格式。Land 仅认可绑定 World 的检查点，校验累计值与增量可达性，按揭晓数单调前进。同一最终块的在途量等于 World 生成量减 Land 确认量，后者等于地块余量、手持、托管、安装与消耗之和。累计确认格数相同时在途量应为零。Game Core 只复算初储与生成量，不推算产权或采后余量。

## BC-0638

ABI 43 在 Spec 末尾追加三个 u32 块数，纳入全体程序共同派生的世界地址。规则窗口在原五字段后追加观察与宽限，第二字段仍为报名长度。Rounds.RoundTerms 返回锁定的规则号、三个长度和待生效高度。撤销 Rounds.Witness 与 Submit。保留 Inputs 和 WorldActivity 的原始证据，归档按新版本解码。[时间表与种子](../development/blockchain/frontier.md#bc-0638)。ABI 42 旧链和 SDK 保留原绑定。先验收合约并经授权部署、发布 GitHub，再适配 SDK、评估 Game Core，发包回读后才切换三端。

## 世界与土地账本

[BC-0635](../development/blockchain/contract-domains.md#bc-0635) 规定 World 产出地理、揭晓和空间事实，Partition 保管原文，Land 管理地权和首售，资源模块管理地上余量及流转。跨程序事实须绑定同一世界和坐标，读取失败与明确未揭晓分开，重放不能延长期限或改变已结结果。跨程序换版与部署按[发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)另行验证。

[分片候选](../development/blockchain/contract-domains.md#分片候选的消息与预算)按地理和主体划分独立存储，待确认变更与分区合成当前读视图。决定者保留唯一结算权。新增分区定位、待交付查询与无值重送，不允许外部指定写入地址或数据。

ABI 42 的 [World 与 Land 分区](../development/blockchain/contract-domains.md#abi-42-分片实现)分别校验创建方和世界承诺。查历史时以同一最终块、相同的原始业务键组合活动表和归档。分片不可用时不能将缺失回包解释为无主、无存量或从未支付。

[BC-0636 地址簿修订 8](../development/blockchain/deployments.md#bc-0636) 绑定有序中心、程序代码及分区代码。玩家业务沿用 Grid 2 的本地编号，链上地块参数为有符号坐标对。SDK 的同块业务查询合并分区事实，原始查询按合约签名解析。与修订 7 分世界隔离，公开应用升级以独立 npm 回读为准。

## 创世配置

[ABI 41](../development/blockchain/frontier.md#bc-0634) 在统一世界配置中绑定有序中心，时间证据与中心位置分离。World 决定地理与交付，Resident 按有效中心数记录人口。Game Core 按同序输入独立复算，公开业务沿用坐标。历史世界不得以新格式解释。

## 地块坐标

[BC-0633](../development/blockchain/frontier.md#bc-0633) · Vara ABI 40 对业务方使用 (x,y)。第二轴对应原网格 z。共享算法与归档仍使用原网格 2 编码，展示码仅在 SDK 层转换。两种 SCALE 值虽同宽，解码必须按 ABI 版本隔离。

## 分区世界

[BC-0632](../development/blockchain/frontier.md#bc-0632) 保留一个世界身份。World 负责时间、竞争和分配的唯一裁决。区域程序分开存放不可变地理和可追溯的封存记录，Land 管理可变权益。按世界、角色、代次、范围验证路由，物理部署不能改变玩家坐标或出现多个可消费余额。登记、准备、决定和完成回执分别可查。跨模块边界见[技术要求](../requirements/technical/architecture.md#bc-0632)。首个 DEV 候选的实际权威范围单列核验。

合约锁、区域代码与部署工具归链仓。旧 SDK 不接入新世界。合约正式发布后再按[交付顺序](../requirements/technical/README.md#合约与客户端发布顺序)适配 /networks、/game、/council、/node。应用不自行路由链上交易。

[架构](README.md) · [基础协议要求](../requirements/technical/protocol-foundations.md) · [联合验收](../verification/integration/README.md)

| 交接 | 生产与消费 | 核对依据 |
| --- | --- | --- |
| 坐标、路径、估价 | protocol 定义数据和编码，game-core 离线计算，Vara 校验最终输入并结算 | [共享包](../development/packages/README.md) · [行程边界](../development/blockchain/frontier.md) |
| 世界状态、身份与订单 | 合约返回权威状态，SDK 解码，前后端按部署版本消费 | [Vara 快照](../development/blockchain/vara/README.md) · [接口原则](../development/blockchain/foundations.md) |
| 项目观测与行权 | [链模块](../development/blockchain/contract-domains.md)提供查询、编码与验证，公开管理平台展示可复核快照、按岗位请求签名 | [静态平台约束](../requirements/technical/project-console.md) · [岗位交接](../development/blockchain/vara/vara-v26-abi.md) |
| 公共资源包 | 官方定义构件与字段，创作者交付纯数据，应用负责校验和渲染。链上版本、作品修订和渲染能力分别核对 | [安全约束](../requirements/technical/resource-packs.md) · [声明式接口](../development/assets/resource-packs.md) · [发布与更新](../development/assets/resource-lifecycle.md) |
| 地表与素材 | 链上标识和状态映射到授权素材，前端渲染，世界节点隔离私人数据 | [环境](../development/blockchain/climate.md) · [素材](../development/assets/README.md) · [节点](../development/world-node/README.md) |

## 钱包账户边界

钱包扩展提供原始地址和签名器。[Vara SDK](../development/blockchain/README.md#bc-0617) 在 /game、/council 和 /node 内共享账户编解码。应用按字段语义选择展示或比较，节点沿用身份提供器。/networks 只负责网络元数据，链上编码与协议结构不变。

## 合约发布与客户端升级

[发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)适用于链 SDK 及其调用方。Vara 由链仓维护 SDK，通过 `@myaiworld/vara` 分入口导出玩家、治理、节点接口和类型。共享包 protocol 继续负责通用数据，game-core 负责纯计算。每个阶段以实际交付物为准。

```text
确认需求、接口差异与验收范围
  ↓
合约测试 → 目标链部署并读回 → GitHub 发布对应合约版本
  ↓ 两项交付均可核验
SDK 适配 → 独立审包与安装测试 → GitHub Actions 发布至 npm 并复验
  ├─ /game     → Web 独立锁版、适配与回归
  ├─ /council  → Council 独立锁版、适配与回归
  └─ /node     → world-node 网络读取和身份验证
```

[ABI 30 的部署和安装记录](../verification/blockchain/releases.md#bc-0613)与[两端兼容矩阵](../verification/integration/sdk.md#共享-sdk-分阶段验收)分别回答上游发布了什么、下游能否安全使用。

| 阶段 | 交接物与通过条件 |
| --- | --- |
| 合约 → SDK | 合约测试、Wasm 和 ABI 摘要核对通过。记录 GitHub 不可变版本对应的提交、目标网络与首块、世界、程序地址及代码 ID、ABI 与状态版本、部署交易和最终块复核结果。同一源码可复建对应产物。部署前判断旧客户端兼容性，若旧版不能安全工作，先隔离新部署或按已批准方案暂停相关写入。 |
| SDK → npm | 对照上述版本做真实部署读回、兼容和拒绝用例，在隔离环境测试交易和回执。用独立样例验证各公开入口与声明，不提前修改调用方。包内排除私钥、部署工具和未经审核的本机配置。自 2.0.0 起只在显式直连导出纳入[受审公开记录](#网络与世界的部署绑定)。记录 SDK 提交、npm 版本、完整性摘要、支持的合约范围与迁移说明。破坏性业务变更升主版本。 |
| npm → 调用方 | 三仓分别从注册表锁定准确版本和完整性，干净安装，不需要 blockchain 检出。用已核验的公开配置构建，普通站不带 DEV 签名入口。验证类型、构建、旧版兼容或拒签、规则变更与回执。Web 复测行程与报价，Council 复测只读、岗位预览及撤权。节点复测网络与身份。记录各端版本及未受影响的依据。主仓按验证结果更新联合版本。 |

GitHub 发布失败时保留部署证据并核对原产物，禁止为重试发布而重复部署。npm 未通过安装复验时调用方保持原锁定。客户端回退前复核旧包与当前链的兼容性，不兼容则禁写。不得以链重置替代迁移。

### 三个消费入口与首次迁移

按[三端协议](../requirements/technical/README.md#三端共用链-sdk)设计。首次迁移覆盖两个前端，节点随后按 [WN-0013](../verification/world-node/README.md#wn-0013) 完成。每次发布记录每个入口的旧版和新版在目标部署上可读、可写、禁用及原因。首次无已发布旧版时使用现有锁定产物作对照，明确其实际支持范围，不能据此宣称 npm 跨版兼容。

- 玩家入口导出连接、地图和行程、规则与报价、签名和回执及其声明，替代 Web 的 `/wallet` 与 Vite 别名。治理入口提供已验证的角色、读取、业务动作、预览与状态。共用连接、精度、部署校验和编解码，不从聚合入口导入全部业务。
- 首次迁移保留构建时信任绑定。链仓交付按环境区分的公开清单及摘要，由受信发布记录固定，构建时调用 SDK 校验，连接后复核实际链与程序绑定。前端不扫描 JS 或从 URL 选择合约。原 FE-0027 运行时热切换及 Council 第五期另验，不作为本次发布前提。
- Web、Council 与当前节点分别锁定正式 npm 包。保留旧 `game.json` 对应提交、归档摘要和可复建路径，禁止用新包覆盖旧包或全局替换依赖。仅历史检出复建旧包。详见[节点边界](../development/world-node/README.md#节点-sdk-迁移边界)与[联合验收](../verification/integration/sdk.md#共享-sdk-分阶段验收)。

### 现有实现差距

迁移前 Web 依赖本地链包，两个前端需读取链仓构建结果，部分报价按创世默认值补齐。ABI 29 增加[规则与实际窗口查询](../development/blockchain/README.md#合约先行与共享-sdk)，三个消费仓先独立锁定 [Vara 1.0.1](../verification/devops/builds.md#ops-0020)。当时 Web 和 Council 仍维护公开清单，交给 SDK 验证。[2.0.0](../verification/blockchain/releases.md#bc-0612) 移除应用部署副本。[ABI 30 与 SDK 3.0.0](../development/blockchain/capacity.md) 在同一地址簿机制下绑定具备治理能力的十一程序世界。World 持有限额版本，游戏和治理客户端按同一最终块读取，game-core 只接收明确的数值及地图。

[首次交付](../verification/integration/sdk.md#共享-sdk-分阶段验收)验证了独立升级和拒绝不兼容绑定。尚未证明两个不同 npm 版本可在同一世界双向写入。运行时切换仍属[讨论稿](../notes/deployment.md)。

### 本轮边界

合约通过 GitHub 标签和 Release 记录版本及产物摘要，SDK 通过[受保护标签和 GitHub Actions](../requirements/technical/README.md#npm-自动发布)发布到 npm。合约代码发布执行完整顺序。仅已有规则值生效且接口兼容时，建议按链上版本刷新，不触发发包。从 SDK 2.0.0 起，变更固定地址需核验部署并发布新 SDK，调用方升级、重建并复验。玩家运行时签名清单与 Council 换部署分别评审，不随 npm 迁移自动启用。

## 网络与世界的部署绑定

**[BC-0613](../verification/integration/capacity.md) 已接入三端。** 保留构建时选择和连接时核验，将可信记录的维护从应用移至链仓。详见[多网络与世界地址簿](../development/blockchain/deployments.md)。首次迁移的实际行为见[现有实现差距](#现有实现差距)。

| 责任方 | 维护或传递的内容 | 边界 |
| --- | --- | --- |
| `packages/protocol` 与 `game-core` | 已有通用环境、身份及接口类型，纯计算逻辑 | 不持有 Vara 网络表、地址、ABI 或 RPC 实现 |
| `blockchain/vara` | 生成与审核部署证据，按网络环境维护当前部署，随 `@myaiworld/vara` 发布 | 同一包内分模块，不增设独立地址 npm 包。地址簿只提供可信起点与校验依据 |
| 链上 Registry 与各程序 | 世界描述、当前角色与程序、状态和权限 | SDK 对照独立受信记录、程序存储和反向绑定核验，不能信任任意注册表自报的代码集合 |
| Web、Council、world-node | 只选择环境，调用对应入口，展示结果或提供服务 | 不保存部署 JSON、手写摘要或地址映射。允许展示 SDK 已验证的公开标识。节点网络级 API 不必选择世界 |
| 主仓与 CI | 编排、锁定制品、记录验收证据 | 不复制清单、不解析角色或 ABI、不自行选择合约 |

每个已开通的网络按环境键解析一个当前部署。[本地只运行一套 DEV](../requirements/technical/README.md#本地只运行一套-dev)。玩家、治理入口使用相同的注册表与世界身份，入口只划分业务能力。节点查询网络信息时无需加载合约。网络名称不能替代首块、世界及注册表校验。浏览器直连仍可见所需的公开地址。

在同链发布新合约时，新旧部署可能有相同的创世哈希和首块。应按世界 ID、注册表、代码与角色绑定分别核验。历史版本用于追溯，客户端不在多个合约之间自动挑选或回退。

### 哪些变化要发版

| 变化 | 上游处理 | 消费端处理 |
| --- | --- | --- |
| 仅兼容规则、价格或权限变化 | 按链上生效高度刷新，无接口或信任变动时不发包 | 失效预览重新确认，不重建 |
| Registry 中可发现的信息变化 | 仅当现行合约允许且所有固定绑定、代码和兼容约束仍满足时，复核后刷新 | 原客户端重新核验。违反任何固定约束即停止使用 |
| 首块、世界 ID、注册表、固定地址或受信代码集合变化 | 先核对部署及 GitHub 证据，更新部署记录修订，发布含新记录的 SDK | 回读后升级、重建并验证目标，不能仅替换地址 |
| ABI 或状态格式改变 | 合约先行，更新 SDK 适配与兼容声明。仅业务接口兼容时保留原调用 | 锁定新版，按实际接口和语义差异适配并回归 |

SDK 版本、部署记录修订、ABI 与链上规则版本分别记录，不从其中一个推断其他版本。下节只讨论将来无需重建的分发方式。

## FE-0027 游戏分发（待确认）

链仓维护三个独立版本：SDK 业务接口、部署清单修订、链上规则版本。地址不编进玩家 JS，兼容部署更新清单即可；新代码超出信任集合或底层 ABI 不兼容时发布适配器并重建客户端，保持业务调用不变。仅规则值变化不发布 SDK。原本地打包仅用于隔离验证，正式交付按[合约发布与客户端升级](#合约发布与客户端升级)执行。链仓负责交易编码与验证；共享包仅接收已验证的纯计算参数。[玩家端验收](../development/web/integration.md#fe-0027-玩家端解耦待确认)

修改公共接口前明确生产方、调用方、数据版本、失败语义和兼容范围。交接时同时记录各模块构建、目标程序地址与实际部署环境，保留可复现样本。区分接口修订、世界版本与存储 schema，单凭版本号大小无法确认接入情况。
