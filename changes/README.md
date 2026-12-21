# 需求与技术变更记录

[总导航](../README.md) · [需求决策](../requirements/decisions/README.md) · [当前进度](../planning/README.md) · [验收证据](../verification/README.md)

[按需求查找](requirements/README.md) · [按架构查找](architecture/README.md) · [按模块查找](modules/README.md)

按时间倒序追加有实质影响的变更。每条标明日期或里程碑、类别、旧规则与新规则、原因、影响范围、迁移或兼容要求、状态和证据。一次变更同时影响需求与技术时，在同一条中分开写。纯排版和错字交给 Git 历史。后续修订另写条目并链接前一条。

## PKG-0001 公开共享包与本地文档

- **需求**　[公共共享包与本地文档](../requirements/technical/architecture.md#公共共享包与本地文档)明确两个共享包分别维护版本，AI 代理按各仓根定位本机文档。
- **工程**　[共享包](../development/packages/README.md#pkg-0001-公共分发)迁入 BuildAIWorld/packages。父工程保留本地 npm workspace，固定三个独立仓及联合检出。两包沿用 @myaiworld 名称。现有链仓分发件不变。
- **验收**　[独立 CI、压缩包安装和联合验证](../verification/packages/README.md#pkg-0001)通过。公开源码与 npm 发布分别执行。

## FE-0002 与 WN-0001 本地目录调整

- **需求**　[浏览器与链下节点](../requirements/technical/architecture.md#浏览器与链下节点)按平台命名，统一维护服务和存储，便于不同地点部署同一份链下程序。链协议与资产权限保持原边界。
- **技术**　浏览器工程改为 web，原 API 并入 world-node，合并文档、测试与看板。npm 包 @myaiworld/api 改为 @myaiworld/world-node，原数据库目录随迁。已有检出更新前先停服务，按[迁移说明](../development/world-node/README.md#本地布局迁移)保留忽略文件，更新后重新安装工作区依赖。
- **范围**　[本地检查通过](../verification/integration/README.md#浏览器与世界节点)，待确认后按[候选边界](../architecture/repositories.md#本地目录与候选仓库)逐仓处理。

## OPS-0001 文档与区块链首批拆仓

- **技术**　[原单仓预演](../notes/repository-split.md)中的文档与区块链按[独立仓方案](../architecture/repositories.md#本地目录与候选仓库)分别提取，保留路径历史与授权边界。只在原父工作区记录版本，不改游戏规则和资产。
- **迁移**　基线 81632d086cff034dab05a90b2ad9091c44bda26a。原程序、合约构建和私有运行数据位置不变。每仓独立提交，原远端不随之更新。联合工作区的 CI 读取私有仓需要额外的只读权限。未拆模块按工作区相对路径标注。
- **验收**　[历史、构建及交接](../verification/integration/README.md#首批独立仓)。可见性默认为私有，公开发布另行确认。

## DOC-0002 链实现与说明文档归属

- **规范**　[模块边界](../architecture/boundaries.md#链实现与文档归属)与开发约定（`AGENTS.md`）明确游戏、治理、财务的链实现同归 blockchain。调用方只使用公开接口。
- **迁移**　源码 README 中的开发过程说明归回 docs。五种语言的[计划功能原文](../notes/feature-outlook.md)集中保留，议事厅两入口和职责沿用[独立方案](../development/council/README.md)。源码保留当前技术、命令、接口与规范。
- **影响**　仅调整文档和导航，未变更程序、部署或业务规则。见[核对范围](../verification/docs/README.md#链实现与源码说明边界)。

## M001 四轮开发交接

- **技术**　按[拆分交接约定](../architecture/repositories.md#拆分交接)，将合约构建和固定向量的输入从 DOC 源文件移至 BC 的 [abi.lock](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/abi.lock)。合仓单独核对文档。新增只读 SDK 校验与五个程序的[构建清单](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/foundations.json)，避免独立开发时遗漏差异。
- **影响**　接口、规则、Wasm 摘要和默认部署未变。BC 源码交付须包含锁、清单及检查脚本。独立复核 DOC 时显式指定快照目录。
- **状态**　隔离 DEV [交接检查](../verification/blockchain/handoff.md)通过。未拆仓、上线或启用新权限。上层模块分别安排。

## 世界议事厅双入口

- 需求。由公开监督与岗位管理扩为[公众议事厅和项目议事厅](../requirements/functional/governance/project-console.md#一个平台两个公开入口)。两厅公开。普通钱包无需游戏身份即可签名建议。项目操作仍按职责授权，建议、回应、排期与正式生效分别记录。
- 技术。保留 [council 单工程](../development/council/README.md)，拆分两厅的页面责任与验收条件。现有 Propose 不能直接承载公众建议。[公开发布、回应资格与门槛](../notes/open-questions.md#公众建议与项目回应)待定。
- 状态。新增 [CO-0007](../planning/boards/council/README.md#co-0007) 和 [CO-0008](../planning/boards/council/README.md#co-0008)。仅文档与规划调整，未创建外部讨论区，未开放写操作或修改四轮合约。

## 第四轮后公开管理平台筹备

- 功能。由开发脚本和分散查询扩展到[公开观测及按岗行权](../requirements/functional/governance/project-console.md)的独立平台规划。访客免登录，初期创始人一人多岗、分别签名，后续按链上授权增加参与者。
- 技术。按[静态直连要求](../requirements/technical/project-console.md)保持平台无后端。游戏世界与项目治理同属基础协议，明确[现有程序与后续解耦边界](../development/blockchain/contract-domains.md)。不新增管理员权限，不改变 ABI、部署、账本或第四轮结论。
- 新增世界议事厅工程入口（`council/README.md`）与 [CO 看板](../planning/boards/council/README.md)，预留独立仓库。平台尚未实现或部署。[官网](../notes/open-questions.md#静态官网与入口)另行规划。

## M001 第四轮交付

- 需求调整。按[岗位规则](../requirements/functional/governance/project-roles.md)接受原生授权和延迟变更，玩家保留签收。为支持一人启动，允许空委员会，G1 与技术单席可独立换任和辞职。委员会组建、失联恢复、游戏应急首次组建另议。
- 技术调整。原财务工具增加接任组旧记录检查。注册中心由固定创始授权与旧提名改为代次和公示决定号，决议原文升级，详见 [v26](../development/blockchain/vara/vara-v26-abi.md)。仅在新隔离实例使用。旧程序与已有签名不可套用新语义，未切换默认部署。
- [验收](../verification/blockchain/round-4.md)补充原付款人到账、索引增长、构建与主网阻断。因同块可有其他转入，退款以订单关联的最终事件为准。

## 第四轮 4A · 原生财务否决

- **需求修订**　[财务否决组](../requirements/functional/governance/project-roles.md#财务否决组)可由财务组按当前门槛公告移除或更替。原组可以在执行前否决。此决定取代此前永久保留监督的要求。
- **技术边界**　沿用原生 CancelProxy，记录[本地两组测试授权](../verification/blockchain/round-4.md#本地既有世界)。新世界单钱包方案默认不启用否决组。仅更新文档，无授权变更、资金迁移或正式网络部署。

## 第四轮 4A · 项目授权与玩家签收

- **需求修订**　取代[财务强制签收](#第四轮-4a--财务签收与原生权限)。[项目管理权限](../requirements/functional/governance/project-roles.md#玩家交接与项目授权)按现有决策权批准即可，组织自行核实人选与地址。玩家转移居民及其资产仍需指定接收人签收。
- **技术调整**　财务沿用原生授权。隔离 DEV 的[技术换任](../development/blockchain/vara/vara-project-control.md#技术审核人换任)改为现任批准后可转发，保留代次、期限及交付保护。消息编码不变，旧实例和资产不迁移。须按部署代码识别行为。独立否决和延迟仍是[正式阻断项](../verification/blockchain/round-4.md)。

## 第四轮 4B · 竞探与地形复测

- **测试补充**　为核对末轮公平性，在既有创世合约测试中增加跨区顺序回放和超时退款检查，复跑地形大样本。仅补测试，合约接口、已部署状态与资产均不变。见[范围与限制](../verification/blockchain/round-4.md#bc-0406-物理规则)。

## 第四轮 4A · 财务签收与原生权限

- **历史决定**　曾要求新人必须在链上签收，现已由[项目授权与玩家签收](#第四轮-4a--项目授权与玩家签收)取代。
- **技术验证**　按[验收方案](../development/blockchain/vara/vara-project-control.md#bc-0401-原生权限验收)用独立临时链验证个人启动、扩员、替换、否决与受限代理。共享测试节点启动和创建凭证核验逻辑。无现有世界权限或资产迁移。见[复测记录](../verification/blockchain/round-4.md)。

## 第四轮准备 · 独立实验工作区

- **工程边界**　大陆推演从正式前端目录迁出。邻里与蓝图的可执行样本从笔记迁出，保留原讨论和实验输入。三者由实验工作区（`experiments/README.md`）独立维护。受信任的绘图和品牌素材继续由系统素材库维护。
- **运行变化**　旧沙盘书签改用独立本机端口 5174。离线脚本通过根目录 npm 命令调用，更新工作区锁文件。正式前端开发服务限制对实验目录的访问。没有链上数据、规则或合约迁移。
- **范围**　[迁移清单](../planning/boards/experiments/README.md) · [技术边界](../development/experiments/README.md) · [本地复测](../verification/experiments/README.md)。采纳为正式功能需单独确认。

## 第四轮准备 · 按模块拆分规划与验收

- **范围**　文档仍随项目维护。按[现有职责](../architecture/repositories.md)建立模块看板、技术说明和验收入口，原进度与完成记录拆成[计划](../planning/README.md)和[验收证据](../verification/README.md)。已完成工作保留原验证环境和限制。未开工的模块保留入口，不推定立项。
- **迁移**　Vara 快照统一迁到 [development/blockchain/vara](../development/blockchain/vara/README.md)。同步调整 ABI 脚本、目录及居民测试、创世身份单测的文档读取路径。复核历史向量、构建和链接，不改变协议、合约行为或部署。独立拆仓前须固定测试输入版本。
- **核对**　[文档检查记录](../verification/docs/README.md) · [工作项](../planning/boards/docs/README.md#doc-0001)

## 第四轮准备 · 文档确认与目录授权

- **协作规则已更新**　为避免实现偏离已确认需求，每项代码改动都要有可定位的文档依据。新增或改变功能须先与用户确认文档，开发中超出已确认范围须重新对齐。
- **目录管理**　创建项目目录前须取得用户授权。用户可明确指定免询范围。上级 README 可以覆盖小目录的说明，建目录仍需遵守文档先行与目录授权（`AGENTS.md`）。不涉及代码或数据迁移。

## 第四轮准备 · 文档流程

- **需求**　区分功能与技术约束，未确认讨论、当前实现和已验收证据分别维护。历史验收可从[归档](../verification/README.md)追溯。
- **技术**　迁移需求和验收页面，更新仓库内引用。外部旧书签请从[主题导航](../README.md#topic-index)重新定位。文档目录保留各自的 README，小型代码目录可以由上级明确说明职责（`scripts/README.md`）。无运行时协议变化。[本地验证](../verification/docs/README.md#文档迁移与目录检查)已通过。

## 第四轮准备 · 单钱包创世

- **需求已确认**　为降低初期运维成本，允许一个钱包兼任创始治理、技术与财务。委员会和两个安全组可后续组建。按职务提名、签收、扩员和移交，个人私钥始终自行保管。详见[操作场景](../requirements/functional/governance/project-roles.md)和[岗位规则](../requirements/technical/world-registry.md#单钱包创世与职务变更)。
- **技术待实现**　现有 DEV 脚本使用两组固定多签。目标为保持收款地址不变，支持从一位财务成员增加到多签组。须验证原生代理的强制边界，席位和门槛仍待定稿。见[实现设计](../development/blockchain/vara/vara-project-control.md#第四轮职权交接设计)与[验收基线](../verification/blockchain/foundations.md#第四轮验收基线)。

## 第三轮 · 受限治理与工坊继任

- **技术已在隔离 DEV 验证**　新增可选章程、独立质押和产出交接，更新注册构造及授权有效期。旧调用头不能混用，普通世界未获得新权限。见[v25 接口](../development/blockchain/vara/vara-v25-abi.md)和[验收证据](../verification/blockchain/round-3.md)。更早的决定可从[决策记录](../requirements/decisions/README.md)回查。
