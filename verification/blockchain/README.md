# 区块链验证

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

## BC-0503

social-build.mjs 执行 88 项单元测试和 11 项集成测试，原地形大样本测试按既有标记跳过 1 项。普通与新增服务头逐字节核对通过。blockchain 工作区 85 项测试和 check:docs 通过。neighborhood.test.ts 和 static-game.test.mjs 覆盖网络、字节数、负坐标、分页、重复编号、消息游标与清单拒绝。签名发言支付网络费用，附款为零，查询与冷却见合约测试。没有迁移旧世界或提交公网交易。

2026-12-22 · [独立 Message 联验](../integration/README.md#独立-message-联验)。前述 303603 字节合并版只作历史记录。当前 Genesis 可选构建 300671 字节，代码 ID `0xdadb07bf283010a2bf78a9df781243c93fc3357182457fabf873c617ab64d46a`。Message 独立构建 104958 字节，代码 ID `0xa94d05647b6d54cb281f58f11608640a2b6b3dac40894ca26343b12976e77960`。Genesis 88 加 11 项测试通过，原有一项大样本继续跳过。Message 3 项通过，SDK 和工具 86 项通过，交叉服务头、ABI v26 与五个标准程序摘要复核通过。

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
