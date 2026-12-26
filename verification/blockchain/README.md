# 区块链验证

## BC-0611

2026-12-26 · 远端回归。73b12d8 的浅检出缺少 6852d7b 的 Genesis 与 WorldRegistry 历史源码，四项 ABI 断言失败。54a09b0 将区块链仓 CI 设为完整历史检出，保留只读权限与原断言。本地 npm test 141/141，[GitHub Actions 复验](https://github.com/BuildAIWorld/blockchain/actions/runs/51927327188)通过。未改变合约、SDK 及链上状态。

2026-12-26 · [SDK 方案](../../development/blockchain/README.md#bc-0611-三入口-sdk) · [联合验收](../integration/README.md#共享-sdk-分阶段验收)。依据下方 ABI 29 Release，执行 `node scripts/sdk-bindings.mjs`、链仓 `npm test`（141 项通过）、`node scripts/sdk-package.mjs`、独立目录 `npm pack`。包 34 个文件，仅 3 个 JS 入口、声明、说明、许可证及元数据。构建检查三入口依赖图、排除历史部署地址与互相引用的业务实现。两端 esbuild browser 目标均通过。仓外 Node 24.18.0 使用 TypeScript strict、NodeNext、ES2023 检查 sdk-types.mts。初次完整检查发现 Polkadot lookup 缺声明，补入仅类型增强后无需 skipLibCheck。

候选包 sdk-smoke.mjs 实测游戏块 531 共 108 格，治理块 532 共 235 条方法，版本 2 的探索 0、出生 2、通勤 0.0002，实际发言窗口 7 和 150，查询第 1、2 版成功。早期候选在状态裁剪前验证 H−1 和 H，最终候选复验采用当前块下的历史版本查询，不声称能取回被裁剪快照。七程序可读且拒绝登录。错误网络、代码、ABI 28 和无效组被拒。Node 入口无浏览器全局对象，状态读取、地址规范化、验签、被改消息和不可达 RPC 用例通过。未在 world-node 中接入。

DEV 公开清单使用 scripts/sdk-pins.mjs 从验证记录提取并与 GitHub 合约发布证据比对。game-dev-v29.json SHA-256 为 `e478cd3d9030de1440e88d81efa24b7f78749f52e9eb81edfd67bc056a63ec63`，council-dev-v29.json 为 `e3d8bcc4d2101cccb5b142bc8e7b1a9372fd844d6740730b06e59600d6f54001`。仅适用本轮隔离链。旧包及 ABI 28 留在原环境，首发无上一 npm 版本。

[SDK 标签 vara-sdk-v1.0.0](https://github.com/BuildAIWorld/blockchain/tree/vara-sdk-v1.0.0) 对应 d425288。两个公开 JSON 已附在合约 Release，GitHub 回读摘要一致。独立临时节点运行 `npm run foundation:wallet-check`，16 次游戏签名、五笔有付款的订单、治理授权与撤权、发言、出生、通勤、购地、探索、交接、质押、采集与工坊发放通过。最后确认块 `0x3ede833f2897ec8c8c5dc255c65ac43a8c617d3c15e646198ae3fea62fccf66c`。此脚本验证链仓适配器，npm 包独立样例只读。发布候选 SHA-512 为 `VbI+t9FzkzAOOxIPn5OduupzE3ZrXzetkPWDYBnJJCBrSm0eNVt1V0k88ZZIH2S4iKc1A9WO9A+EyLqXka8ALg==`。[npm 1.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/1.0.0) 已发布。经历临时占位和包下载 404 后，仓外空项目用空 userconfig 安装准确版本，摘要一致。严格类型、两个浏览器打包、Node 和游戏块 728、治理块 729 的独立样例全部通过。

## BC-0610

2026-12-26 · [方案](../../development/blockchain/README.md#合约先行与共享-sdk) · [联合验收](../integration/README.md#共享-sdk-分阶段验收)。基于 blockchain ff0d3d0，Node 24.18.0。旧版十一程序检查通过。首次候选检查拒绝过期的治理方法头，按生成结果核对两处跨程序调用。再次生成候选并独立运行 npm run check:foundations 通过，Resident、World、Land、Message 和 Governance 代码 ID 变化。Resident 221545、World 249887 原始字节超过项目提示值，需核对实际装载上限。链仓 npm test 138 项通过，含元数据负例。Rust 135 项通过，原地形大样本 1 项忽略。隔离节点两套世界读回通过，Resident 与 World 装载分别为 368504、417170 字节，均在 524288 以内。

[合约发布 2ecb2e8](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v29) 的清单、Wasm 压缩包与 dev-evidence-v29.json 已核对远端 SHA-256。文件列出七程序和十一程序的 18 笔上传、地址、代码与最终块。治理排期交易所在块 0x24fc5e010d8b5e4205d4490905981f85e5671136e48ffc023c883d58ac1eeec7。轮询漏过 141 后改为沿已最终确认的父块回查，无重发。三账本 140、141、142 依次返回版本 1、2、2，旧版、排期、零和越界编号读回符合预期。冷却与证明窗口在排期送达后已为 7、150，早于定价切换，须读取实际值。未验公网、旧数据迁移或客户端。

[M005 五轮验收](M005.md) · [原始记录](M005-evidence.json) · [地图](M005-map.png) · [行程](M005-offer.png) · [成交](M005-done.png) · [刷新](M005-reload.png)

[验收索引](../README.md) · [看板](../../planning/boards/blockchain/README.md) · [实现边界](../../development/blockchain/README.md) · [源码说明](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/README.md)

[单人创世与岗位交接](M004.md#单人创世与岗位交接) · [单人创世记录](M004-solo.jsonl) · [同机干净检出](M004.md#同机干净检出与空链复建) · [空链创世记录](M004-clean.json) · [七程序与十程序入口](M004.md#bc-0608-七程序与十程序入口) · [当前程序与依赖](M004-active-programs.json) · [七程序游戏记录](M004-static-world.jsonl)

[十程序并发与恢复](M004.md#bc-0607-十程序并发与恢复) · [逐笔记录](M004-interleave.jsonl) · [六次派发入口核算](M004.md#bc-0607-六次派发入口核算) · [费率与段长度](M004-entry.json) · [地区索引与拥挤通勤](M004.md#bc-0607-地区索引与拥挤通勤) · [宿主原始结果](M004-district.json) · [双世界分页记录](M004-district-game.jsonl) · [十程序限制与独立复建](M004-limits.json) · [栈边界隔离验证](M004.md#bc-0607-栈边界隔离验证) · [重启与退款逐笔记录](M004-stack.jsonl) · [交接后连续通勤与到期对账](M004.md#bc-0607-交接后连续通勤与到期对账) · [长历史逐笔记录](M004-history.jsonl) · [十程序派发与状态页](M004.md#bc-0607-十程序逐笔派发与状态页) · [持久页摘要](M004-pages.json) · [隔离链逐笔记录](M004-dispatch.jsonl) · [单人通勤三轮对照](M004.md#bc-0607-通勤三轮对照) · [旧版通勤记录](M004-move-social.jsonl) · [逐笔授权通勤记录](M004-move-world.jsonl) · [同块详情与错误清单](M004.md#bc-0608-地块详情与错误清单) · [部署单元规模](M004.md#bc-0607-部署单元规模复核) · [逐文件统计](M004-source.json) · [重启与重复结算](M004.md#bc-0607-中断重启与重复结算) · [七程序原始记录](M004-restart.jsonl) · [M004 客户端联验](M004.md#bc-0608-客户端联验) · [M004 新世界功能与性能验收计划](M004.md)列出对照输入和待测项。[BC-0601 记录](M004.md#bc-0601-旧版基线)含[治理组合采样](M004-council.jsonl)与[静态游戏采样](M004-social.jsonl)。[BC-0602 记录](M004.md#bc-0602-双程序演练)含[消息与限额授权采样](M004-protocol.jsonl)。[基础程序与部分部署](M004.md#bc-0603-基础程序与部分部署)含[四程序空链采样](M004-partial.jsonl)。[地权与资源](M004.md#bc-0605-地权与资源)含[七程序游戏联验](M004-game.jsonl)。[治理和工坊](M004.md#bc-0606-治理和工坊)含[十程序联验](M004-ten.jsonl)。[性能诊断](M004.md#bc-0607-性能诊断)含[隔离保留锁采样](M004-lock.jsonl)。[本机 DEV 部署](M004.md#bc-0608-本机-dev-候选部署)附[十程序候选清单](M004-dev.json)。[共置对照](M004.md#bc-0607-共置对照与接入验证)含[隔离轨迹](M004-colocated.jsonl)和[SDK 交易](M004-client.jsonl)。

从工作区根运行 `npm test` 作为基础检查。专项复测按具体记录执行，标明环境、版本、结果和未验证项。

- [M001 四轮交接单与本次复测](handoff.md)
- [正式创世前还缺什么](foundations.md)
- [通勤与探索实现进度](frontier.md)
- [Vara 世界注册与初代授权](registry.md)
- [基础世界第三轮 DEV 验收](round-3.md)
- [基础世界第一、二轮逐项复核](rounds-1-2.md)

- [第四轮 · 原生代理与基础协议](round-4.md) · [候选构建](round-4.md#bc-0407-候选构建) · [主网阻断表](round-4.md#bc-0408-冻结评审)

独立仓的 npm test 只覆盖链 SDK 和工具。[首批独立仓](../integration/README.md#首批独立仓)另核合约构建。

## BC-0501

部署 23 的位置、三种通勤与探索入口、回放及签名前复核已接入 SDK。Node 24.18.0，blockchain 根运行 `npm test` 71 项通过，`npm run check:docs` 通过，未改 ABI 或 Wasm。[隔离实测](../integration/README.md#fe-0001-隔离世界)。未更换共享工作树的默认部署。

补测天空与局地环境后共 72 项通过。最终块 `0xcc9dcba973c39bcb4a0f52d30cb7d2f3f82a992ca83fcdd6234e64ae118a1096`、Gear 234，9305 为春季白天、气温 13 °C，未揭晓的 0 号格局地环境为空。

2026-12-22 · SDK 与工具 76 项测试、文档快照和 check-foundations.mjs 的五份候选 Wasm 校验通过。新增 services.test.ts 覆盖材料、交接、质押与制作条件。实际交接、预留、领取、原钱包持有质押和技术岗在任记录见[联合验证](../integration/README.md#fe-0001-五轮联验)。本次未变更合约或调用头，未重新执行整套治理继任演练。

到期复查使用原付款地址。Gear 932 查询仍为 [628, 928]，SDK 提交 withdraw 后在 936 查询为 null，原地址扣费后净增 752998597000 个最小单位。

## BC-0502

2026-12-22 · 基于 d38025c 的工作树。Gear 2.2.1、原生 DEV 19944、部署 23、ABI 26、schema 17。npm test 通过 80 项，npm run check:docs 与 scripts/check-foundations.mjs 核对 ABI 和五个程序摘要。使用[隔离脚本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/README.md#council-dev)，不切换游戏清单。保持原程序和合约版本。本轮未重跑 Rust 全套。

- 链首块 `0xab2481b6ce3f1022c451a0b02b6a149736377930d5b7598049d4513616e6c30f`。世界 `0xcb6e213d108089afd8774079de7d4f6fe3db7a72ed2a5997c0fc7ced179a0263` 与 `0xaa0f1f9f12457798f19f6db76fa65a97e146bf281b58fdedbc6ce6bb09649927`。第一个世界完成演练，第二个世界用作初始对照。
- --survey 最终块 `0x9d8aabc1cc0168594017084721b8b68972e9956e645e8f544d5b324a3f8da00c`。--actions 分别签技术和治理批准，Gear 163 执行后仍待核实，转发后账本生效于 167。G1 交接 1 已取消。延迟 30 个原生块后付款 0.012 TVARA，交易 `0xd80881c52e6b81e47de65d60b577820b1307875cfe5c30321e42ea3512e2a51c`。
- --rotation 从 1/1 到 2/3，再替换一人，离组者不能付款。--offices 完成技术岗辞职交接 2，技术岗代次 2，原 G1 与财务不变。旧预览失效。--veto 独立两人否决付款，否决者无付款权，公告移除后不能执行。--revoke 拒绝用技术审批替代世界批准，账本于 Gear 468 停用。
- --withdraw 拒绝提前执行，财务两签撤回。原生块 532 序号 1，区块 `0xf8af298d1f92758bd8da6ff04fc675cfbcff9aecbc8fab848c141f910a35224c`，交易 `0x1cb2f1a184cd3449bfff6c006be76d9a322c3a1d12c7b0adfb40fb07090200db`。原生块 536 已无在途多签或公告。节点重启后 Chrome 重查到 MultisigExecuted 和 ExtrinsicSuccess。旧状态可能裁剪。
- --settle 两名财务成员分别签批 0.015 TVARA，公告高度 637，最早可执行高度 667。离组者以公开转发身份执行，区块 671 的交易序号 1、事件序号 3 匹配。核对签名人、调用摘要、事件所属交易、P、收款人和金额，拒绝重复执行。交易 `0x45ee0f4c34fbb6b566dbc8c594012c5493a841d9d27f64f464ac4074ff5858a8`。
- 测试签名人仅在 Node 进程中。拒签、预览后切号及签名过程中切号未提交。浏览器与未覆盖范围见[项目厅](../council/README.md#六轮-dev-联调)。

## BC-0503

2026-12-22 · [方案](../../development/blockchain/README.md#bc-0503) · [交互与交易](../integration/README.md#静态游戏直连)。Vara contracts/genesis 的 social 特性、SDK neighborhood、direct 与部署检查接入。独立 Wasm 303603 字节，代码 ID 为 `0xc722f26e65be0ada20fbef52b583cf3e8deb490fd6f0dea35aa512fd58827296`。早期产物上传超限，改为单独优化配置，重建核对摘要并实际部署成功。原普通产物复核一致。保留 ABI v26 和原有五个程序基线。

social-build.mjs 执行 88 项单元测试和 11 项集成测试，原地形大样本测试按既有标记跳过 1 项。普通与新增服务头逐字节核对通过。blockchain 工作区 85 项测试和 check:docs 通过。neighborhood.test.ts 和 static-game.test.mjs 覆盖网络、字节数、负坐标、分页、重复编号、消息游标与清单拒绝。签名发言支付网络费用，附款为零，查询与冷却见合约测试。没有迁移旧世界或提交公网交易。

2026-12-22 · [独立 Message 联验](../integration/README.md#独立-message-联验)。前述 303603 字节合并版只作历史记录。当前 Genesis 可选构建 300671 字节，代码 ID `0xdadb07bf283010a2bf78a9df781243c93fc3357182457fabf873c617ab64d46a`。Message 独立构建 104958 字节，代码 ID `0xa94d05647b6d54cb281f58f11608640a2b6b3dac40894ca26343b12976e77960`。Genesis 88 加 11 项测试通过，原有一项大样本继续跳过。Message 3 项通过，SDK 和工具 86 项通过，交叉服务头、ABI v26 与五个标准程序摘要复核通过。

2026-12-22 · [构建前检查](../../development/blockchain/README.md#bc-0503)。static-game.mjs 复用浏览器最终块订阅和访客查询。独立临时副本使用 19946 的 DEV 清单调用 verifyLiveGame，读取最终高度 465、466，游戏快照为 466 块 `0xd883e099d09e13a1ad9320947592845fb9cf66be411f820421cc1cd9c04425ff`，同块居民和留言查询通过。测试网命令 --verify 拒绝 DEV 清单，隔离副本中使用 rpc.invalid 的测试网格式清单可编译，连接失败时非零退出。static-game.test.mjs 覆盖重复、回退、跨网、断开和清理。区块链仓 npm test 87 项通过，npm run check:foundations 复核标准五程序。未使用钱包，未核验公开测试网，依赖见 [OPS-0013](../devops/README.md#ops-0013)。

## BC-0504

2026-12-22 · [重构方案](../../development/blockchain/contract-domains.md#首轮范围与验收) · [看板](../../planning/boards/blockchain/README.md#bc-0504)

改动前对照为 blockchain 的 `1c1f358`。本机 Node.js 24.18.0，链仓根目录 `npm test` 含 TypeScript 构建，87 项通过。`npm run check:docs` 和 `CARGO_NET_OFFLINE=true npm run check:foundations` 通过，ABI v26、部署版 23、账本结构 17 和五个标准程序摘要匹配。普通 Genesis 优化后 303383 字节。

在 vara 下执行 `CARGO_NET_OFFLINE=true node scripts/social-build.mjs`，Genesis 88 项单元测试与 11 项集成测试通过，原有 1 项大样本跳过，Message 3 项通过。social Genesis 300671 字节，Message 104958 字节，服务头和代码 ID 与 [BC-0503](#bc-0503) 一致。仅为改动前证据，未运行节点、签名或部署。

### 首轮拆分结果

2026-12-22 · 同一工具链，工作树对比 `1c1f358`。Genesis 的 `src/residents.rs` 接收 `register_birth`，`src/execution.rs` 接收 `execute`。通过脚本逐字比较两段源码及 lib.rs 剩余部分，差异限于模块声明、导入、位置与内部可见性。Wilderness.Enroll 和 Catalog.EnrollEdition 仍共用登记，五个公共操作调用点、存储类型和服务顺序保持原样。

- `npm test` 87 项、`npm run check:docs`、三个改动 Rust 文件的 rustfmt 检查通过。普通 Genesis 86 加 11 项，social 88 加 11 项通过，两次均按原标记跳过同一项地形大样本。覆盖出生记录、模型版本、交接、地区在场、采集防重、购地和退款。双入口来源校验及重复 nonce 分支按源码对照，未做链上端到端重放。
- 普通和 social 服务头匹配。标准检查在 Genesis 体积处停止，单独调用 checkProgram 复核 WorldRegistry、Birth、Workshop、VotingBond 全部匹配。social 脚本在 Genesis 摘要处停止，另从 contracts/message 运行锁定依赖的测试、服务头生成对比和 release 构建，3 项通过，Presence 调用头和 Message 代码 ID 匹配。
- 用 Binaryen wasm-dis 比较前后产物，两版内部类型排列和数据段均有差异。普通版前后各 789 个函数，social 前后各 805 个函数。数量相同不能证明二进制等价。以下为候选值，未修改 foundations.json、SDK 或部署清单。

| 未通过的检查 | 原字节数 | 当前字节数 | 当前代码 ID |
| --- | ---: | ---: | --- |
| check:foundations | 303383 | 303390 | `0xde7bb997a76b6dfd5cfb1fa13e4da02433d430fe6ed7032a4026d7c7784b7571` |
| social-build.mjs | 300671 | 300663 | `0x699846aee1c8956fc6ef6d44ef64be8d9d31007abc52063e979806b16b0e1516` |

构建放行待摘要评审。未部署、未测 Gas、未重跑独立演练构建和完整四轮 DEV。现有世界继续使用原部署。

### BC-0504 后续复核

2026-12-22 · blockchain 从 `1c1f358` 到 `6852d7b`，8 次提交。首轮摘要不匹配记录仍保留。经用户明确 DEV 只保留现行构建，`5ea1399` 更新普通五程序清单中 WorldRegistry、Genesis、Birth 的长度及代码 ID 和 SDK 的社交版 ID。ABI 锁及生成服务头未变，57 个 Wilderness 委托增加参数转发检查。

此前链仓验证记录显示 SDK 88 项、普通 Genesis 87 加 11 项、social 89 加 11 项、演练与工坊配置各 67 加 11 项通过，大样本地形另跑通过。隔离 DEV 身份脚本通过世界隔离、授权重放、A→B→A、退款和库存核对。未证明任意历史状态等价，也未取得完整 Gas 对照。[M004](M004.md)据此建立新对照组，不延续旧地址和 ABI 兼容要求。

## FE-0026

2026-12-26 · `npm --prefix blockchain run check:foundations` 离线重建并核对 11 个程序和生成的 ABI；`npm --prefix blockchain test` 在联合工作树通过 136 项。`vara/test/foundation.test.ts` 与 `services.test.ts` 覆盖清单、费率、规则切换、交接原单、非默认质押及零路费回执。`foundationRules.ts` 读取公开参数，`foundationMap.ts` 汇总三账本锁存额。治理调整后的完整费表及发言窗口没有公开读取接口，不以固定参数代替。未部署、未重置、未签名。[Web 联验](../web/README.md#fe-0026)

### FE-0026 持久 DEV 部署

2026-12-26 · 用户授权本机部署与重启。沿用 Gear 2.2.1 数据库，重启前后首块 `0xddd1bf5be99847009cd0e8af10e8754b7783b3b4c36fa4ae1398603869a464a4` 相同。`npm --prefix blockchain/vara run foundation:dev` 校验 11 个程序构建后，按无章程配置部署注册表、环境、目录、居民、世界、土地、消息七程序。治理、投票质押、工坊、金库不在持久玩家世界启用。旧注册表 `0x07ad18efa8d31727521dad394f0aff6b208c75a52454e95ca359ac849534d1e0` 仍处于 active；新清单改变世界标识，旧居民和土地不自动迁入。

- World v4：`0x4c9cb94c057c74771c354a55284250d904e6f63d40d1aca6970881b42115aaad`，注册表 `0xafca9ffd0b3054e4f57bddd7a9799c029c4a0da39e1fc3e1872bddcd91d41e91`，ABI 承诺 `0x3bf1009bd5161996b5cfed3fc6ef1b5232545fda59bd4a0ae7b03021e84ff838`。
- 激活块 `0x1c42a2ac28034f8d648994ccebca23f56e088b716a6ca5ed0d6fc01036b7d1b6`，初储交付块 `0x5f8a89917cf0b4a11059ffab62e2a7be5a93279d466420ca8bcea61d8e2f8e51`。高度 78222 重读，12 个发源地、108 地块，三账本核对通过，7/7 代码标识匹配。应用 ABI 28、schema 1、规则 v1，不是清单版本号。

另在独立临时 DEV 运行 `node scripts/foundation-wallet-check.mjs`，交接报价传入已展示的规则版本。11 程序世界完成 16 次玩家签名，覆盖出生、通勤、发言、购地、采集、开荒、组合探索与结算、交接、质押、预留和制作，并核对付款与治理授权、撤销。最终块 `0x7fabe272a15b460222ff031deb84de80b62efe08e40ffad1bcc91009f5e25848`。临时链已退出，不替换持久世界清单。

## 合约管理台

2026-12-26 · BC-0502 · 对应 [Council](../council/README.md#合约管理台)。Node 24.18.0、隔离 Gear 2.2.1、回环 19946。`npm run check:foundations` 重建 11 个程序、核对生成头；区块链仓 `npm test` 137 项通过。当前 `councilExplorer` 对应 228 个程序方法（按角色分别计数）：116 公开查询、31 管理写、19 游戏操作、39 程序专用、12 部署操作、11 构造器。管理写映射 34 种表单操作，另有 6 种原生代理操作。测试比对 Rust 签名并检查无任意输入通道。

隔离运行使用已逐个核对代码 ID 的本地 Wasm、`isolatedWorld` 和 `foundation-session.mjs`，首块 `0x312207bf908a19b260fa7ec047c5ced0cac29c6ee7e88a5c900ebe9daac0fbd7`。在最终块 121 和 214 分别用样例参数调用全部 116 个公开查询，无调用或解码错误；空结果不等于覆盖所有业务状态。复现入口：在 `blockchain/vara` 运行 `npm run council:sandbox -- --check`。此次分步调用同一部署和检查逻辑，没有重跑整条封装命令。

- 测试身份入金 1 TVARA、排程 0.25、财务确认；锁存 0.25、可用 0.75、已核实原生销毁 0。确认交易 `0x8d57a6044ab708a0e546c049fce13996cd7bfb2c4109aa41057998cb6c65cfc4`。
- 工坊准入提案 1、联合批准、等待公示并执行，回查原快照未执行。执行交易 `0xf95fd4ef2144ffa49291f9c6310a24c7887c55007e098d8e79291ea54b402050`。
- G1 规则排程交易 `0xde05b2ad5c16692e8d5f7d3cb8e4db62be6b924f30c7a7e5451ca914b71785c0` 程序接受。Gear 206 起观察到 v2、出生费 2、轮次窗口 9，历史仍为 v1。ABI 不公开完整新费表，探索和首售价留空，无法证明所有账本均已执行，业务结果保留待查。
- 未改共享节点及原清单。临时链已释放，哈希仅标识此次运行。投票阶段切换、接替、恢复、原生多签等未在本轮逐项实签。

## 多人世界同块只读核验

2026-12-26 · [唯一基准](../../requirements/technical/architecture.md#物理世界的链上唯一基准)部分验证。共享 DEV 七程序 ABI 28，世界 `0x4c9cb94c057c74771c354a55284250d904e6f63d40d1aca6970881b42115aaad`，Gear 79135，最终块 `0x1bfe75cdeafea7f3547d6735cc7af1b7c097c4cc624b2572f9f8cd0cc9f3c5cc`。两条独立 RPC 连接，分别用零地址和项目公开地址作为只读来源，同节点、同块读取 GeographyView.Page，核对 Territory 已揭晓数，逐格深比较 SDK conditionsAt（天文、区域与局地气象、覆盖、地表和库存）及 WorldSurface.Habitat，108/108 一致。无签名或链上写入。未覆盖跨节点、客户端缓存及乱序、渲染差异或所有结算路径，不作全面验收。
