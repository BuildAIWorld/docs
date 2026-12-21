# MyAIWorld 文档导航

[项目首页](../README.zh-Hans.md) · [需求目录](requirements/README.md) · [决策记录](requirements/decisions.md) · [协议实施顺序](requirements/protocol-foundations.md)

开发前先看对应主题的**实现现状**，再看**需求**与**技术方案**。需求描述玩家应得到什么，技术方案解释如何实现。已认可的设计仍可能尚未开发。历史实验只说明当时验证过的范围。

| 主题 | 实现现状与验证入口 | 需求与决策 | 技术方案与操作 |
| --- | --- | --- | --- |
| 基础世界前两轮 | [逐项复核与发布阻断](status/rounds-1-2.md) | [大陆基础协议](requirements/protocol-foundations.md) | [创世清单、产出与回放接口](development/vara-v24-abi.md) · [收尾顺序](development/vara-contracts.md#基础协议收尾顺序) · [开发与主网边界](../blockchain/README.md#发布与兼容边界) |
| 研发与世界治理 | [双轨治理验收](status/foundations.md#双轨治理验收) | [角色与交接](requirements/world-registry.md#研发与世界治理分离) | [v21 实体与审批演练](development/vara-v21-abi.md) · [批准核验](development/foundations.md#双重批准的核验规则) · [收尾顺序](development/vara-contracts.md#基础协议收尾顺序) |
| 智能合约设计原则 | [扩展能力与验收缺口](status/foundations.md#通用扩展验收清单) | [通用实体与资源](requirements/protocol-foundations.md#通用实体与资源扩展) · [准入与撤销](requirements/protocol-foundations.md#独立业务准入与居民资产) | [如何划分合约](../blockchain/README.md#智能合约设计原则) · [长期接口](development/foundations.md#通用实体与资源的账本边界) · [Vara 实施顺序](development/vara-contracts.md#基础协议收尾顺序) |
| 创世前基础设施 | [完成证据与剩余清单](status/foundations.md) | [基础协议优先顺序](requirements/protocol-foundations.md) | [长期接口设计](development/foundations.md) · [v20 独立工坊与库存结算](development/vara-v20-abi.md) · [v19 分区与原始地表](development/vara-v19-abi.md) · [DEV v13 调用头与签名](development/vara-v13-abi.md) · [v14 目录与出生接口](development/vara-v14-abi.md) · [v15 居民身份与控制证明](development/vara-v15-abi.md) |
| 世界、钱包、协议 | [工程交付表](development/architecture.md) · [合约接口](../blockchain/vara/contracts/genesis/README.md) | [架构边界](requirements/architecture.md) · [基础协议](requirements/protocol-foundations.md) | [Vara 交付计划](development/vara-contracts.md) · [本机操作](development/vara.md) |
| 链上规则与世界注册 | [P4.3 验收记录](status/registry.md) · [Vara 实现分级](../blockchain/vara/contracts/README.md#创世规则分级) | [规则变更分级](../blockchain/README.md#规则变更分级) · [注册与继任](requirements/world-registry.md) | [初代授权流程](../blockchain/vara/contracts/genesis/README.md#初代授权流程) |
| 类型、素材与发行 | [目录离线验证](status/registry.md#目录扩展的离线验证) · [现有硬限制](../blockchain/vara/contracts/README.md#当前目录限制) | [类型、素材与实例](requirements/world-registry.md#类型素材与实例) · [护照签发](requirements/world-passport.md) | [合约与业务分层](../blockchain/README.md#基础合约扩展合约与业务状态) · [公共素材发布](development/community-assets.md) |
| 通勤、探索、地形 | [通勤与探索进度](status/frontier.md) | [到场与通行规则](requirements/frontier.md) · [土地网格](requirements/land-grid.md) | [v23 合约接口](development/vara-v23-abi.md) · [算法与验收](development/frontier.md) |
| 气候、天气与地表覆盖 | [当前限制](status/frontier.md#地表与气候) | [昼夜与四季](requirements/climate.md) · [后续首页](requirements/continent.md#首页的大陆选择与方向后续前端) | [区块与现实用时对照](development/vara-v17-clock.md#链上期限对照) · [v18 区块时钟与出生日期](development/vara-v18-clock.md) · [v17 加速节奏](development/vara-v17-clock.md) · [接口格式](development/vara-v16-abi.md) · [v22 气候接口](development/vara-v22-abi.md) · [后续渲染](requirements/climate.md#后续前端与-3d-素材) · [P6 环境协议与验收](development/climate.md) |
| 素材归属与发布 | [系统素材索引](../assets/system/README.md) · [组织投稿边界](../assets/organizations/README.md) · [实现清单](status/assets.md) | [公共与私人边界](requirements/community-assets.md) | [公共素材发布与建国](development/community-assets.md) |
| 私宅、缓存、联机 | [存储与联机现状](status/assets.md) | [存储和访问 R1–R6](requirements/node-storage.md) · [建造](requirements/phase-b-building.md) | [部署选型](development/world-services.md) · [本地加载与校验](development/node-storage.md) |
| 国家与经济 | [现有合约范围](development/vara-contracts.md) | [建国](requirements/founding.md) · [护照](requirements/world-passport.md) · [经济](requirements/economy.md) | [项目资金控制](development/vara-project-control.md) |
| 早期实验 | [蓝图](notes/blueprints.md) · [邻里副本](notes/neighborhood.md) · [住宅聚会](notes/home-network.md) | 仅供追溯 | 不作为上线承诺 |

## 维护约定

- requirements 记录规则、边界和待决问题。development 记录方案、接口、取舍和运行步骤。status 记录已接入、独立原型、未实现与验证证据。notes 保存历史推演。
- 新主题从本页链接到各自的主文档。跨主题只引用，避免复制出多个状态表。旧文档混有不同阶段时，按章节标记现状与计划。
- 合并实现时同步更新对应状态，注明源码、测试入口、已验证环境和仍缺的步骤。仓库有代码、通过离线测试、本机部署、正式上线分别记录。
