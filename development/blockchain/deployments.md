# Vara SDK 多网络与世界地址簿

## BC-0640

[solo-45 实测和合约发布](../../verification/blockchain/releases.md#bc-0640)。

[已授权范围](../../notes/deployment.md#全地形出生与随机定位)。九中心布局、创世取样与原 4、4、8 窗口不变。验证独立公开账户出生、移动和探索，核对 TileRegion 和 TileAt 双向覆盖已揭示集合。单钱包独立部署并归档证据、公开清单、源码和 ABI 后才更新 /game 与 /council 查询。地址簿修订 11，全端同步精确锁版。回退须恢复旧 SDK 与旧业务代码，不能复用新世界签名或缓存。

## BC-0639

2027-01-02 · [SDK 10.0.0 发布及三端接入](../../notes/deployment.md#abi-44-sdk-发布与三端接入)获单独授权。仅发布 52d0ad8。npm 回读通过后，[Web](../web/README.md#fe-0054)、[Council](../council/README.md#co-0037) 和 [world-node](../world-node/README.md#wn-0027) 分别更新依赖与锁，复用现有单链和正式九中心实例。旧居民和资产留在原世界，回退需恢复各自依赖、调用和构建，禁止跨世界复用报价。

[合约独立部署与发布](../../verification/blockchain/releases.md#abi-44-独立部署与合约发布)和[SDK 10.0.0 正式发布](../../verification/blockchain/releases.md#vara-1000-正式发布)已完成。

2027-01-01 · 已按[授权范围](../../notes/deployment.md#abi-44-与-sdk-对齐)进入[逐格资源](contract-domains.md#bc-0639)的部署与 SDK 阶段。现有 9944 单链，九中心两轴均为 −85、0、85，窗口 4/4/8。公开 DEV 测试账户先验证独立世界，原单钱包创始人及转发账户另建并核验独立正式世界。只推送已验证合约并发布 vara-contracts-v44-solo。旧根、旧资产、论文内容和应用不变。

核对链上身份、代码与 GitHub Release 后，适配 blockchain/vara 的 sdk、scripts 与 test。正式地址簿修订 10，SDK 主版本 10.0.0。绑定新根，地表 8、采样 6，更新 GeographyView 与 Estate，移除预算列与旧查询，保持游戏的探索、购买、采集、转移和轮次业务。验收以新绑定的读链、错误根拒绝、游戏、治理、节点及网络四入口、导出类型和隔离安装为准。只本地提交，不推送 SDK 或发布 npm。三端仍锁定 9.0.0。

游戏快照的 generated.wood 与 generated.ore 为全世界累计生成量。读取同一已终局区块的 GeographyView.Generated 与 Estate.Totals，揭晓数和交付数未对齐时保留 WORLD_STOCK_PENDING，数量对齐后核验两端累计和单格自然上界。protocol 移除旧 wood、ore 预算键。顶层 wood 和 ore 仍为玩家库存。Council 检查资源目录五列、供应七列和累计量，单项守恒。

## BC-0638

[正式合约与验证](../../verification/blockchain/releases.md#bc-0638)已完成。修订 9 绑定 game-dev-v43-solo.json 与 foundation-contracts-v43.json。SDK 9.0.0 的游戏快照提供 observation、grace 和 surveyTiming，空闲时后者为 null。已结算轮按原规则版本校验证据，移除 witness。Council 的七个窗口依次为优先期、报名、转交时限、发言冷却、发言凭证有效期、观察、宽限。[9.0.0 正式发布](../../verification/blockchain/releases.md#vara-900-正式发布)并通过[本机三端联验](../../verification/integration/sdk.md#bc-0638)。历史 8.x 应用仍连接原绑定，不可带入旧预览和地址。

2027-01-01 · 用户授权[自主探索](frontier.md#bc-0638)部署、验证、SDK 对齐及关联研究。沿用单链 9944、原始创始人和九中心 3×3 布局，独立测试实例先验证自动揭晓、计费、分区和历史回放，正式 solo-43 只做部署及只读验证。拒绝复用旧日志、旧地址和外部信标。不重置节点，不动已有世界、既有应用和论文无关章节。同步 GitHub 合约版本、公开部署绑定与脱敏证据，回读后再改 SDK。

部署演练复用 scripts 下的分片驱动和活动取证模块，独立测试单格或多格报名、实际成交、自动取样和回读。验证版本、首块、部署账户与程序白名单，保留原始证据。实测结果与[研究复测](../../experiments/simulation/activity.md#abi-43-自主揭晓复测)分开。

SDK 在现有 sdk、scripts、test 中更换地址簿、服务头、规则窗口、轮次证据与回放，移除信标依赖。公开类型和行为不兼容，按主版本 9.0.0 验证。覆盖四入口、类型、构建、原始回放、独立安装与 DEV 只读查询。保留历史版本独立重现。之后复测新协议的非空与空观察、单次活动、时间与空间分离，修订 paper-stdiff 相关公式、图和实验结果。

## BC-0637

2026-12-30 · 已确认[旧世界退出与清理](../../notes/deployment.md#abi-42-旧世界退出与清理)。本机 DEV 仅为 BC-0636 的 ABI 42 正式实例运行转发器。按日志、工作目录和最终块核实 ABI 38 目标、截止块为零且无在途请求后，仅正常终止该进程。保留链上实例、数据、证据和现有 ABI 42 转发。

链仓 scripts 的转发、正式部署检查、取证和分区工具使用当前清单。转发要求显式 --solo，核验发布摘要、部署日志和程序身份后才可使用专用账户。旧轮次审计须显式指定历史版本。旧验签器独立安装与 ABI 32 单钱包探索签名入口退出当前工具。读合约必须显式传入对应 ABI，隔离容量工具仍使用自己的 ABI 32。隔离实验、历史重建与拒绝旧地址的测试保留。用 test 离线检查旧入口和错配日志拒绝，复核实际服务产物、SDK 绑定、链上证据与后台连接。无合约、SDK 分发或应用行为变更。

## BC-0636

2026-12-30 · 已确认[正式单钱包与 SDK 范围](../../notes/deployment.md#abi-42-世界重建与-sdk)。仅共享 9944，按 [BC-0634](frontier.md#bc-0634) 与 [BC-0635](contract-domains.md#bc-0635) 的最终位置分片锁部署独立 solo-42。部署器校验 WORLD_CENTERS，本次 y 从 −85、0 到 85，每行 x 同序。原点居中，81 格计入创世即生效的 400,000,000 格终身额度。地图显示范围独立于配额。创世中心可悬空，其余要求共边。保持既有出生规则、原始库存、价格、产权、优先期、行程与结算。

沿用原创始人本机签名，延迟 Pure、空席、独立日志、存储押金、指定信标与分区交付，校验创始人、绑定、十一程序及分区、验证器、批量创建交易、同块创世与资源守恒。专用转发账户按世界投递。旧世界、签名材料和应用不动。合约提交、推送、vara-contracts-v42-solo GitHub Release 清单、公开绑定、脱敏证据和 Wasm 回读后才改 SDK。

SDK 在现有 sdk、scripts、test 中适配地址簿修订 8、构建与打包清单及四个入口。保留业务编号、用户确认路径和规则，链上用坐标对，适配新版注册描述、服务头、分区快照、权益、位置、历史、报价和回执。按同一最终块核对，不把缺响应当成空地，拒绝旧绑定和未核验分区。对照 7.0.0 逐项做公开入口、类型、异常和交易回归、隔离安装和审包。独立多账户世界承担玩家测试，正式新世界只读验收。仅本机 SDK，不发 npm，不切换三端。

[部署与本机验证结果](../../verification/blockchain/releases.md#bc-0636) · 合约已发布。SDK 8.0.0 [正式发布](../../verification/blockchain/releases.md#sdk-正式发布)并通过[本机三端联验](../../verification/integration/sdk.md#bc-0636)，修订 8 对应 ABI 42。7.0.0 保留修订 7。原始坐标签名、地形版本和绑定类型有不兼容变化，原客户端需按世界隔离缓存和签名预览。

### SDK 正式发布与消费

2026-12-30 · 已确认[本轮发布范围](../../notes/deployment.md#abi-42-sdk-发布与三端接入)。按 [OPS-0020](../devops/README.md#ops-0020) 发布 @myaiworld/vara 8.0.0。SDK 独立提交，不含旧合约清理。CI、演练与标签绑定同一提交，经 npm 回读和独立安装后在本机接入 [Web](../web/README.md#fe-0045)、[Council](../council/README.md#co-0033)、[world-node](../world-node/README.md#wn-0023)。恢复 4177、4178、3001，使用已运行的唯一 9944，不改动链、旧世界和转发器。各端只依赖公开入口，不发布站点，不提交应用变更。

## BC-0630

2026-12-29 · 已确认 [ABI 38 正式 DEV 换版](../../notes/deployment.md#abi-38-正式-dev-换版)。仅共享 9944，复用已验证的 ABI 37 信标程序，时空抽样域不变。新建 solo-38 单钱包世界，原创始人创建延迟 Pure、部署并启用，专用转发账户处理信标及超时。校验新地块回包、108 格创世、零优先截止、产权库存、总池和跨端同块读取。保留旧世界和历史证据。

按[版本规则](../../requirements/technical/README.md#公共包语义化版本)，Vara 6.0.0 的 /game 快照声明必有 sale，7.0.0 删除此字段，/council 地块行变为七项，/node 校验新版清单，/networks 保持调用形式。Game Core 在 0.x 移除 sale 和 public 返回状态，升至 0.8.0。Protocol 0.3.0 不变。锁定地址簿修订 7。两包已依次回读通过，三端已[本机切换并联验](../../verification/integration/sdk.md#bc-0630)。[合约发布和程序证据](../../verification/blockchain/releases.md#bc-0630)。

| 对象 | ABI 38 单钱包 |
| --- | --- |
| 世界 | `0xd686209ee47c64e7b847666f256bcdf56315fd1ab0f1b558038959899aa53d5c` |
| 注册表 | `0xc2c54bff9ec78210472fd11ff74ca58354e80c26bcd58da89ec4124ddae4bb08` |
| 延迟 Pure | `0x22107f272132b76c26bc79644f5c49ce4f7482aa0df5672f12a6e752519b2603` |
| World | `0xc693eab7e43878a564bdb6236ef3ed859bd5c40fa988bbaf8f791dc374b3d7af` |
| Land | `0xbc07c4e4f8191127b050d773bad3a08b8ff6e22c93fd2bd1a310d5447204c24a` |

## BC-0628

2026-12-29 已确认[正式 DEV 换版及验收](../../notes/deployment.md#abi-37-正式-dev-换版)。同链新建 ABI 37 单钱包世界，延迟 Pure 及独立 solo-37 日志，使用 ABI 37 验签器与回放规则。旧绑定及实验世界只留档。合约发布、基础包与 SDK 回读、三端本机锁版和单节点重启依次验收。**ABI 37 绑定** · Protocol 0.3.0、Game Core 0.7.0、Vara 6.0.0 地址簿修订 6。[三端联验](../../verification/integration/sdk.md#bc-0628)通过，待用户真机验收。

[Release](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v37-solo) 已在 9944 上启用。[链上证据](../../verification/blockchain/releases.md#bc-0628)。这套地址由 SDK 在构建时绑定，调用方只选择网络。

| 对象 | ABI 37 单钱包 |
| --- | --- |
| 世界根 | `0xa746a2750d91918564f7e08c063fe6541dff3920fc4df5e94bd16a9706339d46` |
| 注册表 | `0xe9544911f07d2475fd2a8e705be1297a793721478b781bfff4a957c22c3416ae` |
| World | `0x3d156ff28543ab3f623979992e71f11d1854ea2be4dc34585c16c899f57c1652` |
| 验签器 | `0x7efdd7a476bf1689cb57619c3f8e7a69e5b2dd504ea422b88d3b7475c88483f3` |
| Pure | `0x4c41a6ca273e149f4f38db6b7334140bb88b3fa0c51ab9d5858c55d07394802f` |

## BC-0627

**独立测试绑定** · [EXP-0008](../../experiments/simulation/activity.md#exp-0008) 使用共享本机 9944 和公开 DEV 账户。ABI 37 世界根 `0x698cc4d0b38a61db7a204bf27cb895b0a116c4234b7aa41ed83a8e2f0d6fd4b7`，World 程序 `0xcdaa3af1636bfe65dc30fbfd484d84d88efa8cf38baf2c807d092bb720b5f66d`。仅由隔离 SDK 依据本地已核验日志加载。[部署记录](../../verification/blockchain/releases.md#bc-0627)。保留原 ABI 32 应用地址簿和独立 ABI 33。

## BC-0622

**独立测试绑定** · [ABI 33](frontier.md#bc-0622) 与原 ABI 32 共用本机 9944。世界根 `0x092ffa30a413237c188f01a4bcccefc262ab2424cbda2fbba2c04c0c34f71f90`，World 程序 `0x5251919a7ed680430756f07c0db7f1020d8fa0676cd8dda0257d4c44778710fb`。十一程序地址和代码、验签器、验证块及原绑定见[独立部署证据](../../verification/blockchain/releases.md#bc-0622)。仅供链仓脚本按独立日志读取，未加入 SDK 网络选择表。停用只需停止专用驱动，保留日志和原有单钱包转发。

## BC-0621

**历史绑定** · [地表 5](frontier.md#bc-0621)采用 ABI 32、地址簿修订 5 和 Vara SDK 5.0.0。新部署核验十一程序及 World 内绑定的独立验签器。SDK 在合约发布后生成请求头和查询目录，针对 Witness 核验轮次、来源时间、签名字节及结算先后关系，读取 Watershed。合约执行验签，链仓复算工具另行核验签名、轮次摘要与每格证据。三端只更新公开依赖。沿用单钱包创世、历史世界隔离和同版本回退。实施状态见[验证](../../verification/blockchain/releases.md#bc-0621)。

## BC-0616

**历史绑定** · [Vara 4.0.0](../../verification/blockchain/releases.md#bc-0616) 使用地址簿修订 4，唯一 DEV 选择 ABI 31 十一程序单钱包世界。沿用 [BC-0614](#bc-0614) 的签名与角色约束。应用只指定环境。旧版居民、产权、订单及授权留在原世界，禁止跨世界重播。回退需共同恢复相应锁文件和构建。见[限额迁移](capacity.md#bc-0616)与[三端读回](../../verification/integration/capacity.md#bc-0616)。

## BC-0614

2026-12-27 · [确认方案](../../notes/deployment.md#单钱包创世与各端同步启用) · [链仓验证](../../verification/blockchain/releases.md#bc-0614)。沿用 ABI 30 十一程序，复用原 9944，地址簿升级至修订 3。链仓命令行在签名前核对 DEV、首块、预期公开地址和受限文件权限。创建单人延迟 Pure Proxy，将公开创世输入与进度保存在本机独立日志，遇不明回执停止核对，禁止重建第二份。空委员会，G1 与技术岗位同一人，初始 20 / 64 / 8 / 8，无需为演练调参。核对十一笔部署签名、代码、正反绑定、岗位、代理与越权拒绝。只发布白名单内的公开清单和证据。链仓完成部署与 GitHub Release 后再更新 SDK 对单人代理的识别、发布输入及测试。按 [OPS-0020](../devops/README.md#ops-0020) 发布 3.0.1，回读通过再升级三端，在主仓编排下同块验证后同时开放。应用仅本地测试，旧发布留作历史核验。

**历史绑定 · BC-0614**　[3.0.1 已发布](../../verification/blockchain/releases.md#bc-0614)，当时本机 DEV 选择修订 3 的唯一部署。旧部署与旧角色留在历史账本。详见[联合验证](../../verification/integration/sdk.md#单钱包联合启用)。

**历史绑定 · BC-0613**　[ABI 30](../../verification/blockchain/releases.md#bc-0613) 使用同一条本地链上的十一程序，Vara SDK 3.0.0 地址簿修订 2。新世界使用新地址和独立账本。历史世界仍由对应版本的 SDK 解释。新 SDK 不能继承旧世界的订单、缓存和预览。节点身份验证继续按网络生效。

**历史首次迁移 · BC-0612 · 2026-12-27。** [本地只运行一套 DEV](../../requirements/technical/README.md#本地只运行一套-dev)，复用 ABI 29 七程序。`@myaiworld/vara@2.0.0` 已通过 Actions 演练、发布和回读。应用及主仓变更只在本地，未重置或部署合约。[实施记录](../../verification/blockchain/releases.md#bc-0612)

[链仓开发指南](README.md) · [使用行为](../../requirements/functional/client.md#选择网络与世界) · [技术约束](../../requirements/technical/README.md#部署地址簿与信任边界) · [职责与版本](../../architecture/protocols.md#网络与世界的部署绑定) · [联合验收](../../verification/integration/sdk.md#网络与世界地址簿验收)

## 要解决的问题

1.0.1 由 Web 和 Council 各自保存部署与摘要，同一世界可能使用不同版本。2.0.0 将受信记录移到链仓。固定地址变化且接口兼容时，应用升级 SDK 和锁文件，重建并复验。接口也变化时，按新的业务协议改调用及交互。

| 1.0.1 源码基线 | 旧行为 | 2.0.0 |
| --- | --- | --- |
| `vara/scripts/sdk-pins.mjs`、`vara/sdk/publicDeployment.ts` | 从已验证的部署记录生成清单和摘要，SDK 校验外部传入的清单 | 链仓继续生成并审查，SDK 从包内读取可信记录 |
| `web/vite.config.ts`、`vara/sdk/foundationWallet.ts` | 仅直连 DEV 构建把注册表地址、世界标识和首块写入 `__foundationWorld` | 玩家入口按选择项解析，应用不再注入地址 |
| `council/deployment.ts`、`council/vite.config.ts`、`vara/sdk/foundationCouncil.ts` | 选择两份清单之一，注入完整记录与演练标志，调用 `open(pin)` | 治理入口自己解析世界、端点和能力，应用消费诊断与预览 |
| `vara/sdk/config.ts`、`nodeReader.ts`、`world-node/src/api/network.ts` | 节点按环境读取网络状态并验证身份，未加载浏览器世界清单 | 保持网络级调用，只有请求世界能力时才需要世界绑定 |

## 选择模型

环境键为 `dev | test | main`。每个环境最多有一份生效的部署记录。`/game`、`/council` 和 `/node` 划分业务接口，不选择不同节点或世界。世界 ID 用于核验，调用方不传世界别名。

| 网络 | 目标 | 当前可用范围 |
| --- | --- | --- |
| `dev` | 唯一本地节点，HTTP 与 WS 均使用回环 9944 | ABI 30 十一程序。Web 直连游戏，Council 按章程和账户能力管理，节点沿用网络查询与身份验证 |
| `test` | 公共测试网 | 仅保留已支持的网络级能力。未核验游戏部署前，拒绝游戏和治理连接 |
| `main` | 主网 | 同样需要独立部署、核验与上线授权。不得回退到 DEV |

**现有环境。** 原 19946 节点已停止。旧十一程序清单仅用于历史核对或离线拒绝用例，不进入当前 SDK 的可选部署。[本地 Council](../council/README.md#治理入口迁移)与 Web 共用 `dev`，旧选择变量会报错。不能通过更换端口把已停止节点上的治理权限转移到当前节点。

**同链换版。** 需要治理时在原链部署相应合约，按协议要求核验完整的注册关系、章程和权限。若合约要求整组重新部署，则在同一节点发布新的一组程序。新旧程序依靠地址、代码 ID 和绑定区别，当前记录仅在通过发布流程后更新。重新部署不要求重置链，也不自动迁移角色、资产或历史。新旧记录可有相同创世和首块，必须再核对世界起源和注册表。重置后的链也可能复用相同创世哈希。

```text
Web /game 和 Council /council 选择 dev
  → SDK 读取同一份当前部署记录
  → 核对 9944 上的链、首块、世界与注册表
  → 在同一最终块核验角色程序、代码、ABI 与权限
  → 展示同一世界的公共事实，按实际能力开放各端操作
```

## 包内数据及来源

在 `blockchain/vara` 已有 SDK 与发布脚本中按下表划分职责。`scripts/sdk-pins.mjs` 核验原始来源，`scripts/sdk-package.mjs` 只为直连导出生成绑定，`sdk/selectedNetwork.ts` 复核入口与来源。

| 数据 | 来源及校验 | 更新方式 |
| --- | --- | --- |
| 网络配置 | 复用 `config.ts` 的环境、创世哈希、币种、精度校验与 RPC 策略，区分浏览器 WS 和 Node HTTP | 链仓审查网络配置。端点按网络限定，不能通过换 RPC 改变信任对象 |
| 部署地址簿 | 按环境唯一索引，只装入该环境当前受审记录。每条记录含修订、合约 Release 及清单摘要、首块、世界起源、根注册表、受支持入口及兼容范围 | 以已核验的 GitHub Release 和部署读回证据为输入，生成确定性公开记录，拒绝重名、缺字段和相互矛盾的记录 |
| 受信代码与 ABI | 角色对应代码 ID、服务头、协议与状态版本、允许的角色组合。保留 `root.code`、`codes`、`birth`、项目账户及治理章程、代理来源等现有校验所需公开证据 | 可按兼容版本复用。不得用运行时返回值自行扩充受信代码集合 |
| 实际部署状态 | 通过根注册表读取世界描述、角色地址、激活状态及绑定，再查程序存储、角色反向绑定和必要的治理证据 | 在同一已最终确认的区块核对。变动的费率、窗口、授权与余额按链上状态读取，不固化到地址簿 |

**从现有清单迁移。** 以 9944 对应的游戏清单及其完整摘要对照 [BC-0611](../../verification/blockchain/releases.md#bc-0611)。将 `network` 对应到网络创世哈希，`block` 对应首块，`root.origin` 对应世界 ID，`root.address` 对应注册表。`abi` 与 `deployment` 按原含义校验，不能拿来充当地址簿修订号。仅将入口核验所需的固定字段装入相应模块。应用不再获取或传递完整清单。

保留链仓原始证据与摘要。先独立比对发布记录、已验证的部署日志和程序上传记录，再生成包内公开子集。源文件摘要校验原始字节，派生产物单独记录生成依据和摘要。不能在同一次构建中直接信任未审输入及其新算出的哈希。签名前的链上验证与 npm 包完整性检查各自独立。

## 对外接口

沿用同一个 npm 包。新增只读子路径 `@myaiworld/vara/networks`，用于构建工具和应用枚举环境、部署可用性和支持的入口。只暴露选择所需的元数据，不能注册自定义世界、替换信任记录或发起连接。三个业务入口按需导入，不强制应用依赖目录查询。下列示例用于直连构建。

```ts
// Web 直连构建
import { createGameClient } from '@myaiworld/vara/game'
const game = await createGameClient({ environment: 'dev' })

// Council 本地构建。相同环境，固定历史块仅支持只读
import { createCouncilClient } from '@myaiworld/vara/council'
const council = await createCouncilClient({ environment: 'dev' })

// world-node 已有的网络级调用继续成立
import { varaConfig, VaraReader } from '@myaiworld/vara/node'
const reader = new VaraReader(varaConfig())
```

- 受信构建或服务启动配置只读 `VARA_NETWORK`，不新增世界选择变量。显式本地直连模式未指定环境时仅使用 `dev`。空值、未知键或不支持的环境必须报错。普通 Web、Pages 和普通 Council 不因该变量开启直连。
- SDK 返回受限客户端和可展示的已验证信息，包括网络、世界、注册表、区块、版本、RPC 来源、可用动作和不可用原因。允许治理诊断展示公开地址。应用不得把展示值回填为信任输入。目录返回的是可选择范围，最终操作资格由当前链上证据决定。
- Node 保留 `varaConfig`、`VaraReader`、`varaIdentity`。若新增世界级 `createNodeClient({ environment })`，仅提供受验只读能力。现有服务没有世界级需求时不为登录或健康检查强制连接世界，不改变身份作用域或迁移会话。2.0.0 与 3.0.0 都不导出世界级 Node 工厂。

### 按构建隔离世界数据

2.0.0 将可列举的元数据和各环境的信任记录分别编译。由 SDK 提供构建期选择逻辑，将已校验的入口与选择值静态解析到当前环境的部署模块。应用只传构建模式和键，不拼模块路径、不解析地址。普通站点不引入世界模块，直连产物只包含所选世界。不能将全量表直接导入浏览器后再按运行时字符串取值，这会把其他部署一同打包。检查最终 JS、异步分块、压缩副本和公开的源码映射，不仅检查首屏。

地址簿随 npm 公开分发，浏览器直连也必然能看到所选世界的公开入口。这里隔离的是维护职责与构建内容，不能靠隐藏地址控制权限。

## 解析与失败处理

1. 构建时校验选择值与目标入口是否受支持。显式直连构建无记录时失败。普通站点不解析 DEV 部署。运行时再次校验，拒绝 URL、任意配置对象、浏览器存储或调用方传入的地址替换受信记录。
2. 在钱包授权之前检查来源、端点、网络、创世哈希和首块。读取最终块哈希，在该块读取注册表与各角色证据。沿用 `foundation.ts` 的世界、角色位图、代码、ABI、程序状态与反向绑定验证，治理额外沿用 `verifyCouncil`。任一必需证据缺失、错位或来源不一致，关闭当前连接并拒绝该世界的操作。
3. 显式区分世界未配置、入口不支持、RPC 暂不可用、链或世界不匹配、协议不兼容、当前操作无权限。前两类提示检查配置，网络故障可重试，信任或兼容失败需核对部署和 SDK。不得跨世界重试或自动重发交易。
4. 打开和重连时重建已验证上下文。签名前复验关键绑定、账户、权限和报价，广播前再次确认请求仍属于当前上下文。切换或失效时取消订阅、丢弃迟到结果，清除失效预览和待签请求。按实际链、首块、世界、注册表与账户隔离缓存和待处理回执，不能仅以别名索引。已广播交易保留原世界和交易标识供查询。
5. 世界绑定未通过时不展示未经核验的链数据。已核验世界仅缺少某项能力时保留独立可验证的只读内容。七程序世界不开放治理登录、预览和提交。固定历史块不可写。

## 迁移与发布

本节记录 BC-0612 首次迁移。变更合约、治理范围及地址时按[BC-0613](capacity.md#六阶段顺序)执行，先核验部署和 Release，再发布 SDK，消费方回读后升级。

1. **核对上游。** 复用 [ABI 29 发布证据](../../verification/blockchain/releases.md#bc-0610)，复核唯一 DEV 的当前部署与两端所用游戏清单的摘要。只迁移配置归属，无需为此重部署。合约或部署发生变化时按[发布顺序](../../requirements/technical/README.md#合约与客户端发布顺序)取得相应证据后才更新 SDK。
2. **先改链仓。** 统一网络解析与公开记录生成，接通客户端工厂、声明和独立样例。先解除验证脚本对双节点的依赖。不得启动第二条链或把旧演练的写入改投 9944。检查 `scripts/sdk-package.mjs`、`scripts/sdk-smoke.mjs`、`scripts/foundation-clients.mjs`、`.github/release.mjs` 对导出、旧全局变量、归档白名单和部署 ID 的假设。新增 `/networks` 时同步调整导出、文件白名单和隔离安装测试。仅纳入已公开且获准分发的字段，继续排除旧部署源码、原始日志、密钥、签名账户和部署工具。验证各入口产物隔离。不得通过关闭泄漏检查让新包通过。
3. **兼容与版本。** 新客户端不再依赖外部 pin 或应用注入的裸地址。现有 `validateDeployment` 可用于证据检查，不能单凭其返回值授权连接。保留兼容入口时也需匹配受审记录，明确拒绝未知绑定。若移除 `open(pin)`、旧构建约定或改变已有调用语义，按破坏性变更升主版本并给出迁移表。旧客户端可保留原锁与受信旧部署，禁止跨 ABI 强行复用。
4. **发布后再改调用方。** 按 [OPS-0020](../devops/README.md#ops-0020) 先做只读演练。获授权后用受保护的 `vara-sdk-v<版本>` 标签触发 `publish.yml`，由 GitHub Actions 经 OIDC 发布同一个 npm 包。回读 npm 完整性、比对候选归档并隔离安装。再分别迁移 [Web](../web/integration.md#玩家入口迁移)、[Council](../council/README.md#治理入口迁移)、[节点](../world-node/README.md#节点-sdk-迁移边界)及[主仓](../devops/README.md#ops-0018)。正式回读前保留旧版消费端，不以本地归档替代正式 npm 包。
5. **回退。** 按消费端保留上一版锁文件、构建产物及对应受信部署证据。回退前重验目标是否仍兼容，不能用回退绕过已撤销的权限或代码限制。若不兼容，停止相关写操作，保留诊断并等待已核验的修复版本。不得改写已发标签或自动切到另一世界。

## 评审项

2026-12-26 已确定采用 2.0.0。移除调用方传入的部署记录、`open(pin)` 和旧全局变量。保留节点网络级 API，不增加世界工厂。只在构建及服务启动时选择环境，不做热更新或公网部署。

| 旧接入 | 2.0.0 迁移 |
| --- | --- |
| Vite 注入裸地址或根据角色选 RPC | 仅显式直连构建通过 `/networks` 的 `directCondition(environment)` 取得包导出条件，加入浏览器解析条件。预检用相同条件。普通构建默认无绑定 |
| `openWilderness(genesis, player)` | `createGameClient({ environment }, player)`。保留订阅、钱包和游戏业务类型，校验当前账户和已绑定部署 |
| `open(pin)` 与演练开关 | `createCouncilClient({ environment })`。从 SDK 读取预期目标和核验后的诊断信息。只读目标禁止登录、预览和提交 |
| 以多个节点或任意清单运行样例 | 独立安装同一归档，验证普通、直连、节点入口及类型。唯一 DEV 只读联验，历史错误绑定使用离线样本 |

以链仓 `vara/scripts` 中已审核的 Release 附件和独立 SHA-256 为输入，打包时只生成必要的部署字段。验证既有 `vara/sdk`、`vara/test`、发布工作流和声明文件。不新增项目目录。历史签名脚本不得重定向到共享链。
