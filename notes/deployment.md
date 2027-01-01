# 本机世界部署与切换

## 全地形出生与随机定位

2027-01-02 · [BC-0640](../development/blockchain/contract-domains.md#bc-0640) 规则、分区查询与完整接入已确认并单独授权。按顺序在现有 9944 上用公开 DEV 账户部署隔离回归实例测试出生、移动和探索，再用原本机创始人与转发账户部署独立九中心 solo-45。保留旧实例，居民资产不迁移。推送 blockchain/main 合约改动并发布 vara-contracts-v45-solo，随后适配 SDK，CI 和只读演练通过后推送 vara-sdk-v11.0.0，npm 正式回读后本机更新 Web、Council、world-node 和 4177、4178、3001。首轮仅本地接入三端。用户追加授权更新至最新 SDK 并提交推送后，核对 npm 最新版和三个锁文件，提交推送 Web、Council、world-node 与 docs，按 [OPS-0023](../development/devops/README.md#ops-0023) 更新主仓联合清单。保留旧世界、历史 game.json 和独立论文仓，不新建项目目录。

[讨论目录](README.md) · [玩家端接入](../development/web/integration.md#玩家入口迁移) · [已验证范围](../verification/integration/sdk.md#共享-sdk-分阶段验收)

## 地表 8 正式分发与联合版本

2027-01-02 · 已确认逐仓推送、发布、Pages、联合清单和独立 DEV 回归。按 [PKG-0014](../development/packages/README.md#pkg-0014) 和 [OPS-0020](../development/devops/README.md#ops-0020) 复核 Game Core 0.8.0 到 0.10.0 的接口、行为与安装。推送 packages/main，同一提交通过 CI 和只读演练后推送 game-core-v0.10.0，验证公共 npm 的归档和独立安装。跳过 0.9.0，保留已发布的 Protocol 0.3.0、Vara 10.0.0 和 Assets 1.3.1。

回读后仅 Web、world-node 升级 Game Core。Council 与官网复核现有依赖。回归地表 8、漫游、水流、探索、购买、采集、链上存量和节点，刷新 4177、4178、3001。签名仅在另行授权后使用原 9944 的独立公开测试实例，禁止改动正式世界或使用私人钱包。

核对各仓差异和验证范围后提交并推送到各自 main。包括 packages、三端、blockchain 的既有历史工具与清理及 ABI 44 采集改动、experiments 的 b35b112、docs 的既有待推提交及本轮文档。Web、Council 与 docs 的既有 CI 会部署 Pages。核验八仓可用提交后只更新并推送主仓 repositories.json。保留历史 game.json，不涉及论文或其他会话新改动，不重发已有包，不新建项目目录。

## ABI 44 SDK 发布与三端接入

2027-01-02 · 已确认授权，[接入范围](../development/blockchain/deployments.md#bc-0639)。授权时正式 DEV 合约已发布，npm 和应用为 9.0.0。按 [OPS-0020](../development/devops/README.md#ops-0020) 复核 [SDK 候选](../verification/integration/sdk.md#vara-1000-本机候选)。只将已有 SDK 提交 52d0ad8 快进推送到 blockchain/main，排除后续实验脚本、清理提交和工作区改动。相同提交 CI、只读演练通过后，推送 vara-sdk-v10.0.0 标签发布 @myaiworld/vara 10.0.0。等待 npm 回读和隔离验证。

回读通过后 Web、Council、world-node 在各自原目录精确锁版，适配地表 8、累计生成量和关联测试，核对游戏、议会、节点入口及世界隔离。分别测试、检查类型、构建并刷新本机 4177、4178、3001。两端直连已发布的 solo-44 九中心世界，节点共用现有 9944，SDK 不绑定 A0。新旧世界的居民、资产、委托和报价互不迁移。无需链上签名、重新部署、重置链、推送应用或新增项目目录。

## ABI 44 与 SDK 对齐

已按确认范围执行。[合约发布](../verification/blockchain/releases.md#abi-44-独立部署与合约发布) · [SDK 本机验包](../verification/integration/sdk.md#vara-1000-本机候选)。论文只提交既有内容。

2027-01-01 · [BC-0639 本机验证](../verification/integration/sdk.md#bc-0639)完成。已要求对齐 SDK 并本地提交。已确认独立部署、合约推送和 GitHub 发布，SDK 只做本地提交。见[后续实施](../development/blockchain/deployments.md#bc-0639)。

1. 仅提交本轮合约与配套工具。使用已有 9944、原九中心和 4/4/8 窗口，以公开 DEV 账户验证独立实例，原本机创始人及转发账户完成独立单钱包部署和取证。保留原世界，不迁移、不重置。仅将已核验的合约提交推送至 blockchain/main 并发布 vara-contracts-v44-solo。不能核验的部署不发布。
2. 链上与 GitHub 证据齐全后再适配 blockchain/vara SDK。修订 10 替换绑定、地表 8、Generated、Resources 和 Supply，去除旧池查询。公开查询不兼容，建议 @myaiworld/vara 10.0.0。覆盖游戏、治理、节点、网络、错误绑定、类型、独立安装和读链复核。SDK 仅本地提交，不推送、不发 npm、不切换应用。
3. 论文只提交现有图文、PDF 与复现包，保留原文和数据，等另行指令再修改。Game Core 和实验脚本不提交。

## ABI 43 SDK 发布与三端接入

2027-01-01 · 用户已确认并授权本次链仓提交、推送、标签发布和三端本机切换。承接 [BC-0638](../development/blockchain/deployments.md#bc-0638) 的独立 DEV 世界和[候选验证](../verification/blockchain/releases.md#bc-0638)。按 [OPS-0020](../development/devops/README.md#ops-0020) 发布 @myaiworld/vara 9.0.0。复核链仓 SDK、配套测试、校验脚本和说明，隔离旧合约清理和实验，限定本次提交和推送至 blockchain main。同一提交通过 CI 和 publish.yml 演练后推送新标签 vara-sdk-v9.0.0。等待 GitHub Actions 发布及 verify，核对 npm 精确版本、SHA-512、独立安装和 DEV 绑定。

回读通过后三端在现有目录精确锁版并更新锁文件。Web 使用 /game 显示报名、观察和宽限的实际区块，移除旧信标提示。Council 使用 /council 对齐七项规则窗口、轮次证据和查询。world-node 使用 /node 核验网络和身份，不选择世界。游戏的旧报价与缓存不得跨世界复用。各自测试、类型检查、构建并刷新本机 4177、4178、3001，验证两端直连同一个 ABI 43 世界，节点服务连接同一 DEV 网络。保留 8.0.0 历史重建路径，回退需恢复原锁和原绑定并分别重建。无资产或身份迁移，无链上签名、重新部署、节点重置、停用旧转发器、应用推送或新增项目目录。

## ABI 42 旧世界退出与清理

2026-12-30 · 已确认，按 [BC-0637](../development/blockchain/deployments.md#bc-0637) 执行。原[三端联验](../verification/integration/sdk.md#bc-0636)保留两份转发器。#109878 同一最终块读到 ABI 38、42 均未开轮，旧 World 仍有独立转发进程。清理目标为日常入口、后台转发和默认工具只使用正式 ABI 42。排除显式选用的离线历史核验和隔离实验。

1. 再次核对旧进程、日志目标、终局和轮次。仅对未开轮的 ABI 38 转发器发送正常终止信号。保留 ABI 42 转发器、三个应用、原单链、所有链上数据和私有日志。核对 9944 连接、当前程序地址及产物中无旧绑定。不要删除数据库、改签名或重置链。
2. 复用 blockchain/vara/scripts、test 和现有 README。正式转发入口取消 ABI 32 的 --check 旧签名分支，仅读取并校验正式单钱包绑定，核对世界和程序。部署、核验和分区脚本解除对旧世界清单的运行依赖，旧核验入口显式区分，误用拒绝。旧标签上的历史审计、独立实验、兼容性拒绝测试、地址拒绝清单和重建资料保留。对照发布归档、三端 npm 锁与实际构建，运行链仓测试、无签名核验及文档检查。
3. 不处理其他会话在做的 legacy 删除、实验脚本和复算工作。不改合约、已发布 SDK、钱包和应用业务逻辑。不新增目录、不提交推送、不发包。旧世界仍在同一链上，持有原客户端的用户可显式访问，不能宣称链上停用。

## ABI 42 SDK 发布与三端接入

2026-12-30 · 用户已授权本轮提交、推送、新标签、发布及应用层本机重建与三个服务刷新。发布上轮已验的 @myaiworld/vara 8.0.0 并修改应用层。承接 [BC-0636](../development/blockchain/deployments.md#bc-0636)。按 [OPS-0020](../development/devops/README.md#ops-0020) 只提交本轮 SDK、测试、打包脚本和相关说明。推送 blockchain main，同提交 CI 和演练通过后推送新标签 vara-sdk-v8.0.0，经 GitHub Actions 发布。核对 npm 版本、SHA-512、干净安装和实际绑定。其他工作区清理与 Game Core 0.9.0 候选独立，均不随本次发布。

回读后本机 Web、Council、world-node 精确锁定新 SDK。三个入口与世界绑定由 SDK 提供。Web 复核地形版本 7、九中心和共边探索、首售、库存、缓存隔离与直连预检。Council 核对原生坐标、分区及历史查询、权限和五语展示。world-node 检查网络、会话和健康接口。保留 Protocol 0.3.0、Game Core 0.8.0 和素材原锁，应用不执行地貌复算。复用 9944 和转发器，运行各仓检查以及公开构建隔离验证。本机重建和刷新原 4177、4178、3001 服务后联验，保留原线上站点和所有旧世界，不签玩家交易。三端源码和 docs 本机保留，不提交推送，不建项目目录。

## ABI 42 世界重建与 SDK

2026-12-30 · 已确认正式单钱包部署、合约 GitHub 发布和随后本地 SDK 适配，见 [BC-0636](../development/blockchain/deployments.md#bc-0636)。选择九中心方阵。依据 [BC-0634](../development/blockchain/frontier.md#bc-0634)、[BC-0635](../development/blockchain/contract-domains.md#bc-0635) 和 [发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)。只用现有 9944，不重置、不导入旧资产，保留 ABI 38 供原客户端使用。

1. 部署时指定有序 1–9 个中心，单点固定 (0,0)，默认单点。创世直接使用含初始格在内的四亿格累计额度，首轮只揭示每处九格。保留有符号坐标域，不设 256 格开图门槛。仅创世中心允许无邻格，后续逐层共边。无出生地时不改地形或出生资格，换独立实例。检查签名、原文、资源、分区、出生及第 1 轮准入。
2. 正式 DEV 沿用单创始人延迟 Pure 和空席治理，适配 scripts 的独立 solo-42 日志、分区资金、信标、核验及清单。签名与 GitHub 合约推送、标签和 Release 各需授权。另一种范围为公开 DEV 账户独立多账户测试世界，只用于验收，不能覆盖正式单钱包绑定。两者均核对十一程序、独立分区与验签器。
3. blockchain/vara 现有 sdk、scripts、test 按部署和代码锁对齐。/game 保留业务方法和编号映射，链上用有符号坐标对，按需同块拼接地貌、权益、位置、活动及历史。/council、/node、/networks 核对权限、方法头、网络和世界隔离，更新受影响类型，旧世界不得误签。对照 7.0.0 核验创角、通勤、探索竞争与退款、全地形优先购买、采集、资源和支付、消息、工坊、治理及查询，覆盖负坐标、跨片、分区故障、重复提交、历史回读。执行全套测试、构建、类型、审包和隔离安装，列明未实测范围。
4. 默认先发 GitHub 合约版本再改 SDK。若用户明确特批本机适配，可对已核验部署先做本机 SDK 与隔离测试，保持已发布绑定和消费端不动。两种范围均不含 npm 发布、应用升级或外部部署。

## ABI 38 正式 DEV 换版

2026-12-29 · 已确认部署及两包发布授权。[BC-0630](../development/blockchain/deployments.md#bc-0630)。沿用 [ABI 37 正式 DEV 换版](#abi-37-正式-dev-换版)单钱包、[发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)和[全地形首售](../development/blockchain/frontier.md#bc-0629)。仅现有目录，不重置链，不迁移旧世界居民、地块、资产和订单。保留原部署、实验与证据。新世界从 108 格创世开始。

1. blockchain/vara 现有 scripts、contracts、test 校验 ABI 38 十一程序和既有验签器。适配正式创建、启用、七字段创世页、下标 5 的初储、独立 solo-38 日志、证据、校核、信标转发与回放。验证 4 亿容量、64 亿木材及 32 亿矿石总池、108 格交付、创世无优先期及治理角色。仅在共享 9944 使用与 ABI 37 相同的本机创始人受保护钱包签署延迟 Pure 创建、合约部署及启用，专用 DEV 转发账户签署信标与必要的过期清退。只读验收，不替玩家创角或交易。
2. 仅按本版文件和片段提交、推送 blockchain 与 packages 的 main。合约独立提交、CI 和部署核实后创建 GitHub vara-contracts-v38-solo Release，附公开绑定、清单、Wasm 和脱敏证据。SDK 候选与合约提交隔离。合约发布后依次发布 Game Core 0.8.0（去除可售位）和 Vara SDK 7.0.0（地址簿修订 7，新世界及新回包）。沿用 Protocol 0.3.0。逐包测试、干净构建、审包、空项目安装与类型、GitHub Actions 演练后推送受保护标签 game-core-v0.8.0、vara-sdk-v7.0.0。等待 npm 回读并比对摘要和安装结果。失败不推进，不覆盖已发标签或版本。
3. npm 验证后本机 Web、Council、world-node 精确锁定正式版本，验证图例、操作、批读和同块查询。重建并重启应用和转发器，保持原节点运行，核对 9944、3001、4177、4178 及浏览器实读。旧构建与地址保留回退。本轮应用及 docs 仅本机更新，不推送应用、站点及无关工作，不动论文和实验仓。

## ABI 37 正式 DEV 换版

2026-12-29 · 已确认实施，跟踪见 [BC-0628](../development/blockchain/deployments.md#bc-0628)。沿用[单钱包治理](../development/blockchain/deployments.md#bc-0614)、[地表 6](../development/blockchain/frontier.md#bc-0626)、[单节点](../development/blockchain/vara/vara.md#本地单节点操作)和[发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)。仅在现有目录实施，正式入口从 ABI 32 换到新建单钱包世界，保留旧部署、独立实验世界和历史证据。不迁移居民、土地、订单或余额，不重建链，不改论文。

1. 链仓在现有 vara/scripts、contracts、test 中对齐正式部署、取证、转发与回放。复核十一程序、地表 6、网格 2、取样 4 和已部署的 ABI 37 验签器。保留旧版独立清单和日志。单钱包沿用 ABI 32 创始人公开地址 `kGmCsgqEPmJsa7SJ3Nt6L1RoygARCg4jojdJTNASjhhPKeABM`，仅用本地受保护密钥签署 DEV 延迟 Pure 创建、部署和启用。沿用专用 DEV 转发账户签署信标转交及必要的过期清退。核验首块、终局上传、治理角色、空委员会、108 格创世和总池，保留部署记录。验收只读，不替用户创角、下单或消耗新区。
2. 仅提交、推送本版所需的链仓与基础包变更至各自 main，发布 GitHub `vara-contracts-v37-solo`，附公开清单、Wasm、绑定及脱敏证据。合约发布前隔离既有本地 SDK 候选，避免提前混入。基础库按 Protocol 0.3.0、Game Core 0.7.0 的顺序换版，链仓在合约发布后将正式 SDK 绑定至修订 6，Vara 6.0.0。分别执行测试、空项目安装、GitHub Actions 演练、受保护标签发布及 npm 摘要与安装回读。禁止本机直接发包。
3. 正式包回读后，Web、Council、world-node 在本机按实际依赖精确锁版，更新网格、视口、批量读取、地表、活动与 DEV 验收接口。三端测试、构建和同链只读联验。保留既有应用工作，应用和文档本轮仅本地更新，不推送站点。若需官方仓外部发布另行授权。
4. 依次停止依赖服务、正常停止唯一 Gear，确认退出后按原程序、原参数和原数据目录重启，核验首块与继续出块。启动新版转发器、world-node、Web 与 Council。验收 9944、3001、4177、4178 的实际服务、同世界绑定与浏览器读取。若失败停在相应阶段，保留原链及旧构建或按旧锁还原服务，不强推、不覆盖已发版本。

## 单钱包创世与各端同步启用

2026-12-27 · 已确认实施，见 [BC-0614](../development/blockchain/deployments.md#bc-0614)。仅限本机 Vara DEV，沿用[单节点约束](../requirements/technical/README.md#本地只运行一套-dev)、[单钱包创世](../requirements/technical/world-registry.md#单钱包创世与职务变更)与[项目财务方案](../development/blockchain/vara/vara-project-control.md)。本项独立于下方 FE-0027，不启用运行时换址。

- **现状与目标。** ABI 29 无治理章程，ABI 30 现行章程记录 Alice。历史创始人不可通过换任改写。复用 9944 原链及已发布 ABI 30 十一程序，在同链用指定的 devil 钱包签名创建一套有章程的世界，作为唯一启用的部署。保留原合约代码、费率规则和批量限额能力。初始限额按[联验档位](../verification/integration/capacity.md)核实为 20 / 64 / 8 / 8。
- **签名与权限。** 历史创始人、首任 G1、技术审核及初始 1/1 财务均为同一名签名人。项目收款使用该签名人建立的独立无私钥 Pure Proxy，保留财务延迟。委员会为空，否决和应急组未启用，不以测试账户填席。空委员会无法推进 G2。开发水龙头只在需要时补足本机测试费。链仓命令行按[本地签名约定](../development/blockchain/vara/vara.md#3-可选的本地签名验证)核对文件权限、预期公钥和链身份，密钥不进入浏览器、节点服务、日志、仓库或发布包。后续玩家和治理操作由各端按原流程请求钱包签名。
- **启用顺序。** 链仓部署工具和验证用例先行，复核首块、世界 ID、程序摘要、登记、章程、岗位及代理。保留旧发布，按[发布顺序](../requirements/technical/README.md#合约与客户端发布顺序)另发部署证据，按[地址簿](../development/blockchain/deployments.md)更新 SDK，候选版本为 `@myaiworld/vara@3.0.1`。GitHub Actions 发布及 npm 回读后，Web、Council 和 world-node 分别锁版并重建，主仓核对编排。公开证据和包会包含创世公钥，不包含钱包文件。不得使用临时地址覆盖或应用直接引用链仓产物。
- **废弃与验收。** 清点后停用旧游戏和治理预览，旧世界从当前入口退出，保留历史数据、钱包及证据，不清链、不自动迁移角色、土地、订单或治理权限。新世界从创世初态开始。游戏与治理在同一最终块核对首块、世界、注册表和限额，验证出生及治理签名预览、拒签和旧绑定拒绝，检查 world-node 健康、网络与身份接口。两端通过后一起开放本机入口，否则不开放混用版本。官网如有本机导航入口一并核对。公网应用上线和公网链不在范围内。

## 游戏运行时切换部署

**待评审。** ABI 29 已采用构建时绑定。以下讨论仅涉及本机 DEV 能否用同一份客户端切换兼容地址，不改变现有发布顺序或签名权限。

[SDK 内置地址簿](../development/blockchain/deployments.md)已单独采纳并随 2.0.0 发布。该方案仅在构建时选择网络，按网络解析当前部署，固定绑定变更需要升级 SDK 与重建，未采纳下文的远程加载和运行时换版。

## FE-0027 游戏换版体验（待确认）

同一世界调价后按生效块更新展示，未签报价失效，原订单按成交时规则复查。新版客户端发现世界变更，明确展示新旧世界标识及角色、土地不自动迁移的提示；用户确认后才切换，不沿用旧报价或签名请求。未核验、已过期或不兼容时说明原因并提供重试，不诱导重复签名。[接入约束](#fe-0027-部署信任待确认)

## FE-0027 部署信任（待确认）

拟仅对本机 DEV 调整[游戏直连](../requirements/technical/client.md#游戏直连)中“按构建绑定”的地址部分。构建仍锁定开发网络、创世哈希、受信发布公钥及支持的接口和代码集合。SDK 从同源固定相对路径读取签名清单，核实签名、有效期、单调发布序号、首块、世界、注册表、代码及反向绑定。私钥不入仓、不入 Web。禁止从查询参数替换地址、下载可执行适配器或回退到未核验清单。签名前重新核验发布身份和最终块规则，变化则拒签。公网、Pages 和 Council 不改变信任模型。[跨模块协议](../architecture/protocols.md#fe-0027-游戏分发待确认)
