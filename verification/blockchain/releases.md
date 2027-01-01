# 合约与 Vara SDK 发布

## BC-0640

2027-01-02 · [全地形出生](../../development/blockchain/contract-domains.md#bc-0640)。[合约 efff1c8](https://github.com/BuildAIWorld/blockchain/actions/runs/53178158858) 本机 World 74 项、Partition 8 项通过，各跳过 5 项，含满片 1,048,576 格序位测试。11 程序锁核对、199 项链仓测试、ABI 文档检查与 CI 通过。World 与 Land 安装后分别 519800、508119 字节，距 524288 上限仅余 4488、16169 字节。未压测四亿格。

- 共享 9944 独立 check-45 实例 1。公开 DEV 账户在 (−85, −85) 出生，移动后单格探索 #148132 报名、#148141 结算。创世 81 格到 82 格，四分区 82 个序位均与实际揭示集合吻合。回执无积压，木材 508、矿石 401。另用 Bob 在河流 (−84, −1) 签名出生，核对居民 2 与实际位置。一次未资助的公开测试账户提交因余额不足被节点拒绝，未入链。
- 独立 solo-45。根 `0x47edf9a4f29f66b3f2b250584e835b9a126ee4a830e9a395c1745c897082a647`，World `0xc92bb564585e252f6c10153ebf96b3ca9084a4875ca5c429e41d06a5bd28141d`。九中心两轴均为 −85、0、85，81 格、零居民。只读核对四分区 81 个不同候选，木材 287、矿石 397，资源在途为零。World、Land 持久化 6、3 页。Game Core 0.10.0 复算两世界地表 8 通过。旧世界留存，无迁移或重置。
- [vara-contracts-v45-solo](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v45-solo) 四份附件 SHA-256 回读与 tag 指向通过。[SDK 669db09](https://github.com/BuildAIWorld/blockchain/actions/runs/53178731517) 200 项测试与[演练](https://github.com/BuildAIWorld/blockchain/actions/runs/53178733590)通过。候选独立安装、类型、上版公开调用样例、同块读取、随机换格与 Council 联查通过。删除 isBirthplace 和 habitable，Territory 少一列，新增 randomBirthplace 和 TileRegion，按破坏性变化升主版本。

### Vara 11.0.0 正式发布

[发布及验证](https://github.com/BuildAIWorld/blockchain/actions/runs/53178899026) 对应 669db09 和地址簿修订 11。管理员创建受保护标签，首次获取归档 404，待 npm 同步后只重跑 verify，通过。正式包 SHA-512 为 `sha512-X3WqgET5D4/w6wNVAZ0eep8NWn3jzpAm5YfjRYqXvjAFsIc3/ewQAxYl5gE4evoiSOZcBDNqYA3w0W+hRFBWUw==`，与 CI 发布产物、注册表、三端锁文件一致。独立安装、类型检查与 DEV 联读通过（#148486）。本机候选归档摘要不同，逐文件对照 43 项，只有 6 份声明文件中联合类型成员次序不同，运行代码一致。见[三端验收](../integration/sdk.md#bc-0640)。

## BC-0639

### ABI 44 联合回归

2027-01-02 · [授权范围](../../notes/deployment.md#地表-8-正式分发与联合版本)。在共享 9944 用公开 DEV 账户部署独立 check-44 实例 3，World `0x06a12c1450df537aa832bab4ca90c27d058ac5f85d7e1f90c69f400a8e9e9347`，九中心，窗口 4、4、8。未重置节点或操作正式居民。链仓 [96fca0d](https://github.com/BuildAIWorld/blockchain/actions/runs/53172867850) 的 198 项测试、ABI 文档核对和 CI 通过。实验仓 [b35b112](https://github.com/BuildAIWorld/experiments/actions/runs/53172811812) 的 28 项测试、构建与 CI 通过。

- partition-dev.mjs --play 完成出生、购地、采集木材 1、移动到 (−84, −85) 与向东三格探索。订单 #147308 登记、#147317 结算，支付与实结均为 30000000000 最小单位。创世 81 格，木材 471、矿石 505。结算后 84 格，木材 486（地块 485、库存 1）、矿石 541（地块 541）。Land 回执无积压，在途资源为零。
- --inspect 的最终块为 `0x4f66f7420bae8d303cad3629ec3b68a1c7738a4ae1653064ecfd2a0b8b42bce7`。该次未生成河道。World 与 Land 持久化各 4 页，仅为此实例快照。未做四亿格负载验证。

使用独立安装的 [Game Core 0.10.0](../packages/README.md#pkg-0014) 与 Protocol 0.3.0 运行 partition-audit，逐项复核 84 格与累计资源。另以 diffusion44-audit 复核实例 2 已留存的十轮链上观测，364 格、2254 次比较、643 条邻边，其中跨轮 238 条。28 格河流含 25 个已接续出水口和 3 个开放出口，复核共享水口与下游水位，输出与原 A0.json 逐字节一致。未新增实验组。

### Vara 10.0.0 正式发布

2027-01-02 · 按[授权范围](../../notes/deployment.md#abi-44-sdk-发布与三端接入)仅快进至 [52d0ad8](https://github.com/BuildAIWorld/blockchain/commit/52d0ad8aea0532b2491cd8f931a9e6c9a1eb47d1)。匹配提交隔离测试 197 项、ABI 文档、类型和兼容样例通过。[CI](https://github.com/BuildAIWorld/blockchain/actions/runs/53169655312) 与[演练](https://github.com/BuildAIWorld/blockchain/actions/runs/53169667488)通过后管理员推送 [vara-sdk-v10.0.0](https://github.com/BuildAIWorld/blockchain/tree/vara-sdk-v10.0.0)，GitHub 记录受保护标签创建规则例外。[标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/53169925386) 和 [npm 工作流](https://github.com/BuildAIWorld/blockchain/actions/runs/53169925347)通过。只发布一次。前两次 verify 在下载归档时返回 404，等待公共归档可下载后仅重跑验证，第三次通过。未移动标签。

[npm 10.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/10.0.0) 及 [OIDC 来源证明](https://search.sigstore.dev/?logIndex=4697205036)。公共归档 247,955 字节与本机隔离打包逐字节一致，SHA-512 为 `sha512-EXIoXQbcPGfXEXPGj7UIcyCDTyWSpo5aYN78yMx7mAIvcj6E8qunuhT/21aTpbLvIgMgLyyO/c6aNveLx2mneg==`。全新缓存下的独立安装、严格类型、普通与 DEV 入口通过。地址簿修订 10 指向 solo-44，未引入后续研究工具。见[三端联验](../integration/sdk.md#bc-0639)。

2027-01-02 · [EXP-0009 独立十轮取证](../experiments/README.md#abi-44-全量重测)使用 check-44 实例 2。diffusion44 工具校验地表 8 及逐格累计生成量。部署存款完成后再资助。正式世界、合约和 SDK 绑定未改。

2027-01-01 · [ABI 44 本机候选](../../development/blockchain/contract-domains.md#bc-0639)，待验收。Node 24.18.0，Vara 本地 Rust 离线工具链。World 73、Land 24 项常规测试通过，各 5 项默认忽略，其中另跑下列三项。跨过旧额度的计数偏移验证抽样独立性，Land 检查同数冲突、倒序、超出单格可达增量、在途、重复投递、未交付采集和消耗守恒。边界数值测试不计为真实容量。

- World 的 export_dense_terrain 在 release 模式生成 1024 × 1024 格，含两处创世九宫格，53,248 轮，46 B/格。Land 的 verify_dense_delivery 逐格解析，24 B 累计检查点为木材 10,714,525、矿石 4,279,643。两端原文 BLAKE2s 均为 `bef7dfb5702afecbc3987ea6bb0decf7425f3177f0fb3b546676a76bc3b9dfb6`，与原样本一致。另跑 regional_ledger_load 六种活动模式至满片，验证稀疏分配、采集与供给。均为原生测试，未实际执行四亿格。
- npm run check:foundations 复建 11 个程序及 Partition。foundation-contracts-v44.json 的 SHA-256 为 `52f1219ca3a8929d5b73ee034185b685af980f6fd2f79c0d82780b6653e03e66`。相比 ABI 43 只有 World、Land 二进制变化。优化后未插桩分别 295,817 与 295,849 B，均触发项目体积预警。GeographyView 两个方法的顺序与选择器、Estate 七个选择器变化，其他路由不变。未测新版本节点插桩、Gas 和实链交付。
- 链仓 npm test 198 项和 npm run check:docs 通过。发布版 SDK 的签名清单与候选 Rust 库存逐项比较，只有 Generated 替代 Unallocated、Resources 与 Supply 的返回结构发生变化。[跨模块验证](../integration/sdk.md#bc-0639)。

### ABI 44 独立部署与合约发布

2027-01-01 · [实施与授权](../../development/blockchain/deployments.md#bc-0639)。单一 9944 Development，沿用原始链与旧实例。合约提交 560a42ce7a5f432e1a2ad2c4cb9737905974c25f，隔离快照 npm test 197 项和 check:docs 通过。[CI](https://github.com/BuildAIWorld/blockchain/actions/runs/53149359667) 通过，[vara-contracts-v44-solo](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v44-solo) 标签与提交相符。回读四份附件与本机发布输入逐字节一致，SHA-256 见 Release。仅发布公共地址簿、取证、清单和程序归档。

- 九中心按两轴 −85、0、85 排列。报名、观察、宽限分别 4、4、8 块。独立公开 DEV 测试世界 `0x5590b72795b042d95efa16e11c671fbe6d48f8e2cf843a8d298622e7cbb186ad` 从 81 格、木材 391、矿石 372 开始。partition-dev.mjs --play 完成出生、购地、采集、移动、三格探索。登记块 143282，自动结算块 143291，登记 Gas 估算 630557056677。--inspect 与 Game Core 0.10.0 逐格复算通过 84 格。累计木材 409 含地上 408 和手持 1，矿石 385，差额均为零。
- 独立单钱包世界根 `0xb6c9a0ca99f98cc1742afb55ba4151e4b2774deb1f51c917ac2cb594359f1b0c`，注册表 `0x8417549775f064e93ace4afbdeffa2ecb500dc138cf108e41332b1a224332e2b`。创世采样块 143321 和 143324。--inspect-solo 读回四分区 16、20、20、25 格，81 格原文逐格复算一致，7 格可出生。320 木材、455 矿石全在地上，无在途差额。该世界未执行玩法交易。[SDK 读链联验](../integration/sdk.md#bc-0639)。
- 节点插桩后 World 517230 B、Land 508119 B，距 524288 B 上限分别余 7058 和 16169 B。新增代码需重测插桩体积。未在 DEV 实测四亿格、长期负载或全量迁移。

## BC-0638

### Vara 9.0.0 正式发布

2027-01-01 · 按[确认范围](../../notes/deployment.md#abi-43-sdk-发布与三端接入)仅发布 SDK。合约 Release 四项 SHA-256 与本地原件一致。Node 24.18.0、npm 11.16.0，工作树 196 项通过，隔离后的发布提交 195 项通过。后者不含历史工具参数测试、旧合约清理和实验脚本。ABI 文档锁、sdk-bindings、sdk-pins、四入口审包、独立安装和类型测试通过。DEV #136932 同块确认两端身份和 81 格。

[ac8cb936ce6988454d5b5f61f25b5a7065cfe84c](https://github.com/BuildAIWorld/blockchain/commit/ac8cb936ce6988454d5b5f61f25b5a7065cfe84c) 通过 [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/53072380167) 与 [只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/53072380248)。管理员创建 [vara-sdk-v9.0.0](https://github.com/BuildAIWorld/blockchain/tree/vara-sdk-v9.0.0)，GitHub 提示标签创建规则例外。[标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/53072536439) 与 [build、publish、verify](https://github.com/BuildAIWorld/blockchain/actions/runs/53072536493) 均通过。公共 npm [@myaiworld/vara 9.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/9.0.0) 的来源证明地址可读，本机独立安装与类型回读通过。

正式 SHA-512 为 `sha512-/yRrlwzhIoU+4ZMbi0WT6iQ5WKx+yci6rJras1euL++3n7TgQyIXjr4BehAurAP8o6zJKEC90YJkJ7nzZ6LqfA==`。本机干净构建、GitHub 演练及注册表一致。下方早期增量候选有五份类型声明排序差异，运行时代码一致。8.x 的地址、快照调用样例复验通过，已删除的 witness、七项规则窗口与独立世界绑定要求升级主版本。按[接入记录](../integration/sdk.md#bc-0638)分别重建，不能复用旧签名预览。

### 正式 DEV 与 SDK 9.0.0 候选

2027-01-01 · 单一 9944，Development spec 20200。合约提交 `5d0af722547300009da1d6e743596d8b40e177de`，[CI](https://github.com/BuildAIWorld/blockchain/actions/runs/53009373530)通过。[ABI 43 单钱包发布](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v43-solo)的十二份 Wasm 合包、接口清单、公开绑定和证据下载后与发布原件逐字节一致。清单 SHA-256 为 `a862eac4a17b45235498cbadbf056053c3355dc969b68b86b07732b444140882`。公开绑定 SHA-256 为 `5b3c5222c165787d1bcb06810e00725501e352524f5b0258661637425949699a`。

- 原创始人独立部署，目录 `0x605c5955dd0287a20b1d93fcec7134bce246db9ef462aaada082f683c7aa6a23`，世界标识 `0xf8ef54ef3a19d51075da7ad73fd263f8ca534559a9eeac3746c4d365d99f8fe0`，World 程序 `0xcebb7e383513c37114299089f49927f253ab63196cf53844fd8d90ecf1d55573`。激活 #127441，九中心按横纵各 −85、0、85 排列。创世取样 #127450、#127453，四片共 81 格、5 格符合出生条件。无需外部验证程序和转发。
- Node 24.18.0，blockchain 的 npm test 196/196（含三种窗口的清退临界块）、check:docs、sdk-bindings 与 sdk-pins 通过。类型检查保留常用地址与快照调用，明确拒绝旧 witness。独立包四入口、安装及 DEV 条件只读验证通过，#127945 同块核对九中心、地表、余额、容量和治理版本 1。包 SHA-512 为 `sha512-qlHK2CotlPDGuvnC2COMNQRCoC0A5QslPIuZJJ2krx8QrNXEdSoA0i3sPciLGE9VmCV6VOzgJx/tj4u5HeE3iQ==`。
- [第二个独立测试世界](../experiments/README.md#exp-0009)另做十轮。SDK 逐轮回读封存原文，两个种子和两类活动计数逐项与离线审计匹配。未发 npm，未升级三端或迁移旧世界。未在正式世界发玩家交易，未用本轮实测证明拥塞、超时概率或生产链随机性。

### DEV 独立部署

[部署范围](../../development/blockchain/deployments.md#bc-0638)。唯一 9944 Development，spec 20200。check-43 实例 1 世界 `0xfe2f9f04fbef9f35af2aa5f53d06d9f28b40a9b1b83e6126b6eb4e388d4d9202`，81 格，8 个出生候选，四分区 16、20、20、25 格。World 插桩后 517,206 B，距 524,288 B 限制还剩 7,082 B。Land 508,281 B。公开测试账户实测出生、购地、采集、移动、探索三格。报名模拟最低 Gas 630,595,417,003。#127411 报名，#127415 封单，#127416–127419 观察，#127420 成功，支付 30,000,000,000 基本单位，退款零。历史头 `0xf0281130da2236fc13377a201878b63560eb0f538aa8500cb9ca7e2d9b0ed3d3`，独立核对 84 格与两池 6,399,999,569 和 3,199,999,508。无转发交易。

### 本地候选（部署前）

2027-01-01 · [自主探索](../../development/blockchain/frontier.md#bc-0638) · 本地 ABI 43 候选通过构建、单元测试与离线复算，待验收。现有 DEV 和 SDK 8.0.0 保留 ABI 42。未签名、部署、切换转发服务或发布。

- 在 blockchain/vara 执行 `npm run check:foundations`，十一程序与分区程序通过。对照 scripts/foundation-contracts-v43.json 与 ABI 42 positions 锁，十一份程序代码标识变化，服务顺序保留，Directory、Governance、Settlement、Rounds 的接口标识变化，删除 Rounds.Witness 和 Rounds.Submit。分区程序代码标识保持不变。原始 Wasm 大小告警仍在，World 295,817 B、Land 295,904 B、Resident 232,094 B。
- `cargo test --locked --manifest-path contracts/world/Cargo.toml --lib` 通过 73 项，忽略 5 项手工负载与导出测试。覆盖默认 (4,4,8)、下一版本 (7,2,3)、跨生效点锁定、窗口首尾、缺样与同源样本、空活动、迟到、重复、超时清退、共边、竞争和库存。blockchain 的 `npm test` 通过 195 项，含两种子固定字节、原始证据变更拒绝、创世核验与 ABI 42 SDK 查询清单隔离。
- World 的 stdiff_tests.rs 以 3 组活动和 8 组边界交叉测试 94 列响应。时间输入前 32 字节不随边界改变，固定行程与两次样本只改变业务时，名额种子、发现者与账务一致。地貌等输出允许交互，固定向量有 12 列交互。该用例检验输入分离与贡献分解，不能证明统计独立或抗操纵。
- 执行 `STDIFF_EXPORT=1 cargo test --locked --manifest-path contracts/world/Cargo.toml --lib autonomous_full_round -- --nocapture | node scripts/survey.mjs --native`，将输出交 scripts/partition-audit.mjs 和 Game Core 0.9.0 复算。本机从原生测试二进制导出并通过标准输入传递。九中心 81 格，四个模拟居民各 16 格。首单在 20，24 封单，25 和 28 取样，29 结算。共 145 条实际生成的地貌记录、两次揭晓、种子与剩余木材 6,399,999,450、矿石 3,199,999,184 一致。样本、行程和通知为合成输入，没有模拟网络最终确认。另对同一记录逐项替换活动来源、接收高度、发生高度、结果、行程高度，重复一条行程，移除首次取样及替换末次取样，8 次均被 checkArchive 拒绝。
- 既有 9944 DEV、spec 20200，九中心构造参数只读调用 gear_calculateGasForUpload。World 1,699,178,633、Land 1,646,690,124、Resident 1,550,353,709，块上限 750,000,000,000。这些值只估算上传与初始化。延迟自消息为两次取样各预留 12,000,000,000，结算创世预留 180,000,000,000、普通轮 580,000,000,000。8 人位置和动作释放共需预留 3680 亿，库存 170 亿，两个分区与一次归档共 1050 亿。该组合还剩 900 亿用于执行和其他支出。加上两次取样，首单所在块的 7500 亿上限还剩 1460 亿额度供登记、通勤与其他调度使用。更多分区或分批投递仍可能需要补送。实际调度、满轮 Gas、入片和清退仍须另行授权在 DEV 验证。样本可同源，创世与空窗可能可预测，详见[风险](../../requirements/technical/architecture.md#bc-0638)。

## BC-0637

2026-12-30 · [旧世界退出与清理](../../development/blockchain/deployments.md#bc-0637) · 本机通过，待验收。仅本机工作树。没有重新部署、重置、签名、发包或提交。旧程序、区块和本机归档保留，原客户端仍可显式访问。

- 同一最终块 #109878 核对旧、新单钱包世界。ABI 38 揭示 108 格，ABI 42 揭示 81 格，均未开轮。#109979 复核旧 World `0xc693eab7e43878a564bdb6236ef3ed859bd5c40fa988bbaf8f791dc374b3d7af` 截止为 0、待处理为空。按工作目录、完整命令和输出目标核实后正常终止旧转发进程，确认已退出。原节点和 ABI 42 转发进程持续运行，唯一 relay 的 World 为 `0x711b8781a1d6053acb0e874f614bf1df794373eb1b8ab502897a5234ec8e11a1`。未重启，新的启动校验在下次启动时执行。
- blockchain/vara/scripts 的 relay 与 contract-evidence 只接受 --solo。sdk-pins 核对发布清单、路由摘要、首块、完整绑定和 11 个推导地址。partition-dev --inspect-solo 使用正式中心。contract-release 复用同块读取，去掉隐式 ABI 32，capacity-check 显式传原实验路由。删除现行 terrain-walk 单钱包签名入口，原版见 vara-contracts-v32-solo。beacon 独立安装退出，保留分区部署所需校验。round-audit 要求 --historical-solo-38 或 --historical-check-37。刻意保留历史清单、旧地址拒绝测试、独立实验和重建材料。
- Node 24，链仓 npm test 194/194，npm run check:docs 通过。test/foundation-abi.test.mjs 覆盖旧绑定、首块错误、地址替换、少程序、中心乱序、缺 ABI 和模式互斥。实跑 relay 无参和 --check、无参取证、旧审计 --solo 和 --check、旧 beacon --install-dev 均在进入 RPC 前拒绝。未执行历史实验、签名测试或二次启动转发器。
- 归档经 sdk-pins 按发布 SHA-256 和部署日志复核。#110024 正式分区检查，四片 16、20、20、25 格，Land 81 格，积压为零，木材 472、矿石 415，资源守恒。#110037 复查 11 个程序与验签器代码、注册描述、世界、时钟均匹配。通过原始 chain_getBlock 取得 #99535 正文，逐项核对批量创建的交易哈希、签名人、代码、盐和初始化参数。节点已裁剪历史状态，contract-evidence --solo 返回 State already discarded，无法重新生成激活时完整证据。未用后续状态代填。
- [三端实际服务](../integration/sdk.md#bc-0637)复核通过。应用工作树未提交，按各仓当前已提交版本重建仍会装 7.0.0。

## BC-0636

2026-12-30 · [九中心重建和本机 SDK](../../development/blockchain/deployments.md#bc-0636) · Testing，待用户验收。复用本机唯一 9944 Development，spec 20200。保留 ABI 38，未导入旧居民、产权或余额。[SDK 正式发布](#sdk-正式发布)和[三端本机升级](../integration/sdk.md#bc-0636)已完成。

### 正式 DEV 九中心

| 对象 | 实测值 |
| --- | --- |
| 世界承诺 | `0x3ef29eebf8e20bee77ef828d1f2f5940a479f709cd9e56a562e758d84f98ff41` |
| Registry | `0x52b485c702e2a56b626fba680580cd9a1f91271ae0a22f8cf107b391a16ff1eb` |
| World | `0x711b8781a1d6053acb0e874f614bf1df794373eb1b8ab502897a5234ec8e11a1` |
| Land | `0x70f7b2d1b8981fb7a43e1446a08d62fc9d3da70d9ab2fde40ae372df1a909817` |
| 1/1 延迟 Pure | `0xade8305ae24f10f37e627fc55ff6dd2371d92fa84aaaf589b7e68fe931bd287c`，#99531 索引 1，延迟 30，原单创始人，两空席 |

#99535 批量创建十一程序，复用已核验代码和独立信标验签器。起始时钟 #99543，创世时间证据 #99555、#99557 和 Quicknet 35253712。首次投递遇到脚本循环加载，延迟加载后从原日志继续同一实例、同一脉冲。创世后转发器日志核对至上表 World，原 ABI 38 进程保留。未设置开机自启。

部署配置 `WORLD_CENTERS=[[-85,-85],[0,-85],[85,-85],[-85,0],[0,0],[85,0],[-85,85],[0,85],[85,85]]`。每个中心按槽位取时间样本，空边界不引入纬度或邻格贡献。先四条边再四个角。玩家沿已揭示共边扩张，不能另起孤岛。参考[因子检验](#清理与正交复核)。用本地 Game Core 0.9.0 独立核验信标签名、81 格地理原文及资源池。21 格符合出生条件，人口与私产均为零，首个玩家轮次编号 1。计入创世后余 399,999,919 格，无 256 × 256 填满要求。

#99612 验证四个地理片 523776、523777、524800、524801，分别 16、20、20、25 格，持久化页数 3、3、3、4。World 4 页，Land 3 页，无待交付。木材 472，矿 415，未分配池各 6,399,999,528 和 3,199,999,585。World 安装后 518,486 B，余 5,802 B，Land 507,064 B，余 17,224 B。这里的安装限制独立于运行内存。四亿为合约累计上限，未在链上生成四亿格，长期吞吐、资金和容量见[预算与未验证项](#四亿格时间与存储预算)。

[合约 Release](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v42-solo) 对应 `eba4ff9e563e9759d682d82efcba523c9185b44b`。标签、main 及两次 CI 已核对，下载四件附件逐字节匹配后再适配 SDK。摘要见 Release，公开绑定 `game-dev-v42-solo.json` 的 SHA-256 为 `c621c57a83693a51e1579199bf7e1b8b071d9de10fd4f990773b3afee855cd60`。复核使用相同中心、原私有部署日志及 `scripts/contract-evidence.mjs --solo`、`scripts/partition-dev.mjs --inspect-solo`，不重跑部署。

### 本轮合约复核

链仓 `npm run check:foundations` 通过，重新构建程序并核对锁。使用链仓本地离线工具链逐个执行 `cargo test --offline --locked --lib`，World 69、Land 24、Resident 21、Partition 7、Workshop 10、WorldRegistry 7，共 138 项通过。包括拒绝仅对角和悬空探索、创世槽位平移、地理边界连续、越过初始范围、正交交叉与重载结算。15 项默认忽略的容量或导出专项未重跑，既有[满片与百万笔结果](#bc-0635)单列。

### SDK 8.0.0 本机候选

Node 24.18.0，Protocol 0.3.0，地址簿修订 8。链仓 `npm test` 192 项通过，含 1–9 中心与无出生地拒绝、坐标与序号区分、原生签名、地理分批、历史回包完整性、优先期、采集、竞争与退款、支付、行程与治理权限。通过 `npm run check:docs`。SDK 的 `foundationWire` 与 Rust 导出的查询签名逐项对照。业务快照校验分区代码、所有者、世界、区域和同一最终块。Council 通用检查器展示合约原始响应，查已封存的业务结果用订单和轮次接口，原始活动可按序号用 Records.Lookup 查询。

独立空项目按链仓 `vara/scripts/README.md` 的 Public SDK 运行打包、审包、离线安装、严格 NodeNext 类型检查和普通、DEV 两种导出。归档 42 文件、245,110 B，SHA-256 `31cf097b18696013c14daa1c00e5c13330baf5eb8343437cbefdcdeb3a24c47d`。与缓存正式 7.0.0 比较，两种条件下 game 18、council 15、node 5、networks 2 个导出名及运行时类型均一致。旧调用示例原样编译，直连版本断言改为 42 后运行通过。两版绑定不同世界和注册表。地形版本 6 升 7，部署类型增加有序中心和分区代码，原始查询改用坐标，拒绝旧绑定。升级时隔离本地数据并废弃旧报价。

安装包在 #99984，`0x429a6a87db49d77a78f310fdfd9f8ba3bdd31fabd3e9eacc70429671eca9f4fc`，玩家与 Council 同块读到 81 格。半径 86 覆盖全部九宫格并逐格核验坐标，半径 32 中心视口读到 9 格。节点状态、规则版本 1、三账本、权限、额度、天气和地表回读通过。正式世界仅模拟创角，未签玩家单。

独立 [check-42-positions](#abi-42-分片候选实链) 用相同 SDK 源码及该实例私有绑定回读 103 格、2 名居民、3 格私产。回收后恢复 World 101、102 两轮 3 和 19 格，Land 2、3、27 单格购买、采集和跨片两格购买，后者合计 2.00835 TVARA。核对位置、通勤、邻居和探索结果。节点 Gas **估算**为创角 87,570,089,264，探索 52,163,720,604，购买 117,192,157,218，发言 33,903,055,416，移动 69,810,579,832。均未新签玩家交易。未在新正式世界逐条执行工坊、治理、故障重试与竞争交易。未发布 SDK、未切换应用。

### SDK 正式发布

2026-12-30 · [发布范围](../../development/blockchain/deployments.md#sdk-正式发布与消费)。提交 [09e9435](https://github.com/BuildAIWorld/blockchain/commit/09e9435d0303521230bc5cf1d91b0d7788747cd9) 仅含 SDK、打包脚本、测试和文档 40 个文件。独立目录安装依赖，读取本地原始 Git 历史运行 192 项测试通过。与上节增量构建相比，干净构建的 TypeScript 声明联合成员次序有差异，归一化后文件一致。以干净构建为发布基准。

[CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52578643630)、[只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52578645537) 同一提交通过。演练归档 42 文件、245,104 B，SHA-512 与本机干净构建一致。用仓库管理员授权新建受保护标签 `vara-sdk-v8.0.0`，GitHub 提示创建规则例外，未调整保护规则、未覆盖现有标签。[标签 CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52579036386) 通过。[GitHub Actions 发布](https://github.com/BuildAIWorld/blockchain/actions/runs/52579036178) 作业已上传并生成[来源证明](https://search.sigstore.dev/?logIndex=463263)。发布后本机注册表短暂返回 404，未重发。GitHub verify 和本机均已通过 [npm 8.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/8.0.0) 精确回读与空项目安装。正式包与只读演练归档逐字节一致，完整性为 `sha512-8T0SXm+3lIeP5XQAsHpML1kpSNg3XFg/Yj2IkQcJ1BbJViyTv8b5Ols6rQmUWs82oREJxK+D5NUQUmwV7QSQUw==`。独立类型样例、普通入口、DEV 入口和最终块 #100339 的 81 格及治理核对通过。后续见[三端联验](../integration/sdk.md#bc-0636)。

## BC-0635

2026-12-29 · [职责拆分与验证方案](../../development/blockchain/contract-domains.md#bc-0635)。对照为本机 ABI 41 工作树，[原有满片与账本](#百万笔账本分段与满片)和[业务交易](#abi-41-交易复验)保留。拆分前重跑 World 66、Land 20、Partition 4 项通过。满片原文 BLAKE2s-256 仍为 bef7dfb5702afecbc3987ea6bb0decf7425f3177f0fb3b546676a76bc3b9dfb6，木矿 10,714,525 和 4,279,643，Land originals 34,603,012 字节。百万笔及分段账本基线不变。新实现、重算、分片及链上验收分别记录。

### ABI 42 职责与容量

同一工作树原生运行。World 66、Land 21、Partition 4 项通过，专项负载另外执行。Node 24.18.0 下链仓 189 项及 check:docs 通过。仅 World 和 Land 两个基础程序变化，地理程序和验签器不变。旧 SDK 保持原锁。Land 不存原始地貌，按需向 World 读取 46 B 原文。地权、地上余量和居民余额分别写入。交付按累计发行数和双资源金额推进，晚到、重复和越限输入有独立检查。

1. 同 [ABI 41 方法](#百万笔账本分段与满片)，在 World、Partition、Land 分别运行 export_dense_terrain、verify_dense_terrain、verify_dense_delivery。原文 48,234,496 B，cmp 逐字节一致，SHA-256 为 ea185b2f68251db1727e1423da5bcbb65e7347ed4db52077fa864d8309b3a8c4，三方 BLAKE2s 和木矿与上列相同。World 53,248 轮，Partition 16,384 行，Land 只有 24 B 累计发行检查点，权属和扣减表均空。三个原生测试分别 1.33、0.21、0.17 秒，使用可重放时间输入。
2. World 的 regional_generation_load 按 1 万、10 万、100 万真实地块运行六组。百万格每批 20 格及每批 1 格的密集用时 2.95 / 5.43 秒，走廊 2.72 / 3.27 秒，多起点 2.16 / 5.86 秒，分别触及 7、492、4 片。仅本机生成、卸载和回读。相同的百万笔行程再次得到行程 48,031,362 B、资金 306,031,361 B、回执 100,031,265 B。原生分段模型仍为 245 段，热资金及回执 74,106 B、切段前峰值 1,663,354 B，段 342,008,330 B，索引 54,000,064 B。该模型尚未接管链上回执。
3. Land 目录分别执行 `cargo test --release --locked --lib regional_ledger_load -- --ignored --nocapture` 与同命令 purchase_ledger_load。前者为合成初储和真实表写入，后者为同居民逐单开单、确认、再次确认、结算、首次付款失败、重试、拒绝二次付款和守恒断言，到场及消息发送用本机输入。使用同构活动日志。下表为完整 SCALE 字节，含表长、分页和索引，不含分配器。单行地权 58 B、余量 16 B、背包 24 B，三者独立，未动的表各只有一个空长度字节。

| 实测 | 1 万 | 10 万 | 100 万 | 1,048,576 |
| --- | ---: | ---: | ---: | ---: |
| 仅揭晓的地权和余量 | 2 | 2 | 2 | 2 |
| 每十格首格售后采集，两表合计 | 74,004 | 740,004 | 7,400,008 | 7,759,500 |
| 全售地权 | 580,002 | 5,800,004 | 58,000,004 | 60,817,412 |
| 全部仅采集的余量 | 160,002 | 1,600,004 | 16,000,004 | 16,777,220 |
| 全售后采集，两表合计 | 740,004 | 7,400,008 | 74,000,008 | 77,594,632 |
| 每格独立居民，另计背包 | 240,002 | 2,400,004 | 24,000,004 | 25,165,828 |
| 单格购地资金表 | 3,370,422 | 33,703,236 | 337,031,361 | 未测 |
| 单格购地回执 | 1,080,326 | 10,803,140 | 108,031,265 | 未测 |
| 单格购地单及到场结果 | 1,240,326 | 12,403,140 | 124,031,265 | 未测 |
| 单格购地活动 | 1,360,323 | 13,603,135 | 136,031,260 | 未测 |

### 单程序预算

Land 用 `RUSTC_BOOTSTRAP=world_land cargo rustc --locked --release --lib --target wasm32v1-none -- -Zprint-type-sizes -Zlocation-detail=none -Zfmt-debug=none`。目标 State 912 B，Rights 48 B，Title 64 B。地权、余量、背包、订单索引的树叶/内节点依次 800/848、184/232、272/320、624/672 B。按非根节点至少五项，以内节点大小除以五向上取整做规划。固定根、分配粒度、临时向量和异步执行另留空间。用 2 GiB 的一半作为业务规划预算，另一半留给执行、增长和未计开销，非链上阈值。

| 孤立场景 | 规划增量 | 1 GiB 预算量 | 四亿格外推 |
| --- | ---: | ---: | ---: |
| 只揭晓 | 无逐格 Land 行 | Land 初始记录不再限格 | 24 B 检查点，地理仍需 18.4 GB 原文 |
| 每十格售后采一格 | 21.7 B/格 | 约 4948 万格 | 8.68 GB |
| 全售 | 170 B/格 | 约 632 万格 | 68 GB |
| 仅采集 | 47 B/格 | 约 2285 万格 | 18.8 GB |
| 全售后采集 | 217 B/格 | 约 495 万格 | 86.8 GB |
| 再计不同居民背包 | 281 B/格 | 约 382 万格 | 112.4 GB |

单格购地每笔另有三份索引约 405 B、Order 224 B、Purchase 96 B、回执槽 64 B、活动约 144 B、Payment 96 B/槽。按四个付款槽和短向量另留余量，以 1,536 B/笔、连地权取整 1,792 B/笔估算，1 GiB 规划约 59.9 万笔，四亿笔约 716.8 GB。百万笔订单四表实际编码已达 705,125,151 B，不含地权、行程和其他合约账本。每格多次交易没有由格数决定的有限总量。实链安全上限还取决于页峰值和载荷分布。不能用本机百万笔通过推出单个 Wasm 能跑百万笔。

地理最少 382 片，边长 20,000 的紧凑正方形按对齐触及 400–441 片，细长或多起点按实际触及计算，空间域最多 1,048,576 片。相同范围的权益片满载两表规划约 217 MiB，需加版本与索引。背包和长期订单不能仅按地块切分。[四亿格预算](#四亿格时间与存储预算)中的 13.2 GB 原始副本仅适用旧结构，其他地理与时间估算仍属外推。本轮未做四亿格落盘。

### ABI 42 独立 DEV

已有回环 9944，Development spec 20200，首块 0xc2039e412c481d21aff4b5108b8e336d9431035d9a68d38ba777fbcaa7d89f6f。与 ABI 41 九中心相同配置，instance=1，公开 DEV 账号，独立承诺 0x1b8de8f2203720ccc5a5c36213bb61278711bb9fcbf179046a1bdbc88b3c7e72。World 0x73b3e1a320feb6803b3bda13b9122d72495ae07d5adcf3dfe74d3f9652f10db6，Land 0xed15fa1c966c96c18d8d84e909934438f34341a5e7244df5d0f5168014f0c89e。构建锁 foundation-contracts-v42.json 和 check-42 日志。World 优化/仪表化 301377/511978 B，Land 219118/364038 B，节点代码上限 524288 B。以下 Gas 为调用前模拟 burned，非持续吞吐。

- 创世 97362、97364 采样，Quicknet 35251136，证明 413,639,876,084 Gas。固定块 0x53451c06660e9bfa2b428f4c8ab05ca72a4d337ceaa357cc2a22796e941d517d 签名及 81 格全部复算。四片 1、2、2、76 格，持久化 3、3、3、4 页。World 4 页，Land 3 页，初始权益 0。8 个可出生格均位于中心，沿用原出生规则。
- Alice 在原点出生、购地（27,156,310,589 Gas）后向东通勤一格。97419 登记，97427 截止，97436 超时，无揭晓。退款 10,000,000,000，尝试一次，消息 0x857b4e4ef094c58c77d81b86c5b74bf057a5bee41a93ca7f26d4d3ac43490e6a。原点采集（16,960,221,116 Gas）背包增加一木。97451 登记三格，97459 截止，97462 揭晓，11 块，420,233,432,598 Gas。重送 0x6ae60aa5b23c6e540f303eb03824e43de941620acee49d50a96b1e2090319ed0 后原点仍 22 木 3 矿、产权版本 1，发行、未分配、历史不变。再向东通勤三步，费用 900,000,000。
- Bob 从 (32,16) 到 (33,16) 后跨片扩散 19 格。97484 登记，97492 截止，97496 揭晓，12 块，430,678,560,199 Gas。最终块 0xc120e1a333f499df911a7c1c2baec8a079da82542dab37c1d75afbcee542b117 下 103 格、3 份签名、3 轮历史原文 411/567/823 B 复算通过。World 与 Land 各 4 个 Gear 持久化页。Land 修改 1 格，地下木矿 566、612，背包 1、0，未分配 6,399,999,433、3,199,999,388。越界退值、伪造发行、冒充 Land 读内部事实、直写子程序拒绝。聚合页与同块独立覆盖行核对一致。

### 权益和背包分片

Partition 在原生执行 `cargo test --locked --release --lib full_vault_load -- --ignored --nocapture`。地权及余量片和背包片各写满 1,048,576 行，逐批重发，满片再写全部第二版，拒绝旧版覆盖，两遍逐行读取全部字节相同。包括键、版本和向量长度的 SCALE 为 80,740,356 和 34,603,012 B。两版等长。共 1.45 秒。输入为对应布局合成值，使用真实 Vault 存储代码，未在链上执行百万笔。四亿格全售全采集对应 30.8 GB 编码，若每格另有不同居民则再加约 13.2 GB 背包，不含地理和订单历史。

首个分片候选使用 foundation-contracts-v42-shards.json。盐 0x09cc8132a3e4f4d1d16be783fe60daad00ca6d8c37ea28e78f833bfe01dd8d8c。World、Land 仪表化 511,978 / 449,919 B。创世 81 格，13 格可出生。选择 (1,0)，单格购买和采集模拟分别消耗 34,326,229,730 和 34,537,674,108 Gas。原地余量 7 木 0 矿，背包 1 木。权益片 524801 版本 2、背包片 0 版本 3，各 1 行、3 个 16 KiB 页。直接写入被拒，重送后原文相同。第 97719–97731、97752–97764 块分别扩张 3、19 格。固定块 0xb80fb2d020e85f910039e7de39f3f2879b3b774b60c3f106a053fc57e3cab3d6 共 103 格、3 条签名通过，World 和 Land 各 4 页，待送为零。

### 百万笔购地和活动归档

在现有临时目录中选择未占用的绝对文件名作 LAND_HISTORY_ROWS。Land 运行 `cargo test --locked --lib --release closed_history_load -- --ignored --nocapture`，Partition 以同命令替换为 verify_closed_history。原生使用真实购地和结算结构及子程序写读函数，模拟付款和确认，非百万笔上链。单居民 100 万笔单格订单和 100 万条活动，按 128 笔排空，Land 四张历史热表编码峰值 91,410 B，排空后 3,601 B。另测付款失败、错误确认和重试。两端 5.43 和 9.02 秒。原文含键与 SCALE 边界 601,000,000 B，文件另有 8 MB 帧长。逐条回读摘要均为 b2033b868edc47992e62529ebb36f065591e2982391be02aef545093019cb41f。256 桶、512 段，最多 8,017 条每桶，按段重建索引和摘要一致。索引编码 76,000,512 B。等负载四亿笔购地仅原文及索引外推约 270.8 GB。未含内存分配、页、地权、到场、其他业务、链历史及节点冗余。

另在 Partition 执行 full_history_rollover。按真实键筛出同一桶，写满 16 × 4,096 条，额外写入得到换代标志，旧键仍全部可读，同键异值拒绝。新代写入首条并复算前驱承诺，1.78 秒。为原生函数验证，未在 DEV 灌满整个程序。按同样布局实际写满新版背包片（含最近制造序号），两版各 42,991,620 B，四亿个不同居民外推 16.4 GB，权益片编码不变。

### Land 历史独立 DEV

foundation-contracts-v42-history.json 对应 World `0xb3c39100898f3f6cd6be7a43d710c9f7eb8817e6b89cc348a05531340d844e6f` 和 Land `0xf684b50b6c06e8993b872bdae8461ba9bcf96e562a39bae23f02958ed12127aa`。仪表化 511,978 和 503,635 B，链限 524,288 B。第 97985、97987 块采样，Quicknet 35251759。原点出生，购地采集后向东通勤 1 格，首轮 98033–98044 申请 3 格。随后步行 3 格，末次通勤 1,000,000,000。第二位居民第 98065–98077 块扩张跨片 19 格。

两条 Land 业务和两条活动逐条调用 Records.Compact。子程序回读 401、98、136、140 B 与回收前相同。模拟消耗分别为 18,424,102,007、17,780,915,945、13,761,614,345、13,763,257,464 Gas。固定块 `0xf0e4d2f54cef0c761f22067b01b2d3d3c333d80e15b31d23cd38294a9bae08d8` 两张待送列表为空，资金七项不变。用已回收 nonce 2 模拟再次购买，拒绝并原额返回 1,000,000,000,000。最终块 `0xb617616e808dfd623428b41ff5a6df47d632eec6b0ca3c37b8d2499330f38678`，103 格、3 条签名同版 Game Core 逐格复核。资源池 6,399,999,418 / 3,199,999,506。World 和 Land 各 4 个持久页。该候选 World 行程仍在热表。不同候选创世与区块不同，不能跨实例推页增长率。

### 百万笔行程归档

在 World 设置 WORLD_HISTORY_ROWS 指向新文件，运行 `cargo test --locked --release --lib closed_trips_load -- --ignored --nocapture`，在 Partition 换为 verify_closed_history。单居民、两步往返同一点、100 万个不同原始订单和行程序号，按 128 笔排空，逐笔比较出发版本、终点、实付、错误确认和重复回收。资金表、回执和 Travel 合计 SCALE 峰值 65,711 B，排空后 3,759 B，其中 Travel 1,327 B，末次位置版本 1,000,000。原文 516,000,000 B，256 桶 512 段，最大桶 8,061 条，重建索引 84,000,512 B。两端摘要 7e243a638a105d5e432f9565fc89f5aaad9092fff452fb50835b24edad938c95，原生用时 5.11 / 6.99 秒。四亿次同样通勤外推约 240 GB 历史与索引。位置数固定，因此不验证大量不同居民的状态容量。

### World 历史独立 DEV

中间候选 foundation-contracts-v42-ledger.json。World `0x345886727ed7bee0caa13d1741f5fc3b9e5db6992636d3870fc89ac9ab1171f8` 和 Land `0x3dae34488e8d8689bf5fa9f2370923f9e3b424d89bb4de96fdae7ae1ae5e9ab0`。安装后 519,995 / 511,614 B。创世第 98290 / 98292 块、Quicknet 35252064，81 格中 8 格可出生。首位居民在原点购买和采集，东移一格支付 500,000,000，98347–98359 扩散三格，再走三格支付 1,550,000,000。第二位从 (32,16) 出生，东移一格后在 98379–98391 跨片探索 19 格。

先回收两笔 Land 订单和两条活动，重复 nonce 2 被拒并完整退值。再回收 World 五笔订单和一条到场结果，逐项直接读出子程序的 293、596、293、293、340、21 B，与原文相同。各次模拟 burned 为 14,687,394,816–32,557,478,773 Gas。块 `0x34641bcec31675a8392f7b3cca2d40cdfd7da843d3a1b1dffe72d1cdb60848c8` 下待归档为零，前后三段行程、位置、版本和资金七项一致。固定块 `0xe232fbd61e95d22d9a95b29ef921f63a8688fb402d74f0c3b677a2a617a95b1f` 下 103 格、3 条签名复算通过，剩余木矿 6,399,999,680 和 3,199,999,436。World、Land 各 4 个 16 KiB 持久页。

### 位置满片与目录压力

2026-12-30 · 位置候选，仍用本机优化版和固定样本。以下是实际结构编码的大小，未计 Rust 分配器、执行峰值或节点状态树。各对应合约目录下运行 `cargo test --release --locked --lib <测试名> -- --ignored --nocapture`。

- World 再次运行 export_dense_terrain，1,048,576 格 53,248 轮 1.78 秒。48,234,496 B 与 ABI 41 文件 cmp 相同，木矿总量和上列 SHA-256 均不变。regional_generation_load 运行三种形状和两种批量的 1 万、10 万、100 万格，共 24.38 秒。百万格每批 20 / 1 格，密集 2.22 / 5.34 秒，走廊 1.87 / 3.87 秒，多起点 2.24 / 5.61 秒，分别 7、492、4 片。该计时不含链共识、验签和跨程序通信。
- World closed_trips_load 与 Partition verify_closed_history 重跑 100 万笔。增加位置交付版本后热表编码峰值 65,764 B，排空后 3,803 B，含 Travel 1,363 B。原文 516,000,000 B，索引及两端摘要同上，耗时 3.47 / 6.56 秒。
- Partition full_position_load 写满 524,288 个不同主体，含 96 字节姓名、最近订单和 20 个探索坐标等合成字段。每条载荷 362 B，拒绝超出 384 B 的载荷。两版均全写、重复交付、逐条回读，每版含键及版本共 199,229,444 B，合计 0.57 秒。
- World 和 Land 各跑 directory_load。World 写入、回读 1,048,576 个地理地址及 3,125,000 个轮次档案地址，4,173,576 条共 204,766,094 B，2.17 秒。Land 为 1,048,576 个地权地址及 382 个背包地址，1,048,958 条共 51,398,946 B，0.48 秒。地址合成，实际创建程序数远少于目录行数。轮次按每轮成功一格、每 128 轮一片估算，未计超时和无产出轮。

**四亿格预算更新**　按上列满片样本每格地理原文 46 B，地权与余量全覆盖 77 B，合计 49.2 GB，分散在各自的地理与权益片。另假定有四亿个连续编号的不同居民，背包 382 片约 16.4 GB，位置 763 片约 152 GB，居民数和地块数无固定比例。每个独立历史程序最多 16 段，每段 4,096 条或 8 MiB。四亿笔两行的同类封存业务按条数至少 12,208 个历史程序，按 256 桶均分约 48 代，低装填率和大记录会增加片数。按键未命中时逐代查询，尚无此深度的链上 Gas 和时延数据。上述各项不可当作单程序实际可用容量。[时间推算](#四亿格时间与存储预算)仍受串行揭晓限制，未做四亿格落盘或链上灌满。

Partition 另用 `RUSTC_BOOTSTRAP=world_partition cargo rustc --locked --release --lib --target wasm32v1-none -- -Zprint-type-sizes` 测量目标布局。Vault 树叶和内节点为 360 / 408 B。按每节点五项取整 82 B/行，再加允许的最大载荷，权益及背包每片各按 178 MiB，位置每片按 233 MiB 规划。历史键索引树叶及内节点 228 / 276 B。单个历史程序最多 128 MiB 段内容，另计重复键、向量和索引。上述不含分配器、空余容量和并发执行，不能替代满片 Wasm 峰值。

### ABI 42 分片候选实链

2026-12-30 · 已有回环 9944 Development，spec 20200。构建锁 `blockchain/vara/scripts/foundation-contracts-v42-positions.json`，日志 check-42-positions。WORLD_CENTERS 为 `[[0,0],[16,16],[32,16],[48,16],[64,16],[80,16],[96,16],[112,16],[128,16]]`，WORLD_INSTANCE 为 1。世界承诺 `0x5c0d72f22654333fb14929610ac29ac0f9a88c00609857a0f25258bfb7d7262b`。使用公开 DEV 账户，旧实例和正式绑定未变。

| 程序 | 地址或代码 | 优化后 / 安装后字节 | 距安装上限 |
| --- | --- | ---: | ---: |
| World | `0xaaed6a884f2455195aa68a7b4c0215626a17a3a9e67da9bd244e0955c3932cda` | 296,514 / 518,486 | 5,802 B |
| Land | `0xb70f9856aae9bb54c7f4badc32d90e75200a6c507297304497b2cd44c5c76157` | 295,337 / 507,064 | 17,224 B |
| Partition | 代码 `0x0953dbec5de2728890f1c36289d9cfcd6ba0ca4083798807145498f3149ec818` | 独立锁定 | 未计 |

以下按 `node scripts/partition-dev.mjs` 的执行模式记录。单笔 Gas 均为签名前同链模拟 burned，成交和状态取最终块。首次创建和再次使用分区开销不同。

1. `--deploy` 第 98633 / 98635 块采样，Quicknet 35252451，414,458,869,058 Gas。81 格中 6 格可出生。创世复算块 `0x964ae64745adbd15aa2bba8ca58390c08dbdb382f133f64642541fd1d754e29b`，地权数零，World / Land 占 4 / 3 个持久页。
2. `--play --replay --walk` 分次执行。首位居民在原点出生，购买及采集一木分别 44,677,172,405 / 34,828,616,661 Gas。东移一格付 500,000,000。98681–98692 揭晓三格，登记 / 揭晓分别 19,080,780,785 / 427,042,773,484 Gas。重送前后原点权属及版本均为 1，余木矿 6 / 3，背包 1 / 0，原文和发行数不变。再东移三格付 1,500,000,000。
3. `--seam` 第二位从 (16,16) 到 (17,16)。98713–98726 跨片揭晓 19 格，登记 / 揭晓 22,511,489,027 / 436,904,597,237 Gas。两轮净增 3 / 19 格，延迟 11 / 13 块，按各自窗口平均 0.27 / 1.46 格每块。未包含轮间空闲和归档时间，无并行或稳态满载结论。
4. `--compact` 回收 Land 两单及两活动，归档原文 401 / 98 / 136 / 140 B，旧 nonce 2 拒绝并完整退值。接着 `--world-compact` 回收五笔 World 订单、一条到场和关联的三段行程。第一个归档终点 `0x56f7fdc1051b7e755009ddc9f34440e9fe5119e783dd8353f2ac30422b79d686`，活动表待归档为零，位置、行程及资金一致。
5. `--seam-buy` 在同一个世界复用已分区的位置和资源。第 98773 块，居民 2 从 (17,16) 走 18 步至 (18,−1)，以一笔订单购买 (18,0)、(18,−1)，优先位为 3，费用 8,350,000,000，总附款 2,008,350,000,000，63,867,617,190 Gas。固定块 `0x00d003936ecbfc7248d13881c4f2337f80e7356c9a0a8108b1d4dd71d867d574` 两片 524801 / 523777 各自回读业主 2、产权版本 1，木矿各为 15 / 6 与 6 / 9。到场只推进一次版本，重放模拟退还全部附款。
6. 再跑两端 Compact，Land 增加 423 B 购买和 144 B 活动，World 增加 21 B 到场及一段行程。全部归档调用单次模拟 13,745,628,992–30,466,397,395 Gas。两端均回读全部原文及七项资金，Land 收入账 3,008,350,000,000，其中已发送 1,500,000,000,000，锁定待销毁 1,508,350,000,000。World 收入账 222,500,000,000，全部锁定。两端待结和应付均为零。锁定不等于已销毁。
7. `PARTITION_HISTORY=1 PARTITION_REPLAY=1 node scripts/partition-dev.mjs --inspect`，再用 partition-audit.mjs 和 Game Core 0.9.0 复算。最终块 `0x3af7a6071aaec380510a57a66980ffddc184d3bc1c0778bdce7a0e2d8f8fd9ef`。各查 256 桶，World 11 个程序 11 条，Land 6 个程序 6 条。核对创建者、世界、代码、键、索引、原文、段长度和累计摘要，从封存记录解码两笔购地，按成交、通勤及退款复核附款。103 格、3 条时间签名全部通过。地下木矿 364 / 611，背包 1 / 0，剩余池 6,399,999,635 / 3,199,999,389。位置、权益和地理待送为空。四个地理程序分别 1、4、2、96 格，3、3、3、4 页。World 与 Land 各 4 页，位置、背包、两处权益各 3 页，每页 16 KiB。该小样本不能推断百万笔持久页。

链仓 npm test 189 项、check:docs 和 check:foundations 通过。单独跑 World、Land、Partition、Resident、Workshop、WorldRegistry 的 `cargo test --locked --lib`，分别 69、24、6、21、10、7 项通过。负载按上文另跑。含 STDiff 变量正交与平移、共享水源次序、持有中制造单禁止回收、归档后防二次扣减及退款、迟到确认和重试。失败及超时路径部分只做原生测试或前一候选 DEV，未在最终实例强制节点故障或压满在途表。[剩余范围](../../development/blockchain/contract-domains.md#abi-42-分片实现)归 BC-0632 跟进。未发布或更新 SDK。

### 清理与正交复核

2026-12-30 · [BC-0635](../../development/blockchain/contract-domains.md#abi-42-清理与复核) · [时空贡献定义](../../development/blockchain/frontier.md#正交因子与还原)。删除 World 旧的 16 桶本机分段替身、Partition 使用合成订单的重复百万行检查和通勤测试中未使用的钱包参数。此前 `regional_segmented_ledger_load` 仅为[历史数据](#百万笔账本分段与满片)的来源。保留未分片对照组、实际订单导出、失败重试和历史 ABI 锁。已更正旧版本、已退役联合构建和订单常驻 World 的说明。

**生成依赖。** 核对 World 的 sampling、activity、stdiff、geography、vertices、generation、terrain 和 exploration。时间抽签种子只绑定一遍世界、轮次、有效行程、两次采样及信标签名。非行程活动只参与地形种子。创世使用零世界字段和空摘要，中心取时间种子与槽号，无坐标及纬度输入。外圈和常规获准格按规范坐标取样，边界和共享顶点参与空间推进。寒冷只决定植被家族与无林条件，矿量中起伏经矿带计入，未再次加权。地权、当前余量和分区地址不作为随机输入。

**正交范围。** 在 World 运行 `cargo test --locked --lib stdiff::tests -- --nocapture`，7 项通过。对每个输出单独检验等权完整交叉上的零内积和精确还原，交互仅计入空间一次。三组均为 3 × 8，逐一检查 94 个输出分量。时间种子与坐标交叉有 49 个分量存在非零交互。新加的原点九宫格样本在合法登记后按正式流程打包、清空、恢复两格范围内的 6 个已知格，与完整保留 9 格时逐值对比，结果、费用、回执、木矿余池及水源计数相同，交互分量 49 个。活动与旧边界交叉有 11 个分量存在交互，旧边界未改变 32 个噪声字节。对同一时间样本的九个中心槽各做八次平移，中心输出一致。该正交定义不意味着地貌属性彼此独立，也不意味着任意玩家历史的观测值不相关。

**账本与满片。** 退款失败后保留原单，在排空阶段重试成功才允许回收。对实际 Partition 历史写入跨段的 4,097 条，错误世界、错误前驱、改值、换序、缺段和缺索引均被检出。重跑上文 World 与 Land 的 100 万笔导出及各自 verify_closed_history，合计 400 万行，分别 256 桶、512 段。原文、热表峰值、索引及双方摘要与前述结果一致。1,048,576 格地貌经 World 导出、Partition 满片重读、Land 校验，SHA-256 与原对照一致。离线使用本节前述最终块保存的原文和签名重新复算 103 格、3 份签名。未启动节点、签名或重新部署。

**保留范围。** 尝试删除共享 Lifecycle.announce 或合并地表生成和分片还原的派生量算式后，构建锁发现代码标识变化。最终保留两处算式并用上述重载对照约束，公告辅助方法用于构造排空期间的退款测试，未增加链上入口。Environment 的 to_point、Land 的 valid、Resident 的 Rows.len 在各自编译中仍有未使用提示，在其他程序有调用。保留正式 SDK 读取 ABI 38 的能力。

**构建回归。** 六个合约的 `cargo test --locked --lib` 常规测试共通过 138 项，World 69、Land 24、Partition 7、Resident 21、Workshop 10、WorldRegistry 7。链仓 `npm test` 通过 189 项。`check:docs` 和 `check:foundations` 通过，11 个基础程序与 ABI 42 位置候选锁一致，独立分区通过代码及接口校验。

## BC-0634

2026-12-29 · [多中心创世](../../development/blockchain/frontier.md#bc-0634)。ABI 40 本地基线 blockchain `fa86768`、docs `85eca97`。ABI 41 工作树独立验证，旧世界、正式地址簿与已发布 SDK 不变。历史命令及旧源码以相应 Git 版本为准。

### ABI 41 验证环境

本机原 9944 Development，spec 20200，首块 `0xc2039e412c481d21aff4b5108b8e336d9431035d9a68d38ba777fbcaa7d89f6f`。仅公开 DEV 账户。Vara 下 scripts/foundation-contracts-v41.json 锁定 11 个程序。复用已核对的 Storage 与 Quicknet 验签器，Rounds.Submit 回调头未变。World 最初的候选上传预检报 CodeTooLarge。移除只能查询临时行的分页方法，固定并核验自调用头，创世加最多四条待归档轮次改用短向量。优化后 World 301,140 字节，实际仪表化 511,814 字节，节点上限 524,288，余 12,474。Resident 378,399，Land 341,445，均为安装后字节。

从 blockchain 运行 `npm run check:foundations`、`npm run check:docs`、`npm test`。链仓 189 项通过。World 常规 61 项、显式运行的 2 项负载均通过。共享函数 to_point 和 valid 在个别程序内有未使用警告，其他程序仍在使用。World 自测覆盖配置、中心平移、角点与河道连续、原始库存与双池、错过采样、迟交同一证明、拒绝重复结算、阻止悬空探索和无平地出生。重放需从 vara 设置同一 WORLD_CENTERS、WORLD_INSTANCE=1，运行 `PARTITION_REPLAY=1 node scripts/partition-dev.mjs --inspect` 并保存日志。由 scripts/partition-audit.mjs 使用 [Game Core 候选](../packages/README.md#pkg-0013) 和 @noble/curves 1.9.7 离线验证。上链命令只在授权后按脚本说明执行。

### 九中心独立 DEV

- WORLD_CENTERS 为 `[[0,0],[16,16],[32,16],[48,16],[64,16],[80,16],[96,16],[112,16],[128,16]]`。世界承诺 `0x0acb3fecbf3f52820e95fcd5ca8a2b3f3c73bb3aa1432eb7841bb1c728faddf8`，World 程序 `0xe39ca5690809d6f80c46d717b774dd5e41af3a2e99aba63adaef3e536e12d036`。
- 95022 与 95024 采样，Quicknet 35248796。证明上链块 `0x0f83d023b20b81d4be3818b70c10ce01bf0c52a8f8b3cba646fd66933442453b`。证明调用模拟 burned 413,633,498,204 Gas。已确认 81 格、14 格平地。523776、523777、524800、524801 各写 1、2、2、76 格，最后一片分三批。World 与 Land 实际存储页 4、3，四个子程序 3、3、3、4 页。World 待交付、临时地块与顶点均为零，出生区计数九项均零，Land 初始权益分配零。
- 固定块 `0xd1e68fddeccd02365267ad53e11dde07321b601fd9e9c95f8668f6bfa5b02b3b` 全量复算通过。81 格扣木 511、矿 283，余 6,399,999,489、3,199,999,717。上链和复算均无强制平地、木矿保底或重新取样。

### 原点单中心独立 DEV

WORLD_CENTERS 为 `[[0,0]]`。世界承诺 `0xeedda493d8bd3d70cfa5d1f4527c44ec48a1e23253ae4298ce56aa80a1b5a0e7`，World 程序 `0x1ac0056fd0c22e58dfe5fa7dea4874c27ae7121e9b009bd7eba02e8e97c4b164`。复用已验证的程序代码，单独初始化。95113 与 95115 采样，Quicknet 35248887。证明调用模拟 burned 403,438,935,014 Gas。四个分区同批写入 1、2、2、4 格并分别得到 Land 确认。World、Land、各片分别占 3 个 Gear 持久化页。共 9 格、1 格符合出生资格，未分配产权，木矿扣 83 和 59，人口计数仅一项。固定块 `0xcc77ac5e51aaff3d9f4a9f40930f073008c6b5f9a443d87f3d965be8f37d0cc6` 九格与签名完整复算通过。

### ABI 41 交易复验

九中心实例按出生资格选择 (65,16)。Alice 出生、原地购买、采集一单位木材，随后在 95075 登记东侧三格。95083 截止，95086 揭晓，Quicknet 35248856，登记至结算 11 块。新增 (66,16) 至 (68,16)，原始木矿分别为 (21,4)、(9,2)、(6,4)，优先期至 95286，实付 30,000,000,000，退款零。证明提交块 `0x20f1343826a710cb8e9bd77bf13954d551997bdbeee2eebc5e72057ede546440`，该调用的模拟 burned 420,637,283,931 Gas。归档程序 `0x9409922e0f5c08c3c08c6f3315dbbea02cdff56e8fc10c65ac7c3bfa4e33c22a` 首轮原文 567 字节，自动交付与封存后待交付为零。固定块 `0x5c7acfa213bee55beaf61fded89361ad16a8e92d8d9c34fb7188b5405d477117` 两份签名及 84 格完整复算通过。Land 有 84 条原始行和 1 份可变权益。越界、无权直接写分区和退值模拟通过。原始库存重复交付块 `0x8e96eaa2e46160ba869f0ef6c48845ac8e32074a90a75df58f04d7d29dd3cf26`，已采集地块维持产权和剩余 5 木，双池与历史头不变。95140 三步通勤到 (68,16)，位置版本 1，费用 400,000,000。

Bob 在 (65,15) 出生并沿 x=66 从 y=15 连续扩散到 −2，穿过 524801 与 523777。95153 登记，95161 封单，95165 完成。Quicknet 35248935，实付 180,000,000,000，退款零。证明提交块 `0x771ce237fcc22fc1162079d70d2501990c96779b98faa3e039eee417a4c4e53d`，模拟 burned 430,742,585,395 Gas。新增 18 格的两片均自动确认，第二轮原文 807 字节。固定块 `0xe1695b46943f26797b02261a2c87eb7f62eb60a3102ff7816391203171b86ee9` 全部 102 格、三份证明与两轮历史复算通过。剩余木 6,399,999,197、矿 3,199,999,589。World、Land 各 4 页，分区 3、3、3、4 页，历史段 3 页。两次实测结算分别用 11 和 12 块，不代表持续满载吞吐。普通超时、竞争与退款由 Rust 回归覆盖，本轮未重新提交链上超时订单。

### 创世与正交回归

2026-12-29 · [BC-0634](../../development/blockchain/frontier.md#bc-0634) 本机复验。World 下 `cargo test --locked --lib --offline` 通过 64 项，两项负载单跑。链仓 `npm test` 通过 189 项。[Game Core 对照](../packages/README.md#pkg-0013)通过。只改测试及说明，不改 ABI、采样、结算或部署。

- 原位置交叉用例沿用 x = −99，距目前最西侧 x = −97 隔一列，直接调用底层生成绕过准入。此用例先前通过不能证明获准集合合法。现由 world/src/stdiff_tests.rs 从中心推导西侧已知格，从已到达的居民状态调用 travel_request。隔列申请拒绝，回执全退，额度和双池不变。相邻列 x = −98、y = −87 至 −80 获准八格，走 settle_with_terrain，核对实际回执后才分解。活动交叉同样通过实际登记，核对两个竞争者的收费和退款。
- `cargo test --locked --lib stdiff::tests -- --nocapture` 覆盖两组等权 3 × 8 交叉。位置组用三份历史地形输入，活动组用合成验签回调。各 94 个分量通过整数内积和重建，分别有 49 和 11 个非零交互。结论限于该设计下的贡献分解。九个中心另核对域 3 和槽号，三份种子各八种平移共 216 次，地貌、四角高程与趋势、初储逐值一致。更换种子时各槽角点均有变化。

### 百万笔账本分段与满片

2026-12-29 · [BC-0632 验证方法](../../development/blockchain/frontier.md#账本分区与满片验证)，ABI 41 本机 Rust release，16 GiB 内存，开始时可用磁盘约 57 GiB。无链上交易。仅原生测试实现分段模型，生产 World 仍保留原订单。测试中的发信、确认和分区边界均在本机，时间输入可复现。常规测试 World 66、Partition 4、Land 20、链仓 npm 189 项通过。Land 沿用共享 limits::valid 未使用警告。

**账本。** 以下为历史测量，分段替身已移除，见[现行复验](#清理与正交复核)。当时在 World 分别执行 `cargo test --locked --lib --offline --release regional_ledger_load -- --ignored --nocapture --test-threads=1` 与替换测试名为 `regional_segmented_ledger_load` 的对照。前者复核[原集中账本](#分量与长期账本复验)。后者在 world/src/ledger_load.rs 使用相同居民、地图、通勤路径和费率，nonce 采用反转比特的非单调顺序。每段最多 4096 笔，各档结束时封存不足一段的尾部。单位为 SCALE 字节。热状态只计 funds 和 receipts，含已回收的空槽。峰值取每段回收前，未包含编码暂存、行程和分区目录。

| 往返笔数 | 累计段数 | 回收后热状态 | 回收前最大 | 归档原文及摘要 | 16 桶去重索引 | 最大桶 | 原行程账本 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 10,000 | 3 | 74,106 | 1,663,354 | 3,420,102 | 540,032 | 35,210 | 480,425 |
| 100,000 | 25 | 74,106 | 1,663,354 | 34,200,850 | 5,400,032 | 343,766 | 4,803,237 |
| 1,000,000 | 245 | 74,106 | 1,663,354 | 342,008,330 | 54,000,064 | 3,391,042 | 48,031,362 |

每段先核对已终结、无待付、无活动登记，再核对世界、前序摘要、段号及原单字节。错误确认不回收，同段重送返回原摘要，重复确认无二次效果。清空去重索引后，从第 1 段重建到预先保留的末段摘要。逐一从居民行程取得原订单键，经分桶查历史，核对百万笔顺序摘要、旧键拒绝、位置版本和资金平衡。错世界、改字节、换序、截尾、冲突和跨段重复键均被拒绝。另测悬空登记退费，首次发送失败不能封存，重试被模拟接收后只退一次。常规通勤按现行费率全额锁定，无外部付款。

未分段组和分段组测试耗时分别为 1.92、7.69 秒，后者含重复投递、索引重建和故障校验。预编译后用 macOS `/usr/bin/time -l` 包裹测试，最大常驻集分别为 806,731,776、645,038,080 字节。冷段也在本机进程内。旧版 Journey 仍依赖常驻序号表。按原始键精确去重的索引仍随笔数增长，16 桶仅衡量分布。未验证多主体热迁移、异步并发、封存后链上查询、全路径拒绝旧单或付款实际到账。

**满片。** 设置 WORLD_REGION_ROWS 为现有临时目录下未占用的绝对文件路径，在 world、partition、land 下依次执行 `cargo test --locked --lib --offline --release <测试名> -- --ignored --nocapture --test-threads=1`。分别对应 export_dense_terrain、verify_dense_terrain、verify_dense_delivery。文件不提交。

- World 在 (1,1)、(1,1022) 起始，18 格计入总数。按行沿已知边界发放，每批最多 20 格，共 53,248 轮，使用确定性测试种子和实际生成、结算、打包逻辑。直接提供已选连通集合，省略逐笔居民到场、签名、信标和轮次归档。两次独立生成的 48,234,496 字节文件逐字节相同。
- Partition 写入全部 1,048,576 格、16,384 条位图行，每批重放一次。拒绝末格冲突后按坐标全量回读。Land 从同一输入还原交付字段，逐格重复接收。初始木 10,714,525、矿 4,279,643，与 World 扣池相等。原始账本编码 34,603,012 字节，可变权益为零。随后购买、采集再重送，仍只有一份权益，产权、已扣库存及双池均正确。另跑 Land 原有 regional_ledger_load，百万份合成交付、十万份购买及采集通过。
- World 输出、Partition 回读与 Land 输入的 BLAKE2s-256 均为 `bef7dfb5702afecbc3987ea6bb0decf7425f3177f0fb3b546676a76bc3b9dfb6`。两次测试耗时依次为 1.35/1.29、0.22/0.22、0.35/0.32 秒。第二次最大常驻集分别为 56,557,568、57,556,992、95,862,784 字节，不能换算为链上内存页。

### 四亿格时间与存储预算

以下均为外推，依据[满片](#百万笔账本分段与满片)、[11 与 12 块的两笔结算](#abi-41-交易复验)和[已有 DEV 观察](../../notes/vara-world.md#实测和估算分开看)。本轮仅跑满片及百万笔，未写入四亿格。

- **链上。** 以九格创世为例，轮数为向上取整的 (400,000,000 − 9) / 每轮净新增格数。64 格次全为新增需要 6,250,000 轮，至少四人每轮参加。按 3 秒每块、11–12 块每轮无间隔连续运行，约 6.54–7.13 年。单人每轮 20 格需 20,000,000 轮，约 20.91–22.82 年。11–12 块来自 3 格和 18 格订单，尚无满载稳态证据。竞争、空闲、缺证、分区创建及确认等待会拉长时间。当前架构无法仅靠长时间运行达到目标。
- **本机。** 四亿格相当于 381.47 个满片的格数。假定每格耗时不变，地貌生成约 8.2–8.6 分钟，分片写入及读回约 1.4 分钟，Land 逐片接收复查约 2.0–2.2 分钟。总计约 12 分钟，首次工程执行建议预留 20–40 分钟。须另实现大范围连续边界和跨片读写，不能把独立重启 382 次累加成一个世界。此预算不包括完整资金、产权、历史归档、链上消息与证明。
- **存储。** 地理行 46 B × 四亿约 18.4 GB，密集 20,000 × 20,000 依对齐触及 400–441 片。一次写入和两次读取的原文 I/O 约 55.2 GB。仅保留一份行文件并逐片加载，建议预留至少 25 GB 空闲盘，若再留完整副本则预留 45 GB 以上。三行连续边界缓冲约 2.76 MB，另计活动分区、程序、索引与临时分配。Land 目前按键和原始值约 33 B/格，四亿格另需约 13.2 GB 编码，仅两项已约 31.6 GB。Land 单程序 2 GiB 上限无法容纳该集中结构。实际占用还包括树节点、可变权益、付款、行程、归档、程序及节点数据库等。缺少相同规模的链上 Gas 和长期存储报价。

### 分量与长期账本复验

2026-12-29 · [BC-0632 分区回归](../../development/blockchain/frontier.md#分区回归方法)。两个本机线程从同一创世状态分别结算 (−2048,0)、(2048,0) 两个起点东侧各八格。逆序收集后按全局坐标键合并，模拟剩余木 20、矿 15。16 格地貌、趋势、归属、初储、发源地进度和余额与整轮一致。反例从原点九格真实扩出 62 格，单独揭示 (2,0) 时为第 63 格，水类 1。同轮先揭示 (−2,0) 后，(2,0) 成为第 64 格，水类 2。两端必须共用发源地进度。链上仍串行，未测并行加速。

World 下 `cargo test --locked --lib --offline --release regional_ -- --ignored --nocapture --test-threads=1` 两项通过，22.79 秒。下节六种地貌负载均再次通过 1 万、10 万、100 万格及逐格回装。world/src/partition_load.rs 固定居民在相邻两格往返，每笔经过通勤、计费、订单完成和回执写入。各档核对位置版本、账本条数与资金平衡。下表单位为 SCALE 字节，funds 包含订单与资金状态。

| 累计往返笔数 | travel | funds | receipts | 合计 |
| ---: | ---: | ---: | ---: | ---: |
| 10,000 | 480,425 | 3,060,422 | 1,000,326 | 4,541,173 |
| 100,000 | 4,803,237 | 30,603,236 | 10,003,140 | 45,409,613 |
| 1,000,000 | 48,031,362 | 306,031,361 | 100,031,265 | 454,093,988 |

单一居民重复通勤仍使三个中央账本持续增长。未测混合购地、采集、退款和跨段恢复的百万笔负载。编码长度不等同于 Wasm 内存页，未测本轮链上 Gas、吞吐或结算延迟，不构成四亿格容量证明。

### ABI 41 本机负载

World 独立执行 `cargo test --locked --release --lib regional_ -- --ignored --nocapture --test-threads=1`。移除测试专用的中心位图后复跑，两项通过，21.13 秒。各组从九中心 81 格起，使用真实地貌、共享顶点、双池与区域行，逐轮清临时状态，末尾逐格重新装入打包并比对。下表为一次运行的累计生成耗时，单位秒。分区消息由本机映射替代，测试清除已关闭轮次，未包含真实签名、存储页成本或链上调度。

| 形状 | 每批格数 | 1 万 | 10 万 | 100 万 | 末尾片数 | 临时地块峰值 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 密集 | 1 | 0.038 | 0.432 | 4.712 | 7 | 13 |
| 密集 | 20 | 0.040 | 0.238 | 2.237 | 7 | 70 |
| 走廊 | 1 | 0.025 | 0.278 | 3.113 | 492 | 8 |
| 走廊 | 20 | 0.017 | 0.180 | 1.794 | 492 | 46 |
| 四起点扩散 | 1 | 0.036 | 0.430 | 4.523 | 4 | 13 |
| 四起点扩散 | 20 | 0.018 | 0.195 | 1.998 | 4 | 70 |

另跑真实本机通勤、订单、支付和回执记账。1 万笔时 travel、funds、receipts 的 SCALE 字节数分别为 480,425、3,060,422、1,000,326。10 万笔时分别为 4,803,237、30,603,236、10,003,140。订单和历史行程仍持续增长，Land 仍集中保存原始行。此结果不构成 4 亿格链上容量验收。

## BC-0633

2026-12-29 · [ABI 40 坐标边界](../../development/blockchain/frontier.md#bc-0633)。本机 blockchain/vara 工作树，脚本与锁位于 scripts。独立 DEV 使用 check-40 和 check-40b 两份隔离日志和公开开发账户。保留 ABI 39 绑定，未改地址簿、SDK 或应用。发布与生产验收另计。

### 坐标回归

- npm test 189 项通过，npm run check:docs、npm run check:foundations 通过。对照 foundation-contracts-v39.json 和 foundation-contracts-v40.json，11 个固定角色服务顺序与方法编号不变。World、Land、Resident、Environment、Message 变更接口，Governance、Workshop 只更新对端调用头。WorldRegistry、Catalog、VotingBond、Treasury 的代码摘要不变。分区和验签器另锁。ABI 38 SDK 分页与 ABI 40 二元组同宽，SCALE 字节和服务头不同，分别解码复核。
- cargo test --locked --lib 在 World、Land、partition、Resident、Environment、Message、Beacon、Governance、Workshop 分别通过 59、19、4、20、17、9、1、15、9 项。另跑下述 3 个默认忽略的负载。STDiff 覆盖 0 到 64 项原取样字节、正交贡献、交互项与活动和空间输入的独立变化。跨片恢复后按相同输入对照未卸载世界。中心与正负边界往返，非对称坐标及越界拒绝均通过。Environment 中共享 to_point 和 Land 中 limits::valid 有未使用警告。
- 同链 ABI 39 只读复算最终块 `0x33196425a73ff20a487399be707bf10524ff51b1fcb4e20e16896591092af0d4`，116 格和 2 份 Quicknet 证明通过。复现时用 partition-dev.mjs --inspect-39，保留 PARTITION_REPLAY=1，日志交给 partition-audit.mjs。

### ABI 40 本机负载

按[原复现条件](#本机负载与复现)在 World、Land 各执行 `cargo test --release --locked --lib regional_ -- --ignored --nocapture --test-threads=1`。单次累计秒数如下，三档均为实际生成与存储，含创世。每组最终全量恢复、重编码校验另计。共六组，含校验和行程测试为 21.34 秒。进程内用有序表替代分区消息，时间不代表链上吞吐或终局延迟。

| 形状 | 单批格数 | 万格 | 十万格 | 百万格 | 百万格片数 | 热行峰值 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 密集 | 1 | 0.040 | 0.450 | 4.752 | 7 | 13 |
| 密集 | 20 | 0.022 | 0.208 | 2.326 | 7 | 70 |
| 走廊 | 1 | 0.027 | 0.284 | 3.267 | 492 | 8 |
| 走廊 | 20 | 0.017 | 0.181 | 1.822 | 492 | 46 |
| 四起点 | 1 | 0.037 | 0.456 | 4.589 | 4 | 13 |
| 四起点 | 20 | 0.018 | 0.192 | 1.975 | 4 | 70 |

1 万和 10 万笔真实本机往返结算的行程、订单与回执 SCALE 合计 4,541,173 和 45,409,613 B。Land 1 万、10 万、100 万条合成交付分别占 330,002、3,300,004、33,000,004 B，按十分之一购买和采集。与 ABI 39 相同。未计入持久堆、索引分配与消息成本。中心账本仍需拆分，未证明 4 亿格容量。

### ABI 40 独立 DEV

9944 Development，spec 20200。网络与首块同[ABI 39](#独立部署与绑定)。以下为修正版 check-40b，原始及仪表化字节来自同一链上的 originalCodeStorage 和 instrumentedCodeStorage。

| 程序 | 原始 B | 仪表化 B | 距 524288 B 上限 |
| --- | ---: | ---: | ---: |
| World | 305649 | 519173 | 5115 |
| Land | 205080 | 339199 | 185089 |
| Partition | 74932 | 111113 | 413175 |
| Quicknet | 242653 | 308437 | 215851 |

World 安装后余量不足 1%，相较 ABI 39 减少 5655 B。不能将此版本视为具备后续增长余量。

### 修正版绑定

| check-40b | 值 |
| --- | --- |
| WorldRegistry | `0x37d7fc806cdb541450ccdfba93123b899e96ee112f46f5d49e10272a0f1131e8` |
| 世界盐 | `0xccf8ab22c5e79d8de58aba216b80f65b05be8cff049aa96356629d58ef418bf1` |
| World | `0x62343cb73edcefaf87093379d32cd57d407f65db9db9774c3cf31bb4e114fd53` |
| Land | `0x5791d208fe2b047fd54a580a4247b10aac9b3bc07f2746a9c3931d1661d5aaf4` |
| World 代码 | `0xf07fa2d1bf97e2a14d5731b5b2017de26a4b1a8a1c5982a3459e042e8ef80c57` |
| 分区代码 | `0x627ac5e0b77deaeea4282d31ec56a1e1f60bd0cb1171a42e6b9814d9f25cfd13` |
| 验签器地址 | `0x0d7003174b7777f2da2ad8058a45d4a063da6fb18100dff5ca34f6f11f547639` |
| 验签器代码 | `0xd59ce88d5a91933190229b0ae90fa52e5f78b873cb98000c12b173cd1dfd59bc` |
| ABI 摘要 | `0xc6e0030d4ff272d621dc54aee747a502376dd748655c5a9d8fef96b456b2dc79` |
| 初始交付最终块 | `0x4d73d5aae760a3c0f1ed1447b0111a1389b9af2339f0c8b442f62f75502bcdb6` |

程序清单为 blockchain/vara/scripts/foundation-contracts-v40.json。与 check-40 首版比，只有 World 代码变化，Sails 服务与方法、ABI 摘要相同，程序地址按新盐独立派生。验证时需要同时核对地址、盐与代码清单。12 个起点 108 格，木 1350、矿 459，剩余池 6,399,998,650、3,199,999,541。

### 修正版交易验证

- 第 94428 块 `0x0c1bdf1432cce344dccad250073e68643f8348c84eac74b872b128e187fee0fd` 四片 27、36、27、18 格，World 热行与顶点归零，Land 108 份初始凭据、0 行可变产权。World 与 Land 的 Gear 存储页数分别为 4 和 3。
- Alice 出生于 (-98,-91)。第 94434 块对 Conversation.Say 模拟当前位置、相邻格、越界，依次为真、假、假，未广播。购入当前格，持有者为居民 1。首轮 94440 登记、94448 关闭、94457 过期。原付款人收回 10,000,000,000 最小单位。事件 8、9、10 核对退款消息 `0xab0c3d51fecad2cefda50285fb803832d51bf47656666d72768f67ee607b72e4`。封轮号自动推进到 1。
- 采集 1 木后木矿从 11、2 变为 10、2。第二轮 94466 登记，94474 关闭，94478 结算。Quicknet 35248248。沿 x 从 (-97,-91) 到 (-95,-91) 获得 3 格，实付 30,000,000,000。第 94483 块三步通勤到 (-95,-91)，位置版本由 0 到 1，报价与实付均为 350,000,000。按行程号回读起终点通过。
- Bob 在 (-93,-6) 出生，第三轮 94490 登记、94498 关闭、94502 结算。Quicknet 35248272。x 为 -92，y 从 -6 到 1，8 格跨 523776 与 524800 两片，实付 80,000,000,000。两次成功轮均自动送达、封存并清空 World 热行和顶点。分别为 3 格和 8 格每 12 块，只代表本次交易，未测持续满载吞吐。
- 第 94507 块重送后，产权、已采集格余量、双池和段头一致。World、Land 各 4 个 Gear 存储页，Land 共 119 条初始交付和 1 行可变产权。剩余木矿 6,399,998,515、3,199,999,477。第 94512 块回读 World、Land 均无待结或应付余额。World 收到 120,350,000,000，退款 10,000,000,000，锁定待销毁 110,350,000,000。Land 收到 1,000,000,000,000，项目分成与锁定各半。
- 以 `0x161e4a48bc17d14f21bf64dba528f893cc3ae08bed3d89b021a3d1416516d682` 固定读回全部 119 格。中心、轴交换、最小与最大角、越界、天空和天气查询通过。模拟越界出生、探索和购地均立即拒绝且按原额返值。四片直接写入模拟均拒绝。归档程序 `0xb78d448b0ff689fba4e246cc40c03fb33bdbea9970fa7531f3b217685a2b7e3b` 共 3 个 Gear 存储页，三轮原文 411、567、647 B。逐笔对照坐标接口、原始条款和回执，复算到段头 `0xf12192fd4e6eb969af671d1b948ab0af6ec99cd1741bea89e403477c5bbf6d50`。用 Game Core 0.8.0 离线复算所有地貌字段、共享顶点、水系、双池和两份 Quicknet 证明通过。

| 范围 | 程序 | 格数 | Gear 存储页 |
| --- | --- | ---: | ---: |
| 523776 | `0xe72c4416016d8a30e2f22a753b3e18f5fe1cf2b1f6935bbc34373865cf8d06a2` | 36 | 4 |
| 523777 | `0xcb2fa7c03f3a682fbcc245230233d94d71ce092afb9255dfe935e56da83c61c5` | 36 | 4 |
| 524800 | `0xd76553bb2bdec713b19fc9759ccbe708a5cf93294cc5e432439b149a62ca0c85` | 29 | 4 |
| 524801 | `0x4217ad4c402a6cd4223732eb5fa5ac3e2ffcd9eb919a84f54e65e6db285432e7` | 18 | 3 |

### 修正版交易取证

下表的两个 Gas 数值取自对应交易提交前的 gear_calculateGasForHandle 模拟，未当作实际扣费。区块、签名交易与回读均为本次 DEV 实测。

| Gear 块 | 交易 | min_limit | burned | 最终块哈希 |
| ---: | --- | ---: | ---: | --- |
| 94415 | Partitions.Flush | 22,589,767,487 | 7,101,021,910 | `0xf666031821a72ff6fac5405a19e1e46c935731bb02594302fca26be0c99a4137` |
| 94419 | Partitions.Flush | 22,956,942,258 | 7,714,608,661 | `0x3a3c659b10361142e76dd3f2a6c70759086e051e01903844d7054bf7740fc1e9` |
| 94424 | Partitions.Flush | 22,752,944,385 | 7,224,611,651 | `0x88de1de13532b13cfed493c13aae3a9634fe70de0dfce867ac1defc0bf5dd377` |
| 94428 | Partitions.Flush | 22,359,659,605 | 6,987,212,489 | `0x0c1bdf1432cce344dccad250073e68643f8348c84eac74b872b128e187fee0fd` |
| 94432 | Birth.Apply | 46,226,848,501 | 19,849,868,142 | `0xbaabf5dce0619aebdaccc4579f7a197a1a0ee730a582e5cc5e3bdd23196ca28f` |
| 94436 | Operations.Buy | 50,368,284,162 | 19,770,643,649 | `0xad217c177d4a5dd7d73a60481535a686950acc8c8dba19f4f90d17478075ea78` |
| 94440 | WorldExploration.Register | 44,847,281,536 | 10,847,279,536 | `0xb29fa6d999d433a9413afdf09b103cd2c8f95612c1d424c6e63b571964d017f2` |
| 94457 | Rounds.Expire | 42,995,574,444 | 10,961,957,707 | `0x9b4ebe50f9293eef71c1debbfd1bfdf19e700c164108bc60998f8f3cf9062490` |
| 94462 | Operations.Harvest | 36,731,604,918 | 9,550,312,895 | `0xb7f06a586b71219c54f8c504bb3522724415638acf20d95ce6f444b0143dd954` |
| 94466 | WorldExploration.Register | 45,180,411,931 | 11,180,409,931 | `0x203778e25beffff72a0a6b24633730c9c911f5bd06f47ccf7ad8f18cbfb493f9` |
| 94478 | Quicknet | 461,988,760,642 | 419,898,071,774 | `0x88c13dbced1358cea1c20b3fc7b9d79e71ed4f80e31031ff18f4114584eaeacb` |
| 94483 | WorldMobility.Move | 25,675,462,246 | 11,679,075,073 | `0xfc2be977d93d9a23fba26a905ff748088cf4254530c5ef56ee427a6f909ae42f` |
| 94487 | Birth.Apply | 46,499,977,327 | 20,122,996,968 | `0x3a0a0cfdfac3e8d7f98c0931286575d1005faad7bfc2132f67b5c961af4193a6` |
| 94490 | WorldExploration.Register | 50,162,428,954 | 16,162,426,954 | `0xd26c2592b704f3d82d7b2a1c0a06411151ca949f9f24de05a7adc490efafeb1e` |
| 94502 | Quicknet | 497,862,884,602 | 427,524,993,108 | `0xa5a750db78b847da58d62b9f9edcdae3c08bc798733248d4aa8a1268cf24d168` |
| 94507 | Distribution.Deliver | 32,197,971,653 | 7,022,511,996 | `0x161e4a48bc17d14f21bf64dba528f893cc3ae08bed3d89b021a3d1416516d682` |

**只读复查。** 在 blockchain/vara 运行 `PARTITION_REPLAY=1 node scripts/partition-dev.mjs --inspect`，保存输出供 partition-audit.mjs 在已有 Game Core 和 Noble 依赖环境复算。首版和前版分别用 --inspect-40a 和 --inspect-39。此处只验证独立 DEV，未切换正式绑定、迁移资产或发布。尚未覆盖大规模链上吞吐、分区并发交错的全部场景和长期结算账本拆分。

### 首次部署故障与恢复

check-40 为排查用首个实例，World 原始 305618 B、仪表化 519142 B。世界根 `0xb42772a5301383f15b41b90580fa502f5296cd11d13e88e90b2efb68866c091c`，World `0xe5e690534f6baa08fcca4994b76dc1c2385ed848c1a1c6c8811abcfa18433b02`，代码 `0x0a2d919cda3046b1b6c3a34d34be28e9026d6c73dee1ead519d3b470064ac930`。保留日志供 `--inspect-40a` 只读复查。

- 第 94242 块 108 格已交付四片。Alice 在 (-99,-81) 出生购地，位置、元数据与权益一致。第 94253 块模拟发言，在场通过，相邻格及越界拒绝。未发送聊天。首轮缺证，第 94274 块 `0xb5c00a3c320e4c418e652353a2fff7d156d27a2cd9f82e02041ee80f40374944` 事件 8、9、10 证实原付款人收回 10,000,000,000 最小单位。退款消息 `0x34581c0562df4e3b548e47782c958a67ca7a2544fa4c988a3b55d1827ebda16d`。
- 第二轮 94283 至 94295 结算成功。Partitions 自发 Flush、Archive 仍带 ABI 39 服务头，3 行和 8 个顶点保留在 World，两轮未封存。通勤前置检查发现积压并中断。已按原决定补送一次、按序封轮两次，末笔 `0xbbe0088e06632f44217851cc45ee15613c9175878ae1dc66013e4eac7bc294f0`。最终块 `0xc7c9233063c7d8cdeffb99b106e51b3a7fe92f070cba256ff7999ca763a1766f` 无待送行，111 格、双池和 1 份证明离线复算通过。此实例不满足自动交付验收。
- 修正 World 的两个自调用常量。foundation-build.mjs 根据编译产出的 Sails 头核对这两项，partition-dev.mjs 对每次终局检查热行、待送、顶点和封轮进度。保持 ABI 40 协议与其他角色不变，独立创世复测。

## BC-0632

2026-12-29 · [方案](../../development/blockchain/frontier.md#bc-0632)。重构前基线为 blockchain 70ce9a8，rustc 1.100.1，使用既有离线依赖在 World 和 Land 执行 cargo test --locked --lib，分别 57 和 17 项通过。Land 原有共享 limits::valid 未使用警告。仅作 ABI 38 对照。以下为 [ABI 39 已接入范围](../../development/blockchain/frontier.md#abi-39-已接入范围)，未发布。

### 独立部署与绑定

原 9944 Development，spec 20200。链创世 `0x93fc79b37efe4477a92c1c1fb03b58026921fc0221bc0a7331e0f88bcaea84ea`，首块 `0xc2039e412c481d21aff4b5108b8e336d9431035d9a68d38ba777fbcaa7d89f6f`。公开账户 Alice 部署。核对 11 个程序的地址推导、代码、激活状态和原验签器。93491 激活，创世库存交付块 `0xcb2896ea78c986bb9684198facd8ee3ff7c76b3b4e16b75023aa45a05dabe3ca`，绑定复核块 `0x41c10b79c23f8476a10f5e0614fa65a8ef8232c15e4192bc96385ab39668c82a`。不修改 solo、check-38、SDK 与客户端。

| 绑定 | 值 |
| --- | --- |
| 世界盐 | `0x9b0c0c13736dce89c267914d79c0e01a5183ecdc544eea93dbf670c2b8bf6b7f` |
| WorldRegistry | `0x59e76040db323ed761114b736f9eef55bfa7b3d4511fd836c80f899e6550ba27` |
| World | `0x7befefcfde24c7cdd4bdedb57785bb039326a41425eea09bf2a0ff9c683549de` |
| Land | `0x0cdaf3c2c74487dd083bf0aacf4265b6281577b762afa558fac4e97eac3db239` |
| 分区代码 | `0x9133f6ca917cc87099810f27b4d456b1f4018a6ed12f5e2266820aeca3e1a35f` |
| ABI 摘要 | `0xd12e3c188b163c33eb6af51d8601d9d06136f2d2acf4001a295f65356e9cacd6` |

World、Land、分区原始 Wasm 分别 302466、202890、74628 B。安装仪表化后分别 513518、335646、110564 B，节点上限 524288 B。World 仅余 10770 B。World 初始余额全部冻结，首次 Flush 未创建子程序，108 格保留。Alice 在 `0xb29556b243624d98c8a9db416486ca0cb095f0f2e593ca4650f102cba9c94281` 向新 World 提供 5 TVARA，按同一世界日志和原批次重试成功。四个地理程序和首个历史段各需 1 TVARA 最低余额。此预算仅覆盖这五个实例。第二起点最初使用余额为零的公开 Charlie，节点在入链前拒绝支付手续费，改用已有测试余额的 Bob。

### 链上结果

93525 块四片分别保存 27、18、36、27 格（按下表顺序），Land 108 条原始交付、0 条可变权益，创世木矿 1435、546。World 从 108 行、192 顶点降为 0、0。93632 最终块 `0x4de42c3b8f53ad7d4ca5d72dcf2b4fb00cbea608a5a12bfa90482a93520f67fa`，World 待交付、地貌、顶点均为零。Land 116 条原始交付、1 条可变权益。World 与 Land 各 4 个持久 Gear 页，创世交付完成时分别 4、3 页。每页 16 KiB，已持久化页数不代表执行峰值或可用堆。

| 范围 | 程序 | 格数或轮数 | 持久页 |
| --- | --- | ---: | ---: |
| 523776 | `0xf83618d3e4678d21d8c78d5f9d18d194e503a7248332c3caf4d58c9396c0358c` | 33 | 4 |
| 523777 | `0xc9b07118ebe5ec549dd93f6a6c6807a3982912f09b86f9b14a089e6f06d31b36` | 18 | 3 |
| 524801 | `0x6dd2fb16b7ca2fe3965179de551adb862171c8b67fddc56926371be00930b471` | 36 | 4 |
| 524800 | `0x0767f5612fba475dc412656c73d30689a507b3bdd9196de86dd688a35961a702` | 29 | 4 |
| 2147483648 | `0x12c5f2b94ff95573e313c37e9e5725d19f14b8f82afd1bbdf4213838631de032` | 3 轮 | 3 |

1. Alice 出生、原地购地。第一轮从 93539 至 93556，故意缺证，0 新格，原付款人收到 10,000,000,000 最小单位。事件 8、9、10 为 World 到 Gear Bank、银行到 Alice、对应消息 `0x08b221b814aa58f9a3133154e4edcf8087a476f3db882714c076eafa046bf843`。该块有一条 Failed，按消息 ID 推导为付款后的自动回复 `0x05a5429f007333fdc793aec53a3ef2d6c55832358983c4b25b6c418422a847fc`，清退调用成功。未将 Gas 退回计入业务退款。
2. Alice 采集 1 木。第二轮 93565 至 93576，Quicknet 35247346，连续 3 格，实收 0.03 TVARA。报价模拟后按 450000000 最小单位走完 3 步，位置版本增至 1。
3. Bob 从另一创世点发起同批 5 格，范围 523776 和 524800 分别写入 3、2 格。第三轮 93605 至 93617，Quicknet 35247387，实收 0.05 TVARA。两次成功轮登记至结算分别 11、12 块，观测为 3/11 和 5/12 格每块。均为单人小批次。两笔揭晓的优先截止各为结算后 200 块。
4. 重送已采集格及第二轮首格，产权、库存、双池、段头均未改变，木仍余 17。已分配木矿 1554、577，剩余 6399998446、3199999423。四片直接写入模拟均拒绝。三条历史原文 411、567、599 B，顺序复算至 `0x5a2dd277b0f1e65fa11ef0d8c82a4aba179b098db938b6ce87b5c658af4b39b0`，核对回执、样本时点和种子。独立 Game Core 0.8.0 复算全部 116 格角点、趋势、水系、地貌、生境、初储与双池，@noble/curves 1.9.7 验证两份签名。信任本机最终块 RPC，未证明封单的全网终局先于信标。

### 交易取证

每个列出的最终块只有一笔付费交易。沿用 ABI 38 取证方式，以 Gear Bank 向该块手续费受益人转账除以 100 推算该块 Gas。包含同块异步执行，不含其他块的定时采样，不能当作整轮 Gas 或跨网络费率。

| 高度 | 调用 | 块内推算 Gas | 最终块 |
| ---: | --- | ---: | --- |
| 93513 | Partitions.Flush | 7,474,882,868 | `0x5e51c42c99d57ef6143cbcbe1169be051d1861d40d380b1d628a7cdd1f44ec1b` |
| 93517 | Partitions.Flush | 6,995,231,507 | `0x81315d33bc3541c53b167c449af3b1ae5e17ad38f8e15b0f407275ea871bf0f6` |
| 93521 | Partitions.Flush | 7,869,441,130 | `0xec80e2bedf98d803d5ac646b230ecc756dfd85b73d2662aad5b5cab0a5603949` |
| 93525 | Partitions.Flush | 7,710,077,161 | `0x603078361f7cdab2c79af8ec2bbac750e8fc88f15a505ce43ff3d3af2a31beec` |
| 93531 | Birth.Apply | 20,295,214,628 | `0xf150405a3ddd5fb107f03e224d46ddbbb051311e43c48226166290fe446e0b79` |
| 93535 | Operations.Buy | 19,705,134,818 | `0x646cb69cbffda590625c0eaf43dbf294775ca42ac916f0998712ffe428d7ba65` |
| 93539 | WorldExploration.Register | 11,297,347,540 | `0x98da87b92afdf473d1c399377d15d2b12542f37ab20ab68c75f097e476e314fb` |
| 93556 | Rounds.Expire | 11,536,797,529 | `0xa08d4d460c9ebbf03c148d7ced14882cac31d192604b9b75a58b0f4f2485842a` |
| 93561 | Operations.Harvest | 9,486,779,945 | `0xd0503f56c4773638effe9482e2560dc5fedba58554b88c39614d63e5852e693b` |
| 93565 | WorldExploration.Register | 11,775,876,959 | `0xd5d2dc22cc2c1babef04b1cf747a028f3a411eef6ccf526156d3fdc5449c13ef` |
| 93576 | Quicknet | 420,728,289,649 | `0x33e638bd7e4741ad7c9c59988ded659398519c8bfd5844ab5931352ae11dd955` |
| 93582 | WorldMobility.Move | 12,357,248,430 | `0xc8aa4cfc7e4f416b3a7fb7d672ea115e722b774ac575c086b9f0c6e13205fa66` |
| 93601 | Birth.Apply | 20,419,031,904 | `0x6b13f299216a69f2b790a2930612e717ab8f41a4d93a1d062a9065712759e5e4` |
| 93605 | WorldExploration.Register | 15,969,721,138 | `0xfbfbfee14f8f6bee1f7d95483b4e6bce819cf1c5cddfeebcb9472a2a22b5bf4e` |
| 93617 | Quicknet | 427,622,268,802 | `0xbac02fb05e99c8ef9a7a849c5f022faa88fbf6054c55f5d650a310a84ab303da` |
| 93623 | Distribution.Deliver | 7,435,859,099 | `0x21280af7c66ee9bd81dd296ccbf6d98bece06b127b2496d9e7f38bf03bbd6da4` |

### 本机负载与复现

blockchain 根运行 npm test（189 项）、npm run check:docs、npm run check:foundations。World、Land、partition 普通本机测试分别通过 58、18、3 项。分区测试含 1,048,576 个带键的合成行写入和逐格读回。四分区卸载回读与连续 World 对照地貌、共享顶点和双池。脚本在 blockchain/vara/scripts。授权顺序见链仓 scripts/README.md 的 ABI 39 章节。用 partition-dev.mjs --inspect 和环境变量 PARTITION_REPLAY=1 导出，再以 partition-audit.mjs 对照已安装的公开包，不改应用代码或依赖。

在 World 执行 `cargo test --release --locked --lib regional_generation_load -- --ignored --nocapture`。固定创世 [31;32]，按轮号派生合成输入。每轮通过实际地形生成、分配、打包、释放与恢复代码，保留所有独立坐标和原文，逐轮核对木矿，最后逐格重编码。密集宽 1000，走廊长 500000 折返，四起点各宽 500 轮转。下表为含创世的累计秒数，不含最终重编码。六组含全量复核共 20.61 秒。离线 BTreeMap 代替消息投递，省略账户授权、信标、资金和归档，不能据此推断链上 TPS。

| 形状 | 单批格数 | 万格 | 十万格 | 百万格 | 百万格涉及片数 | 装载行峰值 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 密集 | 1 | 0.038 | 0.432 | 4.634 | 7 | 13 |
| 密集 | 20 | 0.039 | 0.233 | 2.137 | 7 | 70 |
| 走廊 | 1 | 0.026 | 0.278 | 3.185 | 492 | 8 |
| 走廊 | 20 | 0.017 | 0.176 | 1.795 | 492 | 46 |
| 四起点 | 1 | 0.037 | 0.435 | 4.516 | 4 | 13 |
| 四起点 | 20 | 0.018 | 0.192 | 2.035 | 4 | 70 |

World 和 Land 分别执行 `cargo test --release --locked --lib regional_ledger_load -- --ignored --nocapture`。World 单居民两步往返 1 万和 10 万笔，经本地计价、位置更新和结算，行程、资金、回执 SCALE 合计分别 4,541,173 和 45,409,613 B。Land 输入不同键合成原始库存，每十格一笔购买、采集和重送。1 万、10 万、100 万格原始交付 SCALE 330002、3300004、33000004 B，分别产生 1 千、1 万、10 万可变行。编码量未计树节点、可变权益内容和 Wasm 分配器。按 33 B/格外推，4 亿格仅 Land 原始交付即约 13.2 GB，超过单程序容量。

**未验收。** 上述测试不覆盖 4 亿格链上容量、万至百万格链上长跑、持久堆峰值、满轮跨片并行、多方竞争故障注入和连续跨段归档。仍需拆分 Land 与业务账本，隔离子程序开户资金，验证回执丢失、初始化失败及跨段恢复。ABI 39 只用于独立 DEV。

## BC-0631

### ABI 42 独立世界十轮

2026-12-30 · [脚本与取证](../../development/blockchain/README.md#bc-0631) · [看板](../../planning/boards/blockchain/README.md#bc-0631) · [复现包](../experiments/README.md#exp-0009)。在现有 9944 DEV 部署 check-42-positions，测试根 `0x402249ad6e672c45ec63a9d37e6b8c0290152359b664926bca8f85a7df94df57`。未切换正式绑定，待用户验收。

- 9 名居民、28 单，九次揭晓新增 282 格，满批 64 格。首轮 100603 已结算，热查询为空。由封存分区恢复后继续，未重复签发。第 9 轮刻意不交证明，100751 退还 10,000,000,000 押金，行程费保留。第 10 轮 100766 新增一格。100769 回读一致。
- diffusion42-audit.mjs 顺序复核 Run、Continue、Follow 三段日志，核对创世和九次揭晓验签、摘要、样本、种子、28 份回执、363 格、642 条共边及 2,253 次旧格比较。篡改副本中的签名、信标期号、采样高度、旧格、轮号、退款或回读余额均被拒绝。信任节点最终块响应及归档解码。Rust 发布版另核对 363 条记录的后 34 字节和 11 对余额。World 库测试 69 项通过，5 项按原设置忽略。链仓 npm test 通过 192 项，check:docs 通过。
- 20 次采样源高度均为 99341。H−1 本机终局通知均早于信标计划发布。第 3 轮同一通知覆盖 H，提前 8 毫秒，其余九轮覆盖 H 的通知晚 2.202 至 3.091 秒。未验证全网终局先后、样本独立性或生产成本。

### ABI 38 原记录

2026-12-29 · [方案](../../development/blockchain/README.md#bc-0631) · [看板](../../planning/boards/blockchain/README.md#bc-0631) · [数据归档](../experiments/README.md#exp-0009)。独立测试已完成，待用户验收。本次未发布。

在原 9944 Development 链使用公开开发账户和独立 check-38 清单。测试根 `0xd4ce923687b298f948197341145ff5ba63e0b63dd4829423471fbe5aa5529abf`。核对 11 个程序和验签器。未用正式签名者、未改变 solo、SDK 或地址簿。原始记录包含 73047 至 73227 的连续块，另于 73231 回读。

- 9 次出生，28 份订单。轮内另有 4 次出生通知和 1 次独立行程。9 轮揭晓 282 格，另有 108 格创世地形。第 9 轮刻意不提交证明，73210 块退还全额 10,000,000,000，未写入新格。第 10 轮新订单于 73226 块揭晓。最大成功批次 64 格。
- diffusion-audit.mjs 使用独立依赖复核 9 个信标签名、20 次采样记录、摘要、种子、回执、地貌、存量和未分配池。390 格、678 条边和 2,523 条旧格复查均一致。篡改副本的签名、期号、高度、旧值、重复轮和退款共六项均被离线拒绝。未在线提交错误签名或重复结算请求。
- 成功轮 H−1 的终局通知早于计划发布时间，封单 H 的通知全部晚于计划时间。源高度均为 70924。只报告本机观测，不能推断全网终局先后、两次样本独立性或公开网络成本。超时轮单列。信任节点最终块回包。
- blockchain 根 npm test 通过 189 项，包含构建。以原始 EXP-0008 候选包回归 ABI 37，7 轮 JSON 与归档逐字节一致。新版包没有旧首售字段，不能在历史运行中代替原依赖。

## BC-0630

2026-12-29 · [方案](../../development/blockchain/deployments.md#bc-0630) · [合约提交](https://github.com/BuildAIWorld/blockchain/commit/7b665135563e861cdb2183ae4a526b8f36440f4c) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52352863380)。独立合约提交保留已发布 SDK，隔离安装后从原仓读取历史基线，189 项通过。见[原规则和离线对照](#bc-0629)。

原共享节点 9944，Pure 创建于 71935，十一程序上传于 71939 至 71979，启用高度 71987。逐程序核验创始人、注册、终局代码和验签器。World 安装后 456940 / 524288 字节。创世 108 格按坐标逐格核对，优先截止全为零，均无产权。已分配木材 1558、矿石 550，剩余 6399998442、3199999450。71992 只读复核未有已结算轮次。另于 71998 复核 ABI 37 独立实验世界七轮 388 格。新世界没有执行玩家写入，未做满容量压力测试。

[合约 Release](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v38-solo) 四项公开附件下载后与原件逐字节匹配，标签指向上述合约提交。清单、绑定、证据和含验签器的十二程序归档的 SHA-256 见发布说明。

[SDK 提交](https://github.com/BuildAIWorld/blockchain/commit/56578c59765ac37bc9681ee812e51f0d41eef010) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52353491847) · [演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52353509735) · [发布工作流](https://github.com/BuildAIWorld/blockchain/actions/runs/52353955934)。清单、全部公开程序地址和 ABI 摘要均与 Release 及已验证创建日志相符。Node 24.18.0 与 npm 11.16.0 干净构建，189 项测试通过。验包、普通和 DEV 条件、类型示例及同块读取通过。演练和本地归档逐字节一致。[联合验证](../integration/sdk.md#bc-0630)。

[Vara 7.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/7.0.0) 已在 Actions 通过发布和回读。公开 npm 归档与演练、干净本地归档逐字节相同。SHA-512 为 `sha512-4TckkV9neCvQssQPIltwiLwi32bmkJ0ZKPA9I/MHoqLowfZ0YfNVFcMHJYHnkXuTsX/smgXzz05uAoJ2meaYvQ==`。空项目安装后普通与 DEV 导出、严格类型检查和 72202 同块只读验证通过。

## BC-0629

2026-12-29 · [方案](../../development/blockchain/frontier.md#bc-0629)与[联合验证](../integration/sdk.md#bc-0629)。本地构建和模拟通过，待验收。

- 在 [World](https://github.com/BuildAIWorld/blockchain/tree/main/vara/contracts/world) 和 [Land](https://github.com/BuildAIWorld/blockchain/tree/main/vara/contracts/land) 分别运行 `cargo test --locked --lib`，57 和 17 项通过。108 个创世格截止为 0，8 人满轮授予 64 个优先截止。模拟总数接近 4 亿时按连通边界抽取末轮，核对未中退款、顺序重放和恰满停止。Land 逐项验证 64 亿木材和 32 亿矿石入账到顶及超额拒绝。
- 高程类别 −2 至 4 全部可首售。截止前拒绝未售地采集和非发现者购买。截止高度先采后买保留余量，先买后采按新产权处理。核对发现者提前购买、产权版本、使用人、重复交付、部分结算及退款。通行、出生、整备没有增加产权豁免。未在链上执行跨水域订单或用户转售。
- Vara 目录 `npm run check:docs`、`npm run check:foundations` 通过。核对 11 个角色和信标验签程序。[清单](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/foundation-contracts-v38.json) SHA-256 为 `f0ab010b8fb836a38b578f44719cc71c0a7bbc03c13ee812b065f5cb4e051a7c`。相对 ABI 37 只有 World 和 Land 程序变化，优化 Wasm 分别 273,592 和 197,177 字节。World 的 Cells 和 GeographyView 三项、Land 的 Delivery 两项共六处调用头变化。World 调用 Land 时同步更新 Accept。World 体积触发工具提示，未实测部署费用、执行开销或最大可存状态。
- blockchain 根目录 `npm test` 188 项通过。校验 7 个高程类别的首售报价、期限切换、旧权限和禁采限制、旧容量和超额拒绝、网格批读与治理目录一致。保留旧世界证据与原版本回放。没有签名、部署、推送或发布。
- 换版前需为新清单单独适配部署及创世库存回读。既有 foundation-deploy.mjs 和旧演练仍读含布尔位的八字段行、下标 6 的库存。ABI 38 应在七字段行的下标 5 核对库存，不能直接套用旧流程。旧版本部署、审计和实验回放在原版本执行。

## BC-0628

[Vara 6.0.0](https://www.npmjs.com/package/@myaiworld/vara/v/6.0.0) · [提交](https://github.com/BuildAIWorld/blockchain/commit/4c2d19f46e8757d26c0bb5cb34cab78c96a3b64a) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52339648291) · [演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52339666259) · [发布及回读](https://github.com/BuildAIWorld/blockchain/actions/runs/52340425786)。合约发布后锁定 [Protocol](../packages/README.md#pkg-0010)，干净测试通过 187 项。核对地址簿、证据、请求头、普通与 DEV 导出、空项目类型和同块只读联验。增量编译出现声明联合类型排列差异，以两次干净构建为准，均与演练、发布及 npm 下载逐字节一致。SHA-512 为 `sha512-mPffPkCIH/iQ1SDBCnVp8BY0IEPOEoB5WimPsJpFuXB3KHdjO3Pu1Bg9OOzsx1TpkkNcq03o5GFLwl5yQcO2aA==`。

2026-12-29 · [同链换版](../../development/blockchain/deployments.md#bc-0628) · [合约 Release](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v37-solo) · [合约提交](https://github.com/BuildAIWorld/blockchain/commit/a1bf6d9647a4dbfc786a0d010e7ac80dc8fc87a2)。

在原单节点上，创始人于 70219 创建延迟 30 块的 Pure，70223 至 70263 上传十一程序，70271 启用。校核初始 108 格，两类库存合计分别为 1383、512。70277 只读复查没有已结算轮次。程序注册、创始人双职、空委员会、代理、三处费率及限额一致。World 安装后 457109 / 524288 字节。复用 ABI 37 验签器。旧世界未迁移。合约独立提交测试 181 项通过。另以 check-37 实验日志和链上状态验证七轮签名、行程与活动摘要、时序和地表种子，未在新世界重复探索。

以下为 Release 回读匹配的 SHA-256。公开证据含逐程序交易、区块和实际安装大小，私有部署日志只保留在原机。

~~~text
10398b1b1d534ebe7b4a51d4d25ceea234485fe09a49cf1ff5af8cd0bf6dca60  game-dev-v37-solo.json
98a27f20123dbd38c3ea80a317e6f053d96a3860ef73c6f96bb0077a1f104621  foundation-contracts-v37.json
f4a8ed4193633a0f48086e8eba6679e5453fb476863c1601b8411ba2d1f116a3  dev-evidence-v37-solo.json
4ef0e5fad1a1f3b3cdc90809a980cdec89eebb363b2f700508a9b8c54202a56b  vara-contracts-v37.tar.gz
~~~

## BC-0627

2026-12-28 · [独立测试绑定](../../development/blockchain/deployments.md#bc-0627) · [实验](../../experiments/simulation/activity.md#exp-0008)。用户确认公开 DEV 账户签名、同链独立部署、部署后本地隔离 SDK 联验。仅用原 9944，首块 `0xc2039e412c481d21aff4b5108b8e336d9431035d9a68d38ba777fbcaa7d89f6f`。复用 [ABI 37](#bc-0626) 构建，11 个程序和验签器逐项匹配。重新执行 World 原生测试 57/57、验签器 1/1。两组等权交叉检验各 95 个响应逐值还原，各贡献内积为零。实测轨迹不承担交叉试验的作用。

- 验签器 `0x7efdd7a476bf1689cb57619c3f8e7a69e5b2dd504ea422b88d3b7475c88483f3`，正确期号验证通过、错期模拟拒绝。目录 `0x48a5f17a1e79907e0809132d6a0c13e7b8cb35010bf9802b51250c705915e057`，ABI 摘要 `0xa62dc9125149c34248f69a1d2e574358fd2bd294293ae7fdd76727ed592aeff0`。
- 启用高度 68962。终局块 `0xa3adb8b1aaef7030fe19b9f820ac789abd861c5bdd30441bfab995383076cb26` 核验 11 个角色、绑定、规则与容量，108 个创世格初储一致。World 安装后 457109 字节，节点上限 524288。复查 ABI 33 与 ABI 37 独立目录均有效。
- [SDK 验证](../integration/sdk.md#bc-0627) · [实验核验](../experiments/README.md#exp-0008)。未发布，未重置。

## BC-0626

2026-12-28 · [ABI 37 方案](../../development/blockchain/frontier.md#bc-0626) · [工作项](../../planning/boards/blockchain/README.md#bc-0626) · [实验](../experiments/README.md#exp-0007) · [SDK 联验](../integration/sdk.md#bc-0626)。本地通过，待验收。

- `blockchain/vara/contracts/world/src` 的 sampling、activity、stdiff、vertices、generation、terrain、tiles 和 rounds 与共享 coordinates、Environment 共同实现网格 2、地表 6、采样 4。World 的 57 项原生测试通过。两个固定 3×8 交叉各检验 95 列，等权分解各项内积为零且逐值还原。时间×坐标与活动×旧边界分别有 50 和 6 列存在非零交互。交互归空间一次。原始活动和自然地理量不承诺统计独立。
- 单因素测试改变封单时刻、执行和来源高度、有效行程附属字段、角色、单号及规则，不改变相同有效输入的种子。替换世界、轮次、消息或活动顺序影响相应种子。固定 S 改变额外活动只影响 L 和地貌路径。固定家族和湿度改变寒冷值不改变森林强度。固定矿带改变起伏不直接影响矿量，越过门槛仍能通过矿带生效。覆盖重复、错误来源、冲突、迟到、超限、跨块样本拒绝和超时清退。
- `npm run check:foundations` 和 `npm run check:docs` 通过。对照 `scripts/foundation-contracts-v36.json` 与 `foundation-contracts-v37.json`，11 个程序中仅 World 和 Environment 的代码变化。优化后的 World 为 273,685 字节，原为 277,106。Environment 为 85,858 字节，原为 86,067。World 代码 ID 为 `0x4f13a79fa7a5ac77723cc2b44f32ee56440b181e42f129b49b4fca117164cd00`，Wasm SHA-256 为 `42584ac12c4bdd1cb2ba10bbc81cc6f0ee7191cb6c7be9d137e94de6e60cbb2d`。未测执行 Gas。
- World 方法 60→56。WorldTiles.Cells 接替槽 3，原三个 WorldSurface 查询和 Rounds.Evidence 删除。Rounds 的九个剩余头随服务改变，Submit 为 `0x474d01107771021edb47667807000000`。独立验签器编译、单测、回调与派生地址核验通过，预期地址 `0x7efdd7a476bf1689cb57619c3f8e7a69e5b2dd504ea422b88d3b7475c88483f3`。没有部署。
- `STDIFF_ARCHIVE` 指向隔离的旧版源码后运行 `scripts/stdiff-replay.mjs`，原 ABI 33 捕获的 11,210 条回复、13 轮含一次超时、12 对种子、32 份回执、423 个新增格、531 个总格和 2,613 条环境观察复核通过。未复用旧地址簿或迁移旧状态。

## BC-0625

2026-12-28 · [方案与本地授权](../../development/blockchain/frontier.md#bc-0625) · [工作项](../../planning/boards/blockchain/README.md#bc-0625) · [三端验证](../integration/sdk.md#bc-0625)。本地验证完成，待验收，未部署。

**构建基线。** Node 24.18.0，沿用 BC-0624 本机 Rust 工具链与锁文件。在 blockchain 运行 `npm run check:foundations`。十一程序通过元数据与构建检查。World 为 277106 字节，较 ABI 35 减少 143 字节，代码 ID 为 `0x5b478abb014dc79570b26e485ee21e5c8f1a10863a7236211f9fe80bf9580067`。本地 `vara/contracts/target/wasm32v1-none/release/world_map.opt.wasm` 的 SHA-256 为 `1e9177d9f14ba45876cd36b44d436d9c47812a5ec2d2e0ae4814df4fe8c91396`。清单 `vara/scripts/foundation-contracts-v36.json` 的 SHA-256 为 `5c7b06041f4d600d0e56515cb9198672f9c42b2c6a265936fef41bfe4ac77530`。其他十个程序与 ABI 35 逐项一致。World、Resident 有体积提示，Land 引用的 shared/limits.rs 有未使用函数警告。字节差不能换算执行 Gas。

**ABI。** 前 59 个方法头和顺序与 ABI 35 一致。末位原两项序号查询换成第 15 路的 WorldTiles.Cells，合计 60 项。请求头 `0x474d0110a5206ee9a257887000000000`。在 vara/contracts/world 运行 `cargo run --locked --example map -- WorldTiles` 查看完整参数和返回值。保留 ABI 35 清单和本机改版前归档。旧世界须使用自身版本。

**本地证据。** World 的 `cargo test --locked --lib` 通过 54 项。另 1 项依赖存档，按[历史回放](#正交复核与历史回放)在 vara 执行 `node scripts/stdiff-replay.mjs .local/terrain-33-*-{A,B,C}-chain.jsonl` 单独通过。读取 EXP-0006 的 11210 份回包，13 轮、12 对种子、32 份回执、423 个新格样本、531 格与 6 时段 2613 条观测。沿用原记录的脉冲时刻限制。比对坐标、抽取、共点与水路、资源池和观测输入，不复建自增号。属于历史 ABI 33 离线复算，未新增链上样本。

**读取验证。** 链仓 `npm test` 185 项和 `npm run check:docs` 通过。合约覆盖稀疏、64 格满批、65 格拒绝、重复、无序、未知格、负区块、端点及容量耗尽。SDK 测试用独立清单在内存编译方法路由，核对 Rust 签名、回调隔离、紧凑回包和 SCALE 解码。模拟 66 格分 64 和 2 两批，跨块多揭晓一格后只补 1 格静态详情。复验同块标题与库存刷新、位图缩减、回退、异世界、无交付和超额拒绝。Land.Estate.Page 按入参次序返回无键元组，SDK 校验长度、缺项、库存上限，顺序保证来自固定合约。World 详情逐项核对坐标。首轮独立编译使用 CommonJS 加载纯 ESM Protocol 失败，改用 ESM 后复测通过。


## BC-0624

2026-12-28 · [方案](../../development/blockchain/frontier.md#bc-0624) · [看板](../../planning/boards/blockchain/README.md#bc-0624)。限合约和本地测试，未重置、签名、部署、发布或修改 SDK 与客户端。

**构建。** Rust 1.100.1、Node 24.18.0。ABI 35 初版 277436 字节，代码 ID 为 `0x2e51208cae0be1e7fd8a068cedbfeb712a4a2cc804473064e939e1394ee39f53`。全目录复核后再减 187 字节，最终 World 为 **277249 字节**，代码 ID 为 `0x6caca1f02255f8e9bf02371a7d5dbb8679cf19aa796a14e9633a50ad7b9c95f9`。链仓 `vara/scripts/foundation-contracts-v35.json` 与候选构建和 `npm run check:foundations` 复建一致。比 [ABI 34](#bc-0623) 减少 9608 字节，相对 [ABI 33](#bc-0622) 增加 3206 字节。仍超过 220000 字节提醒线。未测装载大小、实际 Gas、执行时间和持久化页占用。其余十个程序的摘要、大小及接口均未变。

**接口。** 在 `blockchain/vara/contracts/world` 运行 `cargo run --locked --example map -- GeographyView`，再将服务名换为 WorldAtlas、WorldPlotNumbers。Territory 与 Origin 分别删除原第三项和最后一项，保留完整创世输入。两个 Sails 服务的标识改为 `da96a14cc90802d0` 与 `903a72bbc18b3920`。共 6 个方法头变化，61 个 World 头的顺序、方法序号和其余 55 个头保持不变。两项编号查询不变。旧 SDK 不可直接解码新接口。

**实现与回归。** World 的 `stdiff.rs` 使用定长取样输入，整数投影与逆变换只在 `stdiff_tests.rs` 执行。原生常规测试 55 项通过，另单跑存档回放通过。各域逐字节核对，覆盖 0 至 64 格。三组时间输入与八个固定位置交叉复算，24 个方向两两正交，95 项响应逐点还原，68 项存在交互。展示编号使用分页顺序表和地块内字段。去除、反向重排编号后业务编码一致。测试覆盖跨区归并、重复、超时和容量末批。

地表 3 参考生成器和旧选种测试已从当前 World 移除。跨边界改用现行地表 5 测试。16 个合成创世样本各执行 8 批 64 格，新增 8192 格，地类 −2 至 4 依次为 213、18、833、4957、0、2099、72。逐世界核对双向编号和两类资源守恒。该组在局部扩展，没有地类 2，不能用于推断全球比例。旧版 33554432 格抽样结论仅见历史记录。

按 [ABI 34 的回放命令](#正交复核与历史回放)读取 EXP-0006 原始 A、B、C 三份存档，复核 11210 份历史回包、13 轮资源池、423 个新格扰动、531 个地块的业务记录与双查、2613 条观测的同块输入和地理基准。原结果无差异。未在新链重放或进行画面验收。

链仓首轮 `npm test` 有一项把当前 Rust 回包等同于在用 SDK 的 ABI 32 声明，按预期在两个删除项处失败。改为分版核对这两处并继续逐项核对其余已部署签名。添加六个头逐项回退、非 World 代码变化、服务逆序和缺失查询的拒绝测试。最终 179 项通过，涉及的 TypeScript 测试类型检查及 `npm run check:docs` 通过。

### 全目录复核

2026-12-28 · 本地 ABI 35。同版复核前后的 61 个方法头及顺序完全相同。以上六个方法的变化仅相对 ABI 34。审查范围覆盖 World 的开轮、行程、活动、信标、抽签、共点与水系、发地、展示号、回执和查询，核对了 Resident、Land、共享协议、Environment、Game Core 与存档工具各自的职责。历史合约、原绑定工具和旧版回放保留在各自版本，未发现当前 World 按版本回退调用它们。

- **时间与空间。** 两组 3×8 等权交叉均检验 24 个基向量的 276 对内积，逐列验证四部分两两正交、时间 T 与空间 P+I 内积为零及 95 项响应逐点还原。第一组用三份历史种子与八个坐标，只有第一行属于实际历史。第二组固定坐标和两名竞探者，改变合格活动数（0、1、2）和八套创世边界，采用模拟验签回调。三种活动产生不同 L 和 R，同一活动水平下更换边界不改变 L、R。24 次结算的 S、目标、发现者、收入与销毁量相同，旧格和已知角不变。6 项有非零交互。两组都不证明自然观测或交易独立。
- **依赖与精简。** [取样通道](../../development/blockchain/frontier.md#直接计算与验证)按实际读取点核对。时间侧合并取证记录查找。空间侧复用坐标，减少共享角索引查找，跳过已满足的泉水计数和创世恒零的邻脊项。结算用实际获奖列表计费，直接更新原回执，删除重复的赢家和退款向量。去掉两处旧扩区门槛的测试赋值。Resident 移除仅旧单体生命周期使用的无调用移交检查，19 项测试通过，二进制未变。Land 编译仍提示共享 `limits::valid` 在该程序未用，World 和 Governance 实际调用，故保留。
- **同源项。** 第 5 轮的行程与部分成交共用消息 ID，分别代表移动与成交，两条记录不能计作两个独立来源。两次 Gear 采样的来源高度在存档内相同。矿带与矿量中的起伏响应、环境云量中的区域场路径仍按原规则运行。[固定样本对照](../../notes/vara-terrain.md#固定样本复核)说明移除有效项会改变结果。未将这些变换重新计为独立轴。
- **存档验证。** 按上方命令，复核前后各跑一次加强后的回放。JavaScript 验签并校验封存回包。Rust 使用原始活动、行程、封单、两次样本、签名和订单重新计算，12 轮的 S 与 L 都与独立复算一致，第 8 轮超时无种子。按订单原类型和附款重建待结回执，32 份最终回执逐项一致，含获奖顺序、收费及退款。档案缺中继提交的精确时间戳，Rust 以脉冲允许的最早时刻和归档结算高度验证，未还原节点时钟。`node scripts/activity-cases.mjs` 传入相同三份文件，13 个场景、65 次扣库和篡改拒绝检查通过。
- **独立对照。** 使用 Game Core 0.6.0 的 `replayTerrain5`，创世按完整种子与坐标生成 108 份输入，逐轮喂入存档复算的 423 个获准样本。531 格的四角、趋势、水路、生态、地类、可售性、初储及 13 次池余额全部一致。在 packages 运行 `node --import tsx --test game-core/test/terrain5.test.ts game-core/test/frontier.test.ts`，19 项通过。未修改基础包或接入客户端。

## BC-0623

2026-12-28 · [World ABI 34 方案与验收](../../development/blockchain/frontier.md#bc-0623) · [工作项](../../planning/boards/blockchain/README.md#bc-0623)。授权范围为合约与本地测试。没有签名、部署、发布、旧世界迁移、应用换绑或 SDK 修改。以下涉及历史区块的证据来自 [EXP-0006](../../experiments/simulation/activity.md#复现与证据) 或共享 DEV 只读查询。

### 编号和构建

World 的 `src/numbers.rs`、`geography.rs` 和 `exploration.rs` 在创世及成功批次写入独立双向索引。`WorldPlotNumbers` 追加到下标 14。实际导出只有 `Number(i32,i32) → Option<u64>` 和 `Position(u64) → Option<(i32,i32)>` 两项查询。空值、极端编号、坐标越界、首期边界、跨页、乱序重复、容量末批、双人竞探与超时均有测试。置空或反向重建创世索引后，同一笔行程与探索的种子、结算、地表、顶点、地图、资源池、资金和回执编码一致。

在 `blockchain/vara` 比对 `scripts/foundation-contracts-v33.json` 和 `foundation-contracts-v34.json`。原 249 个头（含各程序构造器，其中 World 59 个）和服务位置保留。World 新增头分别为 `0x474d01105a25c7ac947b03dc00000000`、`0x474d01105a25c7ac947b03dc01000000`。优化后由 274043 增到 286857 字节，超过 220000 字节提醒线。新 World 代码 ID 为 `0x1154613c4d515c3c93e7b7ca442bcfaf58bcc9904731d9464e7915152405d5c6`。其余十个基础程序代码 ID、大小及接口均相同。构建校验拒绝改写 Environment 代码 ID、倒序服务、篡改新头和删除旧头四种本地负例。没有新程序的节点装载大小、Gas、存储页实测或上线结论。

### 正交复核与历史回放

- `src/stdiff.rs` 与 `stdiff_tests.rs` 逐字节比对原坐标取样和整数对比还原。覆盖空批、1 至 64 格、边界坐标和 0、255 极值。交叉对照固定创世状态和第 1 轮的 8 个位置，分别使用真实第 1、2、3 轮的时间输入。仅第一行对应真实发地，另两行是本地控制变量计算。
- 24 个方向包含常量 1 个、时间 2 个、空间 7 个、交互 14 个。276 对不同方向内积均为零，各自范数非零。95 项响应包含取样字节、顶点与趋势、平均海拔、起伏、水路、地类、生态、初储等，分类按指示量展开。逐项以整数放大 5040 倍核对基准、行均值、列均值、六对分量内积和逐点还原。68 项有非零交互，含平均海拔。交互只计入空间贡献。此结论针对定义的等权交叉与每项响应的贡献，不表示 95 项原始观测相互独立。
- 从 `blockchain/vara` 按 A、B、C 顺序运行 `node scripts/stdiff-replay.mjs .local/terrain-33-*-A-chain.jsonl .local/terrain-33-*-B-chain.jsonl .local/terrain-33-*-C-chain.jsonl`。用原复算器校验 11210 份回包及轮次证明，再将原获准集合、抽签输入和地形种子传给新 World 原生测试。逐轮资源池一致，13 轮中第 8 轮超时未增号。423 个 R 全字节一致。108 个创世格和 423 个新格共 531 项双查往返匹配，编号连续，逐格 Plot 与四角趋势的 SCALE 编码同原记录一致，包括初储、发现者、可售性和优先期。历史交易没有在新链重发。
- 2613 条历史局地观测覆盖 6 个天气时段。逐次对照原同块回包、观测高度、地表、水路、生态及气候带和均温。Environment 代码 ID 保持 `0x4bb422c35b07857115dabbe1e505d11691abbcc342655564ec6462bb16c79c96`。原生环境测试另覆盖太阳时、季节、高纬和雨季。以上保留相同输入下的游戏行为，未在新世界录制画面或验收客户端。

### 本地核对

链仓 `npm run check:foundations` 通过，第二次构建与逐项评审后的 ABI 34 锁一致。运行前后均保留 ABI 32、33 锁及各自的部署记录。

Node 24.18.0、Rust 1.100.1。World 常规测试 53 项通过。两项默认跳过的测试分别通过上述存档回放和 release 模式的旧版 33554432 格抽样单独运行。Environment 16 项及链仓根 `npm test` 178 项通过，`npm run check:docs` 通过。交叉测试用 `cargo test --locked --lib stdiff:: -- --nocapture` 在 World 目录运行，查询声明见 `cargo run --locked --example map -- WorldPlotNumbers`。

共享 9944 仅运行只读 `node scripts/activity-deploy.mjs --inspect`、`node scripts/round-audit.mjs --solo`。在 Gear 64891、最终块 `0x1c4aad2b6512d18677adf7625addd63ed03d585eb18e53d2090d15adbce3fe65` 核对 ABI 33 原根及验签器和 ABI 32 原有 428 格。两个世界都没有 ABI 34 的查询入口。

## BC-0622

2026-12-28 · [方案](../../development/blockchain/frontier.md#bc-0622) · [地址](../../development/blockchain/deployments.md#bc-0622) · [实验](../experiments/README.md#exp-0006) · [看板](../../planning/boards/blockchain/README.md#bc-0622)

本机 Development 同链部署和复算已通过。未发布、未迁移、未升级 SDK。源码以 blockchain `0c2dc5e3fc3cb100039725a3276dfb5359d5e978` 加本地差异为准。节点 spec 20200，创世 `0x93fc79b37efe4477a92c1c1fb03b58026921fc0221bc0a7331e0f88bcaea84ea`，首块 `0xc2039e412c481d21aff4b5108b8e336d9431035d9a68d38ba777fbcaa7d89f6f`。62429 至 62481 共 14 笔最终交易覆盖 11 次创建、认证、激活、首批交付。62477 激活，62481 按 `0x59e148f55faffa2b9da7198e815ad1f53ca95846c79274a29f79fc99bec6e20a` 核对新绑定。ABI 摘要 `0xfb429c78b0f39efb7554337321c2219ae49684ae342dc2188c9792be8a2ca40a`。独立验签器 `0xe1329031291deee40f94be133c335e0b66fe2eed0b44248b5531cc4e45e36ee8` 未换版。旧 ABI 32 单钱包根、11 个程序、9 轮和 428 格保持原样，62909 再次按旧公式复算，9 轮与部署取证时逐项一致。

| 程序 | 优化后字节 | 节点装载字节 | 代码 ID |
| --- | ---: | ---: | --- |
| Resident | 224656 | 374821 | `0x7c9a53a1d26c9b7e75830be84924be255a1b77b34281a79c1803613bbc093e84` |
| World | 274043 | 460669 | `0x12ba91e6d8ace37d4006beaac39a6d1d63a44654f193d5a2efc08c5fe1f3bcde` |
| Land | 197406 | 326822 | `0x3bb8fc6b38a6922ccae792c8b644e3034ac75abd730b6bef12ed6a396708b4f6` |

World 和 Resident 超过构建的 220000 字节提醒线。节点限额 524288，World 余 63619。对比 `vara/scripts/foundation-contracts-v32.json` 和 `foundation-contracts-v33.json`，只改这三个代码 ID，原方法头及服务位置不变。新服务按 Sails 元数据导出命令与查询类型，两个来源的声明完全相同。World 只接受本世界绑定程序的一次自动通知。前 64 项按原消息去重，满额后不保存额外键，超额数统计未保留的通知次数。来源端不提供公开补报。实测用来源成功记录对账，不能用超额数独自推断不同用户数。

Node 24.18.0、Rust 1.100.1、Binaryen 132，双构建核对锁和回调头。链仓根 `npm test` 含类型构建，178 项通过。`npm run check:docs`、`npm run check:foundations` 通过。World 48、Resident 19、Land 14、验签器 1 项单测通过，另用 release 单跑 World 默认忽略的 33554432 格旧版抽样通过，不混入新实验。新增测试与场景覆盖来源、时窗、重复和冲突、分页、饱和、零步、部分成交、摘要隔离和清退。伪造、H−1 成功后 H 确认、重复内部通知、冲突及缺样等负例在本地测试构造，未在真实节点伪造绑定。链上手续费和时间只适用于本次 DEV。

在 `blockchain/vara` 执行 `node scripts/activity-deploy.mjs --inspect` 和 `node scripts/round-audit.mjs --solo` 只读核对两个版本。归档的 A-binding.json、A-legacy-after.json、A-*.types、原始块、SCALE 回包和费用表见[复现入口](../../experiments/simulation/activity.md#复现与证据)。没有启动第二条链或切换应用。

## BC-0621

2026-12-28 · [方案](../../development/blockchain/frontier.md#bc-0621) · [看板](../../planning/boards/blockchain/README.md#bc-0621)。Rust 1.100.1，Node 24。世界库测试通过 46，保留 1 项原有忽略。首轮样例缺合成锚点，已同步复制旧点。满批用例显式给定泉源输入，避免无河时空通过。合约阶段保留两次自消息参数，新增 Rounds.Submit、Rounds.Witness 和 WorldSurface.Watershed。旧 SDK 176 项测试通过。十一程序只 World 字节和两组服务标识改变。另有无状态签名验证程序，使用固定地址。

同一 9944 本机 DEV，验证器依次测过双配对、合并配对及最终回调头。前两份未绑定本版世界。已知 quicknet 第 35196525 轮正例模拟，独立验签从 561911705722 降至 401260311609 Gas，错轮拒绝。最终回调程序安装后 308437 字节，单块上限 750000000000。转发人使用独立公开 DEV 派生账户 Check 和 Solo。依赖网络和阈值签名服务，未评估生产网络费用。

两次构建及 npm run check:foundations 一致。World 原始 268607 字节，安装后 450138 / 524288，超过项目参考线，节点接收，尚余 74150。独立测试世界 6c5b4a57…9fbbfe2b 位于同一 9944，初始 108 格木矿 1216 / 470。八个公开测试钱包分两批创建居民。第 1 轮 H=43172，锁定第 35196939 轮信标，最早可知时点晚 8996 毫秒。H+4 结束，64 格全部入账，验签加结算估算 494880345528 Gas。两批重送后仍 172 格，木矿 2102 / 748。第 2 轮 H=43197、信标 35196964，晚 8991 毫秒，H+4 闭合。两人各报四格，共得六格，退两格费用 0.02 TVARA。累计 178 格，木矿 2205 / 777。最终块 8a9b7250…2a1e4b 两轮签名、活动摘要、取样与抽签输入复算一致，错轮及非验证器直调拒绝。证据由链仓 scripts/round-audit.mjs 离线 HTTP 断开时也可用本地节点重新生成。

[合约提交](https://github.com/BuildAIWorld/blockchain/commit/01fd566f1e67ad71173f6e16d5df49c077f00751) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52149021195) · [vara-contracts-v32-solo 发布](https://github.com/BuildAIWorld/blockchain/releases/tag/vara-contracts-v32-solo)。核对发布资产和部署清单。测试世界第 3 轮停止转发，H=43236，单笔订单到期后退 0.01 TVARA，未生成地块，资源池不变。无签名不以备用随机数结算。

唯一 DEV 上新单钱包治理世界 `0xaab9174e20bbe8a03debebf0a9683689a8a90aee838bc00570f79a6113ab4224`，创世 Gear 43238，激活终局哈希 `0xe1b7ef89f414c4bd36ebc2cb6eab5c53ae3e2cb2b0062e1c1d5a114424a5828d`。五个公开测试钱包分别创建东岬、南川、西岭、北原、溪谷。先单人后多人，七轮分别生成 1、39、32、40、48、56、64 格。第 3 轮含独立行程，带通勤订单原 CLI 断言漏计 0.0002 TVARA，已在后续 SDK 提交修正 terrain-walk.mjs 并对账，不重发已完成订单。各轮签名计划时点晚于封单链上时间 8990 至 8998 毫秒，均在 H+4 完成。第 7 轮 Gear 43377，终局哈希 `0x41a1a5bbf23a2e51d56a7840c734f9917fbb776f574465b248015ff16180fa46`。

在 Gear 43388 的 `0x21f0d99648767724d62ab45fc3afba4d51a7ced4df7f48d6960150f4ce1750c4` 复算全球 388 格，初始木矿共 4610 / 1566。以 (−102, −91) 为中心的 17 × 17 含创世 9 格和全部新增格。新增平原 211、坡地 22、陡坡 10、海 17、河 19、池 1。544 条共边两端高度和趋势全相同。19 处出水含 16 处续河、一处入海、一处池止和一处未知边界，已揭晓对边全部接通，水位沿流向下降，无环，最长 13 格。未打开的区域不作推断。样本不能证明绝对不可预测或所有河流都入海，依赖未来信标、链时钟及窗口内送达。

[Vara SDK 提交 0c2dc5e](https://github.com/BuildAIWorld/blockchain/commit/0c2dc5e3fc3cb100039725a3276dfb5359d5e978) · [CI](https://github.com/BuildAIWorld/blockchain/actions/runs/52150370679) · [只读演练](https://github.com/BuildAIWorld/blockchain/actions/runs/52150372348) · [vara-sdk-v5.0.0 正式发布和回读](https://github.com/BuildAIWorld/blockchain/actions/runs/52150594808)。178 项通过，npm run check:docs、地址簿检查、独立类型及四个导出通过。原工作树增量构建的 6 份声明有联合类型排序差异，40 个文件中所有实现字节一致。以同一提交的干净构建重新运行 178 项及审包，结果与演练、正式归档、注册表独立安装一致，SHA-512 为 `sha512-DBmICUp6gwY2ZS4lf3g544KQ/q05qe1UFJFa1tz1aUoKCXhPKbSMVCaBAShlPJKbht+uyaLo7soc6W8I5uRkKQ==`。本机安装包 sdk-smoke.mjs 在 Gear 43597 确认初始限额、费用、权限、地表和首轮信标，见[联验](../integration/sdk.md#bc-0621)。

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
