# 需求决策记录

2027-01-02 · [BC-0640](../../development/blockchain/contract-domains.md#bc-0640) 取消出生地形门槛，[随机推荐](../functional/world/continent.md#首次出生与等待确认)覆盖全世界已揭示地块，点击切换时排除当前格。

[四种地图模式](../functional/web.md#fe-0051)已确认。Web 与 [Assets](../functional/community-assets.md#ast-0026) 通过[地图绘制接口](../../architecture/protocols.md#地图绘制)解耦，隔离联验通过后[正式发布并在四端本地引入](../../notes/web-ui.md#地图素材发布与四端引入)。

2027-01-01 · [BC-0639](../functional/world/continent.md#bc-0639) 确认取消木矿总池，按格生成并核算供给。采用[ABI 44 与地表 8](../../development/blockchain/contract-domains.md#bc-0639)，仅本机实现及复测。

2027-01-01 · [坡地辨识、漫游通行与按钮反馈](../../notes/web-ui.md#坡地辨识漫游通行与按钮反馈)确认 Web 先行，素材单独验证，保留合约地形与当前应用锁版。

2027-01-01 · [BC-0638](../../development/blockchain/frontier.md#bc-0638) 选择 A，Vara 合约仅依赖原生取样和游戏活动，保留多人独立行动假设。

2026-12-30 · [AST-0025](../../development/assets/README.md#ast-0025) 采用已揭晓共享角高和定向水口，素材生成外观，Web 提供同块记录与交互，链上协议保持不变。

2026-12-29 · [BC-0635](../../development/blockchain/contract-domains.md#bc-0635) 先拆分世界、地权及资源资产的写入权，保持功能规则，再重算容量，最后分片。

[BC-0634](../../development/blockchain/frontier.md#bc-0634) · 采用部署配置的多中心创世、中心时间取样与共边扩散，放弃创世保底和旧合约兼容。

2026-12-29 · [BC-0633](../../development/blockchain/frontier.md#bc-0633) 确认坐标接口、合约内部可逆键与 SDK 展示映射分层。另授权公开 DEV 账户在现有 9944 独立部署 ABI 40、匹配验签器并测试。

2026-12-29 · [BC-0632](../../development/blockchain/frontier.md#bc-0632) 按区域重构统一世界，不兼容旧合约。授权现有 DEV 上的独立创世部署及公开开发账户测试。保留原绑定，不迁移、不发布。

2026-12-29 · [BC-0629](../../development/blockchain/frontier.md#bc-0629) 下一版 Vara 采用 4 亿格、全地形首售和优先期过后未售地开放采集。

2026-12-28 · [BC-0626](../../development/blockchain/frontier.md#bc-0626) 新世界采用单一坐标键、去重输入和地表 6，旧世界保留独立证据。

[2026-12-28 · ABI 33 交易参与](../functional/land/exploration.md#abi-33-交易参与) · [生成与抽签隔离](../technical/architecture.md#bc-0622)

[需求目录](../README.md) · [功能](../functional/README.md) · [技术](../technical/README.md) · [变更](../../changes/README.md)

按主题追溯决定。旧记录中的参数只适用于当时版本，当前规则以对应专题中较新的确认为准。

## STDiff 与地块编号

2026-12-28 · [BC-0625](../../development/blockchain/frontier.md#bc-0625) 采用[坐标唯一身份与链下地址](../functional/land/exploration.md#坐标与展示编号)，替代下方连续序号和链上双查决定。旧版可追溯。

2026-12-28 · [BC-0624](../../development/blockchain/frontier.md#bc-0624) 确认正交约束作用于算法贡献，合约可用等价的直接计算。ABI 35 移除两项旧选种占位，旧 SDK 保持原绑定。

2026-12-28 · [合约双向存号](../functional/land/exploration.md#坐标与展示编号)，[正交与原结果兼容](../technical/architecture.md#时空变量的单一来源)。保留坐标序列化和世界时钟。数学定义及 ABI 34 [已确认，仅本地验证](../../development/blockchain/frontier.md#bc-0623)。

2026-12-28 · [时间随机先于空间连续](../technical/architecture.md#时空变量的单一来源)。下一版用坐标作为地块计算依据，[自增 ID 仅作展示](../functional/land/exploration.md#坐标与展示编号)。保留旧世界原编码和回放。

## 地理与环境的时间边界

2026-12-28 · [固有地理和环境基准](../functional/world/climate.md#原始地理与动态环境)按原规则保留。天气与业务状态按观测块演进，[扩展新地块](../technical/architecture.md#地理生成与环境演进)不得用动态观测替代固定邻域。

## 规则版本对照

2026-12-27 · [CO-0025](../functional/governance/project-console.md#co-0025) 用同一张表呈现排程和差异。[BC-0620](../technical/project-console.md#bc-0620) 在 SDK 核对三账本与单独的发言窗口，复用 ABI 31。

## 项目厅选址与签名

2026-12-27 · [CO-0024](../functional/governance/project-console.md#co-0024) 按当前账户开放操作，[BC-0619](../technical/project-console.md#bc-0619) 在 SDK 复核交易，取消项目厅登录签名。

## Vara 地址展示与识别

2026-12-27 · [账户展示](../functional/client.md#vara-钱包地址)与[技术边界](../technical/client.md#vara-账户标识)由三个业务入口共用。先交付 [BC-0617](../../development/blockchain/README.md#bc-0617)，正式包回读后分别迁移应用。

## 本地共用一个 DEV

2026-12-26 · 已确认。Web、Council、world-node 共用 [9944 上的单个节点](../technical/README.md#本地只运行一套-dev)，不保留独立演练链。按同链合约部署区分版本，重置需另行明确提出。取代此前本机双节点安排。见[本地单节点复核](../../verification/integration/sdk.md#本地单节点复核)。

## Vara 部署地址归属

2026-12-26 · 按[业务 SDK 同仓维护](#业务-sdk-同仓维护)方向采纳[地址簿方案](../../development/blockchain/deployments.md)。由链仓在同一 Vara 包内交付可信部署记录，应用只选网络，SDK 核验该网络当前部署。具体链地址不进 protocol，不增设独立 npm 包。参见[职责和版本边界](../../architecture/protocols.md#网络与世界的部署绑定)。已确认实施 [BC-0612](../../development/blockchain/deployments.md#评审项)，授权链仓推送、自动发布 2.0.0 及回读后本地迁移，不授权合约变更或应用推送。

## 世界节点采用公开 SDK

2026-12-26 · [WN-0013](../../development/world-node/README.md#wn-0013) 取代此前保留当前节点本地包的决定。保留历史联合检出的可复建能力。

## 公共包自动发布

2026-12-26 · [OPS-0020](../../development/devops/README.md#ops-0020) 采用[受保护的版本标签和 npm Trusted Publishing](../technical/README.md#npm-自动发布)。本轮授权仅覆盖基础库和 Vara SDK。保留应用单独升级与合约先行的顺序。

## 系统素材精修

2026-12-26 · [系统素材精修](../functional/community-assets.md#系统素材精修)取代 M002 的漫游平面限制。采用[坡面采样和受信动效](../technical/resource-packs.md#精修与采样)，保留通行规则。

## 业务 SDK 同仓维护

2026-12-26 · [正式发布与三端切换](../../verification/integration/sdk.md#素材-sdk-正式发布)完成，下述本地例外结束。

2026-12-26 · 本轮明确授权本地候选联调。Web、Council、官网可先用同一份经校验的 1.0.0 本地包及完整性锁，完成代码与测试。仅本次素材 SDK 适用。npm 发布并核实远端版本、摘要和可安装性后才切换来源。合约流程不变。

2026-12-26 确认方案 C。[按领域维护](../../architecture/repositories.md#业务-sdk-同仓维护)，不新增仓库。素材首阶段仅授权[候选验证](../../development/assets/README.md#ast-0019)。

2026-12-26 追加授权正式发布 1.0.0 和消费端迁移。复核 npm 完整性、独立安装后切换 Web，主仓从 Web 锁定的 /node 入口生成预览清单。保留 game.json 历史组合与节点原归档。验收包括无兄弟素材仓构建、静态预览与五组清单。

## Agent Token 预授权结算

2026-12-28 · 已确认设计，尚未实施。玩家为指定 Provider 锁定限额预算，Provider 单签累计账单，合约按差额支付。取消玩家对结算账单的复签，保留请求签名、回执、上下文与 Merkle 核验、制造确认。游戏要求 Provider 独立质押。见[功能与退出](../functional/economy/economy.md#agent-token-与模型服务)、[核验约束](../technical/architecture.md#at-预授权与结算核验)及[变更记录](../../changes/README.md#agent-token-预授权结算)。

## Provider 节点与制造权限

2026-12-26 · 已确认设计边界，尚未实施。所有服务 Agent 在 [Provider 节点](../../architecture/world-contracts.md#ai-agent-边路生产与四道安全防线)执行。玩家按[服务用量](../functional/economy/economy.md#agent-token-与模型服务)核账，另行确认制造。只有对应生产角色可提交成品，Factory 负责[核验权限与用料](../technical/architecture.md#服务授权与制造授权)。聊天无需生产资格。本决定细化[原有四级分工](#按签名主体的四级合约分级金库焚毁与-agent-边路)，未决定 AT 赎回机制。

## 链 SDK 与分阶段发布

2026-12-26 · 已确认[合约、SDK、两个前端的发布顺序](../technical/README.md#合约与客户端发布顺序)、[三端入口](../technical/README.md#三端共用链-sdk)、[交接方案](../../architecture/protocols.md#合约发布与客户端升级)和[验收计划](../../verification/integration/sdk.md#共享-sdk-分阶段验收)。从 [BC-0610](../../planning/boards/blockchain/README.md#bc-0610) 开始。world-node 保留原版本，运行时换部署另议。

## 世界一致性与治理入口

2026-12-26 · 确认[多人世界一致性](../functional/world/climate.md#多人世界一致性)及[链上唯一基准](../technical/architecture.md#物理世界的链上唯一基准)。天气允许预测，客户端无物理规则裁决权。

2026-12-26 · [Council 管理台](../functional/governance/project-console.md#合约管理台)按[技术边界](../technical/project-console.md#合约管理台)区分公开查询、岗位操作、游戏行为和程序回调。普通站离线，演练不改共享链。

## 按签名主体的四级合约分级、金库焚毁与 Agent 边路

2026-12-23 · 确认[按签名主体的四级职能合约分级](../../architecture/world-contracts.md#按签名主体的四级职能合约分级)：创世物理规则不可改；Council 可发起新业务合约准入（如动物、交通工具、建筑 Factory）、废除非基础世界合约与调整有界参数；玩家仅签名个人资产与行为；AI Agent 持专属密钥在 `world-node` 侧完成生产计量，经 Factory 合约铸造交付产权给玩家，禁止玩家直接提交自定义素材或低代码。确认[官方金库软硬结合焚毁](../functional/economy/economy.md#官方金库焚毁软硬结合)与 Agent 边路四道安全防线。统一将原 `AI Token` 更名为 `Agent Token`，其究竟采用不可逆积分模式还是可赎回统一代币经济模型留在[经济草稿](../../notes/economy.md#agent-token-与模型节点结算)待决。

## 到场购地与部分成交

2026-12-23 · 确认[购地逐格到场](../functional/land/exploration.md#到场购地与部分成交)。交通可达且实际到达的分散地块可同批购买，允许部分成交。见[链上约束](../technical/architecture.md#购地到场与逐格交割)和[变更](../../changes/README.md#购地须到场)。[M005](../../development/blockchain/M005.md) 采用有效行程独立计费、逐格交割和封单后分两块取样。

## 对话创作与铸造

2026-12-22 · [平台 Agent](../functional/land/phase-b-building.md#和-ai-agent-一起设计与铸造)通过聊天和三维预览完成设计，玩家验收确认后由 Agent 写入 Factory 合约并交付产权。[模型调用与制造分账](../technical/architecture.md#创作接口与模型计量)。确认使用原生币购买独立的 [Agent Token](../functional/economy/economy.md#agent-token-与模型服务)（原称 AI Token，2026-12-23 更名），按实际模型用量结算。

## M004 以业务结果验收新世界

2026-12-22 · 已确认 DEV 可以重建。以[游戏和 Council 的可观察行为](../functional/world-contracts.md)为准，允许拆并合约、改接口与存储。通过后退役旧部署，不提供旧链兼容、双版本写入或数据迁移。自然物理基础与治理基础分别验权。按[目标部署](../../architecture/world-contracts.md)核验真实限制、功能和恢复。经[复审](../../development/blockchain/M004.md#性能目标与发布条件复审)，[性能数值](../technical/world-contracts.md#工程预算)仅作对照，改合约优化须另经确认。此决定不授权主网发布。

## 购域名前的 Pages 路径

[临时预览](../functional/sites.md#购域名前的公开预览)采用同源的组织站和两个项目站，只展示公开内容。使用 [Pages 临时来源](../technical/sites.md#pages-临时来源)，正式登录、签名和游戏后端需完成[独立来源迁移](../../development/devops/website.md#ops-0007-pages-临时入口与域名迁移)。

## 官网与两站

[官网双入口](../functional/sites.md#官网双入口)独立于游戏和 Council，两厅选择仍由 Council 负责。[工程方案](../../development/devops/website.md#ops-0003-官网独立初始化)覆盖公开仓库和静态首版，后续已确认[保持组织站上线](../../development/devops/website.md#ops-0004-官网公开发布与玩法黑板)。

## 官方引擎与第三方资源

2026-12-21 · 项目组交付程序与标准，社区、第三方和 AI 按公开接口产出数据。动态资源包不能提供执行能力。维护权、展示权限与链上实例权利分别核对。见[创作体验](../functional/community-assets.md#创作者可以做什么)、[技术边界](../technical/resource-packs.md)和[变更](../../changes/delivery.md#ast-0001-资源包安全与升级)。

首期开放受限的外观、动画与声音表达，具体媒体按格式逐项验收。程序贡献与资源更新分开。发布授权、内容摘要、安全检查和运行预算独立判断。停用风险素材不改变存证或产权。见[六项设计](../../development/assets/README.md#按任务阅读)。

## 共享包初次开源

[PKG-0001](../../changes/repositories.md#pkg-0001-公开共享包与本地文档)采用公开单仓与两个独立版本的 npm 包，保留原名及许可。本地读文档，仓库网页保留跨仓链接。

## 浏览器游戏与链下节点

按运行平台区分浏览器游戏和未来桌面应用。合并链下服务与存储工程，保留数据访问隔离。见[技术约束](../technical/architecture.md#浏览器与链下节点)与[模块映射](../../architecture/repositories.md#本地目录与候选仓库)。

## 世界议事厅 · 两个公开入口

沿用 council 工程与「世界议事厅」总名，采用[公众议事厅与项目议事厅](../functional/governance/project-console.md#一个平台两个公开入口)。所有人均可浏览两厅，未出生用户也能用普通钱包签名建议。项目方按授权钱包对应的岗位分别行权。公开建议不产生执行权。[建议发布渠道、正式回应资格与门槛](../../notes/council.md#公众建议与项目回应)待确认。

## 第四轮后 · 公开管理与游戏分工

[项目管理平台](../functional/governance/project-console.md)作为独立静态客户端筹备。所有人免登录查看，行权需钱包登录并按岗位签名。先支持一个钱包多项职责，后来按链上实际授权分工。游戏与项目治理同属基础协议，依[合约职责](../../development/blockchain/contract-domains.md)分开维护。仅做目录和文档准备，官网另议。

## 第四轮 · 单席任期交接

G1、技术单席支持指定继任人的换任和辞职，公示 6 个 Gear 块（约 18 秒），自批准起有效 100 块（约 5 分钟）。同岗不能覆盖在途决定，跨岗竞争同一人只允许一次生效。委员会组建、失联恢复和游戏应急岗首次组建另议。[规则](../technical/world-registry.md#第四轮单席交接)

## 第四轮 · 准入及评审边界

G1、G2 仅对已预留业务双重批准，治理可独立缩减未来授权。现有账本替换须到 G3 再走双重批准、封存和核对。委员会组建与失联恢复留待专门讨论。第四轮交付隔离 DEV 实现与评审，正式参数与未证实条件单列主网阻断。见[技术需求](../technical/world-registry.md#两条独立的交接路径)。

## 第四轮 · 授权延迟与旧记录

接受财务组经当前延迟和门槛改变后续配置。项目工具应[核验目标组未结记录](../../development/blockchain/vara/vara-project-control.md#财务代理与验证边界)。该约束不保证链原生调用无法复用历史。合约管理的职权继续按版本使旧批准失效。

## 第四轮 · 财务否决采用原生机制

接受[可更替的财务否决组](../functional/governance/project-roles.md#财务否决组)。财务组可依当期权限提出移除，原否决组可在执行前否决。放弃永久不可撤销的要求，保留启用期间的职责分离。新世界单钱包起步默认不启用。本地已有两组多签是[开发演练](../../verification/blockchain/round-4.md#本地既有世界)，不代表已任命人员。

## 第四轮 · 项目授权与玩家签收

本决定取代下方的财务强制签收要求。项目操作权限由章程规定的决策方按当前门槛批准，沿用 Vara 原生授权语义。组织可在授权前核实人选和地址。授予权限不产生私人义务，行权仍须具备有效资格。玩家本人仍须签收居民及其资产交接。见[适用范围](../functional/governance/project-roles.md#玩家交接与项目授权)及[复测](../../verification/blockchain/round-4.md)。

## 第四轮 · 财务签收

**历史决定，已被上文取代。** 原先要求新人在实际财务授权路径上签收，先检查受限代理。保留[原验证记录](../../verification/blockchain/round-4.md#受限代理筛查)。

## 已确定的世界和经济体系

2026-12-18 · 项目定名 MyAIWorld。一条链对应一个大陆，每国独立发行护照和国家货币。首发 Vara。护照与挖地使用原生币，国内商品交易使用国家货币。模型服务按[对话创作与铸造](#对话创作与铸造)的现行决定结算。详见[国家护照](../functional/identity/world-passport.md)与[国家经济](../functional/economy/economy.md)。

## 已确定的身份与国家方向

- 玩家用钱包登录，居民身份独立于控制钱包。跨版本编号和权利边界见[基础协议计划](../technical/protocol-foundations.md)。居民可持有多国护照。护照序号由同一签发合约按国连续分配，首次购照登记相应国家身份。跨链身份关联规则另议。
- 2026-12-22 · [跨区块随机与世界活动](../functional/land/exploration.md#跨区块随机与世界活动)共同参与首次生成。锁定报名和合格活动后再取得最后的随机依据，空集合也能探索。[技术约束](../technical/architecture.md)与[时序示例](../../notes/vara-terrain.md#跨块随机与交易参与)分开维护。
- 2026-12-22 · [未知大陆](../functional/land/frontier.md#4-地形与资源)不预告真实轮廓，允许依据已揭晓地理推理。[首页远景](../functional/world/continent.md)与[公开数据](../technical/architecture.md)遵守同一边界。
- 2026-12-22 · [地形与资源](../functional/land/frontier.md#4-地形与资源)按用户澄清采用 B。创世确定气候规律，首次揭晓生成水陆、山川、地质、树群和初储，仅已确认的地理与边界固定。同轮同格共用结果，发现者另抽。[复算约束](../technical/architecture.md)与[候选算法](../../notes/vara-terrain.md)分开维护。
- [大陆创世](../functional/world/continent.md)固定坐标编码、土地和有限资源总量，最终轮廓由玩家探索形成。按批开放，国家从中心沿格边扩张。以大陆坐标唯一确权，新增国家不增加总量。
- 正式冻结后旧合约保持原样，新增版本独立登记。未来停用旧版须通过治理并保留历史。开发期重置仅限经确认的本地开发链。
- 2026-12-19 · [Vara DEV 创世程序](../../development/blockchain/vara/vara-contracts.md)从无主之地开始，先探索、买地和开荒，再由居民[建国](../../notes/founding.md)。具体成立条件待评审。Aurora（AUR）与 Solara（SOLA）仅保留在旧版程序。
- 2026-12-19 · 建国后护照、政府售地及国家税收全部归本国国库，项目方零分成。国内私人交易向国库纳税。探索费仍全额销毁。无国家管辖的地区称为“无主之地”。首售购买税由项目方收取 50%，另 50% 销毁。不设大陆金库。当前 DEV 将无主之地首售全款等分，计划销毁的部分与探索费仅锁存在程序中，尚未实际销毁。
- 建国者直接担任首任总统，后续按国家制度交接。各国自主定薪，总统按任职区块从国库自动领取薪酬，国库无钱则停发。民主国家可投票修改薪资、税收等国家规则。见[财政风险评审](../functional/governance/fiscal-governance.md)。详见[总统交接](../functional/governance/founding.md#首任总统与权力交接)与[国库结算](../functional/economy/economy.md#国库与总统薪酬)。
- 工程按共用前端、独立游戏后端、每链独立代码与数据拆分，所有合约放在所属链目录。开发顺序为现有 DEV 先验证登录、选国购照、持照探索，目标版解除普通探索的购照前置条件。见[实施清单](../../architecture/overview.md)。

## P4 已确定的世界权限和继任边界

- [单钱包创世与职务变更](../technical/world-registry.md#单钱包创世与职务变更)允许初期兼任，后续按职务独立扩员和移交。正式实现进度见[第四轮基线](../../verification/blockchain/foundations.md#第四轮验收基线)。

- [研发与世界治理分别授权](../technical/world-registry.md#研发与世界治理分离)。同一人可以兼任开发者与玩家，贡献代码不增加票权，参与投票不获得技术签名权。技术审核按团队能力交接，世界治理按居民参与和治理就绪条件交接。创世未明示的权限默认关闭。
- 大陆治理启动前，独立应急多签只能限时暂停受影响范围的新交易。不得修改费率、更换合约、移动资产、阻断安全退出或自行续期。项目财务、财务否决和世界应急分别授权。
- 升级优先保留原账本。必须移交已有资产时，按模块或区域限定范围，先停写、结清、核对，再单向交接。范围内任何时刻最多有一个程序能接受新写入。交接失败期间允许暂时无写入者。未受影响的区域继续运行。
- 新交易按权威合约实际受理高度选取规则。已受理订单沿用原价、原时限及结算条款。未受理的旧报价拒绝、退附款并重新确认，无宽限期，网络费另计。
- 正式大陆治理仅能在创世约定的范围内投票调整列明的单价、时限。分账比例与收款规则固定。更换财务签名人不得改变项目收款账户，国家治理不得改写大陆规则。
- 正式世界启用前须验证这些边界。当前 DEV 构建与待讨论参数见 [P4 设计评审](../technical/world-registry.md)。

## 已确定的投票资格

2026-12-19 · 正式治理投票必须质押。国家公民投票同时要求持有本国有效护照达到规定时长。参考 Vara OpenGov 和 DAO 治理，具体币种、金额、持照期、锁定期、计票权重及委托规则留待评审。见[投票资格与治理质押](../functional/governance/fiscal-governance.md#投票资格与治理质押)。

## 已确定的通勤与外围开放规则

2026-12-22 · [交通工具与地貌路费](../functional/land/frontier.md#交通工具与地貌路费)以步行为最高价，持有交通工具可按地貌减免路费。减免不改变探索费、网络费和实收路费的销毁规则。

2026-12-20 · [通勤与边界探索](../functional/land/frontier.md)确认即时到达。通勤有效而登记失败仍抵达，只退探索预付。该版采用全额销毁路费和填满中心区后扩区。后续改为按[有效费表](../../development/blockchain/README.md#合约先行与共享-sdk)分账，允许[沿共边提前扩区](../functional/world/continent.md)。

## 已确定的探索收费方案

以下金额和分成是创世初始值。后续调整依[规则版本](../../development/blockchain/README.md#合约先行与共享-sdk)核验。

2026-12-19 · **替代方案 C。** 无护照也可从中立中心向外探索。Vara 按成功格收 0.01 VARA，[全额销毁](../functional/economy/economy.md#探索费销毁)，不进入金库或参与分成，购地独立付款。创世已揭晓可售地直接公开，后来探索出的可售地先由发现者限时优先购买，到期公开。国家管辖与定价仍待评审。详见[探索和购地](../functional/land/exploration.md)。

## 已确定的选地与拼接规则

2026-12-18 · 创世划定地图大小与统一基础格。玩家自主选择购买或挖掘的区块，相邻地块可拼接。资源依据连续地势、地质条件和随机输入生成。未探索格隐藏公私属性，允许从邻地推理。支持一次选择多格、一个网络区块承载多格请求，按格计费。详见[地图分区与拼接算法](../functional/land/land-grid.md)。

## 已确定的产权方案

2026-12-18 · **采用方案 A，房地一体。** [阶段 A 的交易交付清单](../functional/land/phase-a-world.md#房地一体与交易交付)定义实际交付范围，[阶段 B](../functional/land/phase-b-building.md#拆除与原料回收)说明拆除后原料归属。以下记录保留当时的取舍，方案 B 和 C 未采用。

甲在自有地上建了住宅、泳池和车库，又购入一辆车。乙只想买住宅。按已采用的规则，甲不能保留土地单卖住宅。

| 方案 | 乙买到什么 | 对双方的影响 |
| --- | --- | --- |
| A · 房地一体（已采用） | 整套买下地块及固定建筑，车辆、背包和草稿不随地出售 | 乙取得改建、拆除返料和剩余资源的管理权。甲保留已采出并存入背包的原料 |
| B · 房屋可以搬迁（未采用） | 乙单独买房，在自己的合规地块重新放置。甲保留原地 | 要确定目的地校验、搬迁费用及搬迁失败后的归属，防止两地重复拆除返料 |
| C · 房地分别持有（未采用） | 乙拥有原址住宅，甲仍是地主 | 要约定占地期限、通行、改建、采矿、拆除及土地再次转让后的使用权 |

采用 A 的理由是产权、改建权和返料权可以一起交割。代价是玩家不能保留土地单卖现房。仍可通过独立的链上记录追踪每座建筑的类型、投入和拆除状态。

## 待评审事项

[历史评审清单](../../notes/open-questions.md)已归入草稿。后续决定记录在对应需求，沿革见[变更记录](../../changes/README.md)。

## M002 外观独立升级

[跨视图与四季目标](../functional/community-assets.md#m002-最终验收目标) · [技术约束](../technical/resource-packs.md#m002-跨视图资源) · [验收](../../verification/assets/resource-packs.md#m002-最终验收)。仅升级表现，不改变世界事实。

[树木季节与林冠积雪](../functional/community-assets.md#m002-树木季节与林冠积雪)只消费宿主公开快照。[季节资源](../technical/resource-packs.md#m002-树木季节与林冠积雪)不计算气候或改变玩法。

[地表和矿石外观](../functional/community-assets.md#m002-地表与矿石外观)使用[同一份只读清单](../technical/resource-packs.md#m002-地表与矿石外观)，不改变世界类型、经济资源或采集。

[山体与坡面积雪](../functional/community-assets.md#m002-山体与坡面积雪)采用[独立山体清单](../technical/resource-packs.md#m002-山体与坡面积雪)，漫游保留原行走与采集平面。

[水域与冰雪](../functional/community-assets.md#m002-水域与冰雪覆盖)依赖[已公开的样式与覆盖量](../technical/resource-packs.md#m002-水域与冰雪覆盖)，冰面不改变通行或其他权限。

## 早期游戏无自建服务

2026-12-22 · 采用[静态游戏与居民互动](../functional/client.md#静态游戏与居民互动)和[链上同步约束](../technical/client.md#游戏直连)。保留 World Node 供旧入口和未来私人服务使用。发言独立部署，见 [Message 与 Genesis 分工](../../development/blockchain/integrations.md#bc-0503)。

## 在线文档入口

2026-12-22 · 官网页头增加[文档入口](../functional/sites.md#在线文档站)，文档仓[独立发布](../technical/sites.md#在线文档发布)。保留官网双卡与仓库 Markdown 阅读方式。

## 签证与跨境通行

2026-12-22 · 建国后各国可设[签证要求](../functional/identity/world-passport.md#签证与跨境通行)，由[通勤合约](../technical/protocol-foundations.md#跨境通行校验)检查目的国和途经国的入境资格。

## M004 本地客户端

2026-12-22 · [项目厅](../technical/project-console.md)与游戏静态预览共用当前十程序 DEV 世界，退出预览保留节点和链上状态。[接入和边界](../../development/blockchain/M004.md#web-与-council-当前合约接入) · [变更](../../changes/README.md#m004-本地客户端)

## M004 暂缓工坊和治理

2026-12-22 · [游戏入口暂缓](../functional/world-contracts.md#工坊和治理暂缓开放) · [部署范围](../../architecture/world-contracts.md#部署组合与边界) · [变更](../../changes/README.md#m004-暂缓工坊和治理)

## 漫游姿态与地貌

2026-12-26 · [居民动作与分层地貌](../functional/community-assets.md#居民动作与分层地貌)与[技术边界](../technical/resource-packs.md#居民关节与地表分层)已确认。沿用原地块协议，新动作与水深只在客户端显示。

## 居民外观和漫游速度

2026-12-26 · 已确认[角色](../functional/community-assets.md#可爱居民与平稳步态)与[漫游](../functional/web.md#平稳漫游)同步调整，允许本机 Web 隔离候选联调，保留正式锁。

## 轻快步态与连贯衣装

2026-12-27 · 已确认[动作和衣装](../functional/community-assets.md#轻快步态与连贯衣装)与[移速](../functional/web.md#平稳漫游)及隔离候选本地联调。

## 批量限额分层

2026-12-27 · [BC-0616](../../development/blockchain/capacity.md#bc-0616) 购地初始 12 格，治理最多 1024 格。通勤初始 256 步，最多 4096 步。探索不变。

2026-12-27 · [BC-0613](../../development/blockchain/capacity.md) 区分合约硬上限、可治理运营值和实时剩余容量，保留按链上受理顺序竞争。

2026-12-27 · [BC-0614](../../development/blockchain/deployments.md#bc-0614) 采纳[本机联合入口](../functional/client.md#本机联合入口)，同链新建单人创世世界，停用旧预览，不迁移账本。

## 系统素材分级精修

2026-12-27 · [画面范围](../functional/community-assets.md#ast-0024)与[性能和隔离要求](../technical/resource-packs.md#ast-0024)同步生效。复用既有引擎和资源协议，[AST-0024](../../development/assets/README.md#ast-0024)负责制作并用四仓隔离副本验收。
