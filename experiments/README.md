# 实验目录

[文档首页](../README.md) · [运行指南](https://github.com/BuildAIWorld/experiments/blob/main/README.md) · [技术边界](../development/experiments/README.md) · [看板](../planning/boards/experiments/README.md) · [复测](../verification/experiments/README.md)

在独立 experiments 仓根执行 npm ci，再执行下表命令。模拟和脚本均保持本地运行。模拟参数仅用于复现，现行行为查[功能需求](../requirements/functional/README.md)，是否采纳查对应实验记录。

| 编号 | 研究问题 | 复现入口 |
| --- | --- | --- |
| [EXP-0009](simulation/activity.md#exp-0009) | 时序干预与空间约束如何共同作用？ | 独立 DEV 取证与平行世界配对 · [实验重设计（待确认）](simulation/stdiff.md) |
| [EXP-0001](simulation/world-evolution.md) | 多个聚落如何连成片，填满创世区域后大陆边缘如何形成？ | `npm run world` |
| [EXP-0002](infrastructure/neighborhood.md) | 房主离线后，邻居能否提供当前版本并拒绝旧副本？ | `npm run neighborhood` |
| [EXP-0003](infrastructure/blueprint.md) | 用模块引用能否复用家具定义并还原房间？ | `npm run blueprint` |
| [EXP-0004](infrastructure/purchase.md) | 大单交割和精确寻路分别能支持多少格？ | 离线寻路与独立的单 DEV 合约专项检查见记录 |
| [EXP-0005](simulation/terrain.md) | 渐进地形能否保留未知、复算历史并减少碎片？ | `npm run terrain` · [水位与时序](simulation/terrain.md#第三轮复现) |
| [EXP-0006](simulation/activity.md) | 非探索交易如何影响地形及初储？ | ABI 33 同链取证和独立离线对照 |
| [EXP-0007](simulation/activity.md#exp-0007) | 地形输入去重后的同版复算和分布 | 独立离线对照 |
| [EXP-0008](simulation/activity.md#exp-0008) | ABI 37 多人完整扩散能否同时满足两项原则？ | 独立 DEV 世界，[实测与复算](../verification/experiments/README.md#exp-0008) |

## 从提出问题到评估

构想先放[讨论稿](../notes/README.md)。立项后用唯一 EXP 编号关联实验记录、代码、测试与看板。按研究问题归入[世界模拟](simulation/README.md)或[基础设施](infrastructure/README.md)。交互原型和算法研究有实际项目时再按目录授权规则增设分类。

每份记录写明假设、输入、参数或种子、复现步骤、预期与观察结果、限制和采纳情况。必要时链接公开的对照图或演示。评估后可继续、归档或提交采纳建议。采纳须经用户确认，随后链接正式需求、技术方案和接收模块的工作项。记录原始版本与复测输入，保留被放弃的方案及原因。实验通过只说明列明的样本成立。
