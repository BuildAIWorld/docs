# ABI 29 与 Vara SDK 发布

[返回区块链验证](README.md) · BC-0610 合约、BC-0611 三入口发布、BC-0612 地址簿与独立安装。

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
