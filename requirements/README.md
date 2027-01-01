# MyAIWorld｜需求目录

[文档总导航](../README.md) · [项目首页](https://github.com/BuildAIWorld/my-ai-world)

[功能需求](functional/README.md) · [技术需求](technical/README.md) · [已确认决策](decisions/README.md) · [待评审问题](../notes/open-questions.md) · [变更记录](../changes/README.md)

本目录按需求主责归类。产品行为与系统约束同时变化时，分别更新并互链。下文保留早期产品阶段划分，具体实现以[当前进度](../planning/README.md)为准。

| 阅读目的 | 从这里进入 |
| --- | --- |
| 了解玩家权益 | [居民身份](functional/identity/README.md) · [土地与建造](functional/land/README.md) · [经济](functional/economy/README.md) · [治理](functional/governance/README.md) |
| 核对客户端行为 | [静态游戏](functional/client.md) · [地图与钱包](functional/web.md) · [官网和文档站](functional/sites.md) |
| 核对技术限制 | [同块事实](technical/architecture.md#物理世界的链上唯一基准) · [发言证明](technical/client.md) · [发布顺序](technical/README.md#合约与客户端发布顺序) |

## 人类与 AI 共同书写世界历史

**这个世界最大的乐趣之一，是谁也不知道它最终会发展成什么样，连设计它的人也不知道。** 随着越来越多的人和 AI 加入，每个参与者都能读到前人留下的公开记录，在权限范围内通过自己的行动续写历史。后来者面对的世界，已经因先来者的选择而改变。

第一位探索者在河边发现了一片树林。后来有人和 AI 一起设计房屋，在这里定居。再后来，居民可能沿河建起城镇，也可能迁往别处，只留下几处旧址。创世时可以定下河流怎样形成、土地怎样取得，却没有人预先写好哪一段河岸会成为一座城市，又有多少代人会记得它的来历。

**未来开放，过去不可改写。** 这正是正式世界选择区块链的原因。一次行动经过链上最终确认，便成为这个世界永久历史的一部分。房屋可以拆除，土地可以转手，国家可以更替。后来的决定能改变今天的世界，却不能抹去谁最先发现这块地、谁曾在这里建造、当时又遵循什么规则。即使后来作出补偿或纠正，这次纠正本身也属于历史。

开发者和 AI 在设计或修改玩法时，可以先问两个问题。**这项设计给后来者留下了哪些选择？多年以后，人们还能否核实当年发生了什么？** 例如，[探索](functional/land/frontier.md#4-地形与资源)在首次揭晓前保留未知，揭晓后保留原貌与发现记录。[规则升级](technical/world-registry.md)要让人仍能按当时的版本理解旧记录。正式世界不因一次不理想的结果而读档重来。

## 首版要验证的体验

现实中的土地和资源大多已有归属，阶层流动也受到限制。MyAIWorld 让玩家进入同一个尚未分配完毕的世界，靠探索、采集、创造和交换获得资产。**首版要验证两个问题。晚来的玩家能否靠劳动与交易拥有自己的家？即使游戏升级或暂停服务，玩家能否独立查验资产归属并完成交易？**

例如，甲从无主之地的创世中心出发，无需护照便可探索，在优先期内另行购地取得产权。甲在优先期结束的待售地采矿。未来居民建国后，甲卖掉一部分换取国家货币，用余下原料和国家货币建造庄园。乙参观后买下庄园。即使游戏正在升级，双方仍能从链上核对付款、产权和交付的场景摘要。

## 公开运营

[公开管理平台](functional/governance/project-console.md) · [静态站与签名约束](technical/project-console.md) · [基础合约分工](../development/blockchain/contract-domains.md)。面向公众、项目岗位及治理参与者，独立于游戏内国家管理。

## 素材与多人世界

- [素材归属与创作](functional/community-assets.md) · [声明式接口约束](technical/resource-packs.md) · [节点存储和住宅访问](../notes/node-storage.md)
- [实现清单](../verification/assets/assets.md) · [公共素材发布](../development/assets/community-assets.md) · [私人存储与联机选型](../notes/world-services.md)

## 世界设计

- 创世前先核对[基础设施检查表](../verification/blockchain/foundations.md)，逐项对照[长期合约接口](../development/blockchain/foundations.md)与[各版本程序接口](../development/blockchain/vara/README.md#vara-版本快照)。
- [大陆基础协议与实施计划](technical/protocol-foundations.md)记录 P1–P11 的依赖顺序、实现边界和未决问题。
- [P4 世界注册、合约继任与规则版本](technical/world-registry.md)讨论创世后哪些约束永久保持、哪些参数允许调整，以及如何验证交接。

- [大陆创世、领土与文明演进](functional/world/continent.md)记录正式世界的目标规则、模拟参数与冻结条件。
- [地表、气候与天气](functional/world/climate.md)定义 Vara 跨赤道范围、地表类型、昼夜、四季、区域天气和冰雪覆盖。另见[环境协议草案](../development/blockchain/climate.md)。
- [首批国家如何诞生](../notes/founding.md)比较建国方案，尚待决策。[首任总统与权力交接](functional/governance/founding.md)已确定。开发链双国属于旧版实验。

## 按阶段阅读

每个阶段的验收用例都放在对应文档末尾，阶段划分沿用原稿的 A、B、C。首版同时验证独立链上交易与共享三维世界。日常开发先在本机 Vara 私有链验证钱包、创世限额和资产交割，再在公共测试网联调，正式发布时才使用主网。详见[开发步骤](../development/blockchain/vara/vara.md)。三张表共 25 项，含明确标注的建议，庄园示例只验证局部几何规则。

| 阶段 | 主要问题 | 验收 |
| --- | --- | --- |
| [A · 世界生成、钱包与产权](functional/land/phase-a-world.md) | 如何登录、选地、挖掘、采集和转让资产？房地一体如何交付？ | [15 项](functional/land/phase-a-world.md#阶段验收) |
| [B · AI 建造与拆除回收](functional/land/phase-b-building.md) | 如何用聊天设计房屋和车辆、预览改稿、确认铸造并核对用料与返料？ | [6 项](functional/land/phase-b-building.md#阶段验收) |
| [C · 经济结算与系统联调](functional/economy/phase-c-economy.md) | 如何核对兑换和转售，验证独立升级、故障恢复和性能？ | [4 项](functional/economy/phase-c-economy.md#阶段验收) |

## 跨阶段参考

- [无主之地、国家财政与治理风险](functional/governance/fiscal-governance.md)记录首售分账、国家定薪、公民改税及风险场景。另见[投票资格与治理质押](functional/governance/fiscal-governance.md#投票资格与治理质押)。

- [世界、大陆、国家与 Passport](functional/identity/world-passport.md)定义身份和代表国家拓疆的资格。
- [国家货币、DeFi 与财政](functional/economy/economy.md)定义原生币与国家货币各自的用途。

- [无主之地通勤、边界探索与连续地形](functional/land/frontier.md)记录已确认规则，另见[技术设计](../development/blockchain/frontier.md)和[进度](../verification/blockchain/frontier.md)。
- [探索机制](functional/land/exploration.md)说明如何从邻地推测、批量选格、处理同格竞争和按格计费。
- [地图分区与拼接算法](functional/land/land-grid.md)说明选地流程、连续地形、资源分布和跨地块建造。

- [架构与接口](technical/architecture.md)涵盖浏览器、游戏业务、Vara 合约、交易流程及技术依据。
- [庄园示例](../development/packages/estate-example.md)收录建造 JSON、几何检查器与项目根目录下的运行命令。
- [决策记录与待评审事项](decisions/README.md)保留已采纳方案的依据，并链接待评审事项。

## 决策状态

**已确定**是本轮产品与架构约束。**建议**是满足约束的一种方案。**待定**需要继续评审。旧文档中的候选参数须逐项核实。已验收范围见[归档](../verification/README.md)。

| 主题 | 规则摘要 | 建议或待定 |
| --- | --- | --- |
| 架构 | 前后端分离，浏览器可视化、游戏业务和资产交易彻底解耦。交易由浏览器钱包插件签名，一条链对应一个大陆，首发 [Vara Network](https://vara.network/) | 建议三层采用版本化接口，独立发布与恢复 |
| 资产规则 | 游戏元素与玩法映射到链上 Token、NFT 及其状态。游戏表现与一般玩法可升级，土地、房屋等资产的类型、使用和交易规则固定在 Vara 智能合约中，已确认历史不可篡改 | 资产编码与合约部署方案待评审 |
| 身份 | 钱包签名登录，无护照也能探索，购照取得相应国家身份，无需邮箱、手机号或 Google 账号 | 建议优先验证 SubWallet、Talisman、Polkadot.js 浏览器插件 |
| 世界 | 正式世界不重开，创世锁定地块上限，木矿按[逐格初储](functional/world/continent.md#bc-0639)累加。创世时确定地图大小和基础网格，玩家自选购买或挖掘的位置，系统按气候和已揭晓邻边在[首次探索](functional/land/frontier.md#4-地形与资源)随机生成山海、生态与资源。多节点独立复算后链上永久确权 | 挖地资格机制、随机数方案与验证门槛待定 |
| 探索 | 无护照可从多个已揭晓中心沿边探索。按[订单版本](../development/blockchain/README.md#合约先行与共享-sdk)核对探索费和分成，发现者享有[限时优先购买权](functional/land/exploration.md#土地购买与优先期) | 链上销毁实现、优先区块数、国家管辖规则待定 |
| 土地 | 探索与购买分开，购买成交后取得产权。创世中心可售地直接开放，购买仍须[到场并逐格交割](functional/land/exploration.md#到场购地与部分成交)。相邻地块可拼接 | 无主之地首售价、政府出让和私人挂牌规则见[土地购买](functional/land/exploration.md#土地购买与优先期)，早期赠地重新评审 |
| 产权 | [房地一体](functional/land/phase-a-world.md#房地一体与交易交付)。固定建筑随地过户，改建权和拆除返料权归新地主。可移动物品独立交易 | 组件归类细则、跨界建筑的交割与挂牌冻结方式待定 |
| 自然资源 | 木材、矿石随地块生成，初始记录不可改，采尽不再生。优先期后未售地开放采集，私地由地主决定开放与分成 | 分成精度、取整方式待定 |
| 经济 | 护照和新地探索用链原生币，无主之地交易建议用原生币，国内转售用国家货币。玩家用原生币购买 [Agent Token](functional/economy/economy.md#agent-token-与模型服务)，预授权 Provider 按量单签结算，可事后核账。建造必须同时消耗原料和国家货币。拆除可回收原料，比例按建筑类型浮动 | 建议一次链上结算扣料与收费。配方、费率、各建筑类型的具体回收比例、Agent Token 积分或可赎回代币经济模型及空投政策待定 |
| 创作 | 提示词产生统一受限建造代码，经引擎 SDK 拼装预设模块，形成真实三维物体，禁止用生成图代替几何 | 建议采用版本化 JSON 指令，由游戏端校验地形、结构与通行条件 |
