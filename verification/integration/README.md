# 跨模块联合验收

## 素材 SDK 三端联调

2026-12-26 · 推送后补验。GitHub Actions 通过 [Assets](https://github.com/BuildAIWorld/assets/actions/runs/51926996905)、[Web](https://github.com/BuildAIWorld/web/actions/runs/51927062801)、[Council](https://github.com/BuildAIWorld/council/actions/runs/51927073727)、[官网](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51927083851)、[主仓](https://github.com/BuildAIWorld/my-ai-world/actions/runs/51927192378)、[Packages](https://github.com/BuildAIWorld/packages/actions/runs/51927014560) 和[区块链复验](../blockchain/README.md#bc-0611)。以下为推送前的本机记录。未发布 Assets npm。

2026-12-26 · 本地通过，待用户验收。Node 24.18.0、npm 11.16.0、Chrome。本次授权覆盖本地包接入，不发版。[AST-0019](../assets/README.md#ast-0019) 的最终 179 文件候选取代此前归档。Web、Council 与官网锁定同一份 file:myaiworld-assets-1.0.0.tgz。通过主仓 scripts/asset-sdk.mjs 为三端分别准备归档，在应用外移走素材源码后逐仓 npm ci --ignore-scripts、npm run check，复验主仓 build:client、Web 静态和 Pages、Council 本地构建。篡改归档会被拒绝。未跟踪 tgz 不入库。

- [Web](../web/README.md#fe-0028)、[Council](../council/README.md#co-0011)、[主仓和官网](../devops/README.md#ops-0018) 均完成。移动视口 390×844 本机 Chrome 访问 4177、4178，分别只连接 9944 和 19946。区块从 3384 到 3389 和 3388，无页面错误和 HTTP 失败。
- 其他回归包括 blockchain 141 项与 SDK 独立构建、packages 20 项与双包离线安装、experiments 5 项与构建、world-node 按原提交和原 0.2.0 归档在临时目录安装检查 17 项。九仓共 371 项自动化测试通过。构建有大分块提示。
- 未验证用户真机、远端 CI、npm 发布和线上托管。临时 CI 需 assets 上游有配套 sdk:pack 和相同内容，锁不匹配将拒绝安装。发布核验后再统一替换三个应用的来源和本地制包步骤。历史验证记录保留。

## 共享 SDK 分阶段验收

2026-12-26 · 计划已确认，[合约离线验证及隔离部署发布](../blockchain/README.md#bc-0610)通过，[SDK 发布及 npm 复验](../blockchain/README.md#bc-0611)通过，两端与主仓本机验收通过，待用户真机确认。依据[功能](../../requirements/functional/README.md#客户端独立升级)、[技术约束](../../requirements/technical/README.md#三端共用链-sdk)、[交接要求](../../architecture/protocols.md#合约发布与客户端升级)与[链仓接口](../../development/blockchain/README.md#合约先行与共享-sdk)。逐阶段记录提交、环境、命令、输入、预期与实际、未覆盖项、证据链接和用户验收结论。失败时记录阻断点，复验通过前不推进。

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

**交付复验。** [Web](../web/README.md#fe-0027) 与 [Council](../council/README.md#co-0010) 分别锁定 npm 1.0.0。两端安装与构建均不引用链仓。Chrome 在同一七程序 ABI 29 游戏部署上分别加载保留的 ABI 28 浏览器适配器及 npm 1.0.0 构建产物，使用相同 openWilderness/open 和 snapshot 调用。

| 玩家 / 治理适配器 | 玩家结果 | 治理结果 |
| --- | --- | --- |
| 29 / 28 | 108 格 | COUNCIL_BINDING |
| 28 / 29 | DEV_CHAIN | 108 格，只读 |
| 29 / 29 | 108 格 | 108 格，只读 |
| 回退 28 / 28 | DEV_CHAIN | COUNCIL_BINDING |

旧版绑定不同首块，回退须同时恢复匹配的世界及客户端，未切换原持久库。此矩阵证明独立升级与拒绝不兼容绑定。首发未有第二个兼容 npm 版，不证明跨 ABI 双向可写。十程序没有匹配的历史新部署，本轮仅验证旧 ABI 拒绝与七、十一程序上线。

**重启。** [OPS-0017](../devops/README.md#ops-0017) · 2026-12-26 本机两节点原地重启，七程序使用隔离库 abi29-19945，RPC 9944，Web 4177/#/vara。十一程序使用 abi29-19946，RPC 19946，Council 4178/#/project。重新校验两份公开配置、首块及程序绑定，npm 样例块 973 通过。Chrome 390×844 触屏模拟分别只连接指定 RPC，Web 979→985、Council 980→984，无页面异常或 HTTP 错误。Web 规则 1、人口 0。Council 规则 2、通勤 0.0002、实际窗口 7 和 150。网页 HTTP 200。设备顺序写入性能低于 Gear 建议值，本次未做性能达标承诺。仅本机回环。两条链的余额、居民和治理权限不互通。

**初始对照。** 旧版 Web 和 Council 均绑定旧世界，切到新链后 Chrome 分别提示离线和连接失败，未呈现可写表单。候选包两端在七程序同一最终块 `0xc6c0d21c497cb468b06fa9d2869294f64fe9ec3a11bc715846288113a48b743b` 对照，均为 108 格、人口 0、版本 1。两端错误首块与七程序治理预览均拒绝。

**节点范围。** 本轮只读基线检查已完成。主仓 `game.json` 对应 blockchain 提交 `d38025c50d7b9bd95224a93b784d97a9f55ed4e1` 在本机可读。对 world-node 现有 Vara 和 assets 0.2.0 两份 tgz 执行 SHA-256 核对，均与清单一致。用主仓 scripts/prepare.mjs 在仓外按旧提交重建两份包，摘要验证通过。节点工作树及锁文件未变。未运行后端测试，未验收后端迁移。运行时签名清单切换与公网部署另行评审。

## M005

七程序 DEV v28 与游戏、共享算法和预览统一切换，Council 保持关闭。见[五轮复验、限制与截图](../blockchain/M005.md)。

[验证索引](../README.md) · [接口约定](../../architecture/protocols.md) · [M001](../../planning/milestones/M001-world-foundations.md)

记录需要多个模块共同通过的场景。列出各模块工作项、源码版本、部署与网络、测试数据、复现步骤、各端预期与实际结果、未覆盖路径。单模块证据仍由所属模块维护。

[M004 本机联验](#m004-客户端联验)已验证部分客户端路径，完整切换仍待验收。已有的[隔离链验证](../blockchain/round-3.md)仅覆盖其列明的场景。

## 浏览器与世界节点

[FE-0002](../../planning/boards/web/README.md#fe-0002) · [WN-0001](../../planning/boards/world-node/README.md#wn-0001) · [技术边界](../../requirements/technical/architecture.md#浏览器与链下节点)

本机 Node.js 24.18.0，在 ee2241e 基础上核验本地调整。离线 npm ci --dry-run 通过，npm run check 构建及 142 项测试通过，npm run experiments:test 通过 4 项，npm run experiments:build 通过。

在回环地址临时端口以 createServer（`world-node/src/api/server.ts`） 加载 web/dist，未传玩家数据库路径。请求带 HTML Accept 的 /vara/land/-27/91 返回网页，节点源码路径返回 404。将 PORT 指向该实例再启动 Vite（`web/vite.config.ts`），首页、/api/health、/api/atlas 均可访问，/ws 收到 presence。通过 /@fs/ 请求 api、accounts 和 public 源文件均返回 403。

未启动持久链、连接真实钱包、测试跨地区同步或执行远程拆仓。

## 首批独立仓

[OPS-0001](../../planning/boards/devops/README.md#ops-0001) · [仓库映射](../../architecture/repositories.md#本地目录与候选仓库)

从原工作区 81632d0 的 24 个主线提交提取文档和区块链。文档排除已转入实验的两个旧脚本，链仓追溯 packages/chain。过滤后两边分别有 18、15 个有效提交，153、211 个文件，适配前 Git 树与原子目录完全一致。单独保存了原仓 bundle 及新旧提交对照，不随仓分发。

隔离检出使用 Node.js 24.18.0、固定 protocol 0.2.0 分发包及本机 Cargo 缓存。链仓独立 npm ci、SDK 编译及 70 项测试通过。独立输出目录重新运行 check:foundations，122 项 Rust 测试通过，1 项按原标记忽略，五个程序的字节长度和摘要与[原始基线](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/foundations.json)一致。未读写真实钱包或启动、部署、重置链。此项验证不代表主网放行。

在 GitHub 创建两个私有仓并重新克隆，逐仓验证 main 与本地提交一致、对象完整。首批 [DOC 检查](https://github.com/BuildAIWorld/docs/actions/runs/50771523038)和 [BC 检查](https://github.com/BuildAIWorld/blockchain/actions/runs/50771556648)均通过。重新检出后 2,155 个内部与两仓互链目标通过，SDK 的 70 个用例通过，文档与 ABI 一致。切换后父工作区联合 npm run check 通过 143 项（含上述 70 项），另核对 167 个目录说明。

父仓保持原远端，联合工作流在本地配置。若发布父工程，可信主分支的联合 CI 需要配置 BUILDAIWORLD_READ_TOKEN，仅授权两个私有仓的内容读取。新仓自己的 CI 无需该令牌。

## M002

2026-12-21 · 本地联验，待用户验收。[素材](../assets/README.md#ast-0002) · [节点](../world-node/README.md#wn-0002) · [Web](../web/README.md#fe-0003) · [加载范围](../../development/assets/resource-lifecycle.md#m002)

从工作区根执行 `npm run check`，Node 24.18.0，类型检查、生产构建、146 项离线测试和 ABI 快照检查通过。Vite 仍报告大分块与依赖环优化警告。复现步骤见 `assets/schemas/README.md`。实测用编译后的 createServer 指向 web/dist 和独立临时目录，监听随机本机端口，不启动链或 Vite。Chrome 无头模式，SwiftShader，减少动态效果。首页模块 world-CstP4sh2.js 的 SHA-256 为 `789923c60dcc8d741a59214e8ae38294fa1412a864ed6d113e052fdcfbafd276`。

| 操作 | 1440 × 900 结果 |
| --- | --- |
| 写入修订 1 后打开首页 | verified-1，308 字节，内容 SHA-256 为 `e7c45d86b94d3eb06d2e67d117499c490dfa8d0e6fc053bb5b11aaf28b69b63f` |
| 保持同页，仅打包修订 2，等待前台复查 | verified-2，309 字节，内容 SHA-256 为 `c8bdabb75e38b6a4b75bca21e8f9b30e80eb53e7250d3cc49bd5449f35143256`。截图有 14828 个像素不同 |
| 重新打开同页 | 只复查清单，无内容请求，截图与修订 2 完全一致 |
| 将临时清单改成空对象，再刷新 | builtin-fallback，截图与修订 1 完全一致 |

未实测移动设备、硬件性能、真实钱包交易、线上部署或组织授权。无头切换标签未稳定触发 focus，自动切换证据取前台定时复查。其余模型、地图、证件、样式、特效和图标仍随构建交付。独立拆仓、实验迁移及完整 A1 验收不在此次联验范围。

Chrome 159.0.8154.60 在 960 × 600 下单独复测以上四步。前后台服务均未重启，完整 web/dist 在四步前后执行 `find web/dist -type f | sort | xargs shasum -a 256 | shasum -a 256` 均为 `8d7a5332a9d0c2352b23c7cd2a15bb3acb6fd036fd105f4502c3de3d6a5b6c33`。两个版本各取一次内容。刷新命中后截图与新版相同，损坏清单返回 404 后截图与内置版相同。

## M002 第二轮

兼容重构阶段。Node 24.18.0，工作区根执行 `npm run check`，类型检查、生产构建、147 项离线测试和 ABI 快照检查通过。见[素材](../assets/README.md#ast-0003)、[节点](../world-node/README.md#wn-0003)、[加载器](../web/README.md#fe-0004)。多资源暂存测试只覆盖加载器内部，未计为[最终验收](../assets/resource-packs.md#m002-最终验收)通过。

Chrome 159.0.8154.60、SwiftShader、960 × 600、减少动态效果，沿用首轮临时目录、编译后节点及同页切换步骤。修订 1、修订 2、刷新命中修订 2、损坏目录回退四张截图分别与首轮对应 PNG 逐字节相同。两个摘要文件各请求一次。当时仅验证单件，后续双入口结果如下。

**双入口联验**　Node 24.18.0、Chrome 159.0.8154.60 无头模式、960 × 600、减少动态效果。按 assets/schemas/README.md 生成临时目录，编译后的 createServer 提供 web/dist 和只读 API。使用同页 focus 事件触发复查，未启动链。前后按首轮命令计算 web/dist 指纹均为 `a6aaeb9d64d617a2b1f844254982f3bf35cde182c8e9e060d8fcb73c00d6369e`。

| 输入 | 结果 |
| --- | --- |
| 单件 1 红顶，随后新增多件 2 红蓝 | 先取红顶，升级只取蓝顶。截图由全红变为混排 |
| 多件 3 调换顺序，多件 4 仅蓝顶，再刷新 | 顺序变化可见，三次均只取目录，刷新前后截图相同 |
| 目录损坏后复查，删除目录再刷新 | 503 时保留蓝顶并标 stale。404 时回到内置，未再请求旧入口 |
| 另一空缓存先取红顶，再发布蓝红组合，蓝顶替换为同长度坏件 | 节点拒绝坏件，整组未切换，截图与原画面一致。恢复正确字节后复查成功，两个不同 ID 同时改用红顶后无额外内容下载 |

`npm run check` 通过类型、生产构建、150 项测试及 ABI 快照。Vite 仍有大分块和依赖环优化警告。仅验证官方小屋的 [M002-04](../assets/resource-packs.md#m002-最终验收) 子集。未实测移动端、GPU 内存回收、多精度模型、四季组合或其他资源用途。未将前期 HTTP 压缩对照环境计入本轮构建。

## M002 第三轮

[计划](../../planning/milestones/M002-dapp-resources.md#第三轮加载性能) · [Web](../web/README.md#fe-0005) · [节点](../world-node/README.md#wn-0004)

2026-12-21，本地 Node 24.18、Chrome 159.0.8154.60 无头浏览器，960 × 600，正常入场动画。用编译后的 world-node 同源提供 Web 生产构建和 pack-group.mjs 打包的红蓝小屋。通过 CDP 设置延迟 80 ms、下行 10 Mbps、上行 5 Mbps。第二轮构建和本轮构建各开三个独立浏览器上下文，每个先访问首页，再次导航到同一地址。下表为三次中位数。

| 首页测量项 | 第二轮首次 | 第三轮首次 | 第二轮复访 | 第三轮复访 |
| --- | ---: | ---: | ---: | ---: |
| 构建资源传输量（字节） | 2,386,790 | 473,095 | 15,600 | 0 |
| 场景画布挂载（秒） | 2.861 | 1.114 | 1.544 | 0.333 |
| 小屋校验完成（秒） | 3.562 | 1.514 | 1.844 | 0.554 |
| Vara 入口出现（秒） | 4.718 | 2.977 | 3.409 | 2.193 |

传输量只合计 Resource Timing 中 /assets/ 的 transferSize，记录数从 52 降至 47。未计 HTML、图标与动态资源接口，复访仍会复查目录。用 MutationObserver 记录 canvas[data-cottage]、verified-1 和已打开的入口按钮首次出现时间。挂载不代表完整画面已绘制。负载有波动，样本仅供本机对照。

- 在同一份第三轮构建中，从旧单件切到红蓝混排，再重排、删除、复访、破坏目录、移除目录。七个状态截图逐一与第二轮一致。只新增蓝顶时仅下载蓝顶，目录 503 时保留画面，移除目录后刷新回到内置。
- 首页未请求大陆模块和地图配置。连续四次聚焦只复查一次目录。破坏 IndexedDB 两件缓存中的一件，刷新仅重取坏件。进入 Vara 后聚焦不再复查小屋，浏览器返回时未重取模型，在减少动画模式下静态截图与进入前一致。直达 /vara 未请求小屋，返回首页可恢复。阻断大陆分块后出现重载入口，解除阻断并重载可恢复。
- npm run check 通过类型、构建、154 项测试与 ABI 快照。98 份 gzip 副本逐一解压后均与原文件相同。按路径排序汇总 web/dist 全部文件的 shasum -a 256 输出，联验前后 SHA-256 均为 `2c4c07c10bb63bd7eebfc3a14f7cbc1b4e29a37a437f45e60d9935ad89b3f7d0`。

Vite 仍提示大分块和依赖环影响分块优化。导航验证隔离真实链与钱包，未测移动端、GPU 内存、生产 CDN 或新增季节与多精度素材。

## M002 第四轮

2026-12-21 · [计划](../../planning/milestones/M002-dapp-resources.md#第四轮跨视图素材) · [素材](../assets/README.md#ast-0004) · [Web](../web/README.md#fe-0006) · [节点](../world-node/README.md#wn-0005)

本地 Node 24.18.0 与 Chrome 159.0.8154.60，减少动态效果。根目录 npm run check 通过类型、生产构建、160 项测试和 ABI 快照。Vite 仍有大分块与依赖环优化警告。运行生产版 world-node，同一站点使用独立的临时 OFFICIAL_RESOURCES 目录。按以下顺序在同一个终端向该目录打包，先检查内置，再分别聚焦复查两版。

```sh
node assets/schemas/pack-trees.mjs assets/system/resources/tree-green.json 1 "$OFFICIAL_RESOURCES"
node assets/schemas/pack-trees.mjs assets/system/resources/tree-gold.json 2 "$OFFICIAL_RESOURCES"
find web/dist world-node/dist -type f | sort | xargs shasum -a 256 | shasum -a 256
```

- 两版更新前后 Web 与世界节点 dist 联合指纹均为 `a90a045faa867d93444ae7da8eb30ad7e39082088de0dec9c3829775a5d85724`。未重启服务。生产分块通过隔离联验页直接挂载 parcelScene、atlasRelief 与 island，固定原点平原，木材 15、矿石 2，在漫游中另有东侧相邻地块。三处均换色，点选近景相同位置前后都是 wood 槽位 8。切换未触发新的选择事件。清除选择与焦点框后截图与未选择版一致。
- 另用单份临时测试入口直接挂载上述三个源模块以及 expedition 和 atlasMap，五个 310 × 310 画布共用固定公开样本和节点。该入口构建摘要为 `2515e9d9d199da1df4627f70313d258e9c07417b4897654436412447cb47e71f`。探索浮岛单独挂载，未验证常规路由。各画布按从左到右顺序记录 PNG 的 SHA-256 前 12 位。

| 版本 | 漫游 | 地块预览 | 岛屿 | 探索 | 二维 |
| --- | --- | --- | --- | --- | --- |
| 绿色 | 0e61e882da03 | 0c5a559a7cb8 | 9e3177876e5e | 40cc06eff833 | 734c026493cf |
| 金色 | 557d83082c0c | 03ff9c6ec209 | 04c32c0bc594 | c37cffe8c4c9 | 72790f58f66d |

五视图共用订阅。未配置时一次目录 404，保持内置。每版两次目录复查、一次内容下载。绿色有地图覆盖，金色无覆盖，二维图标回到当版基础色。清单损坏返回 503 并保留金色。修复清单后刷新只取目录，五幅截图与金色一致。最后退出后聚焦无请求。另用 90 组固定输入比对内置画法，改动前三维索引、顶点、颜色与二维指令的汇总摘要与改动后相同。首页往返 Vara、直达、按需分块加载失败后重试、小屋损坏修复与原七种小屋状态截图回归通过。

本次覆盖 [M002-02](../assets/resource-packs.md#m002-最终验收) 的库存树木样本。身份指素材类型，汇总视图不含采集槽位。现有画法按视图选择，缺项验证为同版配色降级。未开放可替换几何、多精度模型下载、四季、首页装饰林或新树种。浏览器隔离联验使用固定输入，未连接真实钱包、未实测移动端、GPU 内存或线上服务。

## M002 第五轮

2026-12-21 · [计划](../../planning/milestones/M002-dapp-resources.md#第五轮树木造型与品种) · [素材](../assets/README.md#ast-0005) · [Web](../web/README.md#fe-0007) · [节点](../world-node/README.md#wn-0006)

本地 Node 24.18.0、Chrome 159.0.8154.60，减少动态效果。npm run check 通过类型检查、生产构建、165 项测试和 ABI 快照。Vite 仍提示大分块和依赖环影响优化。工作区根运行以下命令，沿用独立临时 OFFICIAL_RESOURCES 目录与同一运行中的节点。每步聚焦并等候激活。

```sh
pine=assets/system/resources/pine.json
maple=assets/system/resources/maple.json
node assets/schemas/pack-trees.mjs assets/system/resources/tree-green.json 1 "$OFFICIAL_RESOURCES"
node assets/schemas/pack-models.mjs 1 "$OFFICIAL_RESOURCES" pine="$pine"
node assets/schemas/pack-models.mjs 2 "$OFFICIAL_RESOURCES" pine="$pine" maple="$maple"
node assets/schemas/pack-models.mjs 3 "$OFFICIAL_RESOURCES" maple="$maple" pine="$pine"
node assets/schemas/pack-models.mjs 4 "$OFFICIAL_RESOURCES" maple="$maple"
find web/dist world-node/dist -type f | sort | xargs shasum -a 256 | shasum -a 256
```

| 操作 | 结果 |
| --- | --- |
| 旧配色升级为松树，再新增枫树 | 每次各取一份新文件。原点木材 15、矿石 2，东邻同样库存。原点变为枫树，东邻仍为松树 |
| 调换条目、删除松树、刷新 | 三步都未下载模型。调序各视图截图一致。删除后东邻转为枫树，原点不变。枫树未声明 far，远景和二维图标均取同件 base |
| 用坏清单复查 | 503，所有画面保持不变。恢复清单再刷新命中缓存 |
| 第 5 版改枫树高度至 1010 并替换冠色。取件前将新摘要文件改为同长度空格 | 节点拒绝，视图保留第 4 版。恢复正确字节后仅取一次，五处画面更新 |
| 回放第 4 版再移除树形目录，保留旧配色 | 不下载旧模型，仍显示第 5 版。移除后刷新回到内置，不再请求旧配色 |

编译后的节点同源提供生产分块，隔离联验页挂载漫游、地块预览和岛屿。310 × 310 的近景画布点击 (144,85)，原配色、松树与枫树均返回木材槽位 8，选中换树未产生额外选择事件。原命中轮廓与新树冠可能存在边缘偏差。另用 90 组输入核对内置图元、颜色和二维指令摘要，结果与第四轮一致。

同一份临时浏览器入口直接使用五个实际绘图模块，含探索与二维，入口 SHA-256 为 `e3b952beb14ae2570bcfbf1fc1a9698e7a99a157f3839eec772dcc741030a74f`。五个视图共用资源订阅。松树与枫树的五幅截图分别不同。漫游、预览、岛屿和探索在首版与第四版的网格数和材质数分别为 41/41、1/1、3/3、1/1，全部退出后引擎实例清空，聚焦无请求。此处未测显存峰值。未跑真实链、钱包交易、生产发布、移动设备或常规页面中的探索浮岛。仅覆盖 [M002-01、02、04](../assets/resource-packs.md#m002-最终验收) 的库存树木样本，未验收独立预览工具、季节或其他素材。

上述生产联验前后 Web 和节点 dist 联合指纹均为 `53c9accab0e604320b83852c8f0e2c3ce7aff2af22cbc1b6b3916e2247cce876`。首页与 Vara 往返、直达、分块失败重试、聚焦去重与损坏缓存单件恢复通过。原七种小屋状态截图逐一与旧版相同。

## M002 第六轮

2026-12-21 · [FE-0008](../web/README.md#fe-0008) · [整组切换和复用](../../development/assets/resource-lifecycle.md#m002-第六轮) · [M002-04](../assets/resource-packs.md#m002-最终验收)

本机 Node 24.18.0、Chrome 无头浏览器、SwiftShader、减少动态效果。工作区根 `npm run check` 通过类型检查、生产构建、169 项测试及 ABI 快照。Vite 仍有大分块和依赖环优化警告。沿用[第五轮](#m002-第五轮)生成方式和指纹命令，编译后节点从隔离临时目录只读分发。生产联验前后 Web 与节点的合并 SHA-256 均为 `e5d2dab8111494073e23fae15bfd7bc6cf5cf50f90026483cadf266147966fdc`。

| 输入与操作 | 观察到的结果 |
| --- | --- |
| 冷启动 16 件。用 pine.json 的 16 个副本，把 trunk 依次设为 100 至 115，ID 为 tree-0 至 tree-15。每个 fetch 额外等待 300 毫秒，超时仍为 5 秒 | 同条件 Node 隔离响应从 5003 毫秒超时变为 1839 毫秒成功。Chrome 中另用路由延迟请求后放行至真实节点，从聚焦到三个生产视图均标为 models-1 用时 1868 毫秒。树形清单两次、模型 16 次，组内峰值 4。初测将同时复查的小屋计入峰值，复核两用途合计为 5。刷新后模型请求为 0 |
| 上述目录换成仅有枫树的第 2 版。拦住枫树响应，节点切到枫树与 tree-0 的第 3 版后再交付 | 第 2 版被拒，画面摘要不变。直接读取 IndexedDB 的 groups，原 16 个摘要全部保留。再次聚焦成功切到第 3 版，复用原缓存及暂存的枫树，模型下载 0，持久组剩 2 件 |
| 五视图同步故障。先只用松树，再添加枫树。分别让预览 district 上传顶点时抛错、二维地图首次 drawImage 抛错，随后取消注入并聚焦 | 两次均标为 stale，漫游、地块预览、岛屿、探索和地图截图分别与原版一致，四个三维场景网格及材质数仍为 41/41、1/1、3/3、1/1。仅首次取枫树，恢复后一同更新。退出后引擎数为 0 |
| 复测第五轮配色升级、增删重排、坏件、回放与缺失。首页实测单红顶、红蓝组合、蓝红重排及损坏清单 | 三个生产分块和五视图隔离入口均通过。生产近景点击 (144,85) 保持木材槽位 8。首页摘要顺序按指定版本变更，损坏后保留并标记 stale |

三视图使用生产漫游、地块预览和岛屿分块。故障注入采用临时联验页打包五个实际绘制模块，固定第五轮公开样本，入口 SHA-256 为 `4e5b41d2e7d7e577451f78aa1efbe6a6841fe082408b87010c5f563677fad627`。浏览器测量为本地单次观察，临时脚本未纳入仓库。未测真实手机、显存峰值、后续帧设备故障、线上网络、正式探索路由或真实钱包链上交互。未扩展资源格式、季节或素材类别。

## 议事厅场景

2026-12-21 · CO-0001 [游戏按钮外观](../council/README.md#游戏按钮外观)。cmp 核对 assets/system/static/logo.svg 与 council/src/game-emblem.svg 一致，xmllint 解析通过。Chrome 从 5173 的绿色地块入口打开 5175 的游戏地图，验证 Vara 大陆、原页保留、opener 为空且 referrer 为空。未改游戏端文件或接入钱包。

2026-12-21 · CO-0001、AST-0006 [开场与游戏入口](../council/README.md#开场与游戏入口)。macOS、Node.js 24.18.0、Chrome，父工程 3b4ab64 与 Council 36ff51b 本地工作树。父工程 npm run check 构建、181 项测试及 ABI 快照通过。cmp 确认 assets/system/static/council-wordmark.svg 与 council/src/wordmark.svg 一致。用 npm run dev -w @myaiworld/web -- --port 5175 启动浏览器端，从 5173 的议事厅点击游戏链接，确认新标签显示 My AI World 世界地图与 Vara 入口。议事厅地址不变，游戏页 opener 为空、referrer 为空。未启动游戏链节点，未验收游戏内操作或正式站点。

2026-12-21 · CO-0001、AST-0006 [双厅入口牌与地貌](../council/README.md#双厅入口牌与地貌)。父工程 3b4ab64 与 Council 36ff51b 的本地工作树，macOS、Node.js 24.18.0。父工程 npm run check 构建、174 项测试及 ABI 快照通过。用 cmp 核对 assets/system 下 static/council.svg 和 static/council-wordmark.svg 对应 council/src 下 logo.svg 和 wordmark.svg，illustrations/quill.svg、illustrations/temple.svg 与 scenes/olympus.ts 对应同名副本，五项一致。未改游戏原版标识，无外部数据或链上操作。

2026-12-21 · CO-0001、AST-0006 修订。父工程 `npm run check` 通过 174 项测试及 ABI 快照检查。比对 `assets/system/static/council.svg`、`council-wordmark.svg` 与独立仓 `src/logo.svg`、`src/wordmark.svg`，两个 SVG 及 olympus.ts 的发布副本均一致。见[沉浸式首页](../council/README.md#沉浸式首页)。

2026-12-21 · 工作树联验 [CO-0001](../../planning/boards/council/README.md#co-0001) 与 [AST-0006](../../planning/boards/assets/README.md#ast-0006)。父工程 `npm run check` 通过，另用 `cmp assets/system/scenes/olympus.ts council/src/olympus.ts` 核对同版模型、关节与动作。独立仓[渲染与交互](../council/README.md#三维首页)通过，无需游戏后端或真实链。待用户验收。

## M002 第七轮

2026-12-21 · [素材](../assets/README.md#ast-0007) · [节点](../world-node/README.md#wn-0007) · [前端](../web/README.md#fe-0009) · [方案](../../development/assets/resource-lifecycle.md#m002-第七轮)

Node 24.18.0、Chrome 159.0.8154.60 无头模式、SwiftShader、减少动画。工作区根执行 `npm run check`，类型、构建、174 项测试与 ABI 快照通过。Vite 仍有大分块与依赖环优化警告。生产联验前后按[第五轮](#m002-第五轮)方式核对 Web 和节点 dist，合并 SHA-256 均为 `ed45b2c0e6e5ddde1068b8e382a5925e18f9a66c76715afbaf2ffd4a04294cf6`。

复用第六轮编译节点及独立的临时资源根。先发布第一版 pine、maple，再在相同运行环境执行以下命令。每次打包仅在本地临时资源目录切换清单。

```sh
pine=assets/system/resources/pine-seasonal.json
maple=assets/system/resources/maple-seasonal.json
node assets/schemas/pack-models.mjs --seasonal 1 "$OFFICIAL_RESOURCES" pine="$pine" maple="$maple"
node --import tsx --test web/test/trees.test.ts world-node/test/resources.test.ts
```

隔离入口使用固定原点平原、木材 15、矿石 2，画布各 310 × 310。三视图使用生产漫游、预览、岛屿分块，漫游同时包含东邻。五视图用同一临时入口加载实际漫游、预览、岛屿、探索与二维模块，入口摘要为 `e5dc3a98e0e5912af4d2c38547f672ddffa5d49748e0b8ba731d994f623cbd9f`。通过应用接口传入例如 `setTreeEnvironment([{x:0,z:0,season:'winter',canopySnow:true}])` 的完整快照，检查 data-trees、请求、截图与选择事件。浏览器脚本为临时联验工具。初轮对图遇到浏览器焦点框与入场未稳定的影响，最终在内置启动稳定后取图，先比四季再点击，未修改正式交互。

| 操作 | 结果 |
| --- | --- |
| 从旧版升至新版，随后只给东邻林冠覆雪 | 新版取两件，松树 530 字节，枫树 671 字节。仅漫游中包含东邻的画面改变。单独原点五视图不变 |
| 原点依次春、夏、秋、冬、冬雪、融雪、春雪 | 五种画法逐季变化，融雪后与无雪冬季的五张截图分别一致。换季与雪层切换未触发下载。无输入时与基础夏色一致 |
| 仅修改枫树 autumn.colors 为黄叶，保留 ID 和松树，重打第 2 版 | 仅下载一件，五视图同步改变。损坏目录返回 503，保留已核验画面并可继续换季。恢复后选中冬枝，再切夏叶，点击 (144,85) 均返回木材槽位 8，切换本身未触发新选择 |
| 第 3 版仅保留松树，再撤雪、回放第 2 版、移除新版并刷新 | 复用松树，针叶保留，雪层消退。拒绝回放。刷新使用内置，未请求第一版 |

单棵三维树形的三角形数量按 Geometry.indices.length / 3 计，依次为近、中、远，不含地表、阴影和命中网格。枫树有叶 175、76、52，有叶挂雪 300、133、91，落叶有雪或无雪 258、97、65。松树无雪 168、71、36，挂雪 293、128、62。数据只覆盖两个样本，未实测移动端、显存峰值或密林帧耗时。

本轮仅覆盖 [M002-03](../assets/resource-packs.md#m002-最终验收) 的树木部分。不计算气候，未连接真实链与钱包，未测正式探索路由。地表、坡面、干湿和结冰、独立预览工具与批量美术仍未验收。

## M002 第八轮

2026-12-21 · [素材](../assets/README.md#ast-0008) · [节点](../world-node/README.md#wn-0008) · [前端](../web/README.md#fe-0010) · [方案](../../development/assets/resource-lifecycle.md#m002-第八轮) · [最终验收](../assets/resource-packs.md#m002-最终验收)

Node 24.18.0、无头 Chrome 159.0.8154.60、SwiftShader、减少动画。本机 `npm run check` 完成类型检查、构建、181 项测试和 ABI 快照核对，Vite 仍提示大分块和依赖环优化。按工作区根的下列命令核对 Web 与节点产物，联验前后 SHA-256 都是 `5ac5bc8a390afa66fbc6d5090f3168b30e5f973f5624910e7aa89bda572f10ce`。

```sh
find web/dist world-node/dist -type f | sort | xargs shasum -a 256 | shasum -a 256
node --import tsx --test web/test/landscape.test.ts world-node/test/resources.test.ts
export OFFICIAL_RESOURCES="$(mktemp -d)"
node assets/schemas/pack-models.mjs --seasonal 1 "$OFFICIAL_RESOURCES" pine=assets/system/resources/pine-seasonal.json maple=assets/system/resources/maple-seasonal.json
ground=assets/system/terrain/ground.json
slate=assets/system/resources/slate.json
ochre=assets/system/resources/ochre.json
node assets/schemas/pack-landscape.mjs 1 "$OFFICIAL_RESOURCES" ground="$ground" slate="$slate"
node assets/schemas/pack-landscape.mjs 2 "$OFFICIAL_RESOURCES" ground="$ground" ochre="$ochre"
```

复用[第七轮](#m002-第七轮)固定平原和画布。每轮运行独立的编译节点与临时资源根，先只加载树木，后按序打包地表，逐版触发窗口聚焦复查。临时测试入口直接挂载真实场景模块，五视图入口摘要 `51e688cf406b4646337c3dfb25d33a385b28b55b98887470991d9482d654f062`。另用生产 Web 分块复测漫游、地块预览、岛屿，漫游含东邻。联验入口不随产品交付。按画布截图核对变化、请求与 data-landscape。

| 操作 | 结果 |
| --- | --- |
| 首版地表与青灰岩体 | 清单 319 字节，组内两件 798 和 140 字节。五视图共下载两件，目录激活前复查。未含 HTTP 开销和独立树木清单 |
| 切换草地、湿润、地面积雪、林冠叠雪、融雪、沙地、泥土、秋季 | 各次环境切换零请求。五视图可辨，融雪仍湿时全部恢复原湿色。仅给东邻加雪不改变原点单格画面。早期截图见雪面残留绿影，改用地表暗色后复测通过 |
| 四个三维场景与二维地图同时挂载，向岛屿资源网格注入上传异常 | 环境切换失败后五张截图与原图一致，网格和材质数恢复。最后释放全部场景，无引擎实例残留 |
| 第 2 版改为赭色岩体，第 3 版加回青灰，第 4 版重排，第 5 版只把地表基础草色改为秋色 | 内容请求数分别为 1、1、0、1。第 2 版五视图均变，新增后按稳定 ID 选种，重排像素不变，第 5 版五视图又同步变化 |
| 写入损坏清单，回放第 4 版，恢复第 5 版，再移除清单重载 | 前两次均为 stale 并保持第 5 版画面，恢复后 verified-5。移除并刷新恢复初始内置地表与矿石，树木仍采用季节版 |
| 点击、耗尽、整地与隐藏 | 漫游画布 (62,131) 在内置、第 1 和第 5 版都选中 ore 槽位 0。生产分块 (144,85) 命中 wood 槽位 8。耗尽后五视图去除矿石且拾取扫描无残留。已整地指定沙地仍为泥土，未揭晓的二维格挂雪前后截图相同 |

几何量按 Geometry.indices.length / 3 计。固定原点、初始木材 15、矿石 2，按有无两份矿石的差值统计可见图元。漫游新外观另保留 472 个三角形的内置矿石拾取网格。单格漫游底面含边界，内置和新版草地各 8558 个三角形，新版泥土、沙地和积雪各 2144 个。

| 矿石样本 | 漫游 | 预览 | 岛屿 | 探索 |
| --- | ---: | ---: | ---: | ---: |
| 内置 | 472 | 32 | 16 | 52 |
| 青灰 | 532 | 122 | 61 | 122 |
| 赭色 | 412 | 98 | 49 | 98 |

远景晶体有额外开销。没有用这些样本推算帧率或显存。未验证移动设备、高密场景、真实钱包和链上气候、正式探索路由与公网部署。地表限已揭晓平原，矿石可见边缘可能与内置拾取范围有差异。山体、水面、独立预览工具及大批量风格切换仍待分项验证。

## M002 第九轮

2026-12-21 · [素材](../assets/README.md#ast-0009) · [节点](../world-node/README.md#wn-0009) · [前端](../web/README.md#fe-0011) · [方案](../../development/assets/resource-lifecycle.md#m002-第九轮) · [最终验收](../assets/resource-packs.md#m002-最终验收)

Node 24.18.0、无头 Chrome 159.0.8154.60、SwiftShader、减少动画。工作区根运行 `npm run check`，类型检查、构建、186 项测试与 ABI 快照通过。Vite 大分块和依赖环优化警告仍在。按[第八轮](#m002-第八轮)方法核对 Web 与节点 dist，联验前后合并 SHA-256 均为 `d1a6e5e9fb56145c9bc2cd45c7ee251b3bcea5b89821017908236e65777c0d75`。

复用第八轮本地临时根、季节树木与首版地表。下列命令从工作区根执行，逐版打包并触发窗口聚焦复查。各次联验复用同一构建，未重启各自的编译节点。独立山体不依赖其他清单。

```sh
node --import tsx --test web/test/landscape.test.ts world-node/test/resources.test.ts
spire=assets/system/terrain/spire.json
mesa=assets/system/terrain/mesa.json
node assets/schemas/pack-mountains.mjs 1 "$OFFICIAL_RESOURCES" spire="$spire"
node assets/schemas/pack-mountains.mjs 2 "$OFFICIAL_RESOURCES" mesa="$mesa"
node assets/schemas/pack-mountains.mjs 3 "$OFFICIAL_RESOURCES" spire="$spire" mesa="$mesa"
node assets/schemas/pack-mountains.mjs 4 "$OFFICIAL_RESOURCES" mesa="$mesa" spire="$spire"
```

固定公开原点山地，高程 3，木材 15，矿石 2。画布各 310 × 310。临时入口挂载漫游、预览、岛屿、探索、二维模块，入口摘要 `19d38c667cb06389183b5378a8b5e339d06ef804056ba7df054311cbd1cb8682`。生产分块入口摘要 `7a1da6235292f2e1a62c4ba370ea88a6bccab015cd559e8852fd88b199734cc6`，覆盖漫游含东邻、预览、岛屿。通过 setSceneEnvironment 输入完整快照，核对画布 data-mountains、实际请求和分视图截图。浏览器联验使用临时入口，工作区测试保留五视图绘图、格式、缓存和节点回归。

| 操作 | 结果 |
| --- | --- |
| 第 1 至 4 版，再用第 5 版只改原点命中的岩台基础色 | 新下载的山体件数依次为 1、1、1、0、1。第 1 版清单 213 字节，两件样本分别 377 字节，均为压紧后的数据，未计 HTTP 开销。重排不改变五视图画面，更新单件后全部变色 |
| 指定 slopeSnow、叠加 groundSnow、湿润、湿润叠雪、融雪、秋季、坡雪叠加林冠雪 | 各次环境切换零资源请求。地面积雪不改变坡雪，林冠变化只影响有树的视图。五视图融雪后与原湿润图一致。仅给东邻挂雪时原点单格图不变 |
| 岛屿地面网格上传失败，清单损坏，回放第 4 版，恢复第 5 版 | 上传失败恢复五个画面与网格、材质数。损坏和降版时 data-mountains 为 stale，保留第 5 版，恢复后 verified-5 |
| 换型前后点击及保持选中 | 画布 (62,131) 仍命中矿石槽位 0，(140,77) 仍命中木材槽位 8。生产分块木材用 (144,85)。另在矿石已选中时启用尖峰、挂雪、换岩台和融雪，选中环位置与槽位不变，未触发额外选择事件 |
| 已整地和未知格，缺失与独立配置 | 整地后挂坡雪五视图不变，未揭晓的二维图块不响应环境。移除清单刷新恢复内置山地。移除树木与平原清单，单独启用第 6 版尖峰，坡雪仍有效且可选矿石。无山体清单复跑第八轮五视图通过 |

按 Geometry.indices.length / 3 计三角形数量。固定原点高程 3、无树矿、无私有旗帜、单地块，预览保留中心标志，探索使用非悬浮详细层。尖峰与岩台挂雪前后数量相同，雪线以上的面替换颜色。近景去除原有密集草丛，其他三维视图增加山体细节。

| 样本 | 漫游 | 预览 | 岛屿 | 探索 |
| --- | ---: | ---: | ---: | ---: |
| 内置 | 8558 | 119 | 10 | 190 |
| 尖峰 | 2598 | 203 | 38 | 218 |
| 平顶岩台 | 2506 | 233 | 38 | 218 |

实际天气源、移动端、高密地图帧率及显存、正式探索路由、真实链和钱包、公网部署未测。场景多查一份山体清单，环境输入本身不触发复查。跨视图山体采用不同精度，未改碰撞与通行。水面、装饰山脉、独立预览工具和批量风格切换仍待后续验证。

## M002 第十轮

2026-12-21 · [素材](../assets/README.md#ast-0010) · [节点](../world-node/README.md#wn-0010) · [前端](../web/README.md#fe-0012) · [方案](../../development/assets/resource-lifecycle.md#m002-第十轮) · [最终验收](../assets/resource-packs.md#m002-最终验收)

### 本机复测条件

Node 24.18.0，Chrome 159.0.8154.60 无头模式、SwiftShader、减少动态效果，每视图 310 × 310。根目录运行 `node --import tsx --test web/test/water.test.ts world-node/test/resources.test.ts` 通过 14 项，`npm run check` 通过类型检查、生产构建、193 项测试与 ABI 快照检查。仍有 Vite 分块和包体警告。

使用编译后的 world-node 和本机独立资源根，按 assets/schemas/README.md 的水域命令打包。测试过程中复用运行中的节点与客户端。前后 `find web/dist world-node/dist -type f | sort | xargs shasum -a 256 | shasum -a 256` 同为 `f057b5684832b012c19092e08f5cfc9a89bc522aaeae557be6e70b7eeb2a13be`。浏览器临时测试入口分别调用五个真实视图模块和生产构建的漫游、预览、岛屿三个入口。五视图测试包摘要 `97e09b9e66ee8d0bf2336e2fd03e6dad1dca897a7560c4d5679282518b7a60fc`，生产模块调用脚本摘要 `84af856c299f88701873c60e4ca69bbb4bf3820166f649e8ba603dbd8bb181ac`。测试入口未随产品发布。

### 资源更新和降级

- 起始同时加载松树、枫树、平原、板岩和尖峰，水面缺清单时用内置。修订 1 的水域清单 621 字节，default、river、lake、sea、ocean 的正文分别为 263、448、324、264、263 字节，共 1562 字节，均不含 HTTP 开销。五视图共享五份正文。
- 修订 2 仅重排，新增正文请求 0。修订 3 只改深海颜色，请求 1 件，五视图同步变化。损坏清单、回放修订 2 或新正文校验失败均保留最近有效版本，恢复后退出 stale。修订 4 移除深海，请求 0 件并显示通用水面。修订 5 加回深海，请求 1 件。移除清单后重载恢复内置。修订 6 单独启用水域，通用水面和深海冰雪与组合时一致。
- 固定原点水格，高程 −1，木矿为零。切换五种水面和河流四季色组，未知样式与 default 一致。改变东侧邻格冰量只影响可见邻格。未揭晓二维格保持原图。环境切换未发起下载，清单轮询独立计数。
- waterIce 为 999 时改变 iceSnow 画面不变，1000 时可见积雪。深海半冰 5000，叠加冰上雪 7500，再到满冰满雪。移除雪并恢复半冰后与原半冰截图一致，解冻后与原深海一致。模拟岛屿上传失败后五视图回到原图，网格与材质计数恢复。
- 地图点击在结冰前、满冰与解冻后都选中 32896。漫游切换跟随、按 W 和点击均未生成行走角色或采集目标。复跑第八、九轮地表矿石和山体五视图回归通过。未连接真实钱包、链或气候服务，未验证线上探索流程及链上权限。

### 单格绘制开销

按 Geometry.indices.length / 3 计数，使用同一高程 −1 的公开空水格，预览保留中心旗帜，探索取非浮空详细层。

| 样本 | 漫游 | 地块预览 | 岛屿 | 探索 |
| --- | ---: | ---: | ---: | ---: |
| 内置 | 1432 | 89 | 10 | 42 |
| 通用 | 1370 | 95 | 24 | 44 |
| 河流 | 1442 | 103 | 32 | 52 |
| 湖泊 | 1334 | 91 | 20 | 40 |
| 浅海 | 1514 | 111 | 40 | 60 |
| 深海 | 1460 | 105 | 34 | 54 |
| 深海半冰 | 1563 | 122 | 51 | 71 |
| 深海半冰与冰上雪 7500 | 1621 | 132 | 61 | 81 |
| 深海满冰满雪 | 1458 | 125 | 54 | 74 |

半冰积雪时同时绘制水纹、碎冰与雪，满冰时省去水纹。计数只反映本样本几何量，未测移动设备帧率、密集水域峰值或公网耗时。独立预览、批量换风格和设备验证仍待分项验收。

## M002 第十一轮

2026-12-21 · [素材](../assets/README.md#ast-0011) · [前端](../web/README.md#fe-0013) · [节点](../world-node/README.md#wn-0011) · [实施方案](../../development/assets/resource-lifecycle.md#m002-第十一至十二轮) · [逐项核对](../assets/resource-packs.md#m002-逐项核对)

### 独立校验与离线预览

工作区基线 3b4ab64 及本机未提交改动，Node 24.18.0。按 assets/schemas/README.md 的「成品预览与批量更新」从空暂存区生成修订 1。修订 2 在仓外使用同一组官方输入的副本，红顶改橡木，调整松树、枫树、地表、两件矿石、两种山体、通用水面与河流的配色，再从松树增加 cedar，height 885、trunk 165，去除 far。对比色用于辨认变化。两批完整成品、预期摘要、执行脚本与一次实测数据由本轮交付的 M002-replay.zip 保存，不随站点发布。

在工作区根执行，REPLAY 为复现包的仓外解压位置。浏览器联验脚本需本地 Chrome 和 Playwright，详见包内 README.txt。脚本从工作区现有引擎和地图入口生成一次临时五视图页面，生产首页直接使用 web/dist，同一编译节点监听本机动态端口，资源根为独立空临时目录。

```sh
npm run check
node --import tsx --test web/test/preview.test.ts
node --import tsx web/test/preview.ts "$REPLAY/stage1" "$REPLAY/first.html"
node --import tsx web/test/preview.ts "$REPLAY/stage2" "$REPLAY/second.html"
node "$REPLAY/replay.mjs"
```

| 批次 | 组数、条目与样稿图片数 | 成品批次 SHA-256 |
| --- | --- | --- |
| 修订 1 | 5、14、73 | `1ada92e18548a440f471b34712c3a2809aa299b463df37cc3fa6b2e509a1ed2d` |
| 修订 2 | 5、15、81 | `889e313a86eca012aa9c5c7ddac95aa9864913ca39281c68e71aa545186df025` |

两份 HTML 用 Chrome 从文件打开，所有图片可解码，无脚本或外部请求，375 像素视口无水平溢出。首份按指南重做，HTML 摘要相同。专项测试 3 项通过，覆盖八份清单含三种兼容入口。重复生成、按摘要复用、样稿后改动、最后一组版本冲突、空目录、坏件、超限、符号链接、硬链接和错误用途均有断言。冲突时第一组也没有提前切换。未声明文件不进入投放。

### 运行中更新

Web 与节点构建前后使用 `find web/dist world-node/dist -type f | sort | xargs shasum -a 256 | shasum -a 256` 核对，投放前后均为 `f057b5684832b012c19092e08f5cfc9a89bc522aaeae557be6e70b7eeb2a13be`。负载复测的五视图入口摘要为 `5a9de67d11417bc54bfeccb73cbdf9c137e6729a6b2b6aac288ca6bbdf3bf27a`。两次运行均通过，包括从新解压的复现包运行。更新时不重载页面，聚焦触发复查。节点没有新增写接口。

| 画面 | 第一版截图 SHA-256 前 12 位 | 第二版截图 SHA-256 前 12 位 |
| --- | --- | --- |
| 生产首页 | 1380e391524e | 32d747a527a7 |
| 漫游 | ebb0ac95f291 | 7d43fbac2dbf |
| 地块预览 | df0bf721ad65 | 316363220a7d |
| 岛屿 | 35bbdcdeb641 | e898eb6ffdf0 |
| 探索 | 21cd905a7613 | 19612f32602a |
| 二维地图 | 74ba8ff622a1 | f713599494a2 |

- 首次 14 份正文 5211 字节，第二版 15 份共 5694 字节。按实收请求的完整摘要集合比对，两批差集 11 件 4534 字节，另 4 件复用。字节数不含清单与 HTTP 头。IndexedDB 五组正文合计 5694 字节。重进场景及切换环境新增正文请求 0。设置隔离测试 Cookie，资源请求未携带 Cookie、Authorization 或 Referer。
- 重跑首页单件到多件、重排、移除、坏清单、复访和延迟加载失败重试。坏目录返回 503，保留最后画面并标记 stale，移除后重载恢复内置。直达 Vara、返回、聚焦合并、IndexedDB 单件修复及退出无订阅通过。
- 复跑[第六轮](#m002-第六轮)五视图故障撤销、[第七轮](#m002-第七轮)到[第十轮](#m002-第十轮)环境和交互样本、当前生产漫游与地块预览及岛屿分块。矿石槽位 0、木材槽位 8 保持不变，冰雪前后选中地块 32896。回放、迟到响应、坏件及隐藏格另有自动化测试。未签名、未连接真实钱包和生产链。
- 按用途切换。各组先同时预检，随后分别替换清单，断电或文件系统失败后仍需逐份检查和恢复。未承诺跨用途原子投放或同帧显示。

## M002 第十二轮

2026-12-21 · [复测脚本与输入](#m002-第十一轮) · [验收结论](../assets/resource-packs.md#m002-逐项核对)

macOS 27.2.1、Apple M5、16 GiB、Chrome 159.0.8154.60 无头、Babylon.js 9.40.0、减少动态效果。通过 getGlInfo 核实 ANGLE Metal Renderer Apple M5。早期记录中 SwiftShader 为按启动选项作出的判断，允许软件回退不能证明实际使用软件后端。此前未读取渲染器的运行不用于后端对比。

首页 960 × 600，3 个新浏览器上下文分别冷导航和再次导航。48 个 /assets/ 请求的 transferSize 合计分别为 478398 和 0 字节。画布挂载中位数为 1101 和 309 毫秒，小屋版本验证为 1418 和 525 毫秒，入口按钮出现为 2975 和 2176 毫秒。入口包含原有动效。离线样稿不在构建包内。

### 五视图负载

固定原点，x、z 各 −7 至 7。按 (x + z + 20) % 5 取高程 [1, 3, −1, 2, −2]，陆格木 5 矿 2。纯水域对照固定高程 −1。漫游取中央九格，预览取正式采样范围，其他视图输入全 225 格。每画布 310 × 310，窄屏为 390 × 844 桌面视口与 190 × 190 画布。每组 180 次 requestAnimationFrame，用 performance.now 记录实际回调间隔，去除首个间隔，每 12 次回调在无覆盖与冬季林冠、地面、坡雪、半冰和冰上雪 7500 之间切换，最后复原。另做五个完整覆盖与复原周期，逐次断言网格、材质、三角形和顶点数恢复。下表为复现包 results.txt 的采样。

| 场景 | 帧间隔中位数 / P95 / 最大值，毫秒 | 每帧 WebGL2 绘制调用 | JS 堆采样峰值 / 释放后，MB | 常态 / 覆盖 / 环境切换峰值三角形 |
| --- | --- | --- | --- | --- |
| 混合 | 16.7 / 29.5 / 39.9 | 3–28 | 200.6 / 8.6 | 130840 / 124144 / 251779 |
| 水域 | 16.6 / 17.8 / 31.6 | 2–5 | 113.1 / 7.0 | 28083 / 45144 / 71317 |
| 窄屏水域 | 16.7 / 17.7 / 22.9 | 2–5 | 106.6 / 7.2 | 28083 / 45144 / 71317 |

- 混合场景批量换版时网格与材质各从 39 升至 62，换完恢复 39。新旧共存采样峰值 257735 个三角形、497445 个顶点。在 Geometry.build 返回时采样场景。顶点位置和颜色按 7 个 float32、三角形按 3 个 uint32 粗估原始缓冲约 17.0 MB，不包含其他属性、纹理、驱动分配或重复缓存，不能当作实际显存。
- 逐帧堆值用开启精确内存报告的 performance.memory 采样，强制回收后用 CDP Runtime.getHeapUsage 量取。混合场景切换前 28.4 MB，循环后 29.3 MB，释放后 8.6 MB。关闭后四个三维引擎实例归零。堆峰值与回收值口径不同，未证明长时间运行无泄漏。
- 再次从复现包运行，三组 P95 为 29.2、17.7、17.6 毫秒。混合场景同时更新五视图时存在超过一帧的停顿，不能据此承诺稳定 60 FPS。未测试手机真机、全设备档位、显存实占、长期漫游、公网延迟或正式业务路由下的全链路负载。未设上线阈值。
- 工作区根 `npm run check` 通过类型检查、生产构建、196 项测试与 ABI 快照，仍有 Vite 包体及循环分块优化警告。web/src 与 world-node/src 的程序文件未直接导入 assets/system 或 assets/organizations。保留静态图标与可信入口，资源请求由 sceneResources.ts 发起，分发仅使用 schemas 校验器。完整平台、独立仓发布、玩家投稿、治理、正式气候与美术重制另计。
- 收尾复核通过。根目录 `node --import tsx --test web/test/{asset-boundaries,boundaries,cottage,resources,trees,landscape,water,preview,public-assets}.test.ts world-node/test/resources.test.ts` 为 58/58，属于全量测试的子集。Prettier、`node scripts/check-directories.mjs`、源码指南相对路径和锚点、docs 的 `python3 .github/check-links.py` 与两仓 `git diff --check` 通过。交付复现包 SHA-256 为 `3e9c859dc0f7a3509a6753999d78c86a940838a15fe7401fbb1876a6ebc8aa67`。

## M003 本地拆仓复验

2026-12-21 · [恢复和历史](../devops/README.md#ops-0006) · [素材](../assets/README.md#ast-0012) · [节点](../world-node/README.md#wn-0012) · [客户端](../web/README.md#fe-0014)

macOS Apple M5，Node 24.18.0，npm 11.16.0，Chrome 159.0.8154.60。verify 从各历史基线全新检出，覆盖候选的非忽略文件和显式提供的私有包。未提交，不能直接用历史末端号复现。assets、world-node、web、my-ai-world 分别核对 144、29、166、26 个文件，父目录无 node_modules。各自 npm ci --ignore-scripts，三模块 npm run check 和主仓 npm test 通过。主仓 npm run check:game 复跑通过。Web 构建仍有分块大小和第三方依赖警告。

复测包位于仓外 artifacts/replay。local.mjs 沿用第十一、十二轮断言，从 web 解析 esbuild 与入口，从节点安装包运行成品工具。在 verify 执行 node ../artifacts/replay/local.mjs 和 node ../artifacts/replay/navigation.mjs。证据见 artifacts 下 verify-replay.log、verify-nav.log、before.sha256、unchanged.log、rebuild.log。

| [M002 条件](../assets/resource-packs.md#m002-最终验收) | 本机复验 |
| --- | --- |
| 01 | 两批摘要与第十一轮相同，HTML 重建逐字节相同。375 宽下 73、81 张图可解码，无脚本、外部请求或横向溢出。仅替换官方成品，首页与五视图画面均改变。229 个应用构建文件在更新前后及再构建后摘要一致。 |
| 02 | 复跑 trees、模型与地图测试，覆盖缺层降级、稳定身份和隐藏边界。五视图刷新通过。 |
| 03 | 固定样本复跑季节树形、干湿、坡雪、冰雪消退与地图选择测试，环境往返后快照一致。 |
| 04 | 首批下载 14，更新只下载新增 11，预热和环境切换额外下载 0。坏件、旧版、迟到响应及释放按模块测试与浏览器断言核对。 |
| 05 | 小屋、树木、地表、矿石、山体、水域沿用现有格式。混合、纯水、窄屏水面实测见日志。扩展图元和交互仍需程序支持。未实测实体手机或逐一人工比对 24 款人物。 |

1280 和 390 宽均由首页进入 /vara，显示创世程序离线，钱包面板可打开和取消，无 POST 请求或页面异常。未验证在线地图、真实签名与交易。仅为本地复测，未执行正式交接。

## M003 公开交接复验

2026-12-21 至 22 · [公开交接](../../development/devops/README.md#m003-公开交接) · [主仓清单](https://github.com/BuildAIWorld/my-ai-world/blob/c37b3df/repositories.json) · [联合 CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/50840328542)

BuildAIWorld 四个仓均为 public、main。assets 9190f96、world-node 86f37cd、web 8db8f1e 和主仓 c37b3df 分别 2、17、92、9 项通过。独立主仓测试与联合 game 任务均通过。Vara 源固定 d38025c。此前 Linux 上两份消费仓 CI 因文件权限影响 npm 打包摘要而中止。用 022 重现，编排工具 efe5b75 固定构建进程 umask 为 077 后复验通过，摘要检查和消费锁均保留。没有上传包或发布 npm。

本机在独立临时目录重新检出公开三仓及主仓。blockchain 用本机固定提交副本，未拉取 docs。用 npm run checkout:game、npm run setup:game 指定新输出路径、npm run check:game 和 npm test 复验。远端重建包与 game.json 一致，公开版 M002 两批五视图复测通过，更新下载 11 个新正文，预热后 0 个。临时复验日志见仓外 artifacts/remote-main.log、public-replay.log 和 public-nav.log。

本机 5173 已被使用，未停止其他进程。独立构建版用 3017 端口，启动隔离 Gear 2.2.1 DEV，校验创世哈希。健康检查通过，带 Accept text/html 的 /vara 与构建首页逐字节相同。Chrome 从地图进入 /vara，显示 Vara DEV，打开并取消钱包面板。已结束本轮服务。未部署游戏创世合约，未验证真实钱包、签名、交易或完整链上玩法。

父仓 340 份文件摘要、暂存与工作区补丁及状态均与恢复点相符。组织主仓原检出快进至 c37b3df。原父工程三个目录仍属个人 Git，日常独立开发应在共同父目录为空的新布局开始。个人仓公告待单独确认。

## OPS-0007

2026-12-22 · Node.js 24.18.0、npm 11.16.0、Chrome。官网默认构建 npm run check、npm run test:browser 通过。按仓库变量重建后，本地以正式域名模拟页面请求验证桌面、手机、五语、双卡和议事厅路由。公网检查见下。

[官网 dca0eb9](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/dca0eb9e24d9166493ec9fbd0df0979ffe2c9c4c) · [官网部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50848195789) · [游戏 FE-0015](../web/README.md#fe-0015) · [议事厅 CO-0006](../council/README.md#co-0006-临时公开交付)。三仓 main 发布通过。Chrome 在 1280×800、375×812 下实测官网五语和预览标识、点击进入地图与品牌返回、进入议事厅、两个厅分别直达与刷新、品牌逐级返回。桌面额外点击议事厅游戏入口，新标签打开预览地图。未观察到非预期请求或脚本异常。未验证实体手机。临时预览不含钱包登录、世界节点、交易和正式域名。

## FE-0001 隔离世界

2026-12-22 · macOS、Node 24.18.0、Gear 2.2.1 临时 DEV。采用[五份候选 Wasm 与代码摘要](../blockchain/round-4.md#bc-0407-候选构建)，独立临时副本执行 `node scripts/genesis.mjs`，只在副本生成部署配置。代码摘要逐项通过 `node scripts/check-foundations.mjs`，部署 23，schema 17，规则 1，空游戏岗位，无章程。使用公开 DEV Alice 和本地 SDK 实际签名，无正式网络操作。地址和高度只供核对本次记录，禁止移作部署配置。

- 链创世哈希 `0x93fc79b37efe4477a92c1c1fb03b58026921fc0221bc0a7331e0f88bcaea84ea`，注册中心 `0x5dbca5f17228cc5941d6e8b15cb620530e01a1b257d3a39ac2512e31cd814171`，账本与世界起源 `0xc2c84230acbbe8a1408979bd5dc96f2294ffb41bf20593a5d5f1b17d378580e9`，出生 `0xe6a9067022b684ff9abed444e6a52add2b06f571ff519f1ca6645d4a873477d9`。
- 108 格、12 个创世区。居民 1 在 9569 出生，位置版本 0。首次通勤到 9570，路费 0.00015 TVARA，Journey 复算一致。连续登记 9314 至 9305，全部揭晓后仍在 9570，版本 1。最终块 `0xba03aca9655f44dc7ea1702d7de4a50d2b4a0df20aae9c212f962c70ad2ec835` 查得 118 格，逐格支付 0.01，订单锁存 0.1。
- 购入 9305 至 9308 共 4 TVARA。9305 木材 10→8、矿石 5→4，背包先增至 2、1，开荒后归零，prepared 为真。最终块 `0xd9489a43803739be788c6a11aa538172b8e4cf6278103b5fef132a72c78f28f5`。
- 经 9314 到 9313 联合登记 9057、9056，路费 0.0003。首次检查仍在等待，最终块 `0x0f808abee20bbcc7796ad6da1a9dc3428a883f5b6cae49abc063100e5275ce09` 已结算两格。随后向 9314 通勤并故意传入已揭晓的 9057，模拟登记拒绝。最终块 `0xf1fad6f9dbb36555c6a3be073b448909129580f67879c458e7666a18f41b9b48` 确认位置版本 3，路费 0.00015，退 0.01，支付状态 credited。复用先前位置报价在签名前抛 STALE。
- 以上为 SDK 联调，未覆盖浏览器签名、手机交互、角色交接、治理、气候或工坊。重建实例时用实际揭晓格选择等价路径。

浏览器使用隔离 World Node 内存会话和五组官方样品目录，Chrome 桌面和手机视口均观察到 seasonal-1 和地表、山体、水域 verified-1。测试适配器只用于临时浏览器和本地 DEV 开发账户。桌面通过地图报价确认通勤，最终块 `0x7e9000cd84d9e1daddecea26f869b3768a8898078edf678fb5801ba4d2e31d13` 的 9313、位置版本 4 与重载后显示一致。真实扩展钱包、实体手机和公网未验。

### FE-0001 五轮联验

2026-12-22 · 第二个隔离 DEV 世界使用相同的五份候选 Wasm。通过本地 genesis.mjs 的治理演练，在工坊准入和 4 木入库后保留测试状态并生成临时 SDK 清单。账本 `0x2ee48cb12dac9e8b99aef4ddd4eb772324e7d1733eeb788c1b52ae47669f00c2`，发行者 1 工坊 `0xce3e0414c925d1720ef4de07445aa6e10764f6e4fac5f505b2c48ecc1af992a1`。只使用公开 DEV 账户和回环接口。正式仓库未保存演练清单。

链创世哈希与上一实例相同，世界起源为新账本，部署 23、schema 17、规则 1。注册中心 `0x9aab1cbb01953d9df739644527227b4b9b75f30621f8e16fe3d2acd95414e209`，出生 `0x51be8741238cbf60d069081853bac87d76f6679b3da60f193efc1a916342ffb0`，质押 `0x27e377753b225a29a77d3b0e1c8fea0bc8bdc547b5d1760e796f1a4f3a557d22`。取回前先记下最终块 `0x005400054dc604b1c15e9bdb461a723c1af4d4cd94c910c09ec2ccec79bdbd90`，随后读取 Gear 932 的状态为 G1、两个岗位均为第一代且无待交接项。

1. Chrome 手机视口 390×844 从选择出生地、角色资料、核对费用、勾选确认到签名，刷新恢复居民晨星与 9766 号地块。使用独立配置和测试签名适配。另一位居民 1 由 Alice 向 Bob 发起交接，双方订单 112648006828186080091414116482562234530、92634044417164325935787794314671396009。期间停用业务操作。签收后控制版本 2，原位置与地权 9767、木材 2、工具 1、产出 1 跟随居民。原地址仍持有质押。
2. Chrome 1280×800 选择十个相连未知格，确认从 (-90,-90) 到 (-89,-90) 一步，路费 0.00015、预付 0.1 TVARA，签名后十格揭晓。结果区保留公共地与优先购买差异，购买报价最多四格。单独通勤、纯登记、已抵达但登记被拒、过期起点和四格购买见上一世界。
3. 空章程世界未开放工坊。准入世界先验证错误审批人与过早执行被拒，工坊在 Gear 619 生效。SDK 在 632 预留订单 1，木材 4 变为 2，636 制作并签发，652 领取第一期后余额 1。重复提交同一报价拒绝。手机查看预留报价，桌面浏览器经签名在 677 预留订单 2，682 释放后木材 2，按号回查订单 1 成功。交接后以同一永久编号查原始工具。技术岗变更记录显示 809 至 903 的生效区间，现任撤销后待办为空、代次未变。
4. 实链展示了春季白天、夜间、晴与多云、地表高差，近景读取四组已验证自然资源。Chrome 960×800 在独立浏览器响应中替换展示输入，普通与减少动态各跑雷雨、雨夹雪、夜雪、停止降水，检查画面、场景和着色器错误。这些合成天气不作为真实链上降水记录。霜雪层优先级和过期采样另由单测核对。
5. Chrome 1280×800 和 390×844 进行平面、球面、拖转、返回、进入 Vara，均保留未开放大陆和指南针。调整窄屏标签避让后复测三个标记与时间显示。独立 Pages 模式构建检查通过，不含 API、游戏钱包或大陆代码。

性能抽查采用同一台电脑上的无头 Chrome，390×844 日文与 1280×800 英文，在首页、球面、第四次球面切换后和漫游各采 50 个浏览器动画帧间隔。两种尺寸各场景的中位数及 P95 均约 16.7 毫秒，活动页面各保留一个画布，未见浏览器异常。这是浏览器调度间隔，不能推算 GPU 完帧率、显存或真实手机性能。

交接完成后，Alice 在 Gear 932 仍可查询 628 锁定、928 到期的质押。使用原地址签名取回，936 的 bond 为 null，Alice 余额扣除交易费用后净增 0.752998597 TVARA。该数值是两次读数的差额，质押本金另按合约计算。

#### 从空链复现

从共同目录运行 `npm --prefix my-ai-world run preview:client`，等待显示 `http://127.0.0.1:3001/`。使用同一 DEV 创世哈希和上文的候选代码。此次新注册中心 `0x43bfda1d0576e061e36e8ff7b2c5a3b4c42e2bcf603fc9dedc6e29da1adfb28c`，账本与世界起源 `0x450d371e467f59fb233c3473a6e59424cf01800f811ad21f053d34828212fba4`，出生 `0x5c028c2fd0bab9a88a894bd23247e888072a80b8a533b58033c3ad145ddd7fbc`。普通部署无章程、无工坊授权，未复用前两次的居民或治理演练数据。

World Node 与 SDK 在高度 83 读到相同最终块 `0x937d67b666edc6daaf436c61413fb520573dba300260bd3cadb7c5be22a14e82`。部署 23、schema 17、规则 1、108 个已揭晓地块、单次上限 10。Chrome 桌面和手机视口均从首页切换球面、拖动、返回并进入 Vara。首页小屋 verified-1，地块 9119（31, -93）树木 seasonal-1、地表、山体及水面 verified-1。漫游均显示春季 06:15、多云、2.4 °C，无浏览器异常或 HTTP 失败。

退出用 Ctrl+C。需要恢复默认部署的本地构建时，从共同目录运行 `npm --prefix my-ai-world run build:client`。[启停检查及告警](../devops/README.md#ops-0009)。本轮 Web 98、Vara 76、共享包 17、Assets 3、World Node 17、主仓 11 项通过，共 222 项。未发布新版本，独立安装的公开锁定包仍需另行协调升级。

2026-12-22 · [CO-0001 至 CO-0005](../council/README.md#六轮-dev-联调) 与 [BC-0502](../blockchain/README.md#bc-0502) 在独立 Vara DEV 完成双世界查询、节点重启、浏览器测试登录与链适配层按岗交易联调。本次不覆盖个人扩展真实签批、主网或公开部署。

## 静态游戏直连

2026-12-22 · [FE-0016](../web/README.md#fe-0016) · [BC-0503](../blockchain/README.md#bc-0503) · [OPS-0013](../devops/README.md#ops-0013)。独立 DEV 已通过本机联调，待用户验收。没有发布公网版本。

1. 本机独立 Gear 2.2.1 DEV 使用回环 19945，创世哈希为 `0x93fc79b37efe4477a92c1c1fb03b58026921fc0221bc0a7331e0f88bcaea84ea`，部署 23、账本结构 17。第一轮世界 `0x77a8fda4baf47403f64687388025a1175002d036c35fd81eaf82504e6aa54721`。两位开发居民在 9054 出生，最终高度 142 读到中文和表情，190 读到字面量 0x1234。两个独立 Chrome 上下文用开发账户签交易，未注入登录签名。桌面发言后手机查收，核对本机屏蔽、恢复和刷新。
2. 位置版本从 0 增至 1，高度 229 抵达 9055。旧地块人数从 2 变为 1，新地点记录为空，旧地点报价在签名前失效。十格探索请求先返回等待状态，最终高度 246 复查第二轮已开启，回执状态 2，已揭晓数量从 108 变为 118。主动断开页面全部 RPC 连接后，旧场景保留、发言输入停用，重连后恢复并可回到地图。
3. 从共同目录运行 `npm --prefix my-ai-world run preview:direct`，在第二个临时世界 `0x76e51384903a52424d38fa8e0aa3c024acbf33bc265a6afad5ee1bf32eff8c4b` 冷启动。单独以公开 DEV 账户 Eve 和 Ferdie 在 9435 出生，106 块登记，110 块看到双方留言。另用扩展接口测试签名、等待、确认与回访。原有 3001 和 9944 服务未被替换。临时世界的地址、测试居民、坐标和区块只作为本次证据，重启会变化。
4. 在独立 HTTP 子路径 /demo/ 访问首页，进入 #/vara/land/91/-92/walk 并刷新。19 个资源文件请求成功，WebSocket 只连接 127.0.0.1:19945。访客可看两位居民和留言，没有发言输入框。此处使用本地静态文件服务，未使用 World Node 的会话、业务或推送接口。

实际公网联验仍缺可达测试网节点、对应已核验部署和有测试币的授权账户。完成测试网构建入口、离线编译与负例检查。未使用个人钱包或真实资金，未验证主网、长期拥挤负载及公网托管。后续联验沿用上述步骤，单列网络、程序、最终高度、交易与静态来源。

### 独立 Message 联验

2026-12-22 · 上述两次合并版是历史基线。本轮不改变已启动的旧世界，使用 MAW_DIRECT_ALT=1 在独立回环 19946、4178 启动。新世界 Genesis 为 `0xd36d453af4ef8609e67acc1ba028a53e42269003fbd535225d7465fbb7401b74`，Message 为 `0x4cf37a988094666706a2270dc43da908cdd405fb8abadc487b4b7c69ae03f652`。启动器核实代码与 Binding。临时 SDK 配对后单独执行 message-check.mjs，通过的测试可以在新空链上用 `MAW_DIRECT_DEMO=1 npm --prefix my-ai-world run preview:direct` 复现。演示钱包只使用本机开发币。

- 星禾和青川在 9308 格（−36，−92）出生。两笔发言的在场核验均位于 97 块，哈希 `0xacfc527aed689951bd6459224cea36d60af87d227da22f9f2f4ecefa2aa28bf0`。逐条核对控制代次、位置版本、区块时间 1797897804001 毫秒和原文，两条均匹配。分页与邻格空结果通过。
- 在该隔离环境分别提交地点不符、代替另一居民、控制代次错误、旧序号及位置版本错误的测试消息。五笔均进入程序队列，107 块复查原地与邻地记录均未变化。
- 两个独立浏览器上下文复验。钱包调用目标为上述 Message 地址，网页分别进入等待和确认状态。手机接收包含表情的原文并显示链上时间，屏蔽和刷新恢复通过。独立 /demo/ 子路径回访读取两个模型和 19 个静态资源，只连 19946，无业务服务请求。
- 另一名本地测试居民在 148 块向 55580 格留言，通勤至 55579 格后原地报价在签名前失效。第 161 块新发言仍属同一编号，位置版本从 0 变为 1。162 块复查两个地块各自只保留当地发言。
- 合并版的旧记录没有导入。未向测试网或主网发起交易。当前公开测试网缺项见 [OPS-0013](../devops/README.md#ops-0013)。

### 慢响应与重连

2026-12-22 · [FE-0016](../web/README.md#fe-0016) 复用 4178 的独立 Message 世界。用 Chrome 访问 `#/vara/land/-36/-92/walk`，只将真实 DEV RPC 中 Activity 和 Messages 的回复延迟 5.5 秒，保留区块订阅原速。改动前最终高度 313 至 317 共放行 8 个延迟回复，仍显示 0 人且无留言。改动后 377 块已显示 2 人、3 条留言，到 380 块仍一致。独立 SDK 在 385 块 `0xc61b34d24de0be3e5203b7f79579b955c02265939d0f50756b5d391289b19858` 读到 9308 格的居民 1、2 及留言序号 3、2、1，居民 3 在 55579 格。

390×844 访客视口断开两条链连接，原有留言保留。重连后核对名单、留言内容与次序，访客无发言框。只连接回环 19946，未访问业务服务或外站。全程只读，未重建世界。公开测试网默认域名仍返回 ENOTFOUND，备用 WSS 对创世查询返回 Unknown network，未作公网验收。

## M004 客户端联验

2026-12-22 · [BC-0607](../../planning/boards/blockchain/README.md#bc-0607) 与 [BC-0608](../../planning/boards/blockchain/README.md#bc-0608)。使用[候选清单](../blockchain/M004-dev.json)、[Web 工作树](../web/README.md#m004-客户端联验)和 [Council 工作树](../council/README.md#m004-客户端联验)，两客户端未提交。Node 24.18.0，Gear Development，Chrome 桌面版。持久链只读和拒签，真实发送只在临时 DEV 执行。

1. 在 blockchain/vara 对已有清单运行 `npm run foundation:browser`，启动 `npm run node`。首次创建按[本机部署](../blockchain/M004.md#bc-0608-本机-dev-候选部署)执行。
2. 在 web 运行 `MAW_FOUNDATION=1 npm run build:static`，在 council 运行 `MAW_FOUNDATION=1 npm run build:council`。回到 blockchain/vara 运行 `npm run foundation:clients`。测试只预览本机构建，退出后关闭两个预览端口。
3. 抓取 Web 查询 World 地图所在最终块，让 Council 按同一哈希读取。两次验证分别为 35,391 和 35,454。后一次为 `0x3f7624d527154953e9ba36c44f25565ef1de5e1749897e81291dfbf72c8d63f6`，两端均为 108 格、0 居民。游戏显示 12 个发源地及天气。断开 Web 回环 RPC 后无签名入口，重新连接后重读成功。
4. Web 出生确认发往 Resident `0x9c892ec8313ec83525274392105859702ac84961ed98405e034b6d1be5fa3f47`，附款 1 TVARA。Council 准入提案目标为 Governance `0xcaf5f3344b29fc1c9df4c3f15589e0c51a35925d64c8fe754aab086b37d5cf50`。两处均由测试钱包拒绝交易。项目厅固定快照重载、切换账号使预览失效、错误治理代码拒绝打开通过。未使用真实钱包、主网或外部服务。

[签名与终态证据](../blockchain/M004.md#bc-0608-客户端联验)另列。以上不覆盖 A11 全矩阵、移动设备、真实浏览器扩展及默认入口退役。

第 35,681 块复测同样通过。额外检查 Web 指定测试网与 Council 缺少新清单时均停止构建。另以 TypeScript 将 Web 的钱包模块直接映射到本次 SDK 的 `dist/foundationWallet.d.ts`，源码与测试共 0 个诊断。原测试的占位文本已替换为区块哈希形状的测试值，气候测试覆盖 v27。

链仓 `1a9a789` 在新临时世界复跑，通过和浏览器相同的 SDK 会话完成 6 次治理签名、16 次游戏与质押签名。行程、探索与订单终态一致。Council 查到三个账本的 5 笔游戏付款，游戏端在准入生效后完成制造，在撤销后读到关闭。签名使用本地测试账号，交易经临时节点实际执行，浏览器拒签与临时链实签是两组不同证据。

2026-12-22 · 按上述步骤复建，Web 与 Council 在 36,089 块 `0xfb92b01d847066463a5fa4433874a37484214e516babe788a5576a15516fe47d` 同读 108 格、0 居民。浏览器再验断线恢复、固定块、错误代码、换号和两处拒签通过。Web 103 项、Council 13 项测试通过。[通勤拒绝与部分成功](../blockchain/M004.md#bc-0608-行程回执与订单查询)由链端另验。

2026-12-22 · 链仓 `a6273d1`。重新构建两端，首轮 36,964 块复测负例，随后在 37,022 块 `0xb4bf6d2c7f4323baff621edc6cbe5a05ab4f9aa0e2f752d94fa475b4ca63c4f4` 同读 108 格、0 居民，出生与准入预览均拒签，断线恢复、切号和固定快照通过。游戏 SDK 和 Council 浏览器均拒绝错误网络、首块、世界和误作目录的旧游戏地址。游戏 SDK 另拒绝全零目录，Council 拒绝缺项的代码清单与错配的治理代码。没有改写持久世界。参见[同块读取对照](../blockchain/M004.md#bc-0608-地块详情与错误清单)。

2026-12-22 · [七程序与十程序入口](../blockchain/M004.md#bc-0608-七程序与十程序入口)复测。按上述方式重建两端并运行 `npm run foundation:clients`。两端在持久 DEV 第 40,290 块 `0x435ba2da558cdc424770c22321a39640bbbddfed450586a47d2e69ff0afb559f` 读取同一世界。Web 展示 108 格，出生预览向 Resident 附带 1 TVARA，Council 提案预览指向 Governance。均在签名前拒绝。切号、错误链与绑定、断开与恢复检查通过。七程序的测试使用游戏适配器，未将无章程世界作为 Council 的部署目标。

## M004 本地入口统一

2026-12-22 · [接入方案](../../development/blockchain/M004.md#web-与-council-当前合约接入) · [主仓预览](../../development/blockchain/M004.md#主仓预览入口)。链仓 `3f3e0be`，Web、Council 和主仓使用本地工作树。以下步骤取代上次的环境变量开关。保留已运行的 Gear DEV 9944 和[十程序清单](../blockchain/M004-dev.json)。

1. 在 blockchain/vara 执行 `npm run foundation:browser`，在 web 执行 `npm run build:static`，在 council 执行 `npm run build:council`。两端使用相同发行目录，部署及 ABI 均为 27。Web 对公开钱包声明检查 143 个文件，无类型错误。Council DTO 与链仓逐字节一致。
2. 在 4177 和 4178 空闲时于 blockchain/vara 执行 `npm run foundation:clients`。Web 和 Council 在最终块 41,165 `0x4b48f99ede4772fae50d1598707b1364da1b03ee5d1e1c68f25967e35a323852` 同读 108 格、0 居民。出生目标 Resident、提案目标 Governance，与上轮地址一致。登录证明、预览、拒签、切号、固定块及 Web 重连通过。错误代码、缺程序、错网络、首块或世界不符及已退役入口均未被接受。
3. 分别用临时发行副本设置 `MAW_FOUNDATION_SDK_DIR`，逐项移除对应浏览器包、改用部署 23 和 ABI 26、改变世界、删除代码 ID、重复 ID、替换为包外 ID 或指定主网。两端各七次拒绝构建。构建检查仅用于发现产物混用，真实绑定由链仓 SDK 校验。
4. 在 my-ai-world 执行 `npm run preview:direct`，在 council 执行 `npm run preview:council`，另开终端运行 Council 的 `npm run test:dev`。Chrome 验证主页游戏链接、单一世界、来源、六栏、五语窄屏、空记录和错误链接。首次连接被中断曾一直等待，现按刷新周期结束等待并允许重试，恢复连接后读数通过。游戏显示 12 个发源地，只连回环 9944。五组素材共 14 个文件的长度与摘要匹配。退出两站后 9944 健康检查通过，再启动仍为同一世界。
5. Web 和 Council 的 `npm run check` 分别通过 103 和 13 项，主仓 `npm test` 通过 13 项。Web 指定官网地址构建 Pages 成功。Council 普通站浏览器验证通过五语十种视口、启动与降级，普通构建不含本地 SDK 文件。

本轮未提交链上交易、部署或重置。当前世界没有居民，非空订单、提案和交接记录仅在有数据时检查，未在持久链填充样本。实签范围见[先前隔离验证](../blockchain/M004.md#bc-0608-客户端联验)。未覆盖个人钱包、测试网及生产网络。

## 直连钱包余额回归

2026-12-22 · [BC-0608](../blockchain/M004.md#bc-0608-直连钱包可用余额)。主仓重新启动 preview:direct，静态构建和 103 项 Web 测试通过。复用 4177 和 4178 运行 foundation-clients 浏览器检查，跳过脚本内重复启动预览的步骤。未出生开发账号面板的完整十进制余额与节点 availableBalance 一致，读余额无签名。两端仍在 41,487 块同读 108 格、0 居民，预览拒签和切号通过。另以有质押、无工坊授权的公开地址只读核验隐藏、恢复、关闭重开和超过 12 秒自动刷新，余额均相符，居民服务保持一栏。未调用个人扩展、发送交易或执行取回。

## 暂缓工坊和治理

2026-12-22 · [游戏钱包](../../development/web/README.md#居民服务)和[新建世界](../../development/blockchain/M004.md#暂缓工坊和治理)。Web 的 `npm run check` 通过 103 项，主仓重新启动 preview:direct。Chrome 在 4177 使用公开地址和拒签测试钱包，有质押与未出生账号均无服务栏或质押操作，原生余额与节点相符。桌面和 375 像素窄屏核对重开与跨块刷新。复用现有预览执行 foundation-clients 检查，出生预览拒签、断线恢复与既有 Council 同读第 41,698 块通过。

链仓 `npm test` 通过 121 项。部署选择和上传前检查覆盖缺 Message、多余角色及章程。临时七程序清单只构建游戏 SDK，Web 构建通过，缺失 Message 或混入 Council 清单拒绝。持久世界的两份公开清单校验和未变。未执行部署、重置、签名交易或质押取回，未在新七程序持久链实测。

## 直连钱包地址对齐

2026-12-22 · [BC-0608](../blockchain/M004.md#bc-0608-直连钱包地址)。主仓重新构建并启动预览，Web 类型检查和 103 项测试通过。Chrome 复用 4177、4178，在 41,832 块核对双端读取。通用地址恢复后，页头、居民面板和复制内容都与相同公钥的 Vara 编码相符。复制使用测试剪贴板。余额与节点一致，出生拒签载荷地址解码后与展示账户相同。另测同一扩展内三种地址去重、手选、重载、前缀切换保持、原账号移除断开。使用注入接口模拟与公开地址，未调用用户扩展、发送交易或连接公共链。

### FE-0020 与七程序对齐

2026-12-23 · 复用本机 9944、重建 4177。对照 87c158b 与七份代码 ID 完成[桌面与移动布局复核、六笔购地回放](../web/README.md#fe-0020-回执复核)。未改变链上数据和程序。

## AST-0019

2026-12-26 · [素材候选](../assets/README.md#ast-0019)在临时目录复制当前 Web 的 src、test、构建配置、game-dev-v29.json、index.html 与 npm 清单及锁，排除 node_modules、归档和 .local。仅在副本 npm install --ignore-scripts 候选包，npm ls 确认 game-core 0.3.0 去重。npm run check 137/137、npm run build:static 通过。正式 Web、CI 和主仓预览仍走旧素材归档与目录，未宣称已完成注册表迁移。

另跑 blockchain npm test 141/141 与 vara 下 node scripts/sdk-package.mjs（game、council、node），packages npm test 20/20 与双包隔离检查，council npm run check 22/22，my-ai-world npm test 13/13。Web 和 Council 构建均有体积警告。未重新部署或签名，未改 world-node。
