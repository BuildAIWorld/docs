# 需求与技术变更记录

[总导航](../README.md) · [需求决策](../requirements/decisions/README.md) · [当前进度](../planning/README.md) · [验收证据](../verification/README.md)

[按需求查找](requirements/README.md) · [按架构查找](architecture/README.md) · [按模块查找](modules/README.md)

按时间倒序追加有实质影响的变更。每条标明日期或里程碑、类别、旧规则与新规则、原因、影响范围、迁移或兼容要求、状态和证据。一次变更同时影响需求与技术时，在同一条中分开写。纯排版和错字交给 Git 历史。后续修订另写条目并链接前一条。

## AST-0019 本地候选联调

2026-12-26 · 本轮明确授权本地候选联调。Web、Council、官网可先用同一份经校验的 1.0.0 本地包及完整性锁，完成代码与测试。仅本次素材 SDK 适用。npm 发布并核实远端版本、摘要和可安装性后才切换来源。合约流程不变。 旧 Web 归档与 Council 手工副本改为[同一 SDK](../development/assets/README.md#ast-0019)。新增 [CO-0011](../development/council/README.md#co-0011)。此前[发布计划](#ast-0019-正式发布与迁移)的 npm 来源切换延期。

## AST-0019 正式发布与迁移

2026-12-26 · 工程。追加授权发布已验证的素材 SDK，去除当前 Web 对本地归档和素材仓的依赖。注册表通过后执行 [FE-0028](../development/web/README.md#fe-0028) 和 [OPS-0018](../development/devops/README.md#ops-0018)。保留历史联合版本。此前[候选](#ast-0019-素材-sdk)范围不变。

## AST-0019 素材 SDK

2026-12-26 · 技术与架构。为独立迭代，素材从私有归档向[业务仓独立发包](../requirements/technical/resource-packs.md#业务-sdk-分发)迁移。兼容清单允许单独换内容。保留原应用依赖，限[候选验证](../verification/assets/README.md#ast-0019)。

## BC-0611 共享 SDK 候选

2026-12-26 · [三端消费](#sdk-三端消费与首次迁移)和[分阶段发布](#合约与双前端分阶段发布)已确认，本次在隔离 DEV 实施。合约 v29 已部署及发布，旧环境保留。SDK 从私有工作区生成独立发行包，按三个子路径公开业务接口，旧的世界绑定单独保留，节点旧包可复建。[链仓验证](../verification/blockchain/README.md#bc-0611) · [联合结果](../verification/integration/README.md#共享-sdk-分阶段验收)。npm 1.0.0 已发布，Web、Council 已分别接入。Web 使用独立素材包，节点仍保留 game.json 两份旧包。运行时更换签名清单仍待独立评审。

## BC-0610 规则查询与 ABI 29

2026-12-26 · 已确认实施。原 ABI 28 缺少完整价格与分成的只读查询，新增[生效规则、历史版本与实际发言窗口](../development/blockchain/README.md#合约先行与共享-sdk)。Settlement 与 Conversation 的接口标识变化，治理同步调整路由，保持写入语义与状态布局。新建隔离 DEV，旧世界保留原入口，旧客户端不得向新部署签名。合约构建改为独立核对十一程序，SDK 绑定留到合约发布后更新。[验证进度](../verification/blockchain/README.md#bc-0610)

## SDK 三端消费与首次迁移

2026-12-26 · 补充[前次分阶段发布](#合约与双前端分阶段发布)。需求增加未来 world-node 通过同一 SDK 接入，本次保持后端不变。技术方案由双浏览器入口扩展至[两个浏览器入口和一个 Node 入口](../requirements/technical/README.md#三端共用链-sdk)，保留旧包重建路径，拆开合约基线与 SDK 验证，避免同仓构建相互阻塞。[联合验收](../verification/integration/README.md#共享-sdk-分阶段验收)待确认，未实施。

## 合约与双前端分阶段发布

2026-12-26 · 技术流程，未实施。为使 Web、Council 可独立升级，原 FE-0027 本地打包设想改为[合约先部署并发布到 GitHub、SDK 再发布到 npm、前端最后升级](../requirements/technical/README.md#合约与客户端发布顺序)。现有本地构建暂保留，迁移前核对[版本证据与兼容性](../architecture/protocols.md#合约发布与客户端升级)。不改变业务权限或现有部署，不授权上线。

## 物理世界唯一基准

2026-12-26 · 需求与技术已确认，完整验收待做。此前按环境模块分述区块时钟和渲染边界；现将[多人同块同地一致](../requirements/functional/world/climate.md#多人世界一致性)明确为跨客户端要求，允许预测天气。[技术约束](../requirements/technical/architecture.md#物理世界的链上唯一基准)要求同块输入和链上裁决，区分投影结果与真实事实，防止客户端差异影响公平。本次仅明确规则，不变更 ABI 或迁移状态。

## FE-0026 玩家端适配 World v4

2026-12-26 · 技术 · [基础世界规则调整](requirements/README.md)后，原直连包和固定比例展示无法用于新清单。Web 改用已验证的 11 槽 SDK、按块读取的通勤基价、交接原单和三账本锁存额；未公开的价格不允许签名。应用编号仍为 28，不能沿用 v3 钱包包或仅替换地址。无需迁移玩家本地数据，不新增治理入口。[方案](../development/web/README.md#fe-0026-vara-world-v4-对齐) · [已切换本机 DEV，待用户验收](../verification/web/README.md#fe-0026)。

## Council 合约管理台

2026-12-26 · 已实施，隔离 DEV 部分实测，待用户验收。[需求](../requirements/functional/governance/project-console.md#合约管理台)从六轮查看扩展至按程序检索和治理、金库履职。[技术](../requirements/technical/project-console.md#合约管理台)因最新新增金库、游戏部署与治理部署分离，取消固定十程序假设，需重建 SDK 与本机站，不迁移链上状态。普通站不开放签名。[实施](../development/council/project-council.md#合约管理台)。

## 地图交易进度与回执

2026-12-23 · [FE-0025 回执细化](../requirements/functional/README.md#fe-0025) 将通勤成功短提示换为到场与实收路费。两类回执均无实扣 Gas 字段，省略该格，报价与链协议不变。

2026-12-23 · 已授权。[交互](../requirements/functional/README.md#fe-0025)将通勤长文、购地回执串和省略号替换为费用卡、逐格结果与分阶段等待，减少误读。[实现](../development/web/README.md#fe-0025)复用 SDK 事件与原有金额，无协议或数据迁移。

## 地图购地报价卡

2026-12-23 · [功能](../requirements/functional/README.md#fe-0024)将大段说明改为坐标标签、费用分块和按需查看的问号提示，便于签名前核对。[技术](../requirements/technical/README.md#fe-0024)保留精确金额和原签名流程，帮助层独立关闭。仅 Web，无数据迁移。[已实现并复测](../verification/web/README.md#fe-0024)，待验收。

## 私人挂牌与本人角色

2026-12-23 · [功能](../requirements/functional/README.md#fe-0023)撤掉易被误解为私人挂牌的首售价签，近景本人由图标改为出生角色行走和休息。[技术](../requirements/technical/README.md#fe-0023)复用公开位置、已确认路径及角色模型。已实现，待验收，需更新素材包与 Web，无数据迁移或挂牌协议变更。[Web 验证](../verification/web/README.md#fe-0023) · [素材验证](../verification/assets/README.md#ast-0018)

## 星尘等待揭晓

2026-12-23 · [功能](../requirements/functional/README.md#fe-0022)由仅底部文字改为逐格等待、定位与揭晓反馈，便于识别已登记范围。[技术](../requirements/technical/README.md#fe-0022)由选格图层扩展为按快照驱动星尘与翻转沙漏。已实现，待验收，同步更新素材和客户端，无协议或数据迁移。[Web 验证](../verification/web/README.md#fe-0022) · [素材验证](../verification/assets/README.md#ast-0017)

## 地图可读性

2026-12-23 · 补齐原交互稿漏显的四项图例，放在地形预览下方。复用旗盾与地块色样，价签沿用[私人挂牌规则](#私人挂牌与本人角色)。需同步更新素材包和 Web，交易与快照无变化。[联验](../verification/web/README.md#fe-0021-地图图例)通过，待用户验收。

2026-12-23 · [功能](../requirements/functional/README.md#fe-0021)已确认。角点和固定中心旗改为归属分色与定位标，增加途经点顺序和删除反馈，解决近景发灰。[技术](../requirements/technical/README.md#fe-0021)分离天气、地形与动画叠层，保留远景气氛。需同步构建素材和客户端，无链数据迁移。 [Web](../verification/web/README.md#fe-0021)与[素材](../verification/assets/README.md#ast-0016)已实现，待验收。

## 居民档案出生证常显

2026-12-23 · FE-0019 已确认。[钱包分区](#钱包分区)后档案有独立入口，[出生证](../requirements/functional/README.md#居民档案出生证常显)从可折叠改为常显。编号下补当前所属钱包，出生地撤去整行底色。[复用已匹配会话](../development/web/README.md#钱包分区)，不改出生凭证、资产归属或链上接口，无需迁移。

## 无边框焦点反馈

2026-12-23 · FE-0018 已确认。点击后外圈干扰游戏画面，[焦点](../requirements/functional/README.md#游戏共享控件)由描边和光晕改为卡片内部明暗，保留键盘与系统高对比提示。仅调整 [Web 样式](../development/web/README.md#fe-0018)，无需数据迁移。

## 钱包分区

2026-12-23 · FE-0019 已确认。[钱包](../requirements/functional/README.md#钱包分区)从档案内直接展开转移改为首页展示余额与库存，低频操作移至设置，交接分步核对，减少误触。沿用[原交接接口](../development/web/README.md#钱包分区)，不改链、签名或存量数据。

## M005 五轮实施

2026-12-23 · 已在本机 DEV v28 完成[五轮验证](../verification/blockchain/M005.md)，覆盖[八项 P0](../planning/milestones/M005-exploration-and-purchase.md)。按授权采用[行程独立、购地逐格结算](../requirements/functional/land/exploration.md#到场购地与部分成交)。技术上从创世整图采样、一次随机与远程整批交割切换到[分轮生成和验证到场](../development/blockchain/M005.md)，新建 DEV 世界，无双写或旧产权迁移。旧程序保留，不再作为游戏默认入口。性能只记录。浏览器按链包确认的同一账户恢复连接，通用和 Vara 显示前缀不同也可核对余额。

## 购地须到场

2026-12-23 · 需求已确认，尚未实施。当前 DEV 购买未核对行程且整批成败，居民可以跨未连通区域购地。改为[逐格到场、允许分散选地和部分成交](../requirements/functional/land/exploration.md#到场购地与部分成交)。技术上须[核验本次行程与逐格交割结果](../requirements/technical/architecture.md#购地到场与逐格交割)，涉及游戏寻路、链上通勤、产权结算和购买界面。原有购地验证未覆盖新增条件。本次只更新文档，无部署或存量产权变更。

## M004 暂缓工坊和治理

2026-12-22 · 已确认。需求上，工坊与治理尚未完善，暂时隐藏游戏内制造、岗位、质押及取回入口和交接提示。保留[现有权益与后续范围](../requirements/functional/world-contracts.md#工坊和治理暂缓开放)。技术上，持久 DEV 从默认十程序改为[七程序无章程](../development/blockchain/M004.md#暂缓工坊和治理)。已有部署及独立 Council 不变，无迁移或取回交易。[界面回归与离线检查](../verification/integration/README.md#暂缓工坊和治理)通过，本轮未部署。

## M004 本地客户端

2026-12-22 · 技术变更，用户已确认。原本 Web 与 Council 需要显式开关，主仓静态预览另建临时世界，导致两端可能读取不同部署。现按[接入方案](../development/blockchain/M004.md#web-与-council-当前合约接入)统一使用 9944 的十程序世界，部署与 ABI 27。重建两端即可，旧清单及临时演示选项不再适用。预览保留素材，退出不关链，用户签名产生的状态会保留。无数据迁移，公开站、测试网与非直连会话保持独立。[本机验证](../verification/integration/README.md#m004-本地入口统一)通过。

## M004 DEV 发布条件

2026-12-22 · 技术变更，已确认。原先将项目自拟的 P01 至 P05 数字列为放行条件，容易把成本差异误判为链上故障。现按[工程预算](../requirements/technical/world-contracts.md#工程预算)保留测量和比较，仅实际节点约束、功能正确性与恢复等必要检查阻止部署。性能改动合约前须另报实测依据并确认。[复审](../development/blockchain/M004.md#性能目标与发布条件复审) · [验收](../verification/blockchain/M004.md#放行)。不改玩法、权限、代码 ID 与数据，无需迁移。

## AI Token 与模型用量

2026-12-22 · 已确认，尚未实施。为让玩家核对实际推理消费，[模型服务](../requirements/functional/economy/economy.md#ai-token-与模型服务)从国家货币统一计价改为用原生币购买 AI Token 并按量支付。建造仍扣国家货币和原料。[计量要求](../requirements/technical/architecture.md#创作接口与模型计量)从平台成本记录扩展到独立代币余额、购买与用量对账。无存量余额迁移。见[决策](../requirements/decisions/README.md#对话创作与铸造)。

## 探索跨区块取样与世界活动

2026-12-22 · 需求已确认，技术选型待评审。旧 DEV 按原版本回放，未修改合约、窗口或历史数据。

- 功能从封单后揭晓细化为[多块随机和世界内部交易共同参与](../requirements/functional/land/exploration.md#跨区块随机与世界活动)，让同期活动有机会影响新地理，同时保证无人交易时仍能探索。
- 技术从单次调用扩展为[可复核的跨块取样与活动锁定](../requirements/technical/architecture.md)，防止最后参与者选择结果。[验收用例](../development/blockchain/frontier.md#跨区块随机验收)待执行，五块时序仅作示例。

## 山海随探索生成

2026-12-22 · 用户澄清 B，纠正此前把已确认地理不可改写理解为创世固定山海的错误。取代下方[未知大陆的轮廓](#未知大陆的轮廓)和[首次揭晓](#vara-首次揭晓与生态分布)中预设底图的解释，保留同轮竞争规则。

- 功能按[首次揭晓](../requirements/functional/land/frontier.md#4-地形与资源)区分可知气候、随机生成的山海和已确认历史。最北端严寒，具体水陆和高程仍未知。
- 技术从固定底图转为[逐轮生成与复算](../development/blockchain/frontier.md#3-连续地形生成)。跨轮不同历史不再要求同一地形。旧 DEV 按原版本回放，不迁移。仅改文档，补洞与起点淡水保障[待验证](../notes/vara-terrain.md)。

## 未知大陆的轮廓

2026-12-22 · 功能与技术边界已确认，保密方案待评审。为保留探索推理的乐趣，从隐藏具体地块扩展到[不预告真实大陆轮廓](../requirements/functional/land/frontier.md#4-地形与资源)。[公开数据验收](../requirements/technical/architecture.md)覆盖链上输入和远景等间接线索。已公开的 DEV 种子无法收回，不迁移旧世界，不改变同轮抽样规则。见[方案与限制](../notes/vara-terrain.md)。

## Vara 首次揭晓与生态分布

2026-12-22 · 需求已确认，算法待评审。仅更新文档，既有世界按原版本回放，无数据迁移。

- 功能从基础地形固定、资源量可变，细化为[首次揭晓](../requirements/functional/land/frontier.md#4-地形与资源)同时决定局部起伏、树群和初储。长期气候约束生态，同轮竞争者共用地块结果，保留看邻地推测环境的玩法。
- 技术补充[随机输入隔离与复算要求](../requirements/technical/architecture.md)，防止通过更换竞争者或重复提交改变地块。[DEV 差距](../development/blockchain/frontier.md#3-连续地形生成)与[候选方案](../notes/vara-terrain.md)尚未完成正式验证。

## 对话创作与铸造

2026-12-22 · 已确认创作目标，尚未实施，无数据迁移。

- 功能从单次提示建造庄园扩展到[聊天设计房屋、车辆等物品](../requirements/functional/land/phase-b-building.md#和-ai-agent-一起设计与铸造)，让不使用建模工具的玩家也能看图改稿并选择铸造版本。
- 技术沿用声明式素材接口，新增[模型调用、任务和铸造分账要求](../requirements/technical/architecture.md#创作接口与模型计量)，避免改稿或重试重复结算。[质押和流动性](../notes/economy.md#ai-token-与模型节点结算)仍在讨论，不改变现有建造配方与收费。

## M004 基础世界合约重构

2026-12-22 · [上一阶段](#bc-0504-合约职责)将 Genesis 和治理入口拆成源码模块，单个程序仍承载多类状态，DEV 曾遇到插桩和部署体积问题。

- 需求变化。由维持既有接口形状转为按[游戏和 Council 结果](../requirements/functional/world-contracts.md)验收，同时要求实测性能改善。保留世界物理、治理权限、玩家权利、历史可追溯与资源守恒。
- 技术变化。由同一程序内部重组转为实施[独立部署与消息协议](../development/blockchain/M004.md)。仅 DEV 允许新创世，验收通过后退出旧部署，不做旧地址、ABI 和旧状态迁移。调用方须按新清单重建。
- 2026-12-22 技术复审。因单世界终身仅能签发两件，P05 由一次创世修订为两版各计 100 次创世与 200 件新签发，游戏上限与性能阈值不变。[隔离共置和有界验权对照、客户端联验](../development/blockchain/M004.md#成本实测后的复审选择)已获准。共置超预算后复审决定保留十程序逐笔授权，先联验客户端。未采纳批量授权、延后初储交付或发言改道。
- 已确认八轮实施、预算和列明的目录，最终只部署到本机 DEV。[计划](../planning/milestones/M004-world-contracts.md) · [验收条件](../verification/blockchain/M004.md)。

## BC-0504 合约职责

2026-12-22 · 技术方案。为减少 Genesis 服务入口同时维护居民登记和公共结算的负担，已按[合约分工](../development/blockchain/contract-domains.md#bc-0504-合约分工与首轮重构)在同一程序内拆出两段实现。玩家行为、服务路由、存储和创世绑定不变，无需迁移。两种 Genesis 构建摘要变化，待评审，既有部署未动。跨合约拆分另审。[工作项](../planning/boards/blockchain/README.md#bc-0504) · [验证记录](../verification/blockchain/README.md#bc-0504)。

## 交通工具与地貌路费

2026-12-22 · 功能需求，待实现。为让交通工具影响选路和出行成本，[通勤计费](../requirements/functional/land/frontier.md#交通工具与地貌路费)从仅按步行地貌价扩展到按持有工具和地貌计价，船走水路免费，飞机跨地貌同价。无工具时沿用原价，历史订单不重算。现有寻路会拒绝零单价格，实施时需验证免费水路的选路、报价与结算。本次仅记录需求，无数据迁移。

## CO-0001 项目厅导航

2026-12-22，待验收。[需求](../requirements/functional/governance/project-console.md#项目厅导航)将项目厅直接换厅改为经首页选择，移除重复标题和正文标签栏以增加阅读空间。公众厅不变。[工程](../development/council/project-council.md#顶部导航)将四个栏目扩为六个并移入页头，保留旧编号，新增可分享的核对项。无需数据迁移，未开放链上操作。[本地验证](../verification/council/README.md#项目厅顶部导航)。

## OPS-0007 临时公开预览

2026-12-22 · 需求及工程 · 待验收。为在购域名前体验两站，官网原先不可用的双卡改为[公开预览](../requirements/functional/README.md#购域名前的公开预览)，议事厅增加返回官网和预览地图的路径。按仓名发布 /web/ 和 /council/，前者单独构建内置地图，后者保留哈希路由。[同源限制](../requirements/technical/README.md#pages-临时来源)不允许认证和签名。普通游戏构建与数据不变。正式运行前按[域名迁移方案](../development/devops/README.md#ops-0007-pages-临时入口与域名迁移)重新配置并复测。[联合验证](../verification/integration/README.md#ops-0007)

## OPS-0005 组织主仓更名

2026-12-21 · 工程变更。为统一项目名称和开发入口，BuildAIWorld/workspace 改为 [BuildAIWorld/my-ai-world](https://github.com/BuildAIWorld/my-ai-world)。已有检出更新目录名和 origin 即可，保留 Git 历史与五仓版本。个人仓同名且仍是游戏启动入口，不能混用远端。主仓已同步，未迁移游戏源码或结束个人仓维护。[方案](../development/devops/README.md#ops-0005-组织主仓更名) · [验证](../verification/devops/README.md#ops-0005)

## OPS-0004 官网公开发布与玩法黑板

2026-12-21 · 需求与技术 · 待验收。接续[独立初始化](#ops-0003-官网独立初始化)，用户改为保持官网上线，并在双卡上方加入[五语玩法黑板](../requirements/functional/README.md#官网玩法黑板)。使用[本地预写文案与静态构建](../requirements/technical/README.md#官网公开发布与轮播)，由 main 检查后发布 dist，避免直接提供 TSX。无数据迁移，游戏与 Council 正式目标仍未配置。[证据](../verification/devops/README.md#ops-0004)

## OPS-0003 官网独立初始化

2026-12-21 · 需求与工程 · 待验收。[官网双入口](../requirements/functional/README.md#官网双入口)从草稿进入静态首版，访客可在游戏与 Council 间选择。两厅选择仍在 Council 内。为独立维护入口，新增[公开仓库](../architecture/repositories.md#官网独立仓)和单独构建，正式链接须配置，无游戏数据迁移。自动部署已撤下。[验证](../verification/devops/README.md#ops-0003)

## M002 官方素材校验与收尾

2026-12-21 · AST-0011、FE-0013、WN-0011。本地工程实现与验证，待验收。

此前按用途直接打包，需启动场景检查结果。为落实[已有独立预览与批量更新需求](../requirements/functional/community-assets.md#m002-最终验收目标)，增加从成品重建静态样稿、按批次摘要确认本地字节和写入前统一预检。继续用原 API、修订与单清单切换规则。原打包命令和客户端无需迁移。未增加线上授权、清单协议或业务输入。[实现依据](../development/assets/resource-lifecycle.md#m002-第十一至十二轮) · [逐项验证](../verification/assets/resource-packs.md#m002-逐项核对)

## M002 第十轮水域与冰雪覆盖

2026-12-21 · AST-0010、WN-0010、FE-0012，本机联验通过，待验收。

- 需求变更　此前水面随 Web 构建发布。为支持同一地块在五个视图同步换水色、水纹、结冰和消融，新增[水域外观与冰雪](../requirements/functional/community-assets.md#m002-水域与冰雪覆盖)。只覆盖已揭晓水格，冻结不改变玩法。
- 技术变更　新增[独立水域清单](../requirements/technical/resource-packs.md#m002-水域与冰雪覆盖)和 water/1。公开快照可指定 waterStyle、waterIce、iceSnow。不推算水体类型或天气。原有清单无需迁移，旧客户端沿用内置水面。[设计](../development/assets/resource-lifecycle.md#m002-第十轮) · [验证](../verification/integration/README.md#m002-第十轮)

## Council 渐进加载与缩放

2026-12-21 · CO-0001、CO-0006。[本地验证](../verification/council/README.md#渐进加载与缩放)完成，待验收。

**需求。** 为减少慢网等待时的空白，按[首页与世界动态](../requirements/functional/governance/project-console.md#首页与世界动态)先显示星空、品牌和加载反馈，开放页头操作。原本需等待开场的访客可以直接跳过，三维启动超时也可进入两厅。限制页面缩放仅在首页生效，阅读页恢复浏览器默认。

**技术。** [渐进加载方案](../development/council/README.md#渐进加载与缩放)将初始视觉放在 HTML，应用样式随主入口安装，三维代码和着色器单独准备。常规开场取消与三维包并行的后备图下载，保留减少动态和失败分支。静态子路径、授权与数据不变，无需迁移。未发布。

## M002 第九轮山体与坡面积雪

2026-12-21 · AST-0009、WN-0009、FE-0011，本机联验通过，待验收。

- 需求变更　原山地外观随 Web 发布。为支持同一山地跨视图换型、季节配色和局部融雪，新增[山体和独立坡雪](../requirements/functional/community-assets.md#m002-山体与坡面积雪)。仅适用已揭晓且未整地的高程 3、4 地块。漫游保留平面与原采集位置。
- 技术变更　[独立山体清单](../requirements/technical/resource-packs.md#m002-山体与坡面积雪)使用 mountain/1。新增可选 slopeSnow，外观、版本和环境分开处理。旧客户端仍用内置，无需重新打包平原与矿石。未接气候服务或变更链上数据。[设计](../development/assets/resource-lifecycle.md#m002-第九轮) · [验证](../verification/integration/README.md#m002-第九轮)

## Council 游戏按钮外观

2026-12-21 · CO-0001，延续[开场与游戏入口](#council-开场与游戏入口)。[本地验证通过](../verification/council/README.md#游戏按钮外观)，待验收。

**需求。** 为区分游戏与治理，将[首页](../requirements/functional/governance/project-console.md#首页与世界动态)的扁平手柄按钮改为绿色切角按钮，复用原版游戏地块，增加厚边、悬停与按压反馈。其他控件保持原样。

**技术。** 按[按钮方案](../development/council/README.md#游戏按钮外观)在独立仓分发原版 SVG，CSS 分层绘制按钮，保留减少动态和无地址降级。文案、路由、游戏地址和权限不变，无需迁移。

## Council 开场与游戏入口

2026-12-21 · CO-0001、AST-0006，延续[双厅入口牌与地貌](#council-双厅入口牌与地貌)。[本地验证](../verification/council/README.md#开场与游戏入口)完成，待验收。

**需求。** 为强调议事厅身份并方便玩家进入游戏，[首页](../requirements/functional/governance/project-console.md#首页与世界动态)将 Council 字形放大 25%，新增明确标示游戏的五语入口。首页从近景直出改为先推镜再展示文案和双牌。原水平拖动扩为全方向旋转，球外滚动改为相机回弹，避免露出页面底色。

**技术。** [开场与操控](../development/council/README.md#开场与操控)以三维相机推进、四元数累计旋转和阻尼回弹实现。滚动接管仅限可完整容纳的首页。回访、减少动态和降级跳过运镜。按[游戏链接边界](../requirements/technical/project-console.md#首页游戏链接)配置 VITE_GAME_URL，正式站缺失地址时显示不可用。无需数据迁移，不新增钱包授权或游戏运行依赖。

## M002 第八轮地表与矿石

2026-12-21 · AST-0008、WN-0008、FE-0010，本机联验通过，待验收。

- 需求变更　原平原地表和矿石外观随 Web 更新，二维只画木材。为支持同一地块跨视图换季与更换品种，新增[三类地表、干湿与积雪、岩体与晶体](../requirements/functional/community-assets.md#m002-地表与矿石外观)。地图在详细层显示已公开的剩余矿石。保留采集与整地规则。
- 技术变更　[独立清单](../requirements/technical/resource-packs.md#m002-地表与矿石外观)共用 catalog/2，分件校验角色。公开环境按原坐标扩展，跨视图一起切换或撤销。旧客户端不读取该清单，未配置保留内置。更新需递增本组修订，不迁移账户、链或钱包数据。[设计](../development/assets/resource-lifecycle.md#m002-第八轮) · [验证](../verification/integration/README.md#m002-第八轮)

## Council 双厅入口牌与地貌

2026-12-21 · CO-0001、AST-0006，延续[沉浸式首页](#council-沉浸式首页)。本地验证通过，[待用户验收](../verification/council/README.md#双厅入口牌与地貌)。

**需求。** 为延续游戏品牌并区分两个入口，[首页](../requirements/functional/governance/project-console.md#首页与世界动态)采用暖金色原地块与 My AI World Council，主标题改为 Our World Council 并同步五语。界面去除立体高光，原有两个按钮换为羽笔和圣殿插画牌，支持悬停、键盘及触控。小屏优先并排，空间不足才显示扁平按钮。星球从大面积橙红调整为蓝海、草地、林带、局部岩区和雪峰。

**技术。** [渲染与布局](../development/council/README.md#沉浸式布局)按湿度、高度、坡度和季节变化表现地貌，细化实时人物及建筑。新增两个本地 SVG 插画副本，导出四份后备图并用 picture 按视口选择。原路由、语言偏好、钱包权限和链上数据范围保持不变，无需迁移。

## Council 沉浸式首页

2026-12-21 · CO-0001、AST-0006。为区分管理台和游戏，按[首页要求](../requirements/functional/governance/project-console.md#首页与世界动态)将游戏品牌和独立导航栏换成金橙色太阳徽标、Council 字标与透明页头。首页保留两厅入口，厅内提供互相切换。钱包图标仅说明可用状态。页面路径、钱包权限与数据来源不变。

[技术方案](../development/council/README.md#沉浸式布局)将固定比例画布改为按视口排布，按投影判断拖动范围，更新四种后备图。移除两条装饰环，细化人物与柱廊，采用原创异星地形着色。无需迁移数据。[本地验证](../verification/council/README.md#沉浸式首页)后待验收。

## Council 三维首页

2026-12-21 · CO-0001、AST-0006，待验收。[联验](../verification/integration/README.md#议事厅场景)。

- 需求由静态双入口改为可暂停、能响应指针和拖动的[三维世界](../requirements/functional/governance/project-console.md#首页与世界动态)，与游戏风格一致。项目与公众说明移入各厅，保留路径、语言和权限。后续世界指标须有同一最终块的[合约证据](../requirements/technical/project-console.md#首页事实来源)，本次未读取。
- 技术从静态插画改为[按需加载 Three.js](../development/council/README.md#首页动画组件)，以独立关节、浮岛和着色器表现空间和天气。无 WebGL 2 时使用同场景截图，无数据迁移。

## M002 第七轮树木季节

2026-12-21 · AST-0007、FE-0009、WN-0007。为验证同地块跨季识别与独立挂雪，按[已确认范围](../notes/open-questions.md#m002-树木季节与林冠积雪)推进。

- **需求**　静态品种增加[四季与林冠覆盖](../requirements/functional/community-assets.md#m002-树木季节与林冠积雪)，相邻地块可不同。保持原命中与库存，正式气候输入另排。
- **技术**　用[第二版树形](../requirements/technical/resource-packs.md#m002-树木季节与林冠积雪)声明有限颜色、落叶与雪色。独立清单保留旧版兼容。采用后禁止退回旧目录。升级时保留品种 ID，无链或玩家数据迁移。[本地联验通过](../verification/integration/README.md#m002-第七轮)，待验收。

## M002 第六轮更新可靠性

2026-12-21 · FE-0008 技术修复。针对逐视图应用失败、串行下载超时及复查前淘汰旧组，改为[同步准备与撤销、组内有限并行和复查后替换缓存](../development/assets/resource-lifecycle.md#m002-第六轮)。沿用既有外观规则、版本下限及接口，旧缓存无需迁移。[本地联验通过](../verification/integration/README.md#m002-第六轮)，待验收。

## Council 五语切换

2026-12-21 · CO-0001。为对齐游戏，[双厅界面](../requirements/functional/governance/project-console.md#界面语言)从简体中文扩展到五语和浏览器自动模式。[技术方案](../development/council/README.md#语言解析)用原生下拉框和同源偏好，首次访问可能随浏览器显示其他语言。原链接、栏目编号和权限保持不变，无需迁移。[自检通过](../verification/council/README.md#五语切换)，待验收。

## Council 双厅静态预览

2026-12-21 · CO-0001、CO-0006 技术变更。独立仓从项目说明扩展为 [React 与 Vite 静态应用](../development/council/README.md#独立前端初始化)，便于在无游戏服务和钱包时验证两个入口。独立安装并使用片段路由，无数据迁移或授权变更。[本地自检通过](../verification/council/README.md#双厅静态预览)，待验收，未发布。

## OPS-0002 编排与实验独立仓

2026-12-21 · 工程变更。原 npm 实验工作区迁为独立仓，固定三份授权输入和锁文件，父工程按需检出并转发命令。编排仓从原根提取通用文件，按版本清单管理五个同级仓。M002 保留原父工程和原启动方式，不迁出游戏目录。[技术方案](../development/devops/README.md#ops-0002-独立编排与实验) · [验收通过](../verification/devops/README.md#ops-0002)。

## CO-0009 世界议事厅独立仓

2026-12-21 · 工程变更。为单独开发两厅，原父仓的 council 路径移交 [BuildAIWorld/council](https://github.com/BuildAIWorld/council) 独立维护，本地目录不变。新工作区按需[检出议事厅](../development/devops/README.md#世界议事厅独立检出)，已有目录先核对工作区，不覆盖开发者改动。共享文档、链实现和游戏 CI 权限边界不变。[仓库验收](../verification/council/README.md#co-0009)通过，站点尚未开发。

## M002 DApp 资源独立更新

- **M002 第五轮 · 需求**　从仅换色扩展到[树形与品种](../requirements/functional/community-assets.md#m002-树木造型与品种)，保持跨视图身份与原采集命中。
- **M002 第五轮 · 技术**　新增[受限树形轮廓](../requirements/technical/resource-packs.md#m002-树木造型与品种)，旧版配色独立兼容。已采用新清单后使用更高修订回退外观，删除新目录不能恢复旧版。[运行方案](../development/assets/resource-lifecycle.md#m002-第五轮) · [本地联验待验收](../verification/integration/README.md#m002-第五轮)。

- **M002 第四轮 · 需求**　首页小屋之外，开放[库存树木跨视图更新配色](../requirements/functional/community-assets.md#m002-树木配色)，避免逐个场景改色。保留原造型、采集与可见性。
- **M002 第四轮 · 技术**　新增[独立树木清单](../requirements/technical/resource-packs.md#m002-树木配色)与严格颜色格式，隔离版本与缓存。小屋双入口保持兼容。未配置继续内置，旧客户端无需迁移。见[方案](../development/assets/resource-lifecycle.md#m002-第四轮)与[本地联验，待验收](../verification/integration/README.md#m002-第四轮)。

- **M002 第三轮 · 实现**　为减少首页下载，改为[分场景加载与构建预压缩](../development/assets/resource-lifecycle.md#m002-第三轮)，节点协商 gzip 和原件。多件公共缓存从同步 JSON 迁移至 IndexedDB，版本下限与目录协议不变，保留旧缓存兼容。[本地联验待验收](../verification/integration/README.md#m002-第三轮)。

- **M002 第二轮 · 实现**　为同场景提供多种外观，新增 [catalog/2](../development/assets/resource-lifecycle.md#m002-第二轮)，旧版单件入口继续可用。已接受新版的客户端不再自动退回旧清单。仅限本地首页小屋，[联验待验收](../verification/integration/README.md#m002-第二轮)。

- **M002 第二轮 · 需求**　从首页单件演示扩展到[仅维护官方素材数据即可持续升级](../requirements/functional/community-assets.md#m002-最终验收目标)。跨视图身份、多精度与季节覆盖纳入最终验收，不在本轮重制美术。
- **M002 第二轮 · 技术**　为减少每次新增兼容品种对程序的依赖，确立[多资源共用加载与组合边界](../requirements/technical/resource-packs.md#m002-跨视图资源)。保留首轮入口，分轮记录[验收证据](../verification/assets/resource-packs.md#m002-最终验收)。

- **2026-12-21 · 本地实现**　为让公开外观独立更新，首页小屋从整块大陆网格拆出，支持同源可选清单与受限预览数据。未配置沿用内置。旧客户端无需迁移，节点运行时需保留工作区校验器。未改变权属或链上协议。[本地联验待验收](../verification/integration/README.md#m002)。

- **2026-12-21 · 工程顺序**　为尽早验证游戏内效果，暂缓独立 assets 仓与公开分发，先在现有工作区推进[三端联调](../planning/milestones/M002-dapp-resources.md)。A5 的本地官方资源更新先于 A4，沿用已确认的安全边界。
- **影响**　不修改链与合约、共享算法包或议事厅。首轮验证以同一份 Web 构建加载两版外观为准，进展见[看板](../planning/README.md)。

## AST-0001 资源包安全与升级

- **2026-12-21 · 需求**　延续[声明式创作](#ast-0001-声明式资源包)，明确[免升级内容及例外](../requirements/functional/community-assets.md#哪些内容能独立更新)。增加有限的外观状态映射、声音与特效表达，区分作者工具、素材投稿和正式程序贡献。
- **技术**　从禁止脚本细化为[六项边界](../development/assets/README.md#按任务阅读)。覆盖格式子集、可信界面、审核与 AI 权限隔离、设备预算、缓存切换及停用恢复。转换在签署前完成。旧证件和资产保留原引用，危险内容可停止展示。现有程序、链上数据及仓库结构未改动。
- **验收**　[设计文档已确认](../planning/boards/assets/README.md#ast-0001)，[产品验收用例](../verification/assets/resource-packs.md)待实施。[设备限额、正式授权和恢复门槛](../notes/open-questions.md#资源包首版待评审)待定。

## AST-0001 声明式资源包

- **2026-12-21 · 需求**　从组织投稿禁止脚本扩展到[统一的创作接口](../requirements/functional/community-assets.md#创作者可以做什么)。官方提供建模能力，第三方用数据组合构件，让兼容外观可以独立更新。
- **技术**　[纯数据边界](../requirements/technical/resource-packs.md)覆盖官方动态包、社区投稿与预览。原有程序化样例保留在受信构建中。[接口方案](../development/assets/resource-packs.md)区分程序、构件版本和作品修订，迁移时保留旧编号与历史证件。
- **状态**　[设计待评审](../planning/boards/assets/README.md#ast-0001)。仅更新文档，[拆仓、导入、治理与动态更新](../verification/assets/assets.md#资源包验收)尚未验收。

## PKG-0002 共享包首次上架 npm

- **2026-12-21 · 分发**　为方便独立仓安装，`@myaiworld/protocol` 和 `@myaiworld/game-core` 从本地打包验证进入 npm 公开分发，均为 0.2.0。包名、接口、父工程工作区和现有依赖锁定方式不变。
- **验收**　[公开下载、匿名安装和类型检查](../verification/packages/README.md#pkg-0002)通过。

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

### 2026-12-21 M003 本地拆仓技术变更

从父工程共享依赖转为三个独立候选与主仓编排，消除越仓源码依赖。仅在隔离副本实施，保留运行入口和数据协议，不建远端。[OPS-0006](../development/devops/README.md#ops-0006)

### 2026-12-21 M003 公开交接

用户确认将三个隔离候选直接作为公开源码仓交付，便于从固定提交复建。取消先私有的建议。npm、私人数据和原仓通知仍不在本次范围。[方案](../development/devops/README.md#m003-公开交接)

### 2026-12-22 M003 公开组合生效

组织主仓已从五仓扩展至八仓，五语说明采用独立安装与启动。公开源码构建两份受信包，构建权限统一，保留旧目录和本地数据。[联合验证与未覆盖项](../verification/integration/README.md#m003-公开交接复验)

### 2026-12-22 个人仓归档与本地目录切换

原个人仓发布五语迁移声明后归档。组织主仓承接游戏介绍和编排，组织 .github 提供主页与仓库清单。父 Git 和旧工具移至隔离恢复点，原环境及本机数据保留。[OPS-0006 验证](../verification/devops/README.md#m003-个人仓归档与本地切换)

## OPS-0008 官网场景

2026-12-22 · 已确认本地实施。[静态背景改为连续河谷演示](../requirements/functional/README.md#官网实时河谷演示)，展示探索和协作。[按需加载与静态回退](../requirements/technical/README.md#官网场景加载)保持入口独立，无数据迁移或发布变更。[方案](../development/devops/README.md#ops-0008-官网河谷)

## OPS-0010 星空与星球开场

2026-12-22 · 用户确认本地实施。为减少首屏传输及近景突变，[河谷演示](#ops-0008-官网场景)改为[星空开场](../requirements/functional/README.md#官网实时河谷演示)，双卡与黑板从立即显示改为随星球淡入，取消地表探索雾团。[加载](../requirements/technical/README.md#官网场景加载)改用内联星空、3 秒等待上限与连续球面投影。无数据迁移、导航或发布变更。[探索动画](../notes/open-questions.md#探索动画构想仅记录)留待讨论。

## OPS-0011 河谷的一天

2026-12-22 · [已发布，待验收](../verification/devops/README.md#ops-0011)。为呈现建造、价值差异、交易和昼夜变化，[单屋短片](#ops-0010-星空与星球开场)扩展为[三栋住宅和模拟交易](../requirements/functional/README.md#官网实时河谷演示)。用户允许官网独立制作精细模型，改用[分批加载和独立编排](../development/devops/README.md#ops-0011-河谷的一天)，无游戏数据迁移或实际交易。

## CO-0001 至 CO-0005 六轮 DEV

2026-12-22，[本机自检通过，待验收](../verification/council/README.md#六轮-dev-联调)。[需求](../requirements/functional/governance/project-console.md#六轮-dev-联调)从静态说明扩展到真实公开查询和受权履职。[技术](../development/council/project-council.md#六轮-dev-实施)增加仅本机可用的 SDK 与独立部署清单，兼容原栏目链接，不迁移既有游戏数据，不在临时公开站签名。

## OPS-0012 官网过场

2026-12-22 · [已发布，待验收](../verification/devops/README.md#ops-0012)。[功能](../requirements/functional/README.md#官网实时河谷演示)从星空静候改为品牌过场、五语阶段提示、跳过和重试，首页限制页面缩放，与游戏和议事厅统一。[技术](../requirements/technical/README.md#官网场景加载)改为跳过或超时后直接从河谷开始，保留三秒上限和降级。同步修复手机过顶翻转。无数据迁移，不影响两个目的站。[方案](../development/devops/README.md#ops-0012-官网加载与缩放)

## 早期静态游戏

2026-12-22 · 合约边界调整。为使聊天迭代独立于居民账本，将 Say、历史与冷却从 Genesis 的可选服务迁至[独立 Message](../development/blockchain/README.md#bc-0503)，增加在场核验、区块时间和部署绑定。旧合并版继续留在原世界，独立版新建部署，不迁移旧留言。

2026-12-22 · [独立 DEV 验证通过](../verification/integration/README.md#静态游戏直连)，公网待联验。功能从只显示本人及依赖登录扩展到[居民共处、动作和公开互动](../requirements/functional/README.md#静态游戏与居民互动)。为降低初期运维依赖，[独立游戏入口直连链](../requirements/technical/README.md#游戏直连)，以最终块同步，扩展能力按新代码绑定。旧站点、旧部署和已存会话无需迁移。

## 在线文档站

2026-12-22 · 已确认。[功能](../requirements/functional/README.md#在线文档站)从仅浏览仓库扩展为官网五语入口及可检索阅读站，便于分享章节。[技术](../requirements/technical/README.md#在线文档发布)在原离线检查外增加独立静态构建和 Pages 部署，无需迁移原文或更改根站路由。[进度](../planning/boards/docs/README.md#doc-0004)。

## 官网页头图标

2026-12-22 · 已确认。[官网页头](../requirements/functional/README.md#官网页头图标)从单个文档文字链接改为 GitHub 组织与文档两个入口，手机隐藏文字以留出触控空间。文档地址、语言偏好和双卡不变，无需迁移。[工程方案](../development/devops/README.md#ops-0014)。

## 签证与跨境通行

2026-12-22 · 已确认未来需求，尚未实施。为让各国管理入境，[身份规则](../requirements/functional/identity/world-passport.md#签证与跨境通行)在国籍和护照之外增加签证，覆盖入境与过境。[技术约束](../requirements/technical/protocol-foundations.md#跨境通行校验)在路径和路费校验基础上增加逐次入境检查，防止只查终点漏掉途经国。现有无主之地通勤、普通探索和旧护照记录不变，无需迁移。

## OPS-0015 紧凑黑板与手机双入口

2026-12-22 · [已发布，待验收](../verification/devops/README.md#ops-0015)。[交互](../requirements/functional/README.md#官网玩法黑板)从点正文补全和暂停改为左右翻页，写完等约 5 秒继续。手机入口由纵排改为并排，减少对场景的遮挡。[技术](../requirements/technical/README.md#官网公开发布与轮播)保留整句空间和完整读屏名称，双向控件至少 44×44。无地址和数据迁移。[方案](../development/devops/README.md#ops-0015)

## OPS-0016 官网分享与五语搜索

2026-12-22 · [已发布，待验收](../verification/devops/README.md#ops-0016)。为使分享平台和搜索引擎可读，[功能](../requirements/functional/README.md#官网分享与介绍)由单一加载页扩展为五语网址、可展开介绍和双比例配图。[技术](../requirements/technical/README.md#官网搜索与分享)增加预渲染、规范链接、卡片、站点地图和抓取规则。根页及已有偏好兼容，无数据迁移。[方案](../development/devops/README.md#ops-0016)

## FE-0017 游戏首页

2026-12-22 · 已确认首屏优化。[需求](../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端)将等待引擎时的空背景改为星空、完整界面与日出弧光，避免控件跳位。[技术](../development/web/README.md#fe-0017-游戏首页)以球面首帧触发单次入场，独立于链查询。无素材格式、链协议或数据迁移。

2026-12-22 · 已确认本地实施。[需求](../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端)从固定 Vara 说明改为 360° 视角联动、原始图标、当地时间和区块高度，减少文字遮挡。[技术](../development/web/README.md#fe-0017-游戏首页)共用投影锚点和最终块样本，候选仅预览。保留平面入口，无链或数据迁移。[评审稿](../notes/world-home.md)。

## FE-0018 游戏共享控件

2026-12-22 · 已确认本地实施。[交互](../requirements/functional/README.md#游戏共享控件)将首页缩放和突变改为触点波纹、柔和退出，共用选项和表单反馈。[技术](../development/web/README.md#fe-0018)用 Web 内部 UI 入口与原生控件替代页面重复样式。不新增发行包，不迁移数据，不改变原动作与权限。

## FE-0019

2026-12-22 · 已确认。[需求](../requirements/functional/README.md#fe-0019)从表单反馈扩展到钱包、弹层、移动操作与展示，减少重复行为。[技术](../requirements/technical/README.md#fe-0019)统一原生组件、焦点与身份隔离，沿用现有入口和交易接口，无数据迁移。

2026-12-22 · FE-0019 验收调整。当前可用浏览器仅能模拟移动视口，经确认本轮以浏览器模拟验收，真机操作转入后续回归，不影响交互要求。

2026-12-22 · FE-0019 钱包弹窗修订已确认。为恢复入口与面板的对应关系，桌面由居中改为钱包按钮下方右对齐，手机由底部展开。钱包独立控制退出时机，消除清空内容后残留白条。复用原生弹窗，无接口与数据迁移。[需求](../requirements/functional/README.md#fe-0019) · [方案](../development/web/README.md#fe-0019)

2026-12-22 · FE-0019 已确认。大陆由整行导航改为浮动标志与状态操作，钱包入口隐藏身份，扩大地图可见范围。关闭键去圈，通用弹窗关闭时避免空壳，普通文字消除插入光标，保留输入和复制。无接口与数据迁移。[需求](../requirements/functional/README.md#fe-0019) · [方案](../development/web/README.md#fe-0019)

2026-12-23 · FE-0019 视觉修订已确认。为减轻边线和浮动控件的割裂感，网络、钱包、居民档案及创世发源地改用深海柔光，右上两入口由分开改为共用底板。独立按钮、连接与弹层行为不变，无数据或接口迁移。[需求](../requirements/functional/README.md#fe-0019) · [方案](../development/web/README.md#fe-0019)

2026-12-23 · FE-0019 离线画面已确认。为避免初次连接误报并让玩家看懂故障，原有统一错误框改为区分连接中、网络离线和数据不可用的状态画面。无业务、权限与数据迁移。[需求](../requirements/functional/README.md#fe-0019) · [方案](../development/web/README.md#fe-0019)

2026-12-23 · FE-0019 加载及地块访问修订已确认。白色岛屿占位改为统一的 Vara 状态画面，返回操作移至标志右边，改善地块信息层级与对话可读性。保留坐标协议、路由、签名与恢复策略，无数据迁移。[需求](../requirements/functional/README.md#fe-0019) · [方案](../development/web/README.md#fe-0019)

2026-12-23 · FE-0019 地块视角工具精简已确认。为减少遮挡，移除指南针与可通过 Tab 聚焦的邻地按钮，上移缩放和归位。保留场景点击邻地、键盘行走与手势，不涉及数据迁移。[需求](../requirements/functional/README.md#fe-0019) · [方案](../development/web/README.md#fe-0019)

2026-12-23 · FE-0019 已确认[萤光凝聚与文字选取](../notes/web-ui.md#萤光凝聚与文字选取)。旧俯冲和白底提示改成原地显现与分行出生记录，减少遮挡。禁止选择游戏控件文字，保留正文和输入复制，避免拖动误选。不改坐标协议、合约和钱包。

2026-12-23 · FE-0016 / FE-0019 [连续漫游](../requirements/functional/README.md#连续漫游与渐进加载)已确认。为消除格边阻挡和重复等待，格内限制与逐格重建改为连续移动和按需更新。新增[渲染与状态隔离约束](../requirements/technical/README.md#连续漫游与渐进加载)，无协议或数据迁移。

2026-12-23 · FE-0016 / FE-0019 [居民标记与俯瞰操作](../requirements/functional/README.md#大陆居民标记与俯瞰操作)已确认。为区分本人和群体，单人数字圈改为人像，远景聚合。为恢复俯瞰行动，[镜头与移动分离](../development/web/README.md#大陆居民标记与俯瞰操作)，不改变通勤或位置协议，无数据迁移。

2026-12-23 · FE-0016 / FE-0019 [俯瞰连续跟随](../notes/web-ui.md#俯瞰镜头连续跟随)已确认。为消除越界瞬移，[交互](../requirements/functional/README.md#大陆居民标记与俯瞰操作)从格内固定、越界回中改为全程等速随行。[实现](../development/web/README.md#大陆居民标记与俯瞰操作)改用角色水平坐标，取消独立回中补间。主动查看邻地与链上位置不变，无数据迁移。

2026-12-23 · FE-0019 / AST-0002 [漫游面板与色系](../requirements/functional/README.md#漫游面板与色系)已确认。为减少画面遮挡，通勤与库存移出底栏，归属联动配色。[地界绘制](../development/assets/README.md#地块地界)新增可选开关，默认行为保留，Web 须同步构建资产包。无数据迁移。
