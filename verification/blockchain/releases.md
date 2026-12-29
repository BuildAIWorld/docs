# 合约与 Vara SDK 发布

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
