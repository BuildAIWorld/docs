# M004 · Vara 基础世界合约重构与性能提升

2026-12-22 · 已确认实施 · [工作项与状态](../boards/blockchain/README.md#bc-0601) · [变更依据](../../changes/README.md#m004-基础世界合约重构)

**交付目标**　用可独立构建、部署、计量的程序交付游戏与 Council 需要的完整能力。将自然物理与项目治理分开，消除大程序的部署风险，实测并报告玩家常用操作的成本变化。以全新 DEV 世界验收，通过后仅保留新版运行路径。

| 评审问题 | 唯一依据 |
| --- | --- |
| 玩家、访客、治理参与者可以做什么 | [F01 至 F12 业务需求](../../requirements/functional/world-contracts.md) |
| 什么不能破坏，性能要提升多少 | [技术边界与 P01 至 P05](../../requirements/technical/world-contracts.md) |
| 每种事实由谁写，哪些程序一起部署 | [基础世界架构](../../architecture/world-contracts.md) |
| 目录如何调整，异步中断如何收尾 | [Vara 实施方案](../../development/blockchain/M004.md) |
| 用什么输入和证据判定通过 | [验收矩阵与测量规程](../../verification/blockchain/M004.md) |

## 从哪里开始

[M001 四轮交接](../../verification/blockchain/handoff.md)确定要保留的规则和失败用例。[BC-0504](../../development/blockchain/contract-domains.md#bc-0504-合约分工与首轮重构)完成内部拆分，链仓 `6852d7b` 仍由 Genesis 集中保存状态。9,187 行 Genesis 源码中约 6,233 行为非测试代码，入口已减到 171 行。目录缩小没有同时消除 Wasm 风险。后续按状态写入、同次结算要求和实测开销确定程序边界。

## 实施次序

每轮独立提交，记录基线、结果、未测项和下一轮依赖。先在 blockchain 完成合约、部署工具、浏览器 SDK 和客户端契约测试。Web、Council 真实接入由各仓另行授权，未联验不得宣称整体验收。各轮按依赖推进，不预设日期。

| 轮次 | 交付物 | 进入下一轮的条件 |
| --- | --- | --- |
| [01 基线](../boards/blockchain/README.md#bc-0601) | 当前 DEV 固定输入、行为清单、全链路成本、瓶颈排序、候选目录与构建图 | 每个旧能力有需求归属、目标写入方和成功及失败样本。确定可测预算和缺口。此轮不删旧实现。 |
| [02 消息协议](../boards/blockchain/README.md#bc-0602) | 作用域、授权、提交、取消、查询、重试及恢复协议，最小双程序故障验证 | 在真实异步环境验证出生、交接、资源交付、停写及付款中断。高频路径估算已计全部往返，性能差异先报告成本与原因，改合约须另行确认。 |
| [03 创世与自然基础](../boards/blockchain/README.md#bc-0603) | WorldRegistry、Environment、World 的创世、时钟、地表与查询，Catalog 初始类型 | H0 唯一，错误绑定和部分激活不受理交易。跨季、跨区和地表复算通过，逐程序部署预检通过。 |
| [04 居民与行动](../boards/blockchain/README.md#bc-0604) | Resident 接管出生、身份、证明与交接，World 接管位置、通勤、竞探，Message 适配 | 出生无孤立记录，交接无旧授权，行程费用与探索退款分开。完成首批热路径对照。 |
| [05 土地与经济](../boards/blockchain/README.md#bc-0605) | Land、库存、优先购买、整地、目录发行、Workshop 和各账本结算 | 地块、库存、发行、订单、项目收入逐项平衡，失败补偿与双代工坊交接通过。 |
| [06 治理基础](../boards/blockchain/README.md#bc-0606) | Governance、VotingBond、准入执行和 Council 公开接口 | 无章程、单人、两席、居民票、技术审核、撤销、继任与原生财务隔离全部复测。 |
| [07 综合性能](../boards/blockchain/README.md#bc-0607) | 全套与精简组合、统一 SDK、锁定产物、压力与故障报告 | 候选在真实节点通过部署和功能验证。P01 至 P05 提交原始记录，数值只作对照。真实故障返回责任轮修正。 |
| [08 切换与退役](../boards/blockchain/README.md#bc-0608) | 从干净检出创世，游戏及 Council 联验，默认入口与清单切换，旧路径清理 | 完成 F01 至 F12 和 M001 四轮回放。清理后再空链部署，旧命令、地址及生成物不再被引用。 |

## 评审决定

已确认 DEV 允许破坏性重构、业务语义保留、单一写入方、性能提升及切换后放弃旧部署。按十程序边界、异步授权方案、[性能对照与真实限制](../../requirements/technical/world-contracts.md#工程预算)和验收输入实施八轮，部署限本机 DEV。[目录授权](../../development/blockchain/M004.md#代码和目录归属)仅覆盖列明的 15 个目录。主网、真实资金、对外发布和新玩法不在授权内。
