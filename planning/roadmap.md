# 开发路线图

[工作项状态](README.md) · [里程碑](milestones/README.md) · [未分配工作](backlog.md)

里程碑描述跨模块依赖。具体工作项由主责看板维护，交付范围以相应环境和版本的验证记录为准。

| 阶段 | 解决的问题 | 交接依据 |
| --- | --- | --- |
| [M001 基础世界](milestones/M001-world-foundations.md) | 基础账本、授权与继任 | [四轮 DEV 交接](../verification/blockchain/handoff.md) · [正式冻结阻断项](../verification/blockchain/round-4.md#bc-0408-冻结评审) |
| [M002 资源更新](milestones/M002-dapp-resources.md) | 官方数据如何跨视图更新、校验和回退 | [十二轮联验](../verification/integration/resources.md) · [验收边界](../verification/assets/resource-packs.md#m002-最终验收) |
| [M003 三仓拆分](../development/devops/workspace.md#ops-0006) | Web、素材与节点独立构建和交接 | [本地复验](../verification/integration/repositories.md#m003-本地拆仓复验) · [公开交接](../verification/integration/repositories.md#m003-公开交接复验) |
| [M004 合约重构](milestones/M004-world-contracts.md) | 拆分世界程序，核对权威写入、恢复与性能 | [业务与性能矩阵](../verification/blockchain/M004.md) · [客户端联验](../verification/integration/world.md#m004-客户端联验) |
| [M005 探索与购地](milestones/M005-exploration-and-purchase.md) | 逐轮生成、实际到场和部分成交 | [本机 v28 八项核对](../verification/blockchain/M005.md#八项核对) |

## 后续交接

- [合约与链 SDK](../architecture/protocols.md#合约发布与客户端升级)按部署、GitHub 版本、npm 包、客户端分别核验。[ABI 29 联验](../verification/integration/sdk.md#共享-sdk-分阶段验收)覆盖玩家端和议事厅，节点保留[原安装路径](../development/world-node/README.md#节点-sdk-迁移边界)。
- [素材 SDK](../development/assets/README.md#ast-0019)单独维护内容与包版本。[三端候选验证](../verification/integration/sdk.md#素材-sdk-三端联调)与正式注册表安装分开记录。

进入下一阶段前核对工作项范围、用户确认和前置依赖。
