# MyAIWorld 文档导航

**基础世界开发**　[M001 四轮 DEV 交接单](verification/blockchain/handoff.md) · [验收与暂缓项](planning/boards/blockchain/README.md#基础世界待办) · [已完成轮次](planning/boards/blockchain/iterations/README.md#基础世界已完成) · [四轮计划](development/blockchain/vara/vara-contracts.md#基础协议收尾顺序) · [变更记录](changes/README.md)

项目首页（`README.zh-Hans.md`） · [需求目录](requirements/README.md) · [决策记录](requirements/decisions/README.md) · [协议实施顺序](requirements/technical/protocol-foundations.md)

**工作入口**　[全部模块看板](planning/README.md) · [路线图](planning/roadmap.md) · [前端接手准备](planning/boards/web/iterations/round-01.md) · [本地布局与拆仓映射](architecture/repositories.md#本地目录与候选仓库) · [世界节点](development/world-node/README.md)

**第四轮交付**　[DEV v26 接口与接入清单](development/blockchain/vara/vara-v26-abi.md) · [候选构建](verification/blockchain/round-4.md#bc-0407-候选构建) · [主网阻断项](verification/blockchain/round-4.md#bc-0408-冻结评审)。默认网页尚未接入。

[源码与文档职责](architecture/boundaries.md#链实现与文档归属) · [游戏功能展望原稿](notes/feature-outlook.md)

[九仓拆分草案与原仓只读预演](notes/repository-split.md) · [本地迁移核验](verification/integration/README.md#浏览器与世界节点) · [首批独立仓](verification/integration/README.md#首批独立仓)

**共享包**　[公开源码](https://github.com/BuildAIWorld/packages) · [公共分发准备](development/packages/README.md#pkg-0001-公共分发) · [安装验证](verification/packages/README.md#pkg-0001) · [本地文档定位](development/devops/README.md#多仓文档定位)

## 文档树与职责

```text
docs/
├── README.md                  总导航与主题索引
├── AGENTS.md                  独立文档仓开发约定
├── .github/                   文档链接检查与持续集成
├── notes/                     草稿、讨论和待确认问题
├── experiments/               可复现实验、参数、观察与采纳边界
├── requirements/              已确认规则与决策依据
│   ├── functional/            世界、身份、土地、经济、治理及公共素材
│   ├── technical/             系统约束、安全与兼容边界
│   └── decisions/             跨主题决定及取舍
├── architecture/              系统总览、模块职责、协议与仓库映射
├── development/<模块>/        技术方案、接口快照、操作与复测步骤
├── planning/                  项目看板、路线图与未分配候选
│   ├── milestones/            跨模块交付与验收条件
│   └── boards/<模块>/         看板、待办池及 iterations/ 轮次摘要
├── verification/              各模块证据、缺口与 integration/ 联合验收
├── changes/                   requirements/、architecture/、modules/ 分类索引
├── templates/                 工作项、验收与变更模板
└── assets/                    公开文档配图
```

## 按阶段查找

| 想知道什么 | 从哪里看 |
| --- | --- |
| 还在讨论哪些想法 | [草稿与讨论](notes/README.md) |
| 如何复现模拟与原型 | [实验目录](experiments/README.md) · 运行指南（`experiments/README.md`） · [实验看板](planning/boards/experiments/README.md) |
| 确认了什么，如何验收 | [功能需求](requirements/functional/README.md) · [技术需求](requirements/technical/README.md) · [决策依据](requirements/decisions/README.md) |
| 谁负责，接口怎么调 | [系统架构](architecture/README.md) · [模块技术方案](development/README.md) |
| 哪些待做、在做或已完成 | [项目看板](planning/README.md) · [里程碑](planning/milestones/README.md) · [状态规则](planning/boards/README.md) |
| 哪些工作通过了什么检查 | [模块验收](verification/README.md) · [联合验收](verification/integration/README.md) |
| 之前如何规定，为什么改 | [需求与技术变更](changes/README.md) |
| 如何写文档、放配图 | [模板](templates/README.md) · [文档配图](assets/README.md) |

## 按主题查找

开发前先核对现状和验收范围，再读对应需求、技术方案以及负责该模块的 README。旧快照只证明当时的版本。

| 主题 | 实现现状与验证入口 | 需求与决策 | 技术方案与操作 |
| --- | --- | --- | --- |
| 世界议事厅 · 项目公开管理平台 | 工程（`council/README.md`） · [看板](planning/boards/council/README.md) · [待验收](verification/council/README.md) | [公众与岗位](requirements/functional/governance/project-console.md) · [静态平台约束](requirements/technical/project-console.md) | [公众议事厅](development/council/public-forum.md) · [项目议事厅](development/council/project-council.md) · [共享方案](development/council/README.md) · [基础合约分工](development/blockchain/contract-domains.md) · [官网草稿](notes/open-questions.md#静态官网与入口) |
| 第四轮 · 原生授权与跨区竞探 | [隔离实测和阻断项](verification/blockchain/round-4.md) · [既有财务否决组](verification/blockchain/round-4.md#本地既有世界) | [玩家签收与项目授权](requirements/functional/governance/project-roles.md#玩家交接与项目授权) | [受限代理核对](development/blockchain/vara/vara-project-control.md#受限原生授权核对) · [末轮回放](development/blockchain/frontier.md#第四轮末轮复测) |
| 第四轮准备与单钱包创世 | [现状与待验收项](verification/blockchain/foundations.md#第四轮验收基线) | [用户操作与验收](requirements/functional/governance/project-roles.md) · [兼任、扩员与移交](requirements/technical/world-registry.md#单钱包创世与职务变更) | [权限与财务接口草案](development/blockchain/vara/vara-project-control.md#第四轮职权交接设计) · [最后一轮及冻结条件](development/blockchain/vara/vara-contracts.md#第四轮收尾与出口) |
| 第三轮治理与继任 | [临时链验收](verification/blockchain/round-3.md#第三轮治理与产出继任) | [两条交接路径](requirements/technical/world-registry.md#两条独立的交接路径) | [v25 调用头、有效期和接入](development/blockchain/vara/vara-v25-abi.md) |
| 基础世界前两轮 | [逐项复核与发布阻断](verification/blockchain/rounds-1-2.md) | [大陆基础协议](requirements/technical/protocol-foundations.md) | [创世清单、产出与回放接口](development/blockchain/vara/vara-v24-abi.md) · [收尾顺序](development/blockchain/vara/vara-contracts.md#基础协议收尾顺序) · [开发与主网边界](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#发布与兼容边界) |
| 研发与世界治理 | [双轨治理验收](verification/blockchain/foundations.md#双轨治理验收) | [角色与交接](requirements/technical/world-registry.md#研发与世界治理分离) | [v21 实体与审批演练](development/blockchain/vara/vara-v21-abi.md) · [批准核验](development/blockchain/foundations.md#双重批准的核验规则) · [收尾顺序](development/blockchain/vara/vara-contracts.md#基础协议收尾顺序) |
| 智能合约设计原则 | [扩展能力与验收缺口](verification/blockchain/foundations.md#通用扩展验收清单) | [通用实体与资源](requirements/technical/protocol-foundations.md#通用实体与资源扩展) · [准入与撤销](requirements/technical/protocol-foundations.md#独立业务准入与居民资产) | [如何划分合约](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#智能合约设计原则) · [长期接口](development/blockchain/foundations.md#通用实体与资源的账本边界) · [Vara 实施顺序](development/blockchain/vara/vara-contracts.md#基础协议收尾顺序) |
| 创世前基础设施 | [完成证据与剩余清单](verification/blockchain/foundations.md) | [基础协议优先顺序](requirements/technical/protocol-foundations.md) | [长期接口设计](development/blockchain/foundations.md) · [v20 独立工坊与库存结算](development/blockchain/vara/vara-v20-abi.md) · [v19 分区与原始地表](development/blockchain/vara/vara-v19-abi.md) · [DEV v13 调用头与签名](development/blockchain/vara/vara-v13-abi.md) · [v14 目录与出生接口](development/blockchain/vara/vara-v14-abi.md) · [v15 居民身份与控制证明](development/blockchain/vara/vara-v15-abi.md) |
| 世界、钱包、协议 | [工程交付表](architecture/overview.md) · [合约接口](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md) | [架构边界](requirements/technical/architecture.md) · [基础协议](requirements/technical/protocol-foundations.md) | [Vara 交付计划](development/blockchain/vara/vara-contracts.md) · [本机操作](development/blockchain/vara/vara.md) |
| 链上规则与世界注册 | [P4.3 验收记录](verification/blockchain/registry.md) · [Vara 实现分级](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/README.md#创世规则分级) | [规则变更分级](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#规则变更分级) · [注册与继任](requirements/technical/world-registry.md) | [初代授权流程](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md#初代授权流程) |
| 类型、素材与发行 | [目录离线验证](verification/blockchain/registry.md#目录扩展的离线验证) · [现有硬限制](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/README.md#当前目录限制) | [类型、素材与实例](requirements/technical/world-registry.md#类型素材与实例) · [护照签发](requirements/functional/identity/world-passport.md) | [合约与业务分层](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#基础合约扩展合约与业务状态) · [公共素材发布](development/assets/community-assets.md) |
| 通勤、探索、地形 | [通勤与探索进度](verification/blockchain/frontier.md) | [到场与通行规则](requirements/functional/land/frontier.md) · [土地网格](requirements/functional/land/land-grid.md) | [v23 合约接口](development/blockchain/vara/vara-v23-abi.md) · [算法与验收](development/blockchain/frontier.md) |
| 气候、天气与地表覆盖 | [当前限制](verification/blockchain/frontier.md#地表与气候) | [昼夜与四季](requirements/functional/world/climate.md) · [后续首页](requirements/functional/world/continent.md#首页的大陆选择与方向后续前端) | [区块与现实用时对照](development/blockchain/vara/vara-v17-clock.md#链上期限对照) · [v18 区块时钟与出生日期](development/blockchain/vara/vara-v18-clock.md) · [v17 加速节奏](development/blockchain/vara/vara-v17-clock.md) · [接口格式](development/blockchain/vara/vara-v16-abi.md) · [v22 气候接口](development/blockchain/vara/vara-v22-abi.md) · [后续渲染](requirements/functional/world/climate.md#后续前端与-3d-素材) · [P6 环境协议与验收](development/blockchain/climate.md) |
| 素材归属与发布 | 系统素材索引（`assets/system/README.md`） · 组织投稿边界（`assets/organizations/README.md`） · [实现清单](verification/assets/assets.md) | [公共与私人边界](requirements/functional/community-assets.md) | [公共素材发布与建国](development/assets/community-assets.md) |
| 私宅、缓存、联机 | [存储与联机现状](verification/assets/assets.md) | [存储和访问草稿 R1–R6](notes/node-storage.md) · [建造](requirements/functional/land/phase-b-building.md) | [部署选型草稿](notes/world-services.md) · [本地加载与校验](notes/node-storage-design.md) |
| 国家与经济 | [现有合约范围](development/blockchain/vara/vara-contracts.md) | [建国](requirements/functional/governance/founding.md) · [讨论稿](notes/founding.md) · [护照](requirements/functional/identity/world-passport.md) · [经济](requirements/functional/economy/economy.md) | [项目资金控制](development/blockchain/vara/vara-project-control.md) |
| 独立实验 | [复测范围](verification/experiments/README.md) | [大陆推演](experiments/simulation/world-evolution.md) · [邻里副本](experiments/infrastructure/neighborhood.md) · [蓝图](experiments/infrastructure/blueprint.md) | [实验边界](development/experiments/README.md) |
| 早期讨论 | [蓝图](notes/blueprints.md) · [邻里副本](notes/neighborhood.md) · [住宅聚会](notes/home-network.md) | 仅供追溯 | 不作为上线承诺 |

## 维护约定

每个目录的 README 维护局部索引。确认需求时从草稿提取有效规则，开发中记录进度，验收后归档结果。需求和技术变更同时更新现行页面及变更记录。代码目录的职责、接口和验证命令随实现同步更新。具体执行顺序见开发约定（`AGENTS.md`）。
