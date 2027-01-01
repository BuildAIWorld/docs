# 链与素材 SDK 联验

## BC-0640

追加授权后核对 npm 最新正式版 11.0.0，三端直接依赖、锁文件摘要、实际安装版本均一致。推送 main 后，[Web fb02f94](https://github.com/BuildAIWorld/web/actions/runs/53182003636) 与 [Council 126f857](https://github.com/BuildAIWorld/council/actions/runs/53182002861) 的构建和 Pages 部署通过，[world-node a3473fd](https://github.com/BuildAIWorld/world-node/actions/runs/53182004036) 的 CI 通过。公共页面未包含本机 DEV 绑定。见[联合清单核验](../devops/builds.md#ops-0023)。

2027-01-02 · [ABI 45 与 Vara 11.0.0 发布](../blockchain/releases.md#bc-0640)后本机锁版。Node 24.18.0。4177 与 4178 的入口、含绑定的脚本与本机产物逐字节一致，均仅命中 solo-45 的根与世界标识。普通构建无固定绑定。3001 健康与 Vara 网络查询通过，统一使用原 DEV 9944。未重置、未迁移角色或资产。

- [Web](../web/README.md#fe-0056) 在三个视口实测全世界换格、跨中心定位和水面预览。
- [Council](../council/README.md#co-0038) 核对同世界、查询和五语言浏览器。
- [world-node](../world-node/README.md#wn-0028) 使用网络入口，未加入游戏查询或随机服务。

链上真实出生、移动、探索只在隔离实例执行。正式世界只读，未在用户钱包签名，未做四亿格实际负载测试。待用户验收。

## 地表 8 联合版本

2027-01-02 · [分发范围](../../notes/deployment.md#地表-8-正式分发与联合版本)。[Game Core 0.10.0](../packages/README.md#pkg-0014) 通过正式回读后，Web 与 world-node 统一锁定该版、Protocol 0.3.0、[Vara 10.0.0](../blockchain/releases.md#vara-1000-正式发布) 和 [Assets 1.3.1](#ast-0027)。Assets 已独立于 Game Core。主仓 check:game 对照两端包名、版本与摘要，素材 35 项、节点 17 项、Web 169 项通过。保留历史 game.json。

- [Web 820c048](https://github.com/BuildAIWorld/web/actions/runs/53173708884) 与 [Council e09a983](https://github.com/BuildAIWorld/council/actions/runs/53172885863) 的 Pages 构建和部署通过。4177 和 4178 直连文件与本机对应构建一致，只命中 solo-44。普通构建不携带 DEV 绑定。4177 在 #147482 验证创世中心 9、已揭示 81、累计木材 320、矿石 455、容量 400000000。浏览器访客进入地图，连接现有 9944，无页面异常。详见[漫游与河道](../web/README.md#fe-0054)及[五语治理查询](../council/README.md#co-0037)。
- [world-node 56ed63b](https://github.com/BuildAIWorld/world-node/actions/runs/53173637228) 的 CI 与 [3001 服务](../world-node/README.md#wn-0027)通过。官网 2986f09 沿用 Assets 1.3.1，6 项、构建、五语八视口及河谷场景浏览器复验通过。官网与 Council 均未引入 Game Core。未重发素材或重新部署官网。
- [独立 DEV 实例 3](../blockchain/releases.md#abi-44-联合回归)做链上交易回归，另用正式包核验十轮观测。签名通过链仓驱动完成。未用浏览器钱包在正式世界交易，未测试主网或四亿实格。
- 并行工作区另有地图预览改动。构建与联合校验使用当前本地提交的独立副本，排除未提交的并行工作。本次 4177 由隔离副本提供，3001 的素材路径为临时进程配置。重启后如需复现，按主仓 preview:direct 重新构建，并为开发服务器另配独立的官方素材目录。

## AST-0027

### 解耦正式包四端接入

2027-01-02 · 按[追加授权](../../notes/assets.md#assets-131-发布与四端更新)推送 [Web 0a51e7d](https://github.com/BuildAIWorld/web/actions/runs/53166145962)、[Council d90ed4c](https://github.com/BuildAIWorld/council/actions/runs/53166147116)、[官网 2986f09](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/53166146548) 和 [world-node 1b8afdf](https://github.com/BuildAIWorld/world-node/actions/runs/53166149795)。前三端 Pages 部署成功，节点检查通过。本次文档推送只包含解耦和接入记录。

2027-01-02 · [正式归档回读](../assets/README.md#解耦正式发布)通过后，Web、Council、world-node 与官网按下列同一基线升级本机 README.md、package.json 和 package-lock.json。各仓 npm ci --ignore-scripts 后 209 份安装文件与已验正式包逐字节相同，npm run check 共 247 项测试通过。锁文件只改 Assets 及其引用，删除随包带入的 Game Core 0.3.1 与 Protocol 0.2.1。保留下表应用自用版本与 Vara 9.0.0，官网仅使用素材。浏览器构建有分块大小提示。本机验证阶段未推送或部署。未重启服务、签名或写链。回退可恢复 1.3.0 和原锁后重建。

[Web](../web/README.md#fe-0053) · [Council](../council/README.md#co-0036) · [world-node](../world-node/README.md#wn-0026) · [官网](../devops/builds.md#ops-0020)

### 解耦候选四端回归

2027-01-02 · [Assets 1.3.1 本机候选](../assets/README.md#ast-0027)。Node 24.18.0、npm 11.16.0。各应用用 git archive 导出下列提交至临时工作区，保留原源码，离线安装候选并禁用安装脚本，运行 npm run typecheck 和 npm run check。均通过，浏览器构建有分块大小提醒。

| 隔离副本 | 测试通过 | 安装树中的游戏基础库 |
| --- | --- | --- |
| Web 6c4a3b2 | 169 | Game Core 0.8.0、Protocol 0.3.0 |
| Council 5420a88 | 55 | Protocol 0.3.0 |
| world-node f8e9be0 | 17 | Game Core 0.8.0、Protocol 0.3.0 |
| 官网 f1e900b | 6 | 无 |

四端均已消除素材引入的 Game Core 0.3.1 与 Protocol 0.2.1 副本。Web 的岛屿绘制、蓝图回调和节点的房屋校验继续使用原调用。真实工作树保持 Assets 1.3.0，未发布、未部署、未签名。

## AST-0026

### 四端引入正式版

2027-01-01 · [授权范围](../../notes/web-ui.md#地图素材发布与四端引入)内完成 [Assets 1.3.0 发布和回读](../assets/README.md#地图素材正式发布)后，四端本机分别更新 package.json、package-lock.json、README.md。Node 24.18.0、npm 11.16.0。对照各仓操作前工作树，锁文件只改根依赖与素材包条目，各仓 npm ci --ignore-scripts、npm run check 通过，各 207 份安装文件与正式归档逐字节相同。

| 本地工作树基线 | 回归结果 |
| --- | --- |
| Web 804c87a | [166 项、普通、直连与 Pages 构建、地图与坡地](../web/README.md#fe-0051) |
| Council 55e79ad | [55 项、双构建及浏览器](../council/README.md#co-0034) |
| 官网 39166bb | [6 项、构建、五语和八个视口](../devops/builds.md#ops-0020) |
| world-node 3763931 | [17 项、类型与构建](../world-node/README.md#wn-0024) |

保留并行工作树、Vara 9.0.0 和原世界绑定。未推送应用或文档，未部署 Pages、服务或合约。部分前端构建有大分块提示。回退时恢复 1.2.0 和配套锁文件并重建，Web 自动隐藏样式切换并跳过旧坡地岩块。

### 四模式隔离联验

2027-01-01 · [Web 四模式地图](../web/README.md#fe-0051) × [Assets 候选](../assets/README.md#ast-0026)。Node 24.18.0。正式 Web 仍精确锁定 Assets 1.2.0 与 Vara 9.0.0，另在临时 Web 副本按原锁 npm ci，独立安装 1.3.0-rc.0 归档进行验证。归档完整性为 `sha512-lKTD3Abe1eLdQOK43SfGDvrBOZLRMX6tkPdJwC+KN7T79tpimHD7HvXo+uMY4N/vAPT+699gMdtNI0bl5FE2yw==`。初次联验发现旧 drawTile 的地类、积雪和树种三项回归。保留旧接口语义，四种画法只经新入口调用，原断言未更改。

两套环境分别通过 npm run check（类型、默认构建、166 项测试）、build:static、指定官网地址的 build:pages 和静态入口检查。构建提示部分分块较大。使用 5173 隔离预览访问现有 9944 上的 SDK 9 绑定，无需启动或重置链。访客实测 02 发源地与河口，块 143526 附近。未替换 4177 服务、未发布候选、未修改应用依赖。联验不等于视觉验收。

## BC-0639

### Vara 10.0.0 正式包三端接入

2027-01-02 · 按[已确认范围](../../notes/deployment.md#abi-44-sdk-发布与三端接入)，[发布与独立回读](../blockchain/releases.md#vara-1000-正式发布)通过后分别精确锁定 10.0.0，npm ci --ignore-scripts 与 npm run check 通过。Node 24.18.0，npm 11.16.0。三端实际安装文件与 npm 官方归档一致，其余依赖锁版未变。两个 Vite 构建有大分块提示。

- [Web](../web/README.md#fe-0054) 与 [Council](../council/README.md#co-0037) 从 4177 与 4178 回读的入口和绑定脚本与磁盘一致。原有绑定为 solo-43，重建后只命中 solo-44，地址簿修订 10，注册表 `0x8417549775f064e93ace4afbdeffa2ecb500dc138cf108e41332b1a224332e2b`。未命中实验 A0。九中心 81 格，上限 400,000,000，累计木材 320、矿石 455。
- [world-node](../world-node/README.md#wn-0027) 同用原 9944。3001 的网络与健康查询通过。普通浏览器构建和节点服务构建均未命中 DEV 游戏世界绑定。
- 仅本机切换，未推送三端，没有签名、重置、重部署或资产迁移。旧报价和缓存不跨世界。回退需恢复各端原依赖、调用与锁文件并重建，禁止只替换地址。

2027-01-01 · 本机离线验证。[World 与 Land](../blockchain/releases.md#bc-0639)和[Game Core](../packages/README.md#pkg-0014)通过 STDIFF_EXPORT=1 导出 autonomous_full_round，survey.mjs --native 解码后由隔离安装包执行 partition-audit.mjs。九中心 81 格与一轮 64 格合计 145 格，逐格原文一致，木材 550、矿石 816。[平行世界结果](../experiments/README.md#地表-8-对照)。本轮目录检查覆盖 189 个指南和 9 个继承目录。四仓 git diff --check、脚本语法与本地文档链接检查通过。未在节点部署，也未更改 SDK、应用或论文。正式世界与发布顺序不变。

### Vara 10.0.0 本机候选

2027-01-01 · [ABI 44 发布](../blockchain/releases.md#abi-44-独立部署与合约发布)和附件回读后，完成[地址簿修订 10](../../development/blockchain/deployments.md#bc-0639)。链仓本地提交 52d0ad8。未推送 SDK、未发布 npm、未改三端依赖。应用仍锁 9.0.0 与 ABI 43。下次升级 Web 须复核 travel.ts、visitSurface.ts、LandVisit.tsx 对地表 7 的判断。

- 工作树 npm test 198 项，隔离提交 197 项，均通过，差异来自未纳入的另一项历史脚本测试。两处 check:docs 通过。sdk-bindings.mjs 和 sdk-pins.mjs 对齐 Release、代码、创始人、程序与独立部署凭据。单测覆盖旧绑定拒绝、交付中、累计冲突、产量越界与资源列序。
- Node 24.18.0。本机运行 .github/release.mjs pack vara-sdk-v10.0.0，仅演练打包、清单、导出和空项目安装。严格 NodeNext ES2023 编译通过，普通及 DEV 条件均可运行，9.0.0 旧类型样例通过编译与普通入口运行。新增类型用例确认旧预算键不可用。增量构建曾产生 wallet.d.ts 联合类型顺序差异。两端 tsc -b --force 后，工作树和独立提交的 43 文件归档逐字节一致。SHA-512 为 `sha512-EXIoXQbcPGfXEXPGj7UIcyCDTyWSpo5aYN78yMx7mAIvcj6E8qunuhT/21aTpbLvIgMgLyyO/c6aNveLx2mneg==`。
- 空项目运行 node --conditions=myaiworld-vara-dev sdk-smoke.mjs。现有 9944，Gear 143520，块 `0x811171b51b374ba23b3cc035ac42a96db5621b81104ee70db866025ed21d5d46`。节点、游戏、治理、网络四个入口通过。九中心 81 格、4/4/8、地表 8、取样 6、规则与单钱包权限一致。地块初储合计、游戏累计生成量、治理端 World 与 Land 两端读数一致，分别为 320 和 455。五列资源定义与七列供应守恒通过。SDK 此次仅只读，签名玩法由独立测试实例验证。

## BC-0638

2027-01-01 · [Vara 9.0.0 正式回读](../blockchain/releases.md#vara-900-正式发布)通过后，按[授权范围](../../notes/deployment.md#abi-43-sdk-发布与三端接入)更新三个本机应用。Node 24.18.0、npm 11.16.0。各仓 package.json、package-lock.json 和实际安装精确为 9.0.0。锁文件仅根依赖和 Vara 条目改变。各 43 份文件和正式 SHA-512 对应的干净归档逐字节一致。Protocol 0.3.0、Game Core 0.8.0 和 Assets 1.2.0 原锁保留。

- [Web FE-0050](../web/README.md#fe-0050) 基线 804c87a，4177 本机静态直连。 [Council CO-0035](../council/README.md#co-0035) 基线 55e79ad，4178 直连。正式 SDK 烟测在 #137201 同块读到目录 0x605c5955…6a23、81 格、九中心、上限 400,000,000、生效规则版本 1。两个端口的首页及绑定脚本与磁盘一致。按九份历代清单扫描，两个直连构建只包含 solo-43，普通 Web、Web Pages、普通 Council 与节点构建未检出世界绑定。
- [world-node WN-0025](../world-node/README.md#wn-0025) 基线 3763931，3001 网络和身份服务与两端共用原 9944。节点服务没有世界选择权限。
- 单元、浏览器模拟与 DEV 只读验证分开。本轮无玩家签名、链上写入、部署或数据迁移，未修改旧转发进程，未推送应用或上线公网。回退需在各自基线恢复 8.0.0 与对应调用并重建，旧世界由原绑定读取，不复用报价、地块缓存或角色记录。

## AST-0025

2026-12-31 · [Assets 1.2.0 正式归档](../assets/README.md#自然环境精修与正式归档)回读后，将 Web 的工作树复制到仓外临时区。取样基线 7614042，包含并行开发的 Vara 8.0.0、地图和测试改动。仅在副本将依赖精确锁定为公共 npm 的 @myaiworld/assets 1.2.0，核验完整性，锁文件只有根和素材包两项变化。Node 24.18.0 下 npm ci --ignore-scripts、npm run check 通过，涵盖类型检查、生产构建和 158 项测试。

上述隔离检查只验证旧接口兼容。应用引入单独记录。

### 引用层升级

2026-12-31 · 用户确认更新引用层，按[业务 SDK 分发](../../requirements/technical/resource-packs.md#业务-sdk-分发)和[正式回读](../assets/README.md#自然环境精修与正式归档)完成四仓本地接入。Node 24.18.0、npm 11.16.0。各仓从注册表精确安装 @myaiworld/assets 1.2.0，更新各自 package.json、package-lock.json 与 README，执行 npm ci --ignore-scripts 和 npm run check。逐仓比对操作前工作树，锁文件仅根依赖和素材包条目变化。正式 SHA-512 与发布记录一致，四仓各 203 个文件全部逐字节核对通过。

| 应用与工作树基线 | 验证 |
| --- | --- |
| Web 7614042 | [160 项与漫游回归](../web/README.md#fe-0048)，4177 本机预览已刷新 |
| Council e19f229 | [54 项、治理构建与查询](../council/README.md#co-0034) |
| 官网 576462f | 6 项、类型与构建通过。test:browser 覆盖五语、八个视口、触屏、跳转、河谷、暂停与上下文丢失恢复 |
| world-node 835da1b | [17 项及服务检查](../world-node/README.md#wn-0024) |

包含各工作树既有并行改动，保留 Vara 8.0.0。未提交或推送应用、未部署公网、未修改链与签名数据。回退时恢复各应用原调用、1.1.1 及其锁，Web 与节点保持一致。

## BC-0637

2026-12-30 · [旧世界转发退出](../blockchain/releases.md#bc-0637)后复核三端。Web、Council、world-node 的依赖、锁和实际安装均为 Vara 8.0.0，完整性与[发布记录](../blockchain/releases.md#sdk-正式发布)一致。按历次公开部署的注册表和世界标识扫描，4177 与 4178 的入口和含绑定的脚本字节与磁盘相同，仅命中 solo-42。两端普通公开构建和 world-node 服务构建未命中世界绑定。两端正式包分别在 #110079、#110080 读到同一 ABI 42、修订 8、81 格与相同世界和注册表。3001 网络接口返回相同 Development 创世哈希，服务端只识别网络。

本机三仓 HEAD 和本地 origin/main 引用仍锁 Vara 7.0.0。此前按授权仅本机改应用，重新检出旧提交可能恢复旧绑定。未检查外部客户端或其他已打开页面。以下记录按当时状态保留。

## BC-0636

2026-12-30 · [SDK 发布与回读](../blockchain/releases.md#sdk-正式发布)通过后，Web、Council、world-node 从 npm 精确锁定 8.0.0。每份锁只更新根直接依赖和对应 Vara 条目。Web 与 world-node 保留 Game Core 0.8.0、Protocol 0.3.0、Assets 1.1.1。应用不做地貌复算。链与合约未重启或重置，当时两个世界的转发器保留，后续见 [BC-0637](#bc-0637)。仅本机重建、刷新应用。未提交或推送三端和文档，未部署站点、未签玩家或治理交易。

[Web](../web/README.md#fe-0045) 与 [Council](../council/README.md#co-0033) 用正式包的 /game 和 /council 在 #100430，`0xa373abe28be2d9e5295446a0386dd7f8980ba8a5a98eacb5bddd50d18e369e42`，按同一最终块核验位置、九个中心和 81 格。半径 86 时 81 格均无主、优先截止为零，库存与初储逐格相等，木材 472，矿石 415。按顺序九宫格可出生格数为 1、1、9、1、1、1、0、7、0，合计 21。第 7 和第 9 处当前不可出生，按[全世界判定](../../development/blockchain/frontier.md#bc-0634)不重抽。对已揭示集应用 SDK 共边边界和 Game Core 选格，得到 108 个第一步候选。每个中心向东两格均在集合内，纯对角和孤立远点均不在集合内。该集合不代表单个玩家可一次提交的数量。

[world-node](../world-node/README.md#wn-0023) 读取相同网络创世哈希，匿名会话为空。现有端点复用 12 秒内的链读取，首次 6.6 秒采样未见高度变化，按缓存周期复查，从 100427 增至 100434。保留旧世界及独立客户端记录。验证只覆盖本机回环 DEV，未测试线上站点与真实钱包交互。

## BC-0630

2026-12-29 · [正式部署与兼容性](../../development/blockchain/deployments.md#bc-0630) · [合约核验](../blockchain/releases.md#bc-0630) · [Game Core](../packages/README.md#pkg-0012)。创始人签署单钱包世界创建、部署与启用。管理员按授权创建两个受保护发布标签，GitHub 提示创建规则的管理员例外，未修改规则或覆盖旧标签。应用只在本机升级，不提交或推送站点。

- 用旧调用 `(plot: GenesisSnapshot['plots'][number]) => plot.sale` 分别编译。Vara 6.0.0 通过，7.0.0 报 TS2339。新版公开类型样例同时断言 `until` 有效、`sale` 不再存在。见[版本分级](../../requirements/technical/README.md#公共包语义化版本)。
- 干净打包并隔离安装后，在 72064 验证治理权限、规则、限额和两端同世界。72138 读取半径 128 的整个创世区，游戏和议事厅使用同一终局哈希，确认 108 个独立坐标均无主、截止为 0、库存等于初储，合计 1558 木材与 550 矿石。
- 共享节点未重置或重启。在 72160 的 `0x1fae29edff936f4db87810c1759a7ffce7a2c1fa782f87f15a0b665c8562e4a7` 校验四套世界各 11 个程序的初始化状态和代码 ID。ABI 32 单钱包 428 格、ABI 37 实验 388 格、ABI 37 单钱包 108 格、ABI 38 单钱包 108 格。各自的开放轮次截止均为 0。

- 两包依次在 GitHub Actions 发布并通过 verify。本机初次读取时公开 npm 尚未更新，稍后再次读取精确版本，校验 SHA-512 并对比归档内容、独立安装和公开类型。使用 npm 版本在 72202 重新核验新世界和单钱包权限。三端锁定 Vara 7.0.0，Web 和 world-node 同时锁定 Game Core 0.8.0。Protocol 仍为 0.3.0。与上一版本相比，本机锁文件只改变上述直接依赖和各自的归档地址与摘要。
- 72239 复查四套世界均无开放轮次，停止旧应用和转发器，继续使用同一 Gear。新的专用转发器加载 solo-38，并核对已启用的 World 与验签器。[Web](../web/README.md#fe-0044)、[Council](../council/README.md#co-0032)、[world-node](../world-node/README.md#wn-0022) 已重建并重启。浏览器重载 [游戏](http://127.0.0.1:4177/#/vara) 或 [议事厅](http://127.0.0.1:4178/#/project) 即可读取。未触发用户签名、首次购买或采集，未验证真实玩家订单及本轮次的信标提交。

## BC-0629

2026-12-29 · [规则与范围](../../development/blockchain/frontier.md#bc-0629) · [合约及 SDK](../blockchain/releases.md#bc-0629) · [Game Core 对照](../packages/README.md#pkg-0011) · [Web](../web/README.md#fe-0043) · [Council](../council/README.md#co-0031)。

1. 用 ABI 38 清单生成 SDK，`node scripts/sdk-package.mjs` 生成私有候选。空 ESM 工程安装归档后，严格 NodeNext、ES2023 类型检查及普通和 DEV 两种条件的 sdk-types.mts 通过。两种条件均拒绝连接，未注入 ABI 37 绑定。
2. 在临时工作副本运行 `npm ci --ignore-scripts` 和 `npm install --no-save` 安装候选，三端均使用 Vara 6.0.0-abi38.0。Web 与 world-node 同步使用本地 Game Core 归档，沿用 0.7.0 清单号，仅靠版本号无法区分公开包。确认三端 SDK 入口、两端 Game Core 输出与候选相符。三端 check 均通过，Web 150、Council 53、world-node 17 项，另验证 Web Pages、静态直连和 Council 专用构建。正式项目依赖和运行实例未切换。
3. 最终打包 SHA-256，Vara 为 `66bc24c3fdf4e93abd96990a822ff775230370960ebd18b0994287c48f481b73`，Game Core 为 `70bf7bc3417cd791a98bdd91a5d05fb12b3504c34d4d1f39b29576640be5d1f0`。仅用于本地比对。无新世界绑定、端到端链上交易、网络费用或 4 亿格实存测试。正式 DEV 仍使用 [ABI 37](#bc-0628)。

## BC-0628

2026-12-29 · [合约及 SDK](../blockchain/releases.md#bc-0628) · [公共基础包](../packages/README.md#pkg-0010) · [当前地址](../../development/blockchain/deployments.md#bc-0628)。本轮授权创始人签署单钱包 DEV 创建与启用、专用 DEV 转发、链仓与公共包提交、合约 Release 和指定三个 npm 标签。按授权以管理员身份创建受保护标签，GitHub 返回创建限制豁免提示。没有改动规则、移动标签或本地发布 npm。应用仅本机锁版、重建与启动，未推送应用或修改联合版本清单。

1. 先停旧预览、服务和转发器，确认三套世界均无开放轮次。正常停止唯一 Gear，确认进程和监听退出，再用原参数、原目录启动。创世与首块一致，重启前 70724 的区块哈希 `0xc289eb2ccbb55d4e68f47926e986f8e67858381523cd5121d302124428c7fc43` 重启后仍可查。70732 核对三套世界各 11 个程序的代码与初始化状态。ABI 32 旧世界 428 格、ABI 37 实验 388 格、ABI 37 单钱包 108 格。没有清链、转移角色、土地、余额或订单。
2. 新转发器 `relay.mjs --solo` 指向新 World。三个应用均从 npm 锁定 Vara 6.0.0，Web 和 world-node 同时锁定 Game Core 0.7.0 与 Protocol 0.3.0。核对已安装版本及锁文件完整性，素材 1.1.1 自带依赖仍按其原锁隔离。先前 SDK 和实验脚本不参与部署。公开包空项目复测在 70761 同块核对 Web 与 Council 注册表、108 格、治理权限和三方费率版本 1。
3. [Web](../web/README.md#fe-0042)、[Council](../council/README.md#co-0030)、[world-node](../world-node/README.md#wn-0021) 通过本机回归。入口为 [游戏](http://127.0.0.1:4177/#/vara)、[治理](http://127.0.0.1:4178/#/project) 和 [网络检测](http://127.0.0.1:3001/api/networks/vara)。均为本机回环，重载旧标签页后使用。未替用户签署创角、探索或治理操作。未在新世界实发信标或复测多人扩散。待用户钱包真机验收。

## BC-0627

2026-12-28 · [独立 ABI 37 部署](../blockchain/releases.md#bc-0627)后执行用户特许的本地隔离联验。使用 EXP-0007 归档的 Protocol 和 Game Core 候选，核对摘要，隔离安装并编译 SDK。新增非公开入口 diffusionDev，读取 check-37 日志后再次验证首块、ABI、代码、网格、目录与各程序角色。调用原 Foundation 交易构造和固定块查询。签名由 DEV 实验驱动执行。候选类型构建、方法头检查和链仓 187 项测试通过。普通地址簿、正式锁、应用及 npm 不变。[多人轨迹](../experiments/README.md#exp-0008)。

## BC-0626

2026-12-28 · [本地特许](../../development/blockchain/frontier.md#bc-0626) · [合约](../blockchain/releases.md#bc-0626) · [公共包](../packages/README.md#pkg-0009) · [Web](../web/README.md#fe-0041) · [Council](../council/README.md#co-0029) · [节点](../world-node/README.md#wn-0020)。

Node 24.18.0。基础包先构建 Protocol，再构建 Game Core。四个临时工作副本按原锁执行 npm ci --offline --ignore-scripts，在临时依赖树装入匹配的本地候选归档。链仓测试用原 Git 对象只读验证历史选择器。另在空目录只安装三个候选 tgz，执行 sdk-types.mts 的严格类型检查、普通和 DEV 条件运行。旧绑定被拒绝，两个入口在缺少新绑定时均返回 WORLD_UNCONFIGURED。候选包只作隔离验证，正式依赖、地址簿与版本不切换。Protocol 与 Game Core 沿用本地源码中的版本字段，应按归档摘要识别，禁止按包号推定与公共注册表同版同字节。

链仓 187 项通过。空目录安装后检查 /game、/council、/node 与 /networks 的实际 JS 输出和 Game Core 的 dist，未见 WorldSurface、Rounds.Evidence、WorldPlotNumbers、replayTerrain5 或 replayReveals 回退。历史清单、contracts/legacy 和回放工具仍保留。新目录、方法头、SCALE 回包、分块批量及单格缓存、活动原始页与截止、旧绑定拒绝、交易与治理权限在测试范围内。SDK 只核对活动结构、来源、次序及窗口，签名由链上验签器负责。Web 150 项、Council 53 项、world-node 17 项通过。Web 的 Pages 和本地静态构建、Council 构建通过，存在大包提示。未做真实客户端连接、链上实验或浏览器操作。源代码要求配套候选包，原应用锁无法代表本次联验。

隔离产物见[实验包](../../experiments/simulation/activity.md#exp-0007)中的 SHA256SUMS 和测试日志。早期失败包括旧坐标假设、遗漏视口全局数、Council 公开类型缺少地址工具、脱离 Git 的历史选择器测试。补齐夹具和类型后在隔离副本复跑通过。

## BC-0625

2026-12-28 · [本地特许](../../development/blockchain/frontier.md#本地联调边界) · [合约与 SDK](../blockchain/releases.md#bc-0625) · [Protocol](../packages/README.md#pkg-0008) · [Web](../web/README.md#fe-0040) · [Council](../council/README.md#co-0028) · [节点](../world-node/README.md#wn-0019)。

**隔离方法。** Node 24.18.0。各应用先用原锁执行 `npm run check`。另在系统临时区复制应用源码、测试及构建清单，各自执行 `npm ci --ignore-scripts --offline`。从 packages 打包 protocol，链仓构建后在 vara 执行 `node scripts/sdk-package.mjs` 并对其输出执行 `npm pack`。只在临时安装树中展开候选包，包含 Vara 的嵌套 Protocol 解析位置。保留原仓所有依赖声明、锁、ABI 32 地址簿与部署核验。候选归档沿用工作树版本字段，不能用作相同版本的公开制品或安装依据。实际发布前需按流程换版并精确锁定支持网格地址的 Protocol。

**结果。** 两种依赖下 Web 150 项、Council 53 项、world-node 17 项和类型构建均通过。隔离候选另通过严格 NodeNext SDK 类型检查、默认及 DEV 条件入口检查、Web Pages 隔离和直连静态构建、Council 治理构建。Vite 提示部分分块超过 500 kB。用 Web 的 atlasData.plotLookup 和 Council 的 land/plotLookup 分别接入候选 /game 和 /council，交叉取单轴 −524288、−1025、−1024、−129、−128、−65、−64、−1、0、63、64、127、128、1023、1024、524287，256 对双向一致。拒绝七位、九位、大写、前置空格、非法字母和外区前缀。世界绑定不匹配时拒绝解析完整地址。

**限制。** ABI 36 的签名和视口在离线样本上验证。未签名、部署、重置、切换绑定、提交或发布。未做新版真实交易、浏览器操作验收、吞吐、内存页、执行 Gas、物理分片与故障恢复测试。用户授权仅限本地。正式交付仍按[发布顺序](../../requirements/technical/README.md#合约与客户端发布顺序)。


## BC-0621

2026-12-28 · [合约与分发](../blockchain/releases.md#bc-0621) · [离线回放](../packages/README.md#pkg-0007) · [Web](../web/README.md#fe-0039) · [Council](../council/README.md#co-0027) · [world-node](../world-node/README.md#wn-0018)。

新单钱包世界同链启用，保留旧世界。发布合约后才更新 SDK。Actions 演练、受保护标签、公开注册表 verify、独立安装均通过后升级消费端。Web 与节点的四包版本和完整性逐项一致，Assets 1.1.1，Protocol 0.2.1，Game Core 0.6.0，Vara 5.0.0。议事厅 Vara 与两端相同。客户端只选网络。节点登录与链身份不依赖游戏世界。

- SDK 安装包同块读取 DEV，游戏与议事厅均为 388 格。正式 Game Core 复算终局 Gear 43604 `0x6684093e12399e6e552af76b79c8a6727c57e3a7ed4b4b2536a7c170a4f2d979`，两个世界合计 566 格与候选回放逐格一致。单钱包世界 7 个签名及轮次输入在 Gear 43573 再次核验，与 Gear 43377 相同。超时轮未生成。Gear 43746 通过公开 /game 再查全部 388 格和七轮证据，逐格核对原始角点、趋势、高程、起伏、地类、混合标识、水口、流向、林型、湿度、林矿指标、初始资源及轮次，逐轮核对封单时间、信标号、签名与种子，全部一致。
- 使用同一现有 9944，未重置。五钱包由链仓 DEV 负载脚本实际签名，测试世界另用八个测试钱包。浏览器使用访客模式和合成钱包回归，未使用个人扩展签名。两个站点仅更新本机直连构建，未发布 Pages 或主网。
- 回退须恢复原版本应用和锁文件并重建，旧部署保留原账本与居民。不得向旧世界回填新水位、订单和居民。运行信标转发见[单节点操作](../../development/blockchain/vara/vara.md#本地单节点操作)。

## BC-0620

2026-12-27 · [Vara 4.4.0](../blockchain/releases.md#bc-0620) 正式回读后，[CO-0025](../council/README.md#co-0025) 已本地精确锁版。公开 tgz、候选、演练、正式 verify、独立空缓存安装和 Council 锁文件的 SHA-512 一致。来源证明匹配发布标签与提交。独立安装运行 sdk-smoke.mjs，在原有 DEV 的 Gear 40637 核实三份记录、发言窗口、费用和历史差异，与候选一致。

保留 ABI 31、修订 4 和现有部署。未升级 Web 或 world-node，未推送 Council。回退需恢复 4.3.0 的应用与锁文件并重建。

## BC-0619

2026-12-27 · [Vara 4.3.0](../blockchain/releases.md#bc-0619) 发布回读通过。公开 tgz、GitHub 只读演练、正式 verify、全新缓存安装和 Council 锁文件的 SHA-512 一致。安装正式包后运行 sdk-smoke.mjs，9944 同块核实 Game、Council 与 VaraReader，Gear 39603，规则 v2。另用只提供 signPayload 的内存扩展，G1 账户成功预览建议高度 39735 的变更，普通地址被拒，未请求签名。

[CO-0024](../council/README.md#co-0024) 已本地锁版并重建两种产物。Web、world-node、ABI 31、地址簿修订 4 不变。回退需同时恢复 Council 的 4.2.0 锁文件和登录版调用方并重建，无合约迁移。

## BC-0618

2026-12-27 · [Vara SDK 4.2.0](../blockchain/releases.md#bc-0618) 发布回读成功。使用全新 npm 缓存从公共注册表隔离安装，归档 SHA-512 与只读演练、发布作业及 Council 锁文件一致。sdk-smoke.mjs 核对同一最终块，Gear 38801，父版本 1，规则公告期 12，最早 38813，建议 38933，未提交交易。

[CO-0023](../council/README.md#co-0023) 本地精确锁定 @myaiworld/vara 4.2.0，沿用 Assets 1.1.1、ABI 31 和单一 9944 节点。Web、world-node 继续使用原锁。回退须一起恢复 Council 表单代码和 4.1.0 锁文件。未推送 Council 或部署合约。

## BC-0617

2026-12-27 · [Vara 4.1.0 正式回读](../blockchain/releases.md#bc-0617)后，Council、Web 和 world-node 分别精确锁定 npm 版本和同一 SHA-512，执行 npm ci --ignore-scripts。本机 Node 24.18.0、npm 11.16.0，沿用 9944 单钱包 ABI 31。三端改动仅在本地，未重新部署合约或操作真实钱包。回退时应用代码与 4.0.0 原锁一起还原。

[议事厅](../council/README.md#co-0020) · [游戏](../web/README.md#fe-0038) · [节点](../world-node/README.md#wn-0017)

## 单钱包联合启用

2026-12-27 · [BC-0614](../../development/blockchain/deployments.md#bc-0614)。[发布与回读](../blockchain/releases.md#bc-0614)通过后，本机三端锁定 @myaiworld/vara 3.0.1 并分别执行 npm ci --ignore-scripts 和 npm run check。Node 24.18.0，npm 11.16.0。以下为本地工作树结果，待用户验收。

- 复用原 9944，停用两处旧预览，未重置。正式包独立安装执行 sdk-smoke.mjs，游戏和治理同块 25194 及 25231 核对首块、注册表、世界、规则、权限与限额。后一块哈希 `0x99a281ff86dc020bc6636462a070362db511db2242cfde7f87502a32e5c288f5`。世界 `0xe73d06ad27ef6c2c675f59fcd8da0faf737baf5b0465046089104e686957a4d4`，注册表 `0xeb3ffd8c55908ea0e340b4a1b22ada4d1f28cd06e188c7358498d3257937c4a4`。块 25255 复核 108 格、人口 0、12 个发源地和 G1，按节点的 12 位精度换算后，出生、购地、探索、通勤与交接五项价格相同。初始限额 20 / 64 / 8 / 8。两个直连产物均只含当前绑定，普通产物不含这三套世界绑定。两个入口均拒绝旧 ABI 29 和原 ABI 30 世界覆盖参数。
- 在仓外命令行用正式包模拟钱包接口。出生报价可支付，治理仅用本机指定钱包签署限时登录消息，G1 限额调整预览成功。两次交易均在请求签名处模拟拒绝，无广播、无新角色、无调参。单人财务延迟 30 块，委员会为空，未开放 G2。未操作浏览器扩展或测试真机交易。
- [Web](../web/README.md#fe-0034) 基线 55ba1e4，[Council](../council/README.md#co-0014) 基线 2bedad9，[world-node](../world-node/README.md#wn-0015) 基线 fe3cc25，[主仓](../devops/builds.md#ops-0022) 基线 3d13533。主仓 preview:direct 预检块 25216。Chrome 从 4178 的游戏链接打开 4177/#/vara，显示 12 个发源地，游客选中第一个进入地图。浏览器联验仅连接 9944。3001 返回相同创世哈希。官网未发现本机直连入口。
- 旧合约、钱包和角色保留在原处。未迁移或销毁旧资产。应用未推送或发布，尚未覆盖公网、扩展钱包确认或新世界的交易成交。

[返回跨模块联合验收](README.md) · ABI 29、升级与回退矩阵、三端素材候选及前期样本。

## 本地单节点复核

2026-12-26 · 按[本地只运行一套 DEV](../../requirements/technical/README.md#本地只运行一套-dev)完成运行环境调整。保留 ABI 29 的七程序部署。以下为迁移前 Vara SDK 1.0.1 的历史记录。新版实测见[地址簿验收](#网络与世界地址簿验收)。

- 分别比对节点的首块与原始清单，确认 9944 有 Web 连接。正常停止原 19946 进程，确认端口不再监听。通过 `pgrep -x gear` 和 `lsof` 核对只剩一个进程，9944 高度从 12183 继续增长到 12184。两份数据目录保留，未清库或迁移。
- Web 运行 `VARA_NETWORK=dev node test/verify-dev.mjs`，在块 12246 读到已核验的世界快照。Council 使用 `COUNCIL_PROFILE=game npm run build:council` 重建本地预览，`COUNCIL_PROFILE=game npm run test:dev` 通过。浏览器只连接 9944，覆盖固定快照、六个栏目、五语、断线与重连。4177 与 4178 均返回 HTTP 200。
- 未重置 DEV、部署合约或测试治理写入。world-node 的 DEV 配置仍指向 9944，本次未启动后端。以下双节点、十一程序演练记录仅用于追溯，不作为当前运行命令。

## 网络与世界地址簿验收

**BC-0612 正式包已发布，本地联验通过，待用户验收。** 依据[使用行为](../../requirements/functional/client.md#选择网络与世界)、[信任边界](../../requirements/technical/README.md#部署地址簿与信任边界)、[迁移顺序](../../development/blockchain/deployments.md#迁移与发布)。下文旧版验收不证明新版已经通过。每阶段单独记录结果，前置阶段未通过不能切换调用方。

### 2026-12-27 本地结果

1. **来源及发布。** 见[合约证据、地址簿修订 1、构建与正式归档](../blockchain/releases.md#bc-0612)。先回读精确版本并验证独立安装，再更新三端。本轮未在其他仓提交、推送或部署。Web、Council、world-node 的直接依赖和锁文件指向同一 npm `@myaiworld/vara@2.0.0`，SHA-512 一致。
2. **Web。** 主仓调用独立检出与本轮代码的 `npm ci` 和 `check` 通过 140 项，共享工作树含并行素材改动时通过 144 项。直连、普通、Pages 均构建通过，Pages 使用表中站点地址。直连预检块 13298。Chrome 连接唯一 DEV，块 13223 显示 108 格、规则 v1。断线时屏蔽出生操作，重连恢复。测试钱包对照原生可用余额，拦截居民预览并拒签，目标为受审居民程序。无签名和广播。
3. **Council。** 独立安装、类型、23 项测试、两种构建、`test:browser` 与 `test:dev` 通过。五语、六栏目、移动视口、错误世界和重复参数、断线恢复正常。4178 仅连接 9944。浏览器固定区块 `0xbfd48649f03fe38ac6f1cf4bbefba4532aeafc0e346075e48655dd656c9e3f30` 后返回最新状态，均禁止治理钱包。无治理登录、预览或写入。
4. **节点与主仓。** 节点独立安装后 `check` 17 项通过，网络、身份和会话未增加世界依赖。主仓 15 项及 `build:client` 通过。4177 已被另一素材预览占用，原命令按预期拒绝抢占。临时检出仅把 Web 的 HTTP 端口改到 SDK 已允许的 5173，`preview:direct` 在块 13254 通过预检，素材就绪且 HTTP 200。浏览器联合脚本同样使用 5173 与 4178。未修改项目的默认端口或切换 RPC。
5. **产物。** 扫描实际文件含 gzip 与所有分块。普通 Web、Pages、普通 Council 分别检查 154、60、7 个文件，均无当前首块、世界、注册表和居民地址。直连 Web、Council 分别检查 155、9 个文件，均有当前四项。所有产物无已停止世界的四项标识、旧全局注入或旧 RPC。构建测试拒绝空值、错键、未配置网络、裸世界覆盖和旧治理配置。
6. **版本并存及回退。** 临时目录从 Web 旧锁独立安装 1.0.1，对照原始清单。旧游戏和新 Council 在最终块 13300（`0x339aa76d826dc3eda7f76831016a1ee8e1d0de5a377f56209dc62c7799002235`）核对同一世界、注册表、108 格与规则 v1。给旧入口提供错误注册表时读取失败，新入口仍读取正确目标，旧版恢复已核验绑定后可读。未修改实际锁文件或切换服务。
7. **未覆盖。** 不重置、不重新部署。没有在真实链上更换受信根、调整规则、做双版本写入或治理授权。负例、回退读取和测试钱包拒签不代表上述路径已通过。公网世界未配置。应用尚未发布。

### 迁移前基线

2026-12-26 只读核对。Web、Council、world-node 的直接依赖均为 `@myaiworld/vara@1.0.1`。Web 和 Council 的 `game-dev-v29.json` 字节相同，SHA-256 为 `e478cd3d…a63ec63`。Council 已停用的 `council-dev-v29.json` 为 `e3d8bcc4…6f54001`。两套配置的网络创世哈希相同，首块、世界起源和注册表均不同。摘要缩写只供定位，验收时使用[完整摘要](../blockchain/releases.md#bc-0611)并对照[合约发布证据](../blockchain/releases.md#bc-0610)，不得从被测 SDK 自身生成预期值。

### 分阶段通过条件

| 阶段 | 测试与预期 | 需保存的证据 |
| --- | --- | --- |
| 1 上游 | 对照已审核的 ABI 29 部署、Release、9944 实际读回结果。相同输入重复生成公开记录，字节一致。修改一个受信字段，或提供重复键、未批准部署、缺少来源的清单，生成或校验必须失败 | 提交、标签、原始及派生摘要、记录修订、角色与兼容范围 |
| 2 SDK | 链仓运行 `npm test`，在空项目安装实际候选归档，检查各入口导出、声明、连接和下方失败场景。浏览器不引入 Node 或另一业务入口的专属实现，节点不加载钱包。只读目录不能修改配置或自动联网 | 测试记录、归档清单、依赖图、拒绝原因和钱包调用次数 |
| 3 发布 | 按 [OPS-0020](../../development/devops/README.md#ops-0020) 演练。获授权后经受保护标签和 GitHub Actions 发布。比对 npm 完整性与候选产物，在空目录安装精确版本并重跑样例 | 工作流、包版本、SHA-512、独立安装与执行结果 |
| 4 Web | 独立 `npm ci`、`npm run check`、`npm run build:static`、`VITE_WEBSITE_URL=https://buildaiworld.github.io/ npm run build:pages`。直连预检、网络订阅、玩家快照和交易预览均指向 `dev` 的唯一当前部署。普通站点与 Pages 保持原路径 | 各构建扫描、预检、断线恢复和玩家回归 |
| 5 Council | 独立 `npm ci`、`npm run check`、`npm run test:browser`。仅选 dev 执行 `npm run build:council`，启动预览后执行 `npm run test:dev`。禁止连接第二个 RPC。与 Web 对照同一最终块的公共读数，当前七程序不提供治理登录和写入。后续在同链具备完整治理条件时再验证权限与预览 | 实际 RPC、区块、注册表、只读与权限断言 |
| 6 节点与主仓 | 节点独立 `npm ci` 和 `npm run check`。只选网络即可验证状态与身份，登录、会话、存储不变。主仓执行 `npm test`、`npm run build:client`，在唯一 DEV 复验 `npm run preview:direct` 的目标和错误处理 | 独立检出与锁文件、网络与身份结果、主仓预检日志 |
| 7 升级与回退 | 一端先升级，另一端留在兼容旧版，核验同一世界。模拟兼容规则刷新及更换受信根。前者重新读取，后者旧版拒绝，新版锁包重建后才通过。回退只恢复仍兼容的已验证组合 | 新旧 SDK、世界与 ABI 矩阵，实际结果及未验证路径 |

### 必须拒绝或隔离的场景

- **配置选错。** 显式空值、未知键、指定退役部署和未配置世界的公网直连均须失败。停服时不得启动临时节点、重置或改连其他端口。URL 参数至多核对当前部署。节点网络级测试独立验证 HTTPS、错误创世和旧覆盖变量。
- **绑定错误。** 通过离线样本分别模拟重置后创世相同但首块不同，以及同一链上首块相同但部署不同。逐项替换世界起源、注册表、代码、角色、ABI、反向绑定或治理证据，混用不同最终块。核验失败不得弹出签名请求或广播。禁止为负例另起本地链。
- **上下文失效。** 断线、超时、切号、撤权、报价过期、固定历史块、旧响应迟到及签名后广播前发生变化时，旧请求不得继续。已广播但结果未知时保留原交易标识，不自动重发。
- **残留与产物。** 检查应用受版本管理的运行代码、构建与测试，删除三份清单、嵌入摘要、全局注入和端口到权限的判断，不复制到其他文件。扫描实际分块、压缩文件和公开源码映射。普通静态产物无 DEV 世界绑定或演练签名入口，直连产物无另一世界专属记录。历史证据、独立负例与链仓审查材料单独核对。

**证据记录。** 离线替身、共享 DEV 只读和获授权签名分开记录。标明实测的版本、账户角色、区块与未覆盖项。未获授权不签名、不部署、不发布，不把模拟结果记作链上通过。

## 节点 npm 切换

2026-12-26 · [WN-0013](../world-node/README.md#wn-0013) 已取代下文各轮保留旧节点包的限制。当前 Web 和节点四项直接依赖的版本、来源及摘要一致。历史联合清单不变。

## 素材 SDK 自动发布

[Web 部署](https://github.com/BuildAIWorld/web/actions/runs/51958604890)、[Council 部署](https://github.com/BuildAIWorld/council/actions/runs/51958616125)、[官网部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51958608385)均成功。公开站点 /web/、/council/、/ 的 HTML 和引用的首屏 JS、CSS 均可下载，浏览器交互回归在本机执行。

2026-12-26 · [OPS-0020](../devops/builds.md#ops-0020) · [npm 1.0.1](https://www.npmjs.com/package/@myaiworld/assets/v/1.0.1)。assets ef7a9a4，14 项测试通过，错误标签与版本被拒绝。189 文件中仅 package.json 和 README.md 与 1.0.0 不同。GitHub 构建、npm 回读、空缓存下载及三端锁文件 SHA-512 一致，值为 `sha512-+60mLoONLwoh1l20Mg2S9c2QEgqLLgAMUXS+GnKE7a7GZqrvIzZ5j6IcVIL7FEMEox06gyvOCWAXg4cNT+Lv1A==`。SLSA 记录的仓库、工作流、提交、标签和归档摘要均吻合。空项目安装并加载五个入口，三端逐文件核对一致。

本机 Node 24.18.0、npm 11.16.0。Web cc95941 通过 139 项测试、常规及静态和 Pages 构建，Chrome 1440 与 390 宽度各 563 项断言。Council 981cb53 通过 22 项测试、双构建、本地 DEV 治理查询与重连、双视口浏览器测试。官网 e8a9a3c 通过 6 项测试、构建、五语八视口和场景降级检查。未部署合约或执行钱包签名。

## 素材 SDK 正式发布

2026-12-26 · AST-0019、AST-0020。macOS、Node 24.18.0、npm 11.16.0。基于下方精修工作树，基础库升至 game-core 0.3.1、protocol 0.2.1。assets 的 npm run check 14/14、sdk:check、sdk:pack 和发布演练通过。与精修候选对比，文件清单相同，只有 package.json 的依赖变更。经授权使用 npm CLI 完成首次[公开发布](https://www.npmjs.com/package/@myaiworld/assets/v/1.0.0)，未用 GitHub Actions。未发布私有工作包、用户数据或组织投稿。

- 公共注册表 latest 1.0.0，189 文件，438349 字节。空缓存下载与审核归档逐字节相同。三端锁定同一 SHA-512 `sha512-Lrypdwd1C86SN+tjXANHfFklHkfA22Yj4FIUev+3mroVVkOlWt7cgL877TL9oQaug59GUswN2k/YG7I4IUvHFQ==`。空项目安装并加载 node、gateway、branding、council、models.js 成功。
- Web、Council、官网各自 npm ci --ignore-scripts。CI 移除素材仓检出和制包，主仓 scripts/asset-sdk.mjs 校验 npm 精确版本、来源与摘要字段。旧 game.json 联合版本及 world-node 不变。Vara 1.0.1 仍依赖 protocol 0.2.0。
- [Web](../web/client.md#fe-0028) · [Council](../council/contracts.md#co-0011) · [官网与主仓](../devops/builds.md#ops-0018)。本次仅本地回归，未推送 GitHub、部署网站或复测真实钱包交易。资产包后续 OIDC 绑定与标签保护另行安排。

## 系统素材精修

2026-12-26 · [需求](../../requirements/functional/community-assets.md#系统素材精修) · [采样与验收边界](../../requirements/technical/resource-packs.md#精修与采样)。本机工作树基于 assets 6d02ada、web 4c13cff、council 04eecf2、website c042b07。macOS、Apple M5、Node 24.18.0、npm 11.16.0、Chrome 159.0.8154.113、ANGLE Metal。只使用授权的本地候选，未发布、推送、部署或切换注册表。

1. [AST-0020](../assets/README.md#ast-0020) 复建 @myaiworld/assets 1.0.0，共 189 文件、438347 字节。SHA-512 为 `sha512-9NU9X/W6nH5+GX2UqOzgeeu6KSwapMgJd5tYyiLwKgd+mbNqEFuYmsgSc0/mK/k91mBNXYIuowGbYDua7BYS8w==`。保留[前一候选](#素材-sdk-三端联调)的 426055 字节归档和三个原始锁，回退时同时恢复匹配的调用方版本、原归档和锁。校验三端锁逐份只有该完整性值变化。
2. 三端分别以 npm ci --ignore-scripts 安装同一归档，运行主仓 scripts/asset-sdk.mjs 复核来源及摘要。运行各仓 npm run check 和浏览器回归。见 [FE-0029](../web/README.md#fe-0029)、[CO-0012](../council/README.md#co-0012)、[OPS-0019](../devops/README.md#ops-0019)。构建有大分块提示。无链端、公开协议、私人原件及组织投稿改动。

### 五视图复测

按[原负载输入](resources.md#五视图负载)重建本机测试。原点周围 225 格，漫游 3 × 3、预览 7 × 7、岛屿和探索各 225 格，二维详细格宽 18。漫游每格一批，其余三维各一批。四个 WebGL 场景和一个 Canvas 2D，关闭连续动画。每组 180 帧，每 12 帧切换覆盖，取 179 个间隔排序后的第 171 项为 P95，三轮取中位数。表中数字按旧版至精修版排列。比较同一驱动下的新旧包，不与早期记录的不同批次直接比较。

| 负载 | 三次 P95，毫秒 | 中位数，毫秒 | 常态三角形 | 替换共存峰值三角形 | JS 堆峰值，MiB |
| --- | --- | --- | --- | --- | --- |
| 混合 | 42.5 / 45.3 / 44.3 → 31.9 / 37.3 / 34.2 | 44.3 → 34.2 | 120346 → 111308 | 231088 → 231374 | 201.74 → 203.96 |
| 水域 | 18.6 / 18.7 / 18.7 → 17.7 / 17.7 / 17.8 | 18.7 → 17.7 | 18162 → 17802 | 52785 → 52065 | 84.47 → 81.02 |
| 窄屏水域 | 18.3 / 18.6 / 18.7 → 17.7 / 18.1 / 17.6 | 18.6 → 17.7 | 18162 → 17802 | 52785 → 52065 | 84.35 → 88.55 |

各组均在 10% 预算内。每帧共 12 次三维绘制，另做五轮覆盖和复原后，均恢复 12 网格、12 材质和原三角形数。额外独立复跑，释放四个引擎后强制回收，按上表顺序用 Runtime.getHeapUsage 读取旧版 5667184 / 5634904 / 5634848 字节，新版 5850180 / 5711028 / 5705464 字节。包含页面和脚本。另有[实际连续漫游](../web/README.md#fe-0029)和[逐帧水体测试](../assets/README.md#ast-0020)。混合切换仍可超过一帧。未验证真机、实际显存、长期泄漏、远程 CI 和线上托管。美术观感待用户验收。主仓目录检查、docs 链接检查、站点构建和涉及仓库的 git diff --check 通过。

## 素材 SDK 三端联调

2026-12-26 · 推送后补验。GitHub Actions 通过 [Assets](https://github.com/BuildAIWorld/assets/actions/runs/51926996905)、[Web](https://github.com/BuildAIWorld/web/actions/runs/51927062801)、[Council](https://github.com/BuildAIWorld/council/actions/runs/51927073727)、[官网](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51927083851)、[主仓](https://github.com/BuildAIWorld/my-ai-world/actions/runs/51927192378)、[Packages](https://github.com/BuildAIWorld/packages/actions/runs/51927014560) 和[区块链复验](../blockchain/releases.md#bc-0611)。以下为推送前的本机记录。未发布 Assets npm。

2026-12-26 · 本地通过，待用户验收。Node 24.18.0、npm 11.16.0、Chrome。本次授权覆盖本地包接入，不发版。[AST-0019](../assets/README.md#ast-0019) 的最终 179 文件候选取代此前归档。Web、Council 与官网锁定同一份 file:myaiworld-assets-1.0.0.tgz。通过主仓 scripts/asset-sdk.mjs 为三端分别准备归档，在应用外移走素材源码后逐仓 npm ci --ignore-scripts、npm run check，复验主仓 build:client、Web 静态和 Pages、Council 本地构建。篡改归档会被拒绝。未跟踪 tgz 不入库。

- [Web](../web/client.md#fe-0028)、[Council](../council/contracts.md#co-0011)、[主仓和官网](../devops/builds.md#ops-0018) 均完成。移动视口 390×844 本机 Chrome 访问 4177、4178，分别只连接 9944 和 19946。区块从 3384 到 3389 和 3388，无页面错误和 HTTP 失败。
- 其他回归包括 blockchain 141 项与 SDK 独立构建、packages 20 项与双包离线安装、experiments 5 项与构建、world-node 按原提交和原 0.2.0 归档在临时目录安装检查 17 项。九仓共 371 项自动化测试通过。构建有大分块提示。
- 推送前未验证用户真机、远端 CI、npm 发布和线上托管。远端 CI 结果见本节开头。临时 CI 需 assets 上游有配套 sdk:pack 和相同内容，锁不匹配将拒绝安装。发布核验后再统一替换三个应用的来源和本地制包步骤。历史验证记录保留。

## 共享 SDK 分阶段验收

2026-12-26 · [OPS-0020 发布](../devops/builds.md#ops-0020)后，[Web](../web/client.md#fe-0027) 与 [Council](../council/contracts.md#co-0010) 在 Node 24.18.0、npm 11.16.0 分别锁定 Vara 1.0.1。Web 与 Game Core 0.3.1 共用 Protocol 0.2.1。Vara 仍锁 Protocol 0.2.0，两端本地 Assets 仍锁 Game Core 0.3.0 与 Protocol 0.2.0。未强制覆盖传递依赖，未改变应用调用、部署清单、官网或节点。

2026-12-26 · 计划已确认，[合约离线验证及隔离部署发布](../blockchain/releases.md#bc-0610)通过，[SDK 发布及 npm 复验](../blockchain/releases.md#bc-0611)通过，两端与主仓本机验收通过，待用户真机确认。依据[功能](../../requirements/functional/client.md#客户端独立升级)、[技术约束](../../requirements/technical/README.md#三端共用链-sdk)、[交接要求](../../architecture/protocols.md#合约发布与客户端升级)与[链仓接口](../../development/blockchain/README.md#合约先行与共享-sdk)。逐阶段记录提交、环境、命令、输入、预期与实际、未覆盖项、证据链接和用户验收结论。失败时记录阻断点，复验通过前不推进。

| 顺序 | 复现与通过条件 | 证据归属 |
| --- | --- | --- |
| 1 合约离线 | 链仓运行 Rust 测试、独立合约基线检查和 npm test。十一程序重建复核。对候选元数据分别篡改代码 ID、方法头和回复路由均须失败。SDK、前端及节点源码无本阶段修改。 | [链仓](../blockchain/README.md) |
| 2 部署与 GitHub | 授权后在隔离 DEV 分别部署七程序游戏和十一程序治理世界。按下述样本读回实际值。链上代码、绑定、ABI、最终块和 GitHub 固定提交、标签、Release 摘要可相互核对。缺任一证据不进入 SDK。 | [链仓](../blockchain/README.md) |
| 3 SDK 与 npm | 链仓复验绑定和 npm test。用 npm pack 的实际包分别做三入口独立安装、类型检查和执行测试。检查包文件清单与浏览器构建依赖图。授权发布后从 npm 干净安装准确版本，核对完整性并重跑样例。无兄弟仓路径、私钥、本机地址或部署脚本。 | [链仓](../blockchain/README.md) |
| 4 Web | 仅在 npm 复验后改依赖。无链仓检出运行 npm ci、npm run check 和直连构建。复测非默认报价、跨区行程、探索与购地、出生与交接、发言和历史回执。换号、断线、异步旧响应或规则切换不得沿用旧报价。 | [Web](../web/README.md) |
| 5 Council | 独立执行 npm ci、npm run check、build:council、test:browser、test:dev。七程序不开放治理写入，旧十程序按声明兼容或明确拒绝，十一程序核验角色、名单与授权。固定块、撤权、错链、过期预览和未知动作均不得签名。旧链接仍能定位。 | [Council](../council/README.md) |
| 6 联合回归 | 两端分别做五语桌面与窄屏复测，普通静态站不加载 DEV 签名入口。按兼容矩阵分别验证仅换 Web、仅换 Council、两端均换和回退。主仓运行 npm test，复核节点旧归档未被替换。 | 本节汇总，保留各端实际版本与限制 |

**合约样本。** 在 Resident、World、Land 对照创世记录和同一合法治理排期。以满足通知期和结算约束的生效高度 H 为界，检查 H−1、H、H+1，保存实际高度。含零价、非默认通勤基价（10 的倍数）、销毁基点 0 和 10000、非默认正数窗口。查 0、未知编号、当前、待生效与历史版本。比对规则字段、实际订单结算与 Message 实际窗口，读取不改变状态。账本错位以隔离演练或可重放样本验证，标明来源，不能用模拟替代部署读回。

**SDK 样本。** 同一最终块出现规则分歧时，仅依赖该规则的操作被禁用。旧订单保留原版本，缺证据展示不可用。错误代码、绑定或 ABI 不得签名。业务接口兼容的两套 ABI 用同一调用样例验证。两份浏览器产物分别排除另一端专属实现和 Node 运行时。Node 24 无浏览器环境从 `/node` 读取网络状态，验证地址规范化、有效签名、被改消息和不可达 RPC，保持协议类型可赋值。未获支持的旧版必须安全拒绝，不以整体强制升级充当兼容测试。

**交付复验。** [Web](../web/client.md#fe-0027) 与 [Council](../council/contracts.md#co-0010) 分别锁定 npm 1.0.0。两端安装与构建均不引用链仓。Chrome 在同一七程序 ABI 29 游戏部署上分别加载保留的 ABI 28 浏览器适配器及 npm 1.0.0 构建产物，使用相同 openWilderness/open 和 snapshot 调用。

| 玩家 / 治理适配器 | 玩家结果 | 治理结果 |
| --- | --- | --- |
| 29 / 28 | 108 格 | COUNCIL_BINDING |
| 28 / 29 | DEV_CHAIN | 108 格，只读 |
| 29 / 29 | 108 格 | 108 格，只读 |
| 回退 28 / 28 | DEV_CHAIN | COUNCIL_BINDING |

旧版绑定不同首块，回退须同时恢复匹配的世界及客户端，未切换原持久库。此矩阵证明独立升级与拒绝不兼容绑定。首发未有第二个兼容 npm 版，不证明跨 ABI 双向可写。十程序没有匹配的历史新部署，本轮仅验证旧 ABI 拒绝与七、十一程序上线。

**重启。** [OPS-0017](../devops/builds.md#ops-0017) · 2026-12-26 本机两节点原地重启，七程序使用隔离库 abi29-19945，RPC 9944，Web 4177/#/vara。十一程序使用 abi29-19946，RPC 19946，Council 4178/#/project。重新校验两份公开配置、首块及程序绑定，npm 样例块 973 通过。Chrome 390×844 触屏模拟分别只连接指定 RPC，Web 979→985、Council 980→984，无页面异常或 HTTP 错误。Web 规则 1、人口 0。Council 规则 2、通勤 0.0002、实际窗口 7 和 150。网页 HTTP 200。设备顺序写入性能低于 Gear 建议值，本次未做性能达标承诺。仅本机回环。两条链的余额、居民和治理权限不互通。

**初始对照。** 旧版 Web 和 Council 均绑定旧世界，切到新链后 Chrome 分别提示离线和连接失败，未呈现可写表单。候选包两端在七程序同一最终块 `0xc6c0d21c497cb468b06fa9d2869294f64fe9ec3a11bc715846288113a48b743b` 对照，均为 108 格、人口 0、版本 1。两端错误首块与七程序治理预览均拒绝。

**节点范围。** 本轮只读基线检查已完成。主仓 `game.json` 对应 blockchain 提交 `d38025c50d7b9bd95224a93b784d97a9f55ed4e1` 在本机可读。对 world-node 现有 Vara 和 assets 0.2.0 两份 tgz 执行 SHA-256 核对，均与清单一致。用主仓 scripts/prepare.mjs 在仓外按旧提交重建两份包，摘要验证通过。节点工作树及锁文件未变。未运行后端测试，未验收后端迁移。运行时签名清单切换与公网部署另行评审。

## AST-0019

以下为三端切换前的单端试验，后续以[三端联调](#素材-sdk-三端联调)为准。

2026-12-26 · [素材候选](../assets/README.md#ast-0019)在临时目录复制当前 Web 的 src、test、构建配置、game-dev-v29.json、index.html 与 npm 清单及锁，排除 node_modules、归档和 .local。仅在副本 npm install --ignore-scripts 候选包，npm ls 确认 game-core 0.3.0 去重。npm run check 137/137、npm run build:static 通过。正式 Web、CI 和主仓预览仍走旧素材归档与目录，未宣称已完成注册表迁移。

另跑 blockchain npm test 141/141 与 vara 下 node scripts/sdk-package.mjs（game、council、node），packages npm test 20/20 与双包隔离检查，council npm run check 22/22，my-ai-world npm test 13/13。Web 和 Council 构建均有体积警告。未重新部署或签名，未改 world-node。

## 漫游姿态与地貌联验

2026-12-26 · [AST-0021](../assets/README.md#ast-0021) 与 [FE-0030](../web/README.md#fe-0030) 的本地候选，待用户验收。macOS，Node 24.18.0。从受审输入制包，隔离副本保留 Web 正式锁，在该副本用 npm install --no-save --ignore-scripts 安装同一份 @myaiworld/assets 1.1.0 归档。SHA-512 为 `sha512-bvU5iwoHic/4HpsMReZ3cs6r/UKKBsH2Bly9mmbux1WSBUAbGDOlN1a9Qy4lRKDMFUVE49giSfJjgiQ9feELuA==`。未发布。常规安装仍为 1.0.1，重建正式客户端可回退。

本机 4177 为候选直连构建，读回 ABI 29 原世界区块 12271。浏览器访问地块 11682 漫游与大陆地图，连接原 9944，地貌、山体和水面目录均为 verified-1。4179 单独运行样地，合成地形只在内存中，未写链。24 款居民渲染正面、背面、侧走、跑、跳、游及旧动作共 11 组，每组 336 个网格、63993 个三角形。修正初轮积雪改变草坡网格、无清单探索配色漂移、侧脸五官悬空和泳姿回臂过低。未覆盖真机、所有造型的全时序穿插、钱包签名和线上发布。

沿用 AST-0020 的五视图地貌样本，Chrome 无头模式、ANGLE Metal / Apple M5、减少动态。每组跑 3 轮，每轮 180 帧，取各轮帧间隔 P95 的中位数。1.0.1 到 1.1.0 的混合地貌从 40.8 降至 35.1 毫秒，桌面水面保持 17.6 毫秒，390 × 844 水面保持 17.7 毫秒。每轮另外往返切换天气 5 次，网格与材质均恢复到各 12 个，三角形数恢复至该轮初始值。样本不含角色，窄屏为桌面浏览器模拟，结果仅用于同机比较。

## 可爱居民与平稳步态联验

2026-12-26 · [AST-0022](../assets/README.md#ast-0022) 与 [FE-0031](../web/README.md#fe-0031)。延续[上一轮](#漫游姿态与地貌联验)未发布的 1.1.0 本机候选，以摘要区分。此次 SHA-512 为 `sha512-DJ7szD2AjIDlGetEY5EUYElUiys0oqhYR7DNkAvZ4I2HUGaeaXkbXNceRmZg5o7adbtNsJQUxiuia0xP5yWPVg==`。审包后用 npm install --no-save --ignore-scripts --offline 安装在 Web 隔离副本，逐字节核对归档的 193 个文件。保留正式素材锁 1.0.1。副本用 Vara SDK 1.0.1、ABI 29，原 9944 读回区块 13043。未覆盖并行进行的 Vara 2.0.0 迁移。4177 地块 11682 与大陆地图读到 verified-1 的地表、山地与水体，4179 样地使用内存地形。未写链或发布。

macOS、Chrome、ANGLE Metal / Apple M5。24 款居民各取每周期 360 次头部世界坐标，平地匀速走峰谷差由 9.87 至 10.92 厘米降至 1.14 至 1.27 厘米，跑由 12.70 至 14.05 厘米降至 3.18 至 3.52 厘米。24 款同屏每轮 180 帧，三轮 P95 中位数从 17.3 到 16.8 毫秒，336 网格、80719 个三角形，回收后网格和材质均为零。另按[五视图](../../requirements/technical/resource-packs.md#精修与采样)对比正式 1.0.1 到候选，混合、桌面水面与窄屏水面三组 P95 中位数由 39.3、17.5、17.6 变为 28.8、17.5、17.4 毫秒，每轮五次天气往返后均恢复初始数量。仅作本机比较。

1 号居民在样地固定每秒 30 帧连续渲染 384 帧，向右走、加速、跳水、游泳后停下。平地匀速走 1.36 米每秒、跑 3.4 米每秒，两段跟随镜头高度不变。另留正背面与动作图集，抽查头饰、长发、不同肤色和坡面。390 × 844 为桌面模拟，未覆盖真机与所有服饰在全部动作帧的相交情况。待用户验收。

## 轻快步态与连贯衣装联验

2026-12-27 · [AST-0023](../assets/README.md#ast-0023) 与 [FE-0032](../web/README.md#fe-0032)。沿用[上一轮](#可爱居民与平稳步态联验)未发布的素材候选 1.1.0，本次摘要为 `sha512-D/7wFWmT+V6g3n/Z9Wtiuu0Qx33Cssx5zpSCUumEx+sKP4vdaViWGRg+fvMM/BbyGOAOVyPhIr5Ql3H1ikzf5w==`。审包后在 Web 隔离副本用 npm install --no-save --ignore-scripts --offline 安装，核对归档内 195 个文件与安装字节一致。正式素材锁仍为 1.0.1。沿用当前 Web 的 Vara SDK 2.0.0，verify-dev 从原 9944 读回区块 13457。4177 游客打开地块 11682 和大陆地图，均读到 seasonal-1 树木和 verified-1 地表、山地、水面。4179 运行同一候选的本地样地。未见页面或控制台错误。未登录钱包、写链或发布。

macOS、Chrome、ANGLE Metal / Apple M5。1 号角色固定每秒 30 帧录制 354 帧，从站立向右走、加速、跳水、游泳再停下。轨迹第 70 至 130 帧走速 2 米每秒，第 143 至 149 帧跑速 4.2 米每秒，两段镜头高度恒定。每两步走 1.52 米、跑 2.28 米，每秒约 2.63 步、3.68 步。第 235 至 283 帧游速 2 米每秒。24 款各取 360 个相位，平地匀速头部峰谷差走 1.14 至 1.27 厘米、跑 3.18 至 3.52 厘米。

三轮各 180 帧，取帧间隔 P95 的中位数。24 款同屏从上轮候选同机复测的 17.3 到 17.5 毫秒，仍为 336 个网格，三角形从 80719 降到 77645，释放后网格与材质均归零。另按[五视图](../../requirements/technical/resource-packs.md#精修与采样)复测正式 1.0.1 与候选，混合地貌、桌面水面和窄屏水面从 30.2、17.6、17.4 变为 27.4、17.6、17.6 毫秒，每轮切换天气往返五次均恢复原数量。仅作同机比较，390 × 844 为桌面模拟，未覆盖真机或所有服装在全部动作帧的相交情况。待用户验收。

## 素材正式版与四仓升级

2026-12-27 · [发布约束](../../requirements/technical/resource-packs.md#业务-sdk-分发)与 [OPS-0020](../../development/devops/README.md#ops-0020)。沿用[动作联验](#轻快步态与连贯衣装联验)的 195 个文件。素材仓 [4c7f0a0](https://github.com/BuildAIWorld/assets/commit/4c7f0a0772e8914cbf8076e97cf77922d4009565) 在 Node 24.18.0、npm 11.16.0 通过 17 项测试、审包、独立安装、类型和浏览器构建。[CI](https://github.com/BuildAIWorld/assets/actions/runs/51978398000) 和[演练](https://github.com/BuildAIWorld/assets/actions/runs/51978401682)通过后，管理员创建 [assets-sdk-v1.1.0](https://github.com/BuildAIWorld/assets/tree/assets-sdk-v1.1.0)。[正式发布与回读](https://github.com/BuildAIWorld/assets/actions/runs/51978574354)和[标签检查](https://github.com/BuildAIWorld/assets/actions/runs/51978574297)通过。[npm 1.1.0](https://www.npmjs.com/package/@myaiworld/assets/v/1.1.0) 有[来源证明](https://search.sigstore.dev/?logIndex=4594356884)。演练、本地重建、注册表和四份锁的完整性均为 `sha512-D/7wFWmT+V6g3n/Z9Wtiuu0Qx33Cssx5zpSCUumEx+sKP4vdaViWGRg+fvMM/BbyGOAOVyPhIr5Ql3H1ikzf5w==`。空缓存重新下载的归档与本地审包字节一致。

各仓基于自己的远端 main 独立锁版并运行 npm ci --ignore-scripts 与 npm run check。首次安装临时磁盘空间不足，释放旧测试副本中的依赖后 Web 重新干净安装、构建与测试通过。npm 归档传播期间出现过 404，官网重跑原工作流第二次成功，未重发包。按提交核对三个 github-pages 部署，各入口用 Chrome 访问返回 200，未观察到页面异常或 HTTP 失败。

| 应用与远端提交 | 验证 | 交付 |
| --- | --- | --- |
| Web [21464c7](https://github.com/BuildAIWorld/web/commit/21464c78df76d30004ec2970bbf6e1d326fc3646) | 145 项全部通过。Pages、直连构建、DEV 快照与正式包样地通过 | [部署](https://github.com/BuildAIWorld/web/actions/runs/51979372576) · [公开地图](https://buildaiworld.github.io/web/) |
| Council [14ccbbe](https://github.com/BuildAIWorld/council/commit/14ccbbe56c1d32cba9fc911e7598e7f00b6b7fae) | 22 项、双构建、Chrome 五语十种视口与 WebGL 回退通过 | [部署](https://github.com/BuildAIWorld/council/actions/runs/51979370931) · [议事厅](https://buildaiworld.github.io/council/) |
| 官网 [efadf6a](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/efadf6aa482353f4b25b3a721babca01332f80ca) | 6 项、Chrome 河谷、五语八种视口和触控通过 | [部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51979372098/attempts/2) · [官网](https://buildaiworld.github.io/) |
| world-node [a84659d](https://github.com/BuildAIWorld/world-node/commit/a84659d65bc0369c45f61170db38dc9b87eb0b76) | 17 项通过，覆盖网络、会话、资源与存储 | [CI](https://github.com/BuildAIWorld/world-node/actions/runs/51979372672)，未部署服务 |

公共 Web 保持静态地图范围。地块动作在本地直连构建和样地复验。各仓仅更新素材依赖，沿用 Web 远端已有的 Vara 2.0.0，Council 和节点远端保留原 Vara 1.0.1。合并到本地后的 Vara 2.0.0 组合另跑测试，Council 23 项、节点 17 项均通过。未推送两仓的本地 Vara 迁移。未登录钱包、签名、改链或迁移存储。回退恢复各应用升级前的版本和锁，重新构建并按授权部署。保留已发布的包和标签。

## AST-0024

2026-12-27 · [系统素材七轮结果](../assets/README.md#ast-0024) · [验证目标](../../requirements/technical/resource-packs.md#ast-0024) · [交付方案](../../development/assets/README.md#ast-0024)。完成本地隔离联验，随后按授权发布并在四仓引入。下文先记录候选基线和同机对照，再记录正式包。

### 最终归档与四仓

正式 1.1.0 为 450,247 字节。1.1.1 候选为 455,923 字节，增加 5,676 字节，完整性为 `sha512-wbXgNvQPxP2m4Zlu81woz/X7P8cMrGdTAZ6HIAM0Lm5nsdaKppiF8tWIChpXYguyNr/eQ5wBaXbJTa3RHZRllg==`。素材仓 4c7f0a0 加本次工作树，公开版本只由 sdk-package.mjs 指定。sdk-inputs.json 全部 119 项按 SHA-256 复算，30 个改动均为团队维护的官方 TypeScript 与 TSX 绘制源码。未引入第三方素材、远程贴图、玩家原件或投稿。归档文件集合与导出表不变，195 个文件中 34 个字节内容有变，含包版本、编译输出及内部材质函数和着色器声明。入口类型、动态协议、目录授权和样本数据沿用原版。详见仓外 `checks/inputs.tsv`、`checks/files.tsv`、`checks/sdk.log` 和 `checks/audit.log`。

四个隔离副本均用 npm 从同一归档离线安装并校验 integrity，回读 195 个文件逐字节一致。锁内仅素材包版本变化。下列提交标识源仓基线，副本包含取样时的本地修改，尤其是 Council 的既有工作树。未在应用仓写候选依赖。

| 宿主 | 基线 | 同包核验 |
| --- | --- | --- |
| Web | 3d1ff53 | npm run check 146 项，含 parcel、trees、landscape、water、character、resources 专项 57 项。离线漫游实测两个视口的切换、操作、冰量与换人。五视图和独立导航地球另用实际渲染入口检查。 |
| 官网 | 441b44e | npm run check 6 项，npm run test:browser 通过开场、河谷、暂停、恢复、重挂、上下文丢失、加载失败、静态回退、链接与五语言八视口。 |
| Council | 4629889 | npm run check 47 项，npm run test:browser 通过双尺寸导航、刷新、暂停、场景跳过与错误回退、海报、五语言十视口、模拟钱包和记录操作。 |
| world-node | cad6db2 | npm run check 17 项。核对现有目录、内容请求和撤销，未连接生产服务。 |

### 同机实测

Node 24.18.0、Chrome 159.0.8154.113、Apple M5、ANGLE Metal，Babylon.js 9.40.0。沿用[五视图负载](resources.md#五视图负载)。每种场景预热后 3 轮，每轮 180 帧，比较三轮帧间隔 P95 中位数。五视图用减少动态模式，桌面 1280 × 800、窄屏 390 × 844 各自使用 310 或 190 像素方画布。24 人 912 × 760，跨格和水岸 1280 × 720 开启动态。以下成对数据均为正式版 → 候选。每列取值独立，最慢帧和 JS 堆峰值为三轮最大值。

| 场景 | P95 毫秒 | 变化 | 最慢帧毫秒 | JS 堆峰值 MiB | 每帧绘制调用 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 五视图混合 | 46.3 → 44.4 | −4.10% | 62.5 → 69.6 | 208.5 → 184.1 | 12 → 12 |
| 五视图全水 | 18.5 → 18.6 | +0.54% | 36.6 → 40.1 | 82.5 → 94.2 | 12 → 12 |
| 全水窄屏模拟 | 18.6 → 17.7 | −4.84% | 36.1 → 36.6 | 79.2 → 94.2 | 12 → 12 |
| 24 人 | 18.0 → 17.8 | −1.11% | 18.6 → 18.7 | 55.3 → 55.3 | 336 → 336 |
| 连续跨格 | 18.2 → 17.0 | −6.59% | 18.8 → 18.7 | 145.1 → 141.6 | 26–35 → 26–36 |
| 动态水岸 | 18.1 → 17.9 | −1.10% | 18.7 → 40.0 | 173.0 → 131.4 | 28 → 28 |

- 五视图为 4 个三维场景加二维地图，WebGL 调用按帧折算。两版稳态均为 12 个网格、12 个材质。混合常驻 111,755 → 116,187 面，天气替换时新旧共存峰值 236,452 → 245,958 面。全水两组常驻均为 17,802 面，切换峰值 52,065 → 52,416 面。5 次天气往返复原，独立卸载复测三组网格、材质与三角形均归零。
- 24 人均为 336 个网格和 336 个材质，面数 77,645 → 78,983。逐个释放后网格和材质为零。跨格窗口从 63 个网格及同量材质变为 39 个，正式版起止 64,294 至 57,240 面，候选 57,682 至 49,925 面。动态水岸均为 52 个网格与 52 个材质，面数 69,090 → 58,776。两组切换天气五次后恢复原计数，退出漫游后本场景网格、材质和引擎实例归零。
- 六组均满足 P95 增幅不超过 10%。动态水岸有 40.0 毫秒单帧，混合组最慢帧和全水组 JS 堆峰值上升，不能据此宣称所有帧变快。JS 堆不包含 GPU 显存，尚未测手机真机、低端 GPU 或长时压力。站点动画按阶段抽样，只有固定漫游镜头使用同一模拟时钟。原始数据见两版各自的 `views.jsonl`、`actors.jsonl` 和 `roam.jsonl`。

### 素材 1.1.1 正式发布与应用引入

2026-12-27 · 用户授权提交、发布素材并在应用引入。依据 [OPS-0020](../../development/devops/README.md#ops-0020)，从 [72fdb02](https://github.com/BuildAIWorld/assets/commit/72fdb02c8f26488d3576558e8205139201a955ee) 依次通过 [main 检查](https://github.com/BuildAIWorld/assets/actions/runs/52110995353)、[只读演练](https://github.com/BuildAIWorld/assets/actions/runs/52111011377)、[标签检查](https://github.com/BuildAIWorld/assets/actions/runs/52111231222)和 [npm 发布与独立安装](https://github.com/BuildAIWorld/assets/actions/runs/52111231227)。管理员在同一提交创建受保护标签 `assets-sdk-v1.1.1`。GitHub Actions 使用 Trusted Publishing 发布 [@myaiworld/assets 1.1.1](https://www.npmjs.com/package/@myaiworld/assets/v/1.1.1)。

npm 首次回读时本地下载返回 404，待服务同步后复验通过，未重复发布。公共注册表 latest 与精确版本均为 1.1.1，包含 SLSA 来源声明。本地验收包、演练归档、标签归档、公共 npm 下载均为 455,923 字节，SHA-512 与上文一致，四份归档逐字节相同。空项目复验安装、导出、类型、浏览器打包与资源检查通过后才升级四仓。

Node 24.18.0，npm 11.16.0。四仓单独从干净源码、正式依赖和锁运行 `npm ci --ignore-scripts` 和 `npm run check`，均精确锁定公共 npm 的 1.1.1。除素材包外，其他依赖和锁内条目均不变。分别在干净副本和工作树复查素材包内 195 个文件，均与 npm 归档逐字节一致。各提交仅变更 package.json、package-lock.json 和 README 的版本说明。

| 仓库 | 升级前 → 本地提交 | 干净副本通过 | 补充验证 |
| --- | --- | ---: | --- |
| Web | 3d1ff53 → e8aa823 | 146 | 常规、直连与 Pages 构建，公开地图入口检查。Chrome 桌面、窄屏及减弱动态共 46 张固定镜头与验收包逐字节一致，拾取记录一致。 |
| Council | 4629889 → 835fab0 | 44 | 常规与直连构建、双尺寸导航、五语言十视口、场景恢复、模拟钱包和记录操作。 |
| 官网 | 441b44e → 576462f | 6 | 五语言八视口、河谷、暂停恢复、上下文丢失、静态回退与链接检查。 |
| world-node | cad6db2 → 875a32a | 17 | 资源校验、身份和存储隔离，未部署服务。 |

工作树再跑四仓检查，Web 146、Council 47、官网 6、节点 17 项通过。Council 工作树包含并行开发的三个额外测试及界面改动，另跑浏览器及只读 DEV，用同一条本地链复验固定区块、六个分区、权限、ABI 31、断线与恢复。该部分并行改动未纳入素材升级提交。Web 复用原 DEV 及预览进程，重新生成预览所需的五份资源清单和十四份内容文件，访客打开全域地图和已揭晓地块 `-96,-92` 的漫游，树木、地貌、山体和水面加载通过。未登录、签名、改链或迁移数据。

**范围与回退**　npm 已发布。四仓已在本地引入，未推送应用主分支、触发 Pages 部署或更新联合版本清单。需要回退时只还原各仓上述升级提交中的依赖、锁及说明，用 1.1.0 重新安装和构建。保留已发布的包和标签。
