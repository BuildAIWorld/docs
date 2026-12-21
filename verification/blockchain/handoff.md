# M001 基础世界四轮交接单

[里程碑](../../planning/milestones/M001-world-foundations.md) · [区块链看板](../../planning/boards/blockchain/README.md) · [模块交接约定](../../architecture/repositories.md#拆分交接)

**隔离 DEV 已完成。** 可以基于同一套候选构建新建隔离世界，分别安排上层模块核对接口。正式创世、切换默认世界、拆仓与各端联合验收均未执行。

## 交付内容

| 轮次 | 已核验范围 | 边界与原始证据 |
| --- | --- | --- |
| 一 | 创世空间、原始地表、出生条件、有限资源 | [地貌与资源](rounds-1-2.md#第一轮--创世空间原始地表与资源)。工程改造和新增资源来源另记 |
| 二及补充 | 工坊授权与撤销、预留和结算、扩展资产演练。区块时钟、昼夜四季、气候、通勤、探索和回放 | [业务准入](rounds-1-2.md#第二轮--业务准入与可扩展资产) · [物理规则](rounds-1-2.md#后加的物理规则及关联边界)。单账本验证，独立扩展样例未接入正式世界 |
| 三 | 治理与技术按职责批准、居民质押、工坊两代交接 | [隔离世界](round-3.md#本次隔离实测) · [候选复验](round-4.md#工坊交接复测)。未开放主账本替换 |
| 四 | 单人创世、原生财务轮换、岗位交接、物理复核、构建和风险评审 | [第四轮](round-4.md)。委员会首次组建、失联恢复、游戏应急岗首次组建仍[单独讨论](../../notes/open-questions.md#单席换任与应急边界) |

## 先确认运行的是哪个世界

- **接口**用 [v26 快照及接入清单](../../development/blockchain/vara/vara-v26-abi.md#上层业务接入清单)。主账本 release 部署标记为 **23**，存储 schema 为 **17**。五个程序的文件、长度与代码摘要见[候选清单](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/foundations.json)及[核对记录](round-4.md#bc-0407-候选构建)。代码摘要不能代替实例地址。
- **网页默认值**在本次核对的 [genesisDeployment.ts](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/sdk/genesisDeployment.ts) 中仍为 **8**，没有 registryPin。未核实正在运行的网页或节点。禁止直接套用临时链地址、向旧世界发送新格式交易或仅改版本号接入。
- **每次联调**记录链创世哈希、世界绑定、最终块、程序地址及代码摘要、部署和 schema，核对有效清单、章程与岗位代次。无法确认时停用相应写入。单人启动与预设委员会是两个独立场景，空席没有代行人。

## 收尾复测

本机 macOS，Node 24.18.0、Rust 1.100.1、Binaryen 132.0.0。按[构建说明](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/README.md#构建与接口检查)使用已有第三方依赖和离线 Cargo 缓存。临时目录只复制 Vara 受版本管理和待纳入的源码，排除 docs、应用目录、旧构建、节点数据及密钥。单独提供本机构建的 `@myaiworld/protocol@0.2.0` 包描述与 dist，另设空 Cargo 输出目录。复测的是同机不同路径，尚无另一台机器或独立团队复核。

| 检查 | 结果 |
| --- | --- |
| 工作区 `npm run check` | 类型检查、网页构建和 142 项测试通过。包含下列 70 项 Vara 测试，不重复累计 |
| `npm run check:docs` | 11 份表格快照、176 行方法记录（含历史版本）、7 组 SCALE 样例与[本地锁](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/abi.lock)一致。临时副本显式指定 DOC 路径也通过，缺文档和修改参数均拒绝 |
| 独立副本 `npm run build` 对应的 TypeScript 强制构建与[模块测试](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/test/README.md) | SDK 编译通过，70 项通过，未读取外部文档作为测试输入 |
| 合仓与独立副本 `npm run check:foundations` | Rust 常规测试 122 项通过，五个 Wasm 的长度与摘要均与第四轮一致。副本中人为修改 SDK 调用头文件，检查失败且保留差异。投票质押程序无独立 Rust 单测 |
| 在副本的 contracts/genesis 执行 `CARGO_PROFILE_RELEASE_STRIP=none cargo test --locked --offline --release --lib -- --include-ignored` | 87 项通过，含常规主账本的 86 项和单独的大样本地形验证。仅关闭本机测试二进制剥离 |
| 在副本的 contracts/extension 执行 `cargo test --locked --offline` | 独立扩展 12 项通过，不计入五个候选程序 |
| Vara 根执行 `node scripts/genesis.mjs --smoke --solo` | 新临时节点验证单人创世、空席、无应急代行、撤销、竞争换任、公示、辞职、独立换岗和旧授权失效。未改默认部署 |

原生财务、居民换钥、竞探退款、注册与治理其余链上场景沿用[第四轮记录](round-4.md)，本次没有重跑这些场景。七类[主网阻断项](round-4.md#bc-0408-冻结评审)继续生效，包括正式随机源、跨账本验证和原生销毁证据。费用锁存不能计作已销毁。

## 接收方

| 模块 | 独立接手时先核对 |
| --- | --- |
| [前端](../../planning/boards/web/README.md#fe-0001) | 逐页列出当前和目标世界的读写能力，分开钱包、居民身份与岗位。出生、地表、行程和天气按同一最终块核对 |
| [世界节点](../../planning/boards/world-node/README.md) | 会话和缓存按链、世界和居民控制版本隔离。钱包换任后核对失效路径，链上结果决定权限和资产 |
| [世界议事厅](../../planning/boards/council/README.md) | 先核对浏览器可用的查询和签名能力、持久 DEV 实例及财务凭证。普通建议无现成正式提案权限，管理岗位逐项验权 |
| [共享包与工程](../../architecture/protocols.md) | 固定 protocol 分发版本与测试依赖。使用 Vara 包已导出的入口，缺少的能力回链模块补齐。部分工作区命令仍引用父级路径，拆仓前要验证独立安装、包分发、CI 和跨仓链接 |

各模块实施及[联合验收](../integration/README.md)另行安排。评审新接口时同步核对快照、锁、调用头及程序摘要，不以更新锁文件代替评审。
