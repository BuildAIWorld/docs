# MyAIWorld 文档导航

[项目首页](../README.zh-Hans.md) · [需求目录](requirements/README.md) · [决策记录](requirements/decisions.md) · [协议实施顺序](requirements/protocol-foundations.md)

开发前先看对应主题的**实现现状**，再看**需求**与**技术方案**。需求描述玩家应得到什么，技术方案解释如何实现。已认可的设计仍可能尚未开发。历史实验只说明当时验证过的范围。

| 主题 | 实现现状与验证入口 | 需求与决策 | 技术方案与操作 |
| --- | --- | --- | --- |
| 世界、钱包、协议 | [工程交付表](development/architecture.md) · [合约接口](../blockchain/vara/contracts/genesis/README.md) | [架构边界](requirements/architecture.md) · [基础协议](requirements/protocol-foundations.md) | [Vara 交付计划](development/vara-contracts.md) · [本机操作](development/vara.md) |
| 通勤、探索、地形 | [通勤与探索进度](status/frontier.md) | [下一版规则](requirements/frontier.md) · [土地网格](requirements/land-grid.md) | [接口、算法与验收草案](development/frontier.md) |
| 素材归属与发布 | [素材实现清单](status/assets.md) | [公共与私人边界](requirements/community-assets.md) | [公共素材发布与建国](development/community-assets.md) |
| 私宅、缓存、联机 | [存储与联机现状](status/assets.md) | [存储和访问 R1–R6](requirements/node-storage.md) · [建造](requirements/phase-b-building.md) | [部署选型](development/world-services.md) · [本地加载与校验](development/node-storage.md) |
| 国家与经济 | [现有合约范围](development/vara-contracts.md) | [建国](requirements/founding.md) · [护照](requirements/world-passport.md) · [经济](requirements/economy.md) | [项目资金控制](development/vara-project-control.md) |
| 早期实验 | [蓝图](notes/blueprints.md) · [邻里副本](notes/neighborhood.md) · [住宅聚会](notes/home-network.md) | 仅供追溯 | 不作为上线承诺 |

## 维护约定

- requirements 记录规则、边界和待决问题。development 记录方案、接口、取舍和运行步骤。status 记录已接入、独立原型、未实现与验证证据。notes 保存历史推演。
- 新主题从本页链接到各自的主文档。跨主题只引用，避免复制出多个状态表。旧文档混有不同阶段时，按章节标记现状与计划。
- 合并实现时同步更新对应状态，注明源码、测试入口、已验证环境和仍缺的步骤。仓库有代码、通过离线测试、本机部署、正式上线分别记录。
