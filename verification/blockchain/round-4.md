# 第四轮基础协议验收

[看板](../../planning/boards/blockchain/README.md) · [完整基线](foundations.md#第四轮验收基线) · [权限验收方案](../../development/blockchain/vara/vara-project-control.md#bc-0401-原生权限验收)

## BC-0401 原生代理

**隔离 DEV 原生授权复验通过，正式启用仍关闭。** [现行规则](../../requirements/functional/governance/project-roles.md#财务启用条件)允许现任按门槛批准、新人免签收，也允许变更未来延迟、移除否决组。此前的 BLOCKER 判断已更新。以下使用本机 Gear 2.2.1、Development、vara-testnet 20200 与公开测试账户。正式人员、配置和目标运行时须独立复核。

### 本地既有世界

本地 DEV v8 节点停机时，将数据库复制到临时目录启动隔离节点。对照[默认部署清单](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/sdk/genesisDeployment.ts)，使用 [activeControl 与 verify](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/project-control.mjs) 查询最终块 #34775。项目收款账户有两条代理，财务 Any 为 2/3，延迟 30 个原生链块（约 90 秒），财务否决 CancelProxy 另用 2/3，延迟 0 块（无需等待）。六个开发地址不同，均为公开测试钱包。没有发送交易，未修改原数据库。这项检查不证明实际存在独立管理人，也未演练否决组阻止自身移除。

### 原生财务控制

从仓库根执行 `npm run vara:project:test`、`npm run project:boundary -w @myaiworld/vara`。前者验证原有财务和否决各 2/3 的基线，后者记录管理权限的实际边界。两者均使用[临时节点](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/project-node.mjs)。测试进程成功退出只表示复现相应结果，不授予生产许可。

| 检查 | 最终状态和观察 |
| --- | --- |
| 固定多签基线 | 付款要达到财务门槛，未到延迟期拒绝执行。独立否决生效，重复执行被拒，换组后旧组失权。共用启动器和凭证核对逻辑提取后已复跑 |
| 单人创建 | A 在原生链第 13 块、交易序号 1 创建 P。按事件和创建者复算地址，第 18 块查询时只有 A 一条延迟授权。对应[离线凭证测试](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/test/project-control.test.mjs)还验证错误创建者、序号与缺失事件 |
| 扩员 | 第 21 块公告，延迟 30 个原生链块（约 90 秒），第 51 块起可执行。第 55 块查询为 A、B、C 的 2/3 和独立否决组。B、C 未提交任职签收。旧单人授权已移除 |
| 换人 | 第 64 块公告，第 94 块起可执行，相隔 30 块（约 90 秒）。第 98 块查询为 A、B、D 的 2/3 和原否决组。D 未签收。P 的可用与预留合计始终为 1,001 TVARA，扩员后为可用 704、预留 297。该数值不含外部测试付款人负担的手续费与押金 |
| 旧授权 | ABC 被移除后旧执行和新公告失败。原生接口在第 183 块恢复同组后仍见 1 条旧公告和 1 笔未完成多签。未执行遗留调用。轮换工具拒绝这类目标，无法约束直接使用原生调用的人 |
| 独立否决与延迟 | 单签不足，两个否决成员在第 122 块成功否决自身移除公告。第 129 块再次公告，第 159 块起可执行，延迟 30 个原生块（约 90 秒）。第 163 块嵌套批次被过滤，第 167 块单项移除否决组成功，第 171 块出现 0 块延迟（立即生效）的 Any。原否决组无法再否决，未用即时代理付款 |

这组反例说明，即使当前付款经过多签与延迟，财务组仍可在等待期后改变将来的监督和延迟条件。嵌套批次失败不能证明单项授权也会被拒。以上高度为本次临时链的观测值，复跑应按公告块与实际延迟计算。

### 受限代理筛查

执行 `npm run project:restricted -w @myaiworld/vara`。从节点元数据枚举 7 类受限代理，各使用独立测试账户。等待 30 个原生链块（约 90 秒）至第 39 块成熟，第 43 块查询最终状态。逐项核对 14 条内部执行结果、收款测试账户余额和代理名单。

| 代理类型 | 直接支付 2 TVARA | 未签收的同类代理加入 |
| --- | --- | --- |
| NonTransfer | 被过滤 | 允许 |
| Governance、Staking、IdentityJudgement、CancelProxy | 均被过滤 | 均被过滤 |
| TreasuryPoolOperator、TreasuryPoolWithdraw | 均被过滤 | 均被过滤 |

上述拒绝均观察到 CallFiltered。受测类型中没有单一受限角色同时具备付款和合规更替能力。此结论限定于给定运行时和直接调用，不排除未来存在其他受限机制。本轮继续采用原生授权语义，未引入托管合约。

## BC-0402 单签名人创世

[单人演练](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/governance-check.mjs)使用 Alice 一把个人密钥，多次签名。注册中心 `0x594c7d0624c013bfa0482c472bc4b304509cb40bbdb8418caaa7ed6286bf609b`，主账本 `0x780bd91a50a6c9b03071d8ca2d4f8bff1901ce002554d03dbbedeb0f6d5353e6`，出生入口 `0x236e9f199ccf445265e15578b8be8fe0f11522b76e860e9556a559cf722520cf`。收款账户 P 为 `0x2a96c25861d04deedc8f1de8c4ea39f491b064b6fe02c338b544d51360638852`，初始仅一个延迟代理。G1 和审核均为 Alice 第一代。两席全空，无财务否决组或游戏应急授权。默认无章程实例仍拒绝临时授权。

创世参数为 256×256、容量上限 39,765,626,880 格、12 处发源地、108 格已揭晓，首批授权高度 33。此处程序地址只用于定位一次性样本，临时节点退出后不可连接。复跑须重查新地址与创世种子。

## BC-0403 财务轮换

[原生复验](#bc-0401-原生代理)与单人世界使用不同临时链。1/1 → 2/3 → 替换一人，收款主体不变。[工具](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/project.mjs)在计划、批准和执行时检查目标组全部待办，补款后再查。查询失败拒绝继续。检查与提交之间存在并发窗口。工具只服务本机 DEV，未交付正式钱包签名器。

## BC-0404 项目授权与玩家签收

[v26](../../development/blockchain/vara/vara-v26-abi.md) 在新实例验证两岗分别辞职换任，拒绝同岗覆盖、提前执行和重复执行。撤销后可新建，现任换届后旧合签失效，历史创始人不变。另由第三方转发技术岗位变更，候选人未签收。公示 6 个 Gear 块（约 18 秒），自批准起第 100 块（约 5 分钟）失效。单测覆盖同一人跨岗冲突、交付保护和到期边界。[居民换钥](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs)在同一候选构建完成 A → B → A，玩家仍由指定新钱包签收。验证世界隔离、一次性证明、旧代次拒绝、出生名额、历史出生存证、产权、库存与退款。

### 历史对照


**技术审核换任已在隔离 DEV 单独验证。** 第三轮的提名签收结果保留为旧代码记录。第四轮遵循[修订后的交接方案](../../development/blockchain/vara/vara-project-control.md#技术审核人换任)，不变更第三轮已部署程序。当时复测的注册中心代码哈希为 `0xd9369132dc4ad1ce2d0026db12c724f54c2eb2b2801288bf178c298f539e795c`，临时程序地址为 `0xae98d85d5b862f4e3b3e99bf2bd7d8fb38669bb849b11948b260687a6437df8a`。

- 单独上传[世界注册中心](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/world-registry/src/governance.rs)至本机临时链，配置单席审核人和两席委员。Dave 以现任身份批准 Charlie。提名期间 Mandate 仍为 Dave、代次 1、G1。Alice 尝试不同目标和错误代次均未改变提名，随后按原目标和代次转发成功。Charlie 没有提交任职交易。Mandate 变为 Charlie、代次 2、G1，Nomination 清空。Dave 重放原调用或按新代次提名均未生效。
- 注册中心 14 项单测通过，覆盖交付保护期间不可换任、有效期 100 个 Gear 块（约 5 分钟）到期、被替换的目标不可执行及旧提案失效。重新导出的消息头与 SDK 一致。已同步[完整演练入口](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/succession-check.mjs)，本次链上验证只覆盖换任，没有重跑完整的工坊继任与投票流程。
- [玩家交接](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/transfers.rs)继续验证只有指定钱包能领取、拒收与取消、到期与重放。创世账本 85 项单测与 11 项 P4 回归通过，默认忽略的大样本沿用下方 4B 记录。根目录 npm run check 通过 138 项测试。

上述单独换任构建已由本轮 v26 替代。委员会首次组建、失联恢复和游戏应急岗首次组建依决定暂缓。

## BC-0405 业务准入

[注册中心](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/world-registry/src/governance.rs)单测核对 G1 明示合签、G2 两席与技术批准、单独撤销及 G3 继任。空委员会无法推进 G2，半空配置拒绝。委员会样例从创世就有两席，与单人世界隔离。原文按 MAW/Gov/v2 在 JavaScript 单独编码并与 Rust 存证核对。双席样本验证 G1 准入公示期内拒绝提前执行、居民质押与选举、G2 撤销未来发行、既有订单保留，以及无创始人签名进入 G3。验证范围限预留工坊。

## BC-0406 物理规则

先按[末轮复测](../../development/blockchain/frontier.md#第四轮末轮复测)核对单账本跨区竞探。创世选种和正式随机源仍须独立评审。

### 末轮竞探

[合约回归](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/travel_tests.rs)在合成的跨区边缘设置两名居民，从相反方向申请同一组 9 格。覆盖剩余 1 至 9 格、8 个非零随机输入、登记先后与目标顺序的 4 种组合，共 288 次回放。相同输入下获胜者、地块、资源扣减、位图和轮次记录一致，未出现脱离已知前沿的地块。逐单验证原签名目标、锁存额与原付款人退款义务。

超时另测两种顺序。登记期 8 个 Gear 块（约 24 秒），自开轮满 16 块（约 48 秒）后两笔探索预付全退，不揭晓、不重复清退。核对的是应付款记录，未测试链外钱包到账。固定样本不能证明公开网络随机性，合成容量不代表多账本扩容通过。

### 地形复测与工程回归

在 blockchain/vara/contracts/genesis 使用项目 Rust 工具链运行 `cargo test --locked --offline`，85 项单测和 11 项 P4 回归通过。默认忽略的大样本另用 `cargo test --locked --offline --release survey_spread_and_resources -- --ignored --nocapture` 复测通过。

32 组世界种子，每组 16 个 256 × 256 窗口，共 33,554,432 格。384 处发源地按网格曼哈顿距离计，202 处在 16 格内有淡水，359 处在 32 格内，最远 49 格。这是地面距离，未评估道路通行成本。水域无木、林地木材和山地矿量对照均通过。仍待正式选种、随机性与分区容量评审。

本机 macOS 的 release 构建报告 `rust-objcopy` 剥离调试信息失败（SIGABRT）。测试进程退出码为 0，统计断言通过。本轮再次复现该警告，随后执行 `CARGO_PROFILE_RELEASE_STRIP=none cargo test --locked --offline --release --lib -- --include-ignored`，禁用本机测试二进制剥离后 87 项全部通过。未改变 Wasm 构建配置。

早期基线为 138 项测试，最新结果见下方候选构建。未重置默认节点，未切换网页部署。

### 实际退款与随机输入

临时节点 `--survey` 运行相反顺序的 10 格竞探。首测第 97 块两笔各 0.05 TVARA，第一位另有 1.9204593633 TVARA 转入，直接比较总余额与退款失败。改用 [paymentOrder](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/sdk/assets.ts) 逐笔匹配消息、程序、原付款人、金额及相邻银行转账，并核对期间全部转入与余额增量。

复测主账本 `0xe9ee04027887cc86ce55a33744f0824b702e12becda06a2600d7ae3f58100986`。两人各预付 0.10 TVARA，分别获得 7 格和 3 格。第 186 块 `0xc366f7b055bf0c1e1246eeec2fe52ca310ae12d2f8f029a76929246d17219424`，事件索引 3 和 6 对应退款 0.03、0.07 TVARA。另有 1.9209539952 TVARA 转入，未计入退款。已揭晓 118 格，待付归零。创世高度 157，封单和抽签为 186，两个随机来源高度都为 0，无法证明封单后不可预测。超时退款仅验账本义务。

## BC-0407 候选构建

使用 Node 24.18.0、rustc 和 cargo 1.100.1、Gear 2.2.1-6a2a3d4ece1。根目录执行 `npm run check`。在 blockchain/vara 依次执行 `CARGO_NET_OFFLINE=true node scripts/contract.mjs --genesis`、`npm run build`，使用已安装的项目工具链与依赖缓存。按[脚本说明](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/README.md#隔离世界测试)运行 solo、registry、governance、survey、identity。后两项本次在专用临时 9944 实例串行运行。复现可另加 --isolated，solo 已强制隔离。未写入网页清单。

| release 产物 | 字节 | BLAKE2b-256 |
| --- | ---: | --- |
| world_registry.wasm | 239789 | `0x0e81df04d1401c9e22e8c72667ea726f007217fa521726e482f55f20f988bcaf` |
| world_genesis.opt.wasm | 303383 | `0xfedbceebc3079f95a74cfdbc8cd2cc225995cc00309b9abad3e4a49f0912e717` |
| world_birth.wasm | 70236 | `0x240085c7fb2684478b0dce36f13635aee5a2fcf818f7f5bb7ce4d1c4bbb1fd43` |
| world_workshop.wasm | 180365 | `0x0d7d307bd29437bbd1e47804ed4578a9836f344b56574bff0c9c554cf1e6c994` |
| world_voting_bond.wasm | 58270 | `0xd64c32e182142dabd419fa2c64083738c02ec7cae3a32642f636e8acb29738c7` |

两次本机构建摘要一致。Rust 注册中心 18、主账本 86、P4 11、工坊 5、出生 2 项通过，质押无独立单测。大样本单独通过。根目录 140 项测试通过。调用头与[版本快照](../../development/blockchain/vara/README.md)按服务核对，尚无独立团队复现。

- [节点模拟](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/check-world-wasm.mjs) release 主账本构造最低 gas 13,638,615,617。256 步往返样本 8,217,525,828。8 人不同目标轮的首条消息，8 格样本 30,700,803,888，32 格样本 24,583,631,259。均为具体输入的模拟值，不能推算最大负载。
- [索引测试](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/atlas.rs)首个 64×64 分片增加 520 字节，填满该片不再增加，跨零新片再增 520。独立首轮含抽签的 1、8、32 人样本各增 107、499、1,843 字节，每人 56 字节。仅测 SCALE 位图和引用，不含完整订单、内存页及节点存储。
- 注册演练验证错误身份和旧作用域拒绝、重复激活、售地、出生时间、共边、天气与昼夜四季。8 人争抢、在途移动、迟到拒绝与退款、资源预算及 16 片回放核对通过，共 152 格。一天 560 个 Gear 块（约 28 分钟），实际时间依出块而变。

### 工坊交接复测

[继任脚本](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/succession-check.mjs)在预填两席的独立世界验证，首轮存在预留订单，封存被拒。自执行决议 40 个 Gear 块（约 2 分钟）到期，转发取消后原工坊恢复，预留可公开释放。第二轮从 `0x2ea7379651d152252095cfb207d50cd7794b03e1e1ce3f805c3be04d9a7d8902` 交给 `0x89194b1a0a585a9780d2ea0bda969167f84f36a5d7fb10a1dc3f9b3c8d187fe7`。伪造交接未生效，旧程序封存后余额和历史不变，新程序同周期重复领取仅成功一次。位置、竞探、费用锁存仍在原账本，资源审计相符。仅限同代码、两代独立产出程序。本轮没有附加 --withdraw，未重测质押期满取回。

## BC-0408 冻结评审

本轮只交付 [DEV 接口与接入清单](../../development/blockchain/vara/vara-v26-abi.md#上层业务接入清单)。可继续在新隔离实例开发上层业务。按[七项验收基线](foundations.md#冻结顺序与验收)评审，以下右栏任一项未关闭都不能据此批准正式创世。

| 范围 | 本轮 DEV 结论 | 主网阻断与解除条件 |
| --- | --- | --- |
| 世界与接口 | 通过调用头比对与提案原文互解，保留旧快照 | 固定正式编码、单位、编号与高度耗尽处理、错误和版本协商，补独立实现全量互解与可复现构建 |
| 目录与授权 | 仅准入预留工坊，撤销限制后续权限 | 冻结清单、代码来源、物理类型和跨区发行预算，核对所有拟授权程序 |
| 身份与权益 | 玩家必须签收，项目岗位换任不修改居民账本 | 验证跨业务在途义务与旧委托失效。投票资格、质押和恢复规则待定，继承后置 |
| 物理与空间 | 单账本地表、天气、时钟、通勤、竞探和回放通过 | 固定正式创世选种、可审计的封单后随机输入与失败回退，完成跨账本唯一写入、负载与容量验证 |
| 资源与结算 | 有限预算、原付款人入账通过。锁存与原生销毁分开计 | 冻结费用、时间窗口、资源单位、跨模块守恒和差异处理。原生销毁仍无达标证据，须确认真实路径或明确保留锁存 |
| 治理与继任 | 财务、技术、G1 分离。G3 仅演练指定工坊 | 委员会组建、门槛失联恢复、游戏应急岗首次组建另议，未启用。正式章程、成员独立性、继任失败处置须复核。主账本迁移保持关闭 |
| 发布与复核 | 本机两次构建、临时链与成本样本可追溯 | 独立构建复核、目标运行时与签名人验证、长期存储和故障恢复、监控、压力测试及发布授权均未完成 |

正式世界不得用演练账户或预填委员替代决策。完整创世须单独确认正式清单与发布。客户端、服务端、正式钱包工具和新业务模块不在本轮交付范围。
