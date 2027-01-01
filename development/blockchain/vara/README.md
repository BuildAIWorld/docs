# Vara 技术文档

[区块链方案](../README.md) · [交付计划](vara-contracts.md) · [部署与操作](vara.md) · [权限交接](vara-project-control.md) · [核验](../../../verification/blockchain/README.md)

## Vara 版本快照

按目标部署核对，不能假设编号最大的接口已经接入默认网页。发布新版时保留旧快照，并链接变更记录。

| 主题 | 快照 |
| --- | --- |
| ABI 45 · 全地形出生 | [修订 11](../deployments.md#bc-0640) · [三端联验](../../../verification/integration/sdk.md#bc-0640) |
| ABI 38 · 全地形首售 | [修订 7](../deployments.md#bc-0630) · [三端联验](../../../verification/integration/sdk.md#bc-0630) |
| ABI 37 · 地表 6 | [修订 6](../deployments.md#bc-0628) · [生成与回放](../frontier.md#bc-0626) |
| ABI 32 · 地表 5 | [修订 5](../deployments.md#bc-0621) · [信标与水系](../frontier.md#bc-0621) · [同链新世界](../../../verification/blockchain/releases.md#bc-0621) |
| ABI 29 · 规则查询与实际窗口 | [接口](../README.md#合约先行与共享-sdk) · [七程序游戏和十一程序治理](../../../verification/blockchain/releases.md#bc-0610) · [三入口 SDK 基线](../../../verification/blockchain/releases.md#bc-0611) · [2.0.0 单 DEV 地址簿](../../../verification/blockchain/releases.md#bc-0612) |
| DEV v28 · 探索生成与到场购地 | [回放与恢复](../M005.md#dev-v28-接口与回放) · [八项验收](../../../verification/blockchain/M005.md#八项核对) |
| M004 · 拆分程序 | [部署组合](../M004.md#按程序组合核验游戏入口) · [七程序与十程序对照](../../../verification/blockchain/M004.md#bc-0608-七程序与十程序入口) |
| 注册、人物、居民 | [v13](vara-v13-abi.md) · [v14](vara-v14-abi.md) · [v15](vara-v15-abi.md) |
| 半球与时钟 | [v16](vara-v16-abi.md) · [v17](vara-v17-clock.md) · [v18](vara-v18-clock.md) |
| 地表、工坊、扩展资产 | [v19](vara-v19-abi.md) · [v20](vara-v20-abi.md) · [v21](vara-v21-abi.md) |
| 环境、通勤、地表回放、治理 | [v22](vara-v22-abi.md) · [v23](vara-v23-abi.md) · [v24](vara-v24-abi.md) · [v25](vara-v25-abi.md) |

[DEV v26 单席交接](vara-v26-abi.md)记录新增岗位服务和空委员会规则。

## 四轮 DEV 交接校验

根据[拆分交接](../../../architecture/repositories.md#拆分交接)第 3、4 项和 [M001 出口](../../../planning/milestones/M001-world-foundations.md#出口)，固定四轮候选输入，保持现有接口与合约行为。Vara 目录内 scripts/abi.lock 保存 ABI 表的版本、服务、方法、参数、返回和调用头，以及 v13、v15 SCALE 样例。只锁定构建实际使用的表，不把正文排版和外部引用带入合约。保留历史表与新版构造的覆盖规则。

合仓校验必须比对接口文档与锁，拒绝缺表、重复项、改签名和向量漂移。独立构建仅用本地锁核对 Rust 签名、导出、跨程序调用与 SDK。Rust 与 TypeScript 用同一套固定字节。按第四轮证据锁定接口校验值及五个 release 产物的文件名、字节数和代码摘要。校验过程不得自动接受新产物、改写 SDK、部署程序或联网拉取文档。候选变更须按版本重新评审，不能仅更新摘要。

验收从不含 docs、运行时密钥和旧构建产物的临时源码副本开始。使用项目工具链、已锁定依赖和 protocol 分发包，核对五个程序、单独的扩展演练、SDK 与测试。记录构建差异及不能单独交付的依赖，不据此宣布已发布或完成实际拆仓。

复现第四轮时在当时的链仓版本运行 `npm run check:docs -w @myaiworld/vara` 比对[本地锁](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/abi.lock)，再运行 `npm run check:foundations -w @myaiworld/vara` 核对[候选清单](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/foundations.json)。见[脚本说明](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/README.md#接口与候选构建校验)与[四轮交接单](../../../verification/blockchain/handoff.md)。
