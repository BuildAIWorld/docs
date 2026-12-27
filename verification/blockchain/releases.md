# 合约与 Vara SDK 发布

## BC-0620

2026-12-27 · [版本对照](../../development/blockchain/README.md#bc-0620) · [看板](../../planning/boards/blockchain/README.md#bc-0620) · [提交 a9405c0](https://github.com/BuildAIWorld/blockchain/commit/a9405c0a5057bdd22a26a2fa3d3c6e29d25be763)。

- Node 24.18.0，tsc -b vara --force 和 npm test 通过 176 项。vara/test/councilRules.test.ts 覆盖零值、最小单位、部分缺失、标识与数值冲突、同块状态、历史与独立发言。首次隔离 DEV 验证捕获 Rounds.Status 返回类型错误，改为与现有快照共用读取，并对生成的签名表增加断言。修正后重跑全套及审包。
- .github/release.mjs pack 通过安装、条件导出和类型检查，候选完整性为 `sha512-tUwQH8hOPa+9iDLHqgvcBHso36xhShX6duKdky9exI2FkUSR0vtDHO/ax15r71cb+HQOwrMVvrIJV9YYbcvfNA==`。安装包 sdk-smoke.mjs 在已有 DEV 9944 的 Gear 40473 同块读到 v3 生效，v2 到 v3 购地费从 0 到 1 TVARA，购地、出生、转移销毁比例从 5000 到 0 基点。未签名、写链或重新部署。
- 同一提交的 [main CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52126480754) 和[只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52126487099)通过后，按授权以管理员例外创建 vara-sdk-v4.4.0。[标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52126682138) 和[正式工作流](https://github.com/BuildAIWorld/blockchain/actions/runs/52126682182)首次通过。核对公开归档、来源证明的标签、工作流和提交及 verify 独立安装摘要一致。

## BC-0619

2026-12-27 · [项目厅免签选址](../../development/blockchain/README.md#bc-0619) · [看板](../../planning/boards/blockchain/README.md#bc-0619)。[提交 116b000](https://github.com/BuildAIWorld/blockchain/commit/116b000820da9a05ca2cfc6561133e74c97757f1) · [授权](../../development/devops/README.md#ops-0020)。ABI 31 和地址簿修订 4 不变。

- npm test 通过 170 项。vara/test/councilSession.test.ts 通过独立严格类型检查。内存扩展验证仅 signPayload 即可选址，预览不签名，原始地址提交只请求一次，重复提交被拒。覆盖显式旧登录挑战及无效证明、过期预览、账户变更与撤销、异步断开、拒签、签名人和调用变化。council.test.ts 验证只读世界不能选址。未以真钱包执行旧登录或签署交易。
- .github/release.mjs pack 验证独立安装、普通与 DEV 条件导出、NodeNext 类型，候选完整性为 `sha512-2mYCScRUPKeMYcEBObopOPySk9eu5xiRL0pbXwyY7ulhTmLHgKDPhkEC0ZAdes0pmHZFd7NucKv7e4/jtPuiKA==`。sdk-smoke.mjs 复用回环 9944，Gear 39334，规则 v2，三个入口同块核对通过。
- 在候选安装环境注入只提供账户列表和拒签函数的模拟扩展，用公开 G1 负责人和合成普通地址分别选址。Gear 39336，prepareRuleSchedule 准备父版本 2、建议高度 39468，修改探索费的 scheduleRules 预览返回正确账户和高度。普通账户同一输入返回 NOT_AUTHORIZED。两次合计零签名请求，不调用 submit，无链上写入。
- 同一 main 提交通过 [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52119651210) 和[只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52119664182)，演练摘要与本地归档一致。管理员创建受保护标签 [vara-sdk-v4.3.0](https://github.com/BuildAIWorld/blockchain/tree/vara-sdk-v4.3.0)，远端提示使用管理员例外。[发布作业](https://github.com/BuildAIWorld/blockchain/actions/runs/52119904310)成功。[标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52119904354) 通过。首次 verify 查询到元数据，下载 tgz 时返回 404。公开归档可下载后核对 SHA-512 与候选一致，只重跑 [verify](https://github.com/BuildAIWorld/blockchain/actions/runs/52119904310/job/161165271076)，第二次正式回读及隔离安装通过。仅发布一次。[npm 4.3.0](https://www.npmjs.com/package/@myaiworld/vara/v/4.3.0) 的来源证明列出同一标签、工作流及提交。

## BC-0618

2026-12-27 · [排程准备](../../development/blockchain/README.md#bc-0618) · [发布授权](../../development/devops/README.md#ops-0020)。链仓 [630bf8b](https://github.com/BuildAIWorld/blockchain/commit/630bf8b885479a97fc0e232dfd42872077d600e5)，Node 24.18.0，npm 11.16.0，复用 ABI 31、地址簿修订 4 与 9944 DEV。

- npm test 通过 160 项。vara/test/councilManagement.test.ts 新增 5 项，核对两类下限、120 块余量、u32 和有效期边界、已有排期、过期父版本、随机失败、同草稿复用、权限和预览过期。
- .github/release.mjs pack 校验 4.2.0 归档、隔离安装、两种条件导出与 NodeNext 严格类型。SHA-512 为 `sha512-mskAdszqGLzgrjt9mDoV/G8M0Zf7C5MUC9wFw0n0i2POuWD+eY9B1gemSu0r5oYFuP3TTKLU5Z4ZUG6pJ7BFfw==`。Chrome 分别加载隔离安装的普通和 DEV 浏览器入口，验证随机标识、冻结结果和重新计算。
- sdk-smoke.mjs 使用已安装候选与真实快照，只读核对 Game、Council、VaraReader。Gear 38523，父版本 1，公告期 12，最早 38535，建议 38655。没有签名或链上写入。
- [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52114893016) 与[只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52114900986)均通过，指向 630bf8b。演练归档的 SHA-512 为 `sha512-mi86r7GHADuZ6KpPSXMYSdE7p56VY5QfF9KmRWHzwD4evLy8BL4cV4+pj6GdAh4EcIWGmSLBLdFWQWO7SkJeEA==`。初次本地增量构建与演练有差异，逐一核对 40 个文件，只有 3 个声明文件的 11 行联合类型排列不同。完整重编译后本地归档与演练摘要一致。管理员创建受保护标签 vara-sdk-v4.2.0，远端提示采用管理员例外。

- [标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52115226091) 和[发布与回读](https://github.com/BuildAIWorld/blockchain/actions/runs/52115226096)通过。仅发布一次。前两次 verify 在元数据可见后下载 tgz 遇到 404，本地初次复装命中缓存。待公开下载成功并核对演练 SHA-512 后只重跑 verify，第 3 次通过。[npm 4.2.0](https://www.npmjs.com/package/@myaiworld/vara/v/4.2.0) 来源证明指向同一标签与提交，正式归档摘要与演练一致。

## BC-0617

2026-12-27 · [统一账户标识](../../development/blockchain/README.md#bc-0617) · @myaiworld/vara 4.1.0 已发布并通过回读。沿用 ABI 31、地址簿修订 4 和原有 DEV 9944。Node 24.18.0，npm 11.16.0。

- 链仓 npm test 通过 155 项，含 vara/test/address.test.ts。验证钱包别名、缩写、无效校验和、错误长度、空席位、同账户重复成员和候选待办。SDK 的 SS58 编解码集中到 vara/sdk/address.ts。
- .github/release.mjs 的 pack 模式通过归档白名单、精确依赖、空项目安装、普通与 DEV 条件下三入口样例和严格 NodeNext 类型检查。另用 esbuild 构建普通浏览器入口的地址样例，Game 与 Council 输出均不含 DEV 世界根地址及起源标识。本地归档为 `sha512-WFFyWMLJaRdcp4YhGekFRGO/WSyel3omFAgTb655szEsVOwZ5e64yLVHFvKWdmXWj1Slj3UwpYFehuiBINfmeA==`。
- 在隔离安装运行 vara/scripts/sdk-smoke.mjs，Gear 34888 的 Game 与 Council 同块读取、创世账户 Hex 与 Vara SS58 职责一致，未登录预览仍被拒绝。Gear 34892 再核对通用 SS58、Vara SS58 和 Hex，G1、技术审查、金库和财务组及候选操作一致。未发起钱包签名或交易。
- [提交 52b39ac](https://github.com/BuildAIWorld/blockchain/commit/52b39acd9b0c4574efdbf96d306b56df04ef22a4) 的 [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52094232881) 与[只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52094233829)通过。首次增量打包与演练有五份类型声明的顺序差异。强制全量构建后逐一比较 39 个文件，压缩归档与演练一致。
- 管理员创建 [vara-sdk-v4.1.0](https://github.com/BuildAIWorld/blockchain/tree/vara-sdk-v4.1.0)，[标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52094502091) 通过。[发布与回读](https://github.com/BuildAIWorld/blockchain/actions/runs/52094502036)已通过 OIDC 发布，正式构建与演练摘要均为 `sha512-4Hm9jIbyAVX/HZycBEkpLDaNDwyYbEyoh5ToO5jBZ5a07M8nXKppgIeVzcrdCKtir6e5UHK8zQDXDWfa714bUg==`。首次与第二次 verify 在元数据可见后遇到归档 404。未重发。公共压缩包可下载后与演练包逐字节比较相同，仅重跑 verify，[第三次独立安装与类型验证](https://github.com/BuildAIWorld/blockchain/actions/runs/52094502036/job/161084084774)通过。本机以空 npm 缓存复验成功。[npm 正式版](https://www.npmjs.com/package/@myaiworld/vara/v/4.1.0)的来源声明与标签、提交、工作流和 SHA-512 一致。见[消费端验证](../integration/sdk.md#bc-0617)。

## BC-0616

2026-12-27 · 单钱包 DEV，复用 9944，未重置。先完成[候选验收](README.md#bc-0616)，再以原单钱包创世身份启用全新 ABI 31 世界。Gear 26985 激活，11 个程序、签名、代码、反向绑定与单人治理核验通过。初始 108 格，无实验订单。旧世界及数据保留。

- [合约 c89f2c3](https://github.com/BuildAIWorld/blockchain/commit/c89f2c3f83e0f5fc0afd8874c9d876770e324beb) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52052047879) · [vara-contracts-v31-solo](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v31-solo)。四份附件 SHA-256 均与本机原件一致。
- 世界 `0xc6a2f5d661341baecd6069f8d73429cda9345512e5e5a8843d96963688e702f3`，注册表 `0x31d9a77323ac295227e2092aef0a85016a4b07639678de75f025fbd05e58f386`。地址只作为链仓验收证据。
- [SDK 91c8243](https://github.com/BuildAIWorld/blockchain/commit/91c82436914ecc534475fb9001d77e0bd1e30e59) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52052884979) · [演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52052887723) · [vara-sdk-v4.0.0 发布及回读](https://github.com/BuildAIWorld/blockchain/actions/runs/52053057900)。152 项测试通过。核对旧 ABI 拒绝、位图字节与零尾位、限额历史、15 字节动议和回执。
- [npm 4.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/4.0.0) 的 SHA-512 为 `/oPq8VUy2QYWZzDnXXrtQYuyW1orbWFcSQmDFG2E2uHOiIj+SxsCRKBZ/LxyixKkJH4c+xOMDBSYHS6X8HPLrA==`。以 Actions 归档为准。正式包在空项目复装，三个入口共用 DEV。游戏与议事厅在 Gear 27231 同块读到 108 格、限额版本 1、同一注册表。[联合验收](../integration/capacity.md#bc-0616)。

| Release 附件 | SHA-256 |
| --- | --- |
| game-dev-v31-solo.json | `be30752fe4d1aea3493ef84d8f94d7d1f5d1869e42be3ac977eba7dac6d4ec8c` |
| foundation-contracts-v31.json | `b45db84290746fecefee6bac73f8c4e2d0e0c3b3939beb5aabe6f7c6f693c418` |
| dev-evidence-v31-solo.json | `87eb410491ad55dbdb817c575835d193bc28d4625801a6b1b8810024d79372a1` |
| vara-contracts-v31.tar.gz | `b69e45e3b152b746b00002496be80e6275620d2964bbb922f14b81ffa0eb5b5d` |

## BC-0614

[方案](../../development/blockchain/deployments.md#bc-0614) · 2026-12-27，[部署工具](https://github.com/BuildAIWorld/blockchain/commit/ba15ec93b0fe1c734f3215c04a901e90e46c0f1c)和[部署证据](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v30-solo)。沿用原 DEV 节点与 ABI 30 十一份 Wasm，未清链。部署工具阶段 148 项测试、基础清单、文档核对与本机离线签名通过。

- 创世公钥 `0xfad5248675d65c9dd468cca9d889463c5cf40a707a2646493e65e5321522601a`。同一签名人完成 15 笔交易，包括区块 24784 索引 1 创建 Pure、十一程序部署、24832 核验、24836 启用、24840 初始库存。单人代理延迟 30 块，G1、技术审核、财务 1/1 均核对通过。委员会为空。
- Release 四项附件回读摘要通过。game-dev-v30-solo.json 的 SHA-256 为 `ece88688a0815195e9317cc4bf7341158cb53045f4d98672bbcaf21ea3184f70`，dev-evidence-v30-solo.json 为 `985f416f1e7f6fc7ed0739e1f1963915a1f72a25d89bddb7e1a28ec58e8e51fd`。
- [SDK 提交](https://github.com/BuildAIWorld/blockchain/commit/f0bb254a637cd97c9513ac05d6b9360f49db602f) 149 项测试通过。[CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52041417222) 和[只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52041418919) 同一提交。两包 38 个文件，5 个类型声明因联合类型及属性排序而不同，按 TypeScript 语法树核对等价，其余字节一致。演练包独立安装在块 24986 核对两个业务入口。
- [Actions 发布与回读](https://github.com/BuildAIWorld/blockchain/actions/runs/52041867772) · [npm 3.0.1](https://www.npmjs.com/package/@myaiworld/vara/v/3.0.1)。首次 verify 遇到 tarball 404，确认同一版本的归档可下载且与演练摘要一致后仅重跑 verify，通过。核对公开来源证明的标签与提交、独立安装、严格类型、普通和 DEV 导出。SHA-512 为 `sha512-z7maF35PBPRbb1ytMPNLntwS1q3Zh4dipEx7tjufwwu5OFET5JBD6jYVBAK+cG9JrozEd5F/OzLfgpy7jZK1Cg==`。正式包同块核对见[联合验证](../integration/sdk.md#单钱包联合启用)。

[返回区块链验证](README.md) · BC-0610 合约、BC-0611 三入口发布、BC-0612 地址簿与独立安装。

## BC-0613

[合约提交 4eb5d3d](https://github.com/BuildAIWorld/blockchain/commit/4eb5d3d9f16dcf6cdbd149d2042af236d6554843) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/51983487567) · [ABI 30 Release](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v30)。标签与 main 提交一致。远端清单、游戏及治理共用绑定、部署证据、容量实测和十一份 Wasm 的归档均核对 SHA-256。

2026-12-27 · [六阶段方案](../../development/blockchain/capacity.md) · [联合验收](../integration/capacity.md)。Node 24.18.0、npm 11.16.0。单一 9944 DEV 沿用 ABI 29 首块，ABI 30 新建独立注册表和十一程序，未迁移用户。World、Land、Governance、Registry 的代码摘要变化。World 装载 424963 / 524288 字节，剩余 99325，超过项目体积预警线。实测仅代表本次状态和运行时，不能据此推算长期容量。

- 合约构建逐项对照十一份清单、服务顺序和调用头。链仓 144 项、历史 ABI 快照、World 42 项（另有一项既有诊断未跑）、Land 12 项、Governance 15 项通过。离线覆盖 21 格、65 格次、第九人和九格购地拒绝，变更时已开轮与已收款订单保留原约束。G2/G3 用真实决策服务、测试时钟和消息记录器验到派发，检查技术复核、双票、任期、公示、目标与防重。没有推进共享世界的治理阶段。
- 读回所有上传、初始化参数、反向绑定、权限、三账本价格和公示版本。G1 于 Gear 14681、14708 排期，分别在 14702、14729 切换到 10/32/4/4 和 20/64/8/8。各检查切换前、当块和后一块。模拟拒绝越权入口、越界和负责人直接写 World。
- 八名开发居民分别报 20、12、8、8、4、4、4、4 格。14757 读回 8 人 64 格次，14766 结算，Land 从 108 增至 172 格，木矿由 1324/548 增至 1955/783。逐格核摘要且重发两批不重复入账。下一轮 8 格次争 6 格，退回 20000000000 基础单位，累计 178 格、2024/801 木矿。
- 256 步八目标、优先位 255，路费 59050000000。错价一单位全退 8059050000001，正确报价 8059050000000 全部成交。重试不再移动或重复扣款。14766、14789 两个结算块的实际 Gas 分别为 32230675633、8951428760，对应 22、9 条消息。14794、14798 两个购地块分别为 12695112281、14953475451，对应 10、11 条消息。Gas 按整块银行到财政的转账及倍率折算，可能包含同块其他操作。没有验证八人各 20 格同时准入、公网或旧账本迁移。

[SDK 提交 956bf28](https://github.com/BuildAIWorld/blockchain/commit/956bf28a3e0c69c888de49eabadff3c409bdb2f2) 的 CI 与 [Actions 演练](https://github.com/BuildAIWorld/blockchain/actions/runs/51984539691) 已通过。147 项测试及普通、直连条件类型样例通过。增量编译和干净构建的五份声明文件排序不同。用 git archive 从相同提交全新安装构建，与演练归档逐字节一致。独立安装后 Game 和 Council 在同一最终块读取 178 格、现行配置及限额版本，未登录预览拒绝。SDK 读回满轮 8 人、64 格次、余量 0。最早的排期块已被本机节点裁剪，无法在此次 SDK 检查中重放其完整状态。改用当前账本按版本逐项对照合约发布时保存的前后块记录，两个版本均一致。

[vara-sdk-v3.0.0 正式发布](https://github.com/BuildAIWorld/blockchain/actions/runs/51984923418)与公共注册表复验通过。独立安装 `@myaiworld/vara@3.0.0`，回读来源证明、锁文件和 SHA-512 `sha512-a5dXmXJ783pZABj6aozbQhSPHa8qoMifmQdgR08KmEWG/RGfbRd9bG/qJb4jQH6I7ONHp9d25ylwXAyK1GVrww==`，普通与 DEV 入口类型及执行检查通过，区块 15147 双入口核对同一世界。

## BC-0612

2026-12-26 · [单 DEV 方案](../../development/blockchain/deployments.md)已发布。已比对 `vara-contracts-v29` 对应提交 2ecb2e8 和 GitHub Release 附件。游戏清单、部署证据及程序清单的 SHA-256 分别以 e478cd3d、db31e836、1169d8b7 开头，与现有本地原件一致。复用正在出块的 9944，未启动第二节点。

[链仓 58533bf](https://github.com/BuildAIWorld/blockchain/commit/58533bff8cd08d1c27a8e96f595a1251dcaebd21) · Node 24.18.0、npm 11.16.0。链仓 `npm test` 144/144，`npm run check:docs`、`npm run check:foundations`、绑定与公开证据复核通过。单节点检查确认原演练工具在 9944 已占用时拒绝另起节点。停用旧双节点 CLI，未执行签名、重置或合约发布。

[CI](https://github.com/BuildAIWorld/blockchain/actions/runs/51970820143)与[发布演练](https://github.com/BuildAIWorld/blockchain/actions/runs/51970826710)通过。本地增量编译的类型成员顺序与演练归档不同，以该提交干净检出重新生成并与下载的演练包逐字节比对，一致。空目录安装演练归档，四入口类型和直连条件检查通过。在同一最终块 12963 对照游戏与 Council，108 格、规则版本 1，治理登录、预览及提交均拒绝。

[正式发布与回读](https://github.com/BuildAIWorld/blockchain/actions/runs/51971195402)及[标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/51971195357)通过。受保护标签 `vara-sdk-v2.0.0` 指向上述提交，由管理员创建。GitHub Actions 经 OIDC 发布 [@myaiworld/vara 2.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/2.0.0)。npm 的 latest、精确版本和独立安装均已核实。演练包、干净重建和 npm 归档的 SHA-512 均为 `sha512-gVgz9hwHheplcByI7P5itaj+ORJnBE/3WnuGk74RTCWdkkEnjN9VY1LcFuQLjOfCoa0YAE3NQvzFOhT8s+ETNg==`。

地址簿修订 1。保留 [BC-0611](#bc-0611) 的原始七程序证据。直接从正式包核对 SHA-256，`game.dev.js` 为 `a64276e3ea44b3e57d5cb52460d17b24cac34eeee7c1f322631ffc3e337a81fc`，`council.dev.js` 为 `7d5a34ebb4a51fe0f1b723af670fa26c8c49cf50c7feb7197306b580d4dc4072`。仅直连导出携带世界记录，默认条件不绑定。正式包在空目录以 `--conditions=myaiworld-vara-dev` 执行 `sdk-smoke.mjs`，节点网络、玩家及只读治理均通过。两入口同一最终块 13056（`0xf34c06c8f6e9a0b528766d1f1bafb68f8ed03a62bb36b9549585df2a632cf370`）读数一致。详见[消费端联验](../integration/sdk.md#网络与世界地址簿验收)。

## BC-0611

2026-12-26 · 远端回归。73b12d8 的浅检出缺少 6852d7b 的 Genesis 与 WorldRegistry 历史源码，四项 ABI 断言失败。54a09b0 将区块链仓 CI 设为完整历史检出，保留只读权限与原断言。本地 npm test 141/141，[GitHub Actions 复验](https://github.com/BuildAIWorld/blockchain/actions/runs/51927327188)通过。未改变合约、SDK 及链上状态。

2026-12-26 · [SDK 方案](../../development/blockchain/README.md#bc-0611-三入口-sdk) · [联合验收](../integration/sdk.md#共享-sdk-分阶段验收)。依据下方 ABI 29 Release，执行 `node scripts/sdk-bindings.mjs`、链仓 `npm test`（141 项通过）、`node scripts/sdk-package.mjs`、独立目录 `npm pack`。包 34 个文件，仅 3 个 JS 入口、声明、说明、许可证及元数据。构建检查三入口依赖图、排除历史部署地址与互相引用的业务实现。两端 esbuild browser 目标均通过。仓外 Node 24.18.0 使用 TypeScript strict、NodeNext、ES2023 检查 sdk-types.mts。初次完整检查发现 Polkadot lookup 缺声明，补入仅类型增强后无需 skipLibCheck。

候选包 sdk-smoke.mjs 实测游戏块 531 共 108 格，治理块 532 共 235 条方法，版本 2 的探索 0、出生 2、通勤 0.0002，实际发言窗口 7 和 150，查询第 1、2 版成功。早期候选在状态裁剪前验证 H−1 和 H，最终候选复验采用当前块下的历史版本查询，不声称能取回被裁剪快照。七程序可读且拒绝登录。错误网络、代码、ABI 28 和无效组被拒。Node 入口无浏览器全局对象，状态读取、地址规范化、验签、被改消息和不可达 RPC 用例通过。未在 world-node 中接入。

DEV 公开清单使用 scripts/sdk-pins.mjs 从验证记录提取并与 GitHub 合约发布证据比对。game-dev-v29.json SHA-256 为 `e478cd3d9030de1440e88d81efa24b7f78749f52e9eb81edfd67bc056a63ec63`，council-dev-v29.json 为 `e3d8bcc4d2101cccb5b142bc8e7b1a9372fd844d6740730b06e59600d6f54001`。仅适用本轮隔离链。旧包及 ABI 28 留在原环境，首发无上一 npm 版本。

[SDK 标签 vara-sdk-v1.0.0](https://github.com/BuildAIWorld/blockchain/tree/vara-sdk-v1.0.0) 对应 d425288。两个公开 JSON 已附在合约 Release，GitHub 回读摘要一致。独立临时节点运行 `npm run foundation:wallet-check`，16 次游戏签名、五笔有付款的订单、治理授权与撤权、发言、出生、通勤、购地、探索、交接、质押、采集与工坊发放通过。最后确认块 `0x3ede833f2897ec8c8c5dc255c65ac43a8c617d3c15e646198ae3fea62fccf66c`。此脚本验证链仓适配器，npm 包独立样例只读。发布候选 SHA-512 为 `VbI+t9FzkzAOOxIPn5OduupzE3ZrXzetkPWDYBnJJCBrSm0eNVt1V0k88ZZIH2S4iKc1A9WO9A+EyLqXka8ALg==`。[npm 1.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/1.0.0) 已发布。经历临时占位和包下载 404 后，仓外空项目用空 userconfig 安装准确版本，摘要一致。严格类型、两个浏览器打包、Node 和游戏块 728、治理块 729 的独立样例全部通过。

## BC-0610

2026-12-26 · [方案](../../development/blockchain/README.md#合约先行与共享-sdk) · [联合验收](../integration/sdk.md#共享-sdk-分阶段验收)。基于 blockchain ff0d3d0，Node 24.18.0。旧版十一程序检查通过。首次候选检查拒绝过期的治理方法头，按生成结果核对两处跨程序调用。再次生成候选并独立运行 npm run check:foundations 通过，Resident、World、Land、Message 和 Governance 代码 ID 变化。Resident 221545、World 249887 原始字节超过项目提示值，需核对实际装载上限。链仓 npm test 138 项通过，含元数据负例。Rust 135 项通过，原地形大样本 1 项忽略。隔离节点两套世界读回通过，Resident 与 World 装载分别为 368504、417170 字节，均在 524288 以内。

[合约发布 2ecb2e8](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v29) 的清单、Wasm 压缩包与 dev-evidence-v29.json 已核对远端 SHA-256。文件列出七程序和十一程序的 18 笔上传、地址、代码与最终块。治理排期交易所在块 0x24fc5e010d8b5e4205d4490905981f85e5671136e48ffc023c883d58ac1eeec7。轮询漏过 141 后改为沿已最终确认的父块回查，无重发。三账本 140、141、142 依次返回版本 1、2、2，旧版、排期、零和越界编号读回符合预期。冷却与证明窗口在排期送达后已为 7、150，早于定价切换，须读取实际值。未验公网、旧数据迁移或客户端。
