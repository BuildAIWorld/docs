# 需求与技术变更记录

## BC-0640

2027-01-02 · [已发布合约及 SDK，三端已推送待验收](../verification/integration/sdk.md#bc-0640)。[玩法](../requirements/functional/world/continent.md#首次出生与等待确认)由只可在平地出生、优先就近，改为已揭示地块均可出生、每次点击随机切换，避免全水创世无法进入。[协议](../requirements/technical/protocol-foundations.md#bc-0640)取消可出生平地数，增加按分区权重定位的只读查询。ABI 45 与 SDK 11.0.0 独立切换，原实例与历史资料保留，旧居民和资产不跨世界。

## PKG-0014 · 正式分发

2027-01-02 · 技术变更。[Game Core](../verification/packages/README.md#pkg-0014) 从公开版 0.8.0 直接升级至 0.10.0，跟随 ABI 44 移除总池输入与余额查询，改由中心列表初始化并按逐格初储累计。使用旧地表入口的调用方须迁移。Web 和 world-node 已更新锁并完成[联验](../verification/integration/sdk.md#地表-8-联合版本)，未更改世界规则。

## FE-0055

2027-01-02 · 已确认。[右侧预览](../requirements/functional/web.md#fe-0055)从分类山峰改为按实际角高连续呈现，修正水平拖动方向。[技术变化](../requirements/technical/web.md#fe-0055)仅为 Web 读取、网格及交互，保持合约、SDK、存储与二维样式不变。

## BC-0639 · 应用切换

2027-01-02 · 技术变更，已确认。[正式 SDK](../verification/blockchain/releases.md#vara-1000-正式发布) 从 Vara 9.0.0 切至 10.0.0，正式 DEV 绑定从 ABI 43 切至 ABI 44。配合[逐格初储](../development/blockchain/contract-domains.md#bc-0639)，客户端使用地表 8 和累计生成量，议会更新资源、库存字段。仅本机[三端接入](../verification/integration/sdk.md#bc-0639)，不迁移旧世界状态。

## AST-0027

2027-01-02 · 技术变更，已确认。[素材 SDK](../requirements/technical/resource-packs.md#ast-0027)从沿用 Game Core 0.3.1、Protocol 0.2.1 改为[独立的绘制输入](../development/assets/README.md#ast-0027)，避免安装素材时引入旧游戏库。保留原有绘制和蓝图接口，应用无数据迁移。[1.3.1 正式发布](../verification/assets/README.md#解耦正式发布)与[四端本地升级](../verification/integration/sdk.md#ast-0027)通过。

## FE-0052

2027-01-01 · 已确认。[探索报价失败](../requirements/functional/web.md#fe-0052)由笼统的未确认提示改为主动刷新和重试反馈，避免误判已发交易。[技术](../requirements/technical/web.md#fe-0052)复用当前会话快照队列，不变更签名、合约、SDK 或存储格式。已通过[本机回归](../verification/web/README.md#fe-0052)。

## FE-0051 与 AST-0026

2027-01-01 · 已确认。按[功能](../requirements/functional/web.md#fe-0051)用可切换的四种连续地形表现替代逐格峰形和坡纹，避免将坡度误读成地表类别。[技术](../requirements/technical/web.md#fe-0051)由河口补读扩展为可见近景地表复用，新增[素材能力](../requirements/technical/resource-packs.md#ast-0026)与投影反算。兼容原锁，按[授权](../notes/web-ui.md#地图素材发布与四端引入)完成 [1.3.0 正式发布与四端本地引入](../verification/integration/sdk.md#ast-0026)，不迁移数据，不部署应用。

## BC-0639

2027-01-01 · [EXP-0009 论文及复现包](../verification/experiments/README.md#地表-8-对照)已改用地表 8 逐格初储及累计生成量，保留 A0 原环境和历史证据。复算仅作核验，样本量和主要结论不变。

2027-01-01 · 第二阶段按[部署与绑定方案](../development/blockchain/deployments.md#bc-0639)完成[合约发布](../verification/blockchain/releases.md#abi-44-独立部署与合约发布)。原 9.0.0 固定 ABI 43。10.0.0 本地候选切换独立世界、删除旧预算字段，改查累计生成量。对旧调用不兼容。未发布 npm、迁移数据或更换应用依赖。

2027-01-01 · 已确认，本机候选待验收。功能上取消创世固定木矿预算和末端截断，使同格原始产量不受远端累计开采或分配影响。[初储规则](../requirements/functional/world/continent.md#bc-0639)与[采集算例](../requirements/functional/land/phase-a-world.md#采集权限与资源守恒)同步更新。技术上以累计生成量做[账本核对](../architecture/protocols.md#bc-0639)，World、Land 和 Game Core 的旧查询及预算入参移除。独立新世界，不迁移数据。发布前继续使用已部署 ABI 43 与 SDK 9。[本机交叉验证](../verification/integration/sdk.md#bc-0639)。

## 坡地与漫游控件

2027-01-01 · 已确认。[功能](../requirements/functional/web.md#坡地通行与按钮反馈)取消装饰岩块导致的阻路和遮挡，按钮从焦点划线改为明暗反馈。[地图与素材](../requirements/functional/community-assets.md#坡地表达)以坡纹取代逐格山峰，碎石贴地。[Web 技术](../requirements/technical/web.md#坡地与操作条)暂不绘制旧坡地装饰，[素材技术](../requirements/technical/resource-packs.md#坡地表达)限高并隔离验证。无数据迁移，待验收与独立发布授权。

## BC-0638

2027-01-01 · [Vara 9.0.0 已发布](../verification/blockchain/releases.md#vara-900-正式发布)，[本机三端联验通过](../verification/integration/sdk.md#bc-0638)，待验收。旧应用按报名长度和固定两块推断等待与超时。Web 改读每轮的取样、结算和到期块，Council 由五项改为七项窗口，移除旧外部证明读取。节点沿用网络身份接口。新世界与原绑定隔离，保留历史数据和客户端重建路径。

2027-01-01 · [ABI 43 已部署发布、SDK 9.0.0 候选通过，待验收](../verification/blockchain/releases.md#bc-0638)。[探索](../requirements/functional/land/exploration.md#bc-0638)从封单前活动和外部签名改为封单后观察和自主结算，消除转发中断依赖。[协议](../architecture/protocols.md#bc-0638)变更时间配置、随机输入与历史证据。ABI 43 独立新世界，不兼容旧实例，不迁移或改写旧历史。

## FE-0049

2026-12-30 · [地图视觉](../requirements/functional/web.md#fe-0049)由实心菱形改为空心定位环，让小尺度下的九格可见，加入深蓝雾与探索边缘微光。[绘制约束](../requirements/technical/web.md#fe-0049)限制在已核验相邻格，避免误标读取窗口。仅 Web，合约、SDK、素材和数据无需迁移。[进度](../planning/boards/web/README.md#fe-0049)

## AST-0025

2026-12-31 · [四仓已引入 1.2.0](../verification/integration/sdk.md#引用层升级)。[FE-0048](../verification/web/README.md#fe-0048) 将漫游和同场景俯瞰从逐格造型切换为共享地表。旧协议、二维地图、官网河谷、治理和节点校验接口保持兼容。

2026-12-30 · [隔离候选已验证](../verification/assets/README.md#ast-0025)，待验收。[功能](../requirements/functional/community-assets.md#ast-0025)从单格山体和局部水纹改为按地形连续走坡、沿实际水口流动，解决逐格归零和逆流。[技术](../requirements/technical/resource-packs.md#ast-0025)新增只读地表网格、统一采样和流场材质。旧调用和链上数据不迁移，正式回读后由 [Web](../development/web/README.md#fe-0048) 选择新入口。

2026-12-31 · [自然环境精修](../requirements/functional/community-assets.md#连续地形自然环境精修)将基础草石与单一岩色细化为按坡度、岸距、冷暖和远近区分的分层环境。沿用既有地表和库存，无数据迁移。[1.2.0 已发布并回读](../verification/assets/README.md#自然环境精修与正式归档)，[漫游接入](../development/web/README.md#fe-0048)单独记录。

## FE-0047

2026-12-30 · Web 地图改为按已探索区域取景，移除固定图案和查询窗口遮罩，保留 X、Z 与短码。按需渐进读图，缩小越界回弹。无协议和地址变化。[方案](../development/web/map.md#fe-0047) · [本机验证](../verification/web/README.md#fe-0047)通过，待验收。

## FE-0046

2026-12-30 · 界面调整。PC 端创世发源地由固定四列改为[按中心数量排版](../requirements/functional/web.md#创世发源地自适应网格)，避免九中心换行与地图错位。保留手机布局和数据顺序，无接口或数据迁移。[方案](../development/web/README.md#fe-0046) · [进度](../planning/boards/web/README.md#fe-0046)

## BC-0637

2026-12-30 · 本机运维与工具。[退出旧世界](../development/blockchain/deployments.md#bc-0637)后由双转发改为只保留 ABI 42，避免误用旧签名或核验目标。转发和取证仅接受 --solo，历史审计需显式指定版本。旧实例状态和独立实验保留，无合约、SDK 或游戏规则变化。[验证及局限](../verification/blockchain/releases.md#bc-0637)。

## BC-0636

2026-12-30 · [正式 DEV 与 SDK](../development/blockchain/deployments.md#bc-0636) 从 ABI 38 固定 12 处改为 ABI 42 新实例配置九处。保留旧部署，不导入旧数据。[合约发布与本机适配](../verification/blockchain/releases.md#bc-0636)分步核验通过。地址簿修订 8 和 ABI 42 要求新版清单、原始坐标对及地形版本 7。[Vara 8.0.0 正式发布与应用换版](../verification/integration/sdk.md#bc-0636)通过。本机三端升级，旧版 7.0.0 仍对应修订 7。

## BC-0635

2026-12-29 · 技术调整。由 Land 同时保存地理交付副本、地权和资源，改为[分开写入职责](../development/blockchain/contract-domains.md#bc-0635)。保留[业务行为](../requirements/functional/land/exploration.md#世界与土地业务边界)，目标是消除重复事实与混合写入，实测后再分片。旧世界和正式绑定保持原样，跨程序候选尚未发布。[进度](../planning/boards/blockchain/README.md#bc-0635)。

2026-12-29 · [分片候选](../development/blockchain/contract-domains.md#分片候选的消息与预算)确认。新增只读定位和无值重送，待交付预算耗尽时保留原号并在扣款或移动前退回，避免故障导致中心持续积压。分区与决定者隔离，新世界独立部署。

2026-12-30 · 上述候选已在独立 DEV 完成[分片验证](../verification/blockchain/releases.md#abi-42-分片候选实链)。历史回收后需在同一最终块组合查询，旧头及旧数据不迁入。尚未发布。

## BC-0634

2026-12-29 · [功能](../requirements/functional/land/exploration.md#多中心创世)由固定 12 个平地起点改为部署指定 1 到 9 个自然九宫格。[技术](../development/blockchain/frontier.md#bc-0634)改为先锁配置、未来取样、三层共用地表生成，移除旧版分支。全新世界，无存量迁移。原出生条件不变，缺乏合格地块时必须另建实例。移除旧合并合约、配套构建入口和 World 临时地图分页。已部署独立 DEV，见[验证](../verification/blockchain/releases.md#bc-0634)。

## BC-0633

2026-12-29 · [功能](../requirements/functional/land/exploration.md#地块坐标)明确按坐标操作，游戏规则不变。[协议](../development/blockchain/frontier.md#bc-0633)从 ABI 39 单整数地块参数改为 ABI 40 有符号坐标，消除内部索引和展示编号混用。无数据迁移，旧客户端留在原世界。[独立 DEV 修正版](../verification/blockchain/releases.md#bc-0633) 待验收，尚未发布。

## BC-0632

2026-12-29 · [功能](../requirements/functional/land/exploration.md#统一世界分区探索)保留统一开放世界与全局限额。[技术](../development/blockchain/frontier.md#bc-0632)从单程序全量地理和首揭即分配完整权益行转向分区存储、延迟权益与分段历史。因单程序内存不足，独立新 ABI 和创世，不兼容或迁移旧合约。[ABI 39 DEV 已验证](../verification/blockchain/releases.md#bc-0632)，未替换正式绑定。中心地图查询迁至分区，报价需要异步取回路径。既有业务规则保留。完整容量目标仍在实施。

## EXP-0009 与 BC-0631

2026-12-30 · [论文实验](../experiments/simulation/activity.md#exp-0009)跟随 ABI 42 改用九中心创世、地表 7 和分片回读。原单原点模拟和 ABI 38 实测保留为历史。停用跨版本 W22，空间主比较改为同版 W25 与 W8。复现时使用新包按编号读取，不混接旧轨迹。[离线](../verification/experiments/README.md#exp-0009)与[链上](../verification/blockchain/releases.md#bc-0631)均通过。仅更新研究工具及材料，不迁移产品数据。

2026-12-29 · 为[平行世界研究](../experiments/simulation/activity.md#exp-0009)增加分组复算、统计制图和[ABI 38 测试清单](../development/blockchain/README.md#bc-0631)。保留 ABI 37 归档入口，隔离历史依赖。现行合约、SDK、正式绑定、产品规则和用户数据均不变，无迁移。见[实验验证](../verification/experiments/README.md#exp-0009)。

## BC-0630

2026-12-29 · [正式 DEV 换版](../development/blockchain/deployments.md#bc-0630) 与[版本分级](../requirements/technical/README.md#公共包语义化版本)。发布前比较公开类型及行为，按兼容性决定主、次和补丁版本。ABI 38 移除地块字段，旧世界需原客户端，保留单独绑定，不迁移业务状态。

[正式发布与本机联验](../verification/integration/sdk.md#bc-0630)通过，待用户验收。

## BC-0629

2026-12-29 · [需求](../requirements/functional/land/exploration.md#全地形首售)取消随机不可售及永久公地，所有地形可按格购买，待售地在优先期后开放采集。Vara 按经济预算由约 397.66 亿格降至 4 亿格。[技术](../development/blockchain/frontier.md#bc-0629)统一总池、移除可售字段，旧版回包不兼容，旧部署保持原规则。[隔离联验通过](../verification/integration/sdk.md#bc-0629)，待验收。

## BC-0628

2026-12-29 · DEV 部署与分发 · [已确认方案](../development/blockchain/deployments.md#bc-0628)。ABI 32 旧世界留在原地址，新入口使用独立的 ABI 37 单钱包世界。地表 6 和网格 2 需要同步更换公开包和客户端。无业务状态迁移，旧包仍对应原部署，禁止混用。

## BC-0626

2026-12-28 · [需求](../requirements/functional/land/exploration.md#新世界地形生成)消除矿量和森林同源重复影响。为消除旧键分支和重复种子字段，[技术](../development/blockchain/frontier.md#bc-0626)统一网格 2，删四个接口，同步验签器。历史回放使用原版本，新世界不能复用旧绑定。用户确认并特许提前本地验证。[本地验证通过，待验收](../verification/blockchain/releases.md#bc-0626)。原版本不迁移，不切换发布绑定。

## BC-0625

2026-12-28 · **需求**　[地址与分块读取](../requirements/functional/land/exploration.md#坐标与展示编号)取代按揭晓先后编号，允许定位未知格，失去链上序号双查。**技术**　[World ABI 36](../development/blockchain/frontier.md#bc-0625) 去掉索引写入，保留原坐标键，与 [Protocol](../development/packages/README.md#pkg-0008) 的八位展示码隔离。为扩区减少重复状态和全图读取。旧 SDK 与 ABI 35、36 都不能直接互用。本次特许提前做 [SDK 和应用隔离验证](../verification/integration/sdk.md#bc-0625)，原锁和绑定不动。正式交付仍按原序。已确认，进度见[合约](../planning/boards/blockchain/README.md#bc-0625)和[协议](../planning/boards/packages/README.md#pkg-0008)。

## BC-0624

ABI 35 已确认删除 Territory 第三项及 Origin 末项的常量零，不兼容旧 SDK 的元组解码。World 独立换版，现用 SDK、应用和历史绑定不切换。

2026-12-28 · [STDiff 等价执行](../development/blockchain/frontier.md#bc-0624)。正交性保留在算法与验证层。合约改为直接提供逐格向量，去除投影后立即还原的开销。展示号复用地块表反查，删除旧地表测试生成器和过时的选种状态。沿用[编号与业务隔离](../requirements/technical/architecture.md#时空变量的单一来源)，旧记录可按原版回放。仅本地合约和测试。

## BC-0623

2026-12-28 · 需求 [World 保存自增展示号与坐标的双向映射](../requirements/functional/land/exploration.md#坐标与展示编号)，免去按历史推导。技术 [STDiff 正交因子和精确还原](../development/blockchain/frontier.md#正交因子与还原)已确认。为保持全部现有游戏结果，撤回前稿更换计算编码、业务次序和气象生态参数的提议。保留时间与空间的交互，单列验证其与主效应的正交性。ABI 34 仅给 World 增补只读服务，旧绑定、回放和三端不变。[本地实现与验证](../verification/blockchain/releases.md#bc-0623)通过，未部署。

## STDiff 与展示编号

2026-12-28 · 已确认方向，未实施。功能上，[展示 ID](../requirements/functional/land/exploration.md#坐标与展示编号)按成功揭晓顺序自增，未知格先按坐标定位。技术上，[时间随机先产生种子，空间连续再消费种子](../development/blockchain/frontier.md#两条链路的因变量)。局地天气另行观测。下一版用世界内坐标对替代旧格号作为所有地块计算的位置键，避免展示号影响抽样、排序和资产。与前稿相比，旧版格号不再承担下一版的取样选择。新编码可能改变地形和抽签结果，须单独版本化。ABI 32、33 沿用原绑定和原回放。详见[编号对照](../notes/vara-terrain.md#同块次序与自增编号)。

## 时空计算简化

2026-12-28 · 技术约束。此前地表 5 允许起伏既提高矿带又直接增加矿量，气象版本 1 允许区域场既调整雨季相位又直接修正云量。下一版要求[同一效应只贡献一次](../requirements/technical/architecture.md#时空变量的单一来源)，明确揭晓、扩展、观测的输出，减少重复计算。保留固定格号与既有交易顺序规则。[候选方案](../development/blockchain/frontier.md#时空计算简化方案)待评审，未改变 ABI 32、33 或天气算法版本，无部署、迁移或客户端升级。原结果和[对照依据](../notes/vara-terrain.md#固定样本复核)继续保留。

## BC-0622

2026-12-28 · 已确认，仅本机独立测试世界。为使非探索居民可通过交易参与，[行为](../requirements/functional/land/exploration.md#abi-33-交易参与)从仅行程扩至四类成功业务。[技术](../development/blockchain/frontier.md#bc-0622)从共用抽签种子改为地形另派生，追加来源日志与 World 确认查询，保留原取样和验签。旧世界按 ABI 32 回放，无迁移、无应用升级。[部署证据](../verification/blockchain/releases.md#bc-0622) · [实测结果](../experiments/simulation/activity.md#实测结果)

## Agent Token 预授权结算

2026-12-28 · 已确认，尚未实施。替代[原验收双签](#agent-token-更名与四级合约分级)，保留[独立制造授权](#provider-节点与资产交付)。

- **功能。** 为避免交付后玩家离线或拒签阻塞收款，改为[预先锁定 AT、Provider 单签扣费、玩家事后核账](../requirements/functional/economy/economy.md#agent-token-与模型服务)。游戏中所有 Provider 须独立质押。
- **技术。** [合约](../architecture/world-contracts.md#ai-agent-边路生产与四道安全防线)按授权核验 Provider 账单并支付差额，保留请求签名、回执与上下文算法。未来合约与 SDK 按新版签名域接入，[节点](../development/world-node/README.md#provider-节点与-agent-服务)提交，Web 核账，Council 管理服务准入。旧双签账单不能复用。无已部署 AT 账本需迁移，按[阶段 C](../requirements/functional/economy/phase-c-economy.md#模型服务对账)验收。

## 地理原貌与环境基准

2026-12-28 · 已确认，补充原有地表与覆盖分离规则。

- **需求。** 原有规则区分原貌与覆盖，现进一步区分[固有地理、环境基准和动态状态](../requirements/functional/world/climate.md#原始地理与动态环境)，避免将寒冷度当作当期气温或用采后余量重算原貌。
- **技术。** 明确[扩散输入与按块观测的边界](../requirements/technical/architecture.md#地理生成与环境演进)，补充[ABI 32 字段对照与组合回归](../development/blockchain/climate.md#地表与气象字段)。本项不改变 ABI、SDK 或客户端读法，不迁移历史数据。新组合回归待执行。

## BC-0621 未来信标与渐进地形

2026-12-28 · 两条产品准则不变。用户授权将实验推进至本机 DEV。[技术变更](../development/blockchain/frontier.md#bc-0621)解决旧随机源早知与陡坡过密，部署独立新世界，旧版数据留在原程序。[ABI 32 与 Vara 5.0.0 已发布](../verification/blockchain/releases.md#bc-0621)，[game-core 0.6.0](../verification/packages/README.md#pkg-0007)保留旧回放。[三端联验](../verification/integration/sdk.md#bc-0621)限本机 DEV，探索需要传递公开证明。

## CO-0026 项目厅钱包恢复

2026-12-28 · [功能已确认](../requirements/functional/governance/project-console.md#co-0026)。同标签页刷新和返回项目厅可恢复上次选择，减少重复连接。首次使用或断开后仍手动连接。

[技术已确认](../requirements/technical/project-console.md#co-0026)。由仅内存选址改为会话提示与 SDK 重新核验，保留交易签名边界。旧版无提示时需先手动选址一次，无链上迁移。[本机验证](../verification/council/README.md#co-0026)通过。

## EXP-0005 渐进地形实验

2026-12-28 · 实验技术。为区别水口接通与水位接续、执行时刻与来源可知时刻，新增[可选河槽和取样时序](../experiments/simulation/terrain.md#第三轮水位与取样时序)，保留原输入与命令。[第三轮结果](../verification/experiments/README.md#第三轮水位与取样时序)待验收。仅限离线实验，未改链上规则、合约、SDK 或数据。

2026-12-28 · 实验技术。为检验首次揭晓和历史接续，保留旧大陆推演，新增[独立离线对照](../experiments/simulation/terrain.md)。从首版同步平滑改为对无同批相邻顶点的扰动单独限幅，减小分批敏感性。[复测](../verification/experiments/README.md#exp-0005)待验收。正式规则、合约、SDK 与历史数据均未变更，无需迁移。

## BC-0620 规则版本对照

2026-12-27 · [技术已确认](../requirements/technical/project-console.md#bc-0620)。从前端手工核对原始记录改为 SDK 统一对照和报告缺失，避免 ABI 元组泄漏到界面。4.4.0 兼容原部署，[正式回读通过](../verification/integration/sdk.md#bc-0620)，仅 Council 锁版。

## CO-0025 世界规则变更与生效进度

2026-12-27 · [功能已确认](../requirements/functional/governance/project-console.md#co-0025)。合并重复的限额表，进度与前后对照放在参数表顶部，三账本核验和版本查询按需展开。保留公开浏览和签名边界。[本机已接入](../verification/council/README.md#co-0025)，待验收。

## BC-0619 与 CO-0024 项目厅免签选址

2026-12-27 · 已确认。[功能](../requirements/functional/governance/project-console.md#co-0024)取消办理前的登录签名，按地址显示入口，避免重复签名。[技术](../requirements/technical/project-console.md#bc-0619)用 SDK 选址替代项目厅十分钟登录，继续复核每笔交易。保留旧 login，合约及其他应用不变，4.3.0 回读后迁移 Council。

## BC-0618 与 CO-0023 世界规则排程准备

2026-12-27 · 已确认。[功能](../requirements/functional/governance/project-console.md#co-0023)将 G1 费用与时间手填两项排程信息改为自动准备，保留自定义高度。[技术](../requirements/technical/project-console.md#bc-0618)由 SDK 提供规则公告期、随机标识和高度范围，减少手填重复及过期风险。ABI 31 与部署不变。[4.2.0 已发布并回读](../verification/blockchain/releases.md#bc-0618)，[Council 本地接入](../verification/council/README.md#co-0023)通过，其他应用无迁移要求。

## CO-0022 项目议事厅居中载入动画

2026-12-27 · 已确认。[功能](../requirements/functional/governance/project-console.md#co-0022)将直连项目厅等待时左上角的纯文字改为居中徽章和状态提示，避免两段加载时错位。[技术](../requirements/technical/project-console.md#co-0022)复用入口样式和原有数据状态，无需升级或迁移。

## CO-0021 合约说明和程序卡片

2026-12-27 · 已确认。[功能](../requirements/functional/governance/project-console.md#co-0021)将同形程序标签改为有职责说明、版本和可复制地址的卡片。[技术](../requirements/technical/project-console.md#co-0021)区分实例地址和代码标识，版本沿用经核验的 ABI，保留原程序链接、SDK 及合约。

## CO-0020 钱包与岗位地址

2026-12-27 · 已确认。[交互](../requirements/functional/governance/project-console.md#co-0020)将钱包别名与岗位 Hex 统一展示、复制为 Vara SS58。[技术](../requirements/technical/project-console.md#co-0020)以 4.1.0 地址接口取代临时 Hex 过滤。保留原扩展账户、交易验证、区块与程序标识及旧链接，无合约迁移。

## BC-0617 统一 Vara 地址

2026-12-27 · 已确认。[功能](../requirements/functional/client.md#vara-钱包地址)统一钱包地址的显示、复制和免签职责识别，解决扩展前缀不同造成的误判。[技术](../requirements/technical/client.md#vara-账户标识)从分散转换改为三入口共享。[4.1.0 已发布](../verification/blockchain/releases.md#bc-0617)，[三个应用已在本机迁移](../verification/integration/sdk.md#bc-0617)，合约与签名流程不变。

## CO-0019 钱包弹窗与免签职责

2026-12-27 · 已确认。[交互](../requirements/functional/governance/project-console.md#co-0019)将正文钱包移入顶栏弹窗，按地址先看职责，减少只读访问的签名打扰。[技术](../requirements/technical/project-console.md#co-0019)区分候选岗位与登录会话，保持逐笔签名、只读限制、旧链接与回执，无链端和存储迁移。

## CO-0018 世界概览与链菜单

2026-12-27 · 已确认。[交互](../requirements/functional/governance/project-console.md#co-0018)把常驻链信息移到独立菜单，概览从长列表改为起点分布、结算和用量大屏，缩短首屏阅读路径。[技术](../requirements/technical/project-console.md#co-0018)增加局部图表依赖，复用现有可信快照。旧链接、双厅入口、普通离线包和数据格式保持兼容。

## CO-0017 世界规则和项目厅布局

2026-12-27 · 已确认。[交互](../requirements/functional/governance/project-console.md#co-0017)由通用任务长表改为参数旁编辑，解决入口消失、等待不明确及控件错位。[技术](../requirements/technical/project-console.md#co-0017)采用独立表单面板与字段校验，保留既有路由、权限与回执存储，无链端迁移。

## CO-0016 议事厅目录与治理操作

2026-12-27 · 已确认。[功能](../requirements/functional/governance/project-console.md#co-0016)从全局操作列表改为按记录和岗位办理，让访客先看到阶段、待办和核验依据。[技术](../requirements/technical/project-console.md#co-0016)从平铺目录拆为路由、业务、会话与公共展示，保留链接、SDK、静态与本地构建隔离，无数据迁移。[进度](../planning/boards/council/README.md#co-0016)

## FE-0037 地图选格上限

2026-12-27 · 已确认。[交互](../requirements/functional/web.md#fe-0037)由探索超额自动展开全局统计、购地超额缺少提示改为底部卡片说明限制和换格方式，减少地图遮挡。[技术](../development/web/map.md#fe-0037)复用现有限额与选择状态，保留手动统计和待查入口，无接口变化或迁移。[进度](../planning/boards/web/README.md#fe-0037)

## FE-0036 漫游购地卡

2026-12-27 · 已确认。[交互](../requirements/functional/web.md#fe-0036)从居中长句和直接叠在地面上的回执改为地图式费用分栏和独立深色结果卡，便于核对附款和实际成交。[技术](../development/web/map.md#fe-0036)复用地图组件与原提交路径，保留旧报价兼容，无数据迁移。[进度](../planning/boards/web/README.md#fe-0036)

## BC-0616 购地与通勤

2026-12-27 · [合约与本机验证通过](../verification/blockchain/README.md#bc-0616)，已[发布](../verification/blockchain/releases.md#bc-0616)并[切换应用](../verification/integration/capacity.md#bc-0616)。[功能](../requirements/functional/land/frontier.md#可治理的批量限额)从购地初始及上限 8 格、固定 256 步改为 12/1024 格与 256/4096 步。按[实验](../experiments/infrastructure/purchase.md)和用户选值保留大单余量。[技术](../development/blockchain/capacity.md#bc-0616)升级到 ABI 31，拓宽位图、订单和治理限额。原 ABI 30 不兼容，旧部署与锁版保留，新世界按发布顺序启用。

## BC-0614 本机单钱包创世

2026-12-27 · 已确认。[功能](../requirements/functional/client.md#本机联合入口)从旧临时游戏与另一治理实例并存改为共同启用。[技术](../development/blockchain/deployments.md#bc-0614)以同一签名人创建新 ABI 30 世界和延迟收款代理，替代默认测试创始人及预置多签，保留原链和旧资产，不迁移。已发布 SDK 3.0.1 并重建三个本机应用，见[联验结果](../verification/integration/sdk.md#单钱包联合启用)。

## BC-0613 批量限额

2026-12-27 · 已确认实施。[需求](../requirements/functional/land/frontier.md#可治理的批量限额)由固定 10 / 32 / 8 / 4 改为可治理的单人、整轮、人数及购地额度，DEV 验收档位 20 / 64 / 8 / 8。[技术](../development/blockchain/capacity.md)引入分批交付、按受理时点锁版和扩大寻路状态空间。ABI 30 已在同链新部署，Vara 3.0.0、game-core 0.4.0 及三端已交付，原 ABI 29 不迁移资产。[验收](../verification/integration/capacity.md)。
[总导航](../README.md) · [需求决策](../requirements/decisions/README.md) · [当前进度](../planning/README.md) · [验收证据](../verification/README.md)

[按需求查找](requirements/README.md) · [按架构查找](architecture/README.md) · [按模块查找](modules/README.md)

按时间倒序追加有实质影响的变更。每条标明日期或里程碑、类别、旧规则与新规则、原因、影响范围、迁移或兼容要求、状态和证据。一次变更同时影响需求与技术时，在同一条中分开写。纯排版和错字交给 Git 历史。后续修订另写条目并链接前一条。

## 素材 SDK 正式升级

2026-12-27 · 发布与依赖。[分段关节与地貌](../requirements/technical/resource-packs.md#居民关节与地表分层)完成候选联验，发布 1.1.0。Web、Council、官网与 world-node 从 1.0.1 切至同一 npm 归档。Web 将肘膝接缝列为必测，保留旧模型回退。公共地图的功能范围不变，无链上或存储迁移。[四仓验证与回退](../verification/integration/sdk.md#素材正式版与四仓升级)。

## 衣装衔接与漫游提速

2026-12-27 · 已确认。上轮走路过慢，独立袖裤段屈伸生硬。[移速](../requirements/functional/web.md#平稳漫游)从 1.36、3.4 提高到 2、4.2 米每秒，水中同速，水平跳距增加。[服装](../requirements/functional/community-assets.md#轻快步态与连贯衣装)改为连续布面。[技术](../requirements/technical/resource-packs.md#居民关节与地表分层)支持可选关节接缝更新，兼容旧调用，无链上迁移。[本地联验](../verification/integration/sdk.md#轻快步态与连贯衣装联验)通过，待用户验收。

## 居民造型与走跑节奏

2026-12-26 · 已确认实施。此前[关节版](#居民动作与地貌分层)发片稀疏、步频高，髋部受伸腿限制下沉。[外观](../requirements/functional/community-assets.md#可爱居民与平稳步态)改用饱满发型和柔和表情，[移速](../requirements/functional/web.md#平稳漫游)从 3.65 与 6.6 降至 1.36 与 3.4 米每秒，水平跳距缩短。[技术](../requirements/technical/resource-packs.md#居民关节与地表分层)改为连续走跑混合并测量头部起伏。兼容旧接口，无链上迁移，[本地联调](../verification/integration/sdk.md#可爱居民与平稳步态联验)通过，待用户验收。

## 居民动作与地貌分层

2026-12-26 · 已确认本地实施。原四肢同段摆动导致侧视倒步，水面沿用地面站姿。[需求](../requirements/functional/community-assets.md#居民动作与分层地貌)改为按位移走跑、跳跃、涉水游泳，细化全身与各类地表。[技术](../requirements/technical/resource-packs.md#居民关节与地表分层)新增可选关节与动态水面参数。保留旧 SDK 调用和正式依赖锁，无链上迁移。[本地复验](../verification/integration/sdk.md#漫游姿态与地貌联验)通过，待验收。

## BC-0612 单节点 SDK 2.0.0

2026-12-26 · [接口变更](../development/blockchain/deployments.md#评审项)已确认。链仓接管游戏清单与摘要，新增 `/networks` 和显式直连构建条件。移除应用传入的 `open(pin)`、世界全局变量与演练分流，版本升至 2.0.0。保留 ABI 29 和节点网络级接口。按[链仓验证](../verification/blockchain/releases.md#bc-0612)与[联合验收](../verification/integration/sdk.md#网络与世界地址簿验收)分步交付。授权范围为链仓推送与发布、三端和主仓本地迁移，不发布应用或改动合约。

## 本地统一为一套 DEV

2026-12-26 · 已确认。此前本机同时运行游戏和治理演练节点，两个前端可能读到不同的余额、居民和治理状态。现要求[三端共用一条 DEV 链](../requirements/technical/README.md#本地只运行一套-dev)，合约版本在同链以部署和绑定区分。重置需用户另行明确提出。

已停用 19946，保留原数据库，9944 继续出块。[Council 使用现有只读配置](../development/council/README.md#治理入口迁移)。[运行复核](../verification/integration/sdk.md#本地单节点复核)不含合约重发、数据迁移或治理写入。下方地址簿评审稿已改为只按网络解析，SDK 与旧构建默认值尚未修改。

## Vara 部署地址簿评审

2026-12-26 · 需求与架构，已确认。此前 Web 与 Council 分别固定部署清单和摘要，同一游戏世界可能出现两个版本。现由链仓随 Vara SDK 交付受审记录，应用只[选择网络环境](../requirements/functional/client.md#选择网络与世界)，保留既有来源和签名限制。节点网络查询无需绑定世界。

[技术约束](../requirements/technical/README.md#部署地址簿与信任边界)要求将受信起点与链上可刷新状态分开。固定绑定变化须更新 SDK 并重建受影响的客户端。兼容版本和旧接口退场方式见[迁移计划](../development/blockchain/deployments.md#迁移与发布)。2.0.0 已经 GitHub Actions 发布。2026-12-27 [本地联验](../verification/integration/sdk.md#网络与世界地址簿验收)通过。三端锁定正式包，移除调用方清单及旧配置入口。未推送应用，未部署合约。

## WN-0013 节点 npm 迁移

2026-12-26 · 用户确认取消此前暂缓节点升级的限制。原节点依赖两份本地 0.2.0 归档，现改为[与 Web 对齐](../development/world-node/README.md#wn-0013)，仅使用 SDK 公开入口。删除本地归档及节点 CI 跨仓制包，主仓只为历史检出重建。[复验](../verification/world-node/README.md#wn-0013)不含部署或数据迁移。

## OPS-0020 素材 SDK 自动发布

2026-12-26 · 经单独授权，Assets 从 1.0.0 人工首发过渡到[受保护标签触发 OIDC](../development/devops/README.md#ops-0020)。1.0.1 仅更新清单与发布说明，三端独立锁定 npm 新版。[正式回读及三端验收](../verification/integration/sdk.md#素材-sdk-自动发布)。

## AST-0019 素材 SDK 首发

2026-12-26 · AST-0020 最新系统素材随 @myaiworld/assets 1.0.0 公开发布。基础库对齐 Web。三端从本地同版本候选改为精确 npm 依赖，移除编排与 CI 的临时制包。[验收结果](../verification/integration/sdk.md#素材-sdk-正式发布)。不变更节点、合约或历史归档。

## OPS-0020 npm 自动发布

2026-12-26 · 发布后经授权[升级两端依赖及锁文件](../verification/integration/sdk.md#共享-sdk-分阶段验收)。Web 和 Council 的 Vara 由 1.0.0 升至 1.0.1，Web 的 Protocol 由 0.2.0 升至 0.2.1、Game Core 由 0.3.0 升至 0.3.1。公开接口兼容，本机回归通过，未部署。

2026-12-26 · 工程。为避免日常重复交互验证，四包从手动发布改为[授权标签触发 OIDC](../development/devops/README.md#ops-0020)。普通推送保持只读。保留包名与消费端依赖。本轮三个包已升级补丁版本并通过[正式发布和回读](../verification/devops/builds.md#ops-0020)，资产包另行安排。

## AST-0020 系统素材精修

2026-12-26 · [美术、漫游与兼容调整](delivery.md#系统素材精修) · [本地联验](../verification/integration/sdk.md#系统素材精修)，未发布。

## 历史记录

<a name="m004-基础世界合约重构"></a><a name="bc-0504-合约职责"></a><a name="交通工具与地貌路费"></a><a name="签证与跨境通行"></a>

**[世界规则与合约变更](world.md)**　M004、交通与跨境。

<a name="co-0001-项目厅导航"></a><a name="ops-0007-临时公开预览"></a><a name="ops-0005-组织主仓更名"></a><a name="ops-0004-官网公开发布与玩法黑板"></a><a name="ops-0003-官网独立初始化"></a><a name="m002-官方素材校验与收尾"></a><a name="m002-第十轮水域与冰雪覆盖"></a><a name="council-渐进加载与缩放"></a><a name="m002-第九轮山体与坡面积雪"></a><a name="council-游戏按钮外观"></a><a name="council-开场与游戏入口"></a><a name="m002-第八轮地表与矿石"></a><a name="council-双厅入口牌与地貌"></a><a name="council-沉浸式首页"></a><a name="council-三维首页"></a><a name="m002-第七轮树木季节"></a><a name="m002-第六轮更新可靠性"></a><a name="council-五语切换"></a><a name="council-双厅静态预览"></a><a name="m002-dapp-资源独立更新"></a><a name="ast-0001-资源包安全与升级"></a><a name="ast-0001-声明式资源包"></a><a name="ops-0008-官网场景"></a><a name="ops-0010-星空与星球开场"></a><a name="ops-0011-河谷的一天"></a><a name="co-0001-至-co-0005-六轮-dev"></a><a name="ops-0012-官网过场"></a><a name="早期静态游戏"></a><a name="在线文档站"></a><a name="官网页头图标"></a><a name="ops-0015-紧凑黑板与手机双入口"></a><a name="ops-0016-官网分享与五语搜索"></a><a name="fe-0017-游戏首页"></a><a name="fe-0018-游戏共享控件"></a><a name="fe-0019"></a>

**[网站、客户端与素材变更](delivery.md)**　M002、官网、议事厅和游戏交互。

<a name="ops-0002-编排与实验独立仓"></a><a name="co-0009-世界议事厅独立仓"></a><a name="pkg-0002-共享包首次上架-npm"></a><a name="pkg-0001-公开共享包与本地文档"></a><a name="fe-0002-与-wn-0001-本地目录调整"></a><a name="ops-0001-文档与区块链首批拆仓"></a><a name="doc-0002-链实现与说明文档归属"></a>

**[拆仓与分发变更](repositories.md)**　模块归属、共享包与最初的仓库交接。

<a name="m001-四轮开发交接"></a><a name="世界议事厅双入口"></a><a name="第四轮后公开管理平台筹备"></a><a name="m001-第四轮交付"></a><a name="第四轮-4a--原生财务否决"></a><a name="第四轮-4a--项目授权与玩家签收"></a><a name="第四轮-4b--竞探与地形复测"></a><a name="第四轮-4a--财务签收与原生权限"></a><a name="第四轮准备--独立实验工作区"></a><a name="第四轮准备--按模块拆分规划与验收"></a><a name="第四轮准备--文档确认与目录授权"></a><a name="第四轮准备--文档流程"></a><a name="第四轮准备--单钱包创世"></a><a name="第三轮--受限治理与工坊继任"></a><a name="2026-12-21-m003-本地拆仓技术变更"></a><a name="2026-12-21-m003-公开交接"></a><a name="2026-12-22-m003-公开组合生效"></a><a name="2026-12-22-个人仓归档与本地目录切换"></a>

**[基础世界与协作流程变更](foundations.md)**　M001、岗位授权、实验隔离与文档确认。

## AST-0019 本地候选联调

2026-12-26 · 本轮明确授权本地候选联调。Web、Council、官网可先用同一份经校验的 1.0.0 本地包及完整性锁，完成代码与测试。仅本次素材 SDK 适用。npm 发布并核实远端版本、摘要和可安装性后才切换来源。合约流程不变。 旧 Web 归档与 Council 手工副本改为[同一 SDK](../development/assets/README.md#ast-0019)。新增 [CO-0011](../development/council/README.md#co-0011)。此前[发布计划](#ast-0019-正式发布与迁移)的 npm 来源切换延期。

## AST-0019 正式发布与迁移

2026-12-26 · 工程。追加授权发布已验证的素材 SDK，去除当前 Web 对本地归档和素材仓的依赖。注册表通过后执行 [FE-0028](../development/web/README.md#fe-0028) 和 [OPS-0018](../development/devops/README.md#ops-0018)。保留历史联合版本。此前[候选](#ast-0019-素材-sdk)范围不变。

## AST-0019 素材 SDK

2026-12-26 · 技术与架构。为独立迭代，素材从私有归档向[业务仓独立发包](../requirements/technical/resource-packs.md#业务-sdk-分发)迁移。兼容清单允许单独换内容。保留原应用依赖，限[候选验证](../verification/assets/README.md#ast-0019)。

## Provider 节点与资产交付

2026-12-26 · [已确认范围](../requirements/decisions/README.md#provider-节点与制造权限)，未实施。沿用[四级合约分工](#agent-token-更名与四级合约分级)，补充多服务场景。

- **功能**。此前以设计和制造为主，现明确通用聊天只结算服务，设计可在不制造时独立结算。分别验收[服务账单](../requirements/functional/economy/phase-c-economy.md#模型服务对账)与[制造授权](../requirements/functional/land/phase-b-building.md#阶段验收)，避免把付款当作同意建造。
- **架构与技术**。原先按单个中心化节点描述，现按[多节点与独立角色](../architecture/world-contracts.md#ai-agent-边路生产与四道安全防线)划分服务。为防止越权和少报用料，由获准角色提交，业务 Factory [复核订单和材料](../requirements/technical/architecture.md#服务授权与制造授权)。签发不能证明私有图纸与清单完全一致。
- **兼容与迁移**。本次只更新文档。无合约、SDK、客户端版本或存量数据变动。后续涉及 Web 确认、节点签发和链上校验，接口与发布版本未定。

## BC-0611 共享 SDK 候选

2026-12-26 · [三端消费](#sdk-三端消费与首次迁移)和[分阶段发布](#合约与双前端分阶段发布)已确认，本次在隔离 DEV 实施。合约 v29 已部署及发布，旧环境保留。SDK 从私有工作区生成独立发行包，按三个子路径公开业务接口，旧的世界绑定单独保留，节点旧包可复建。[链仓验证](../verification/blockchain/releases.md#bc-0611) · [联合结果](../verification/integration/sdk.md#共享-sdk-分阶段验收)。npm 1.0.0 已发布，Web、Council 已分别接入。Web 使用独立素材包，节点仍保留 game.json 两份旧包。运行时更换签名清单仍待独立评审。

## BC-0610 规则查询与 ABI 29

2026-12-26 · 已确认实施。原 ABI 28 缺少完整价格与分成的只读查询，新增[生效规则、历史版本与实际发言窗口](../development/blockchain/README.md#合约先行与共享-sdk)。Settlement 与 Conversation 的接口标识变化，治理同步调整路由，保持写入语义与状态布局。新建隔离 DEV，旧世界保留原入口，旧客户端不得向新部署签名。合约构建改为独立核对十一程序，SDK 绑定留到合约发布后更新。[验证进度](../verification/blockchain/releases.md#bc-0610)

## SDK 三端消费与首次迁移

2026-12-26 · 补充[前次分阶段发布](#合约与双前端分阶段发布)。需求增加未来 world-node 通过同一 SDK 接入，本次保持后端不变。技术方案由双浏览器入口扩展至[两个浏览器入口和一个 Node 入口](../requirements/technical/README.md#三端共用链-sdk)，保留旧包重建路径，拆开合约基线与 SDK 验证，避免同仓构建相互阻塞。[联合验收](../verification/integration/sdk.md#共享-sdk-分阶段验收)待确认，未实施。

## 合约与双前端分阶段发布

2026-12-26 · 技术流程，未实施。为使 Web、Council 可独立升级，原 FE-0027 本地打包设想改为[合约先部署并发布到 GitHub、SDK 再发布到 npm、前端最后升级](../requirements/technical/README.md#合约与客户端发布顺序)。现有本地构建暂保留，迁移前核对[版本证据与兼容性](../architecture/protocols.md#合约发布与客户端升级)。不改变业务权限或现有部署，不授权上线。

## 物理世界唯一基准

2026-12-26 · 需求与技术已确认，完整验收待做。此前按环境模块分述区块时钟和渲染边界；现将[多人同块同地一致](../requirements/functional/world/climate.md#多人世界一致性)明确为跨客户端要求，允许预测天气。[技术约束](../requirements/technical/architecture.md#物理世界的链上唯一基准)要求同块输入和链上裁决，区分投影结果与真实事实，防止客户端差异影响公平。本次仅明确规则，不变更 ABI 或迁移状态。

## FE-0026 玩家端适配 World v4

2026-12-26 · 技术 · [基础世界规则调整](requirements/README.md)后，原直连包和固定比例展示无法用于新清单。Web 改用已验证的 11 槽 SDK、按块读取的通勤基价、交接原单和三账本锁存额；未公开的价格不允许签名。应用编号仍为 28，不能沿用 v3 钱包包或仅替换地址。无需迁移玩家本地数据，不新增治理入口。[方案](../development/web/integration.md#fe-0026-vara-world-v4-对齐) · [已切换本机 DEV，待用户验收](../verification/web/client.md#fe-0026)。

## Council 合约管理台

2026-12-26 · 已实施，隔离 DEV 部分实测，待用户验收。[需求](../requirements/functional/governance/project-console.md#合约管理台)从六轮查看扩展至按程序检索和治理、金库履职。[技术](../requirements/technical/project-console.md#合约管理台)因最新新增金库、游戏部署与治理部署分离，取消固定十程序假设，需重建 SDK 与本机站，不迁移链上状态。普通站不开放签名。[实施](../development/council/project-council.md#合约管理台)。

## 基础世界规则三项调整（扩区、时钟参数化、全费率分成可调与金库焚毁）

2026-12-23 · 需求与技术方案已对齐，待用户确认后修改合约。

- **需求变更**：
  1. [首期与外围](../requirements/functional/land/frontier.md#3-首期与外围)取消“首期 256 × 256 共 65,536 格全部揭晓后才允许扩区”的门控限制，探索到达任意已揭晓边界即可在有效坐标域与总容量上限内直接向外共边延伸。
  2. [官方金库焚毁与经济规则](../requirements/functional/economy/economy.md#官方金库焚毁软硬结合)将探索、通勤、首售、出生、交接全部费用及各自即时销毁/官方金库分成比例（0%–100%）统一归为 L2 Council 可调参数；官方金库同时接收分账收入与外部/Council 主动注资，支持软硬结合焚毁，并明确 G1 创始人兼任治理与财务时按同一流程 1 票通过后财务立签即刻焚毁。
- **技术约束**：[规则分级与时钟参数化](../requirements/technical/world-registry.md#一先确定创世以后还允许改什么)将原源码硬编码的 DEV 治理与安全底线时钟迁入创世 `Spec` 配置注入，业务时限与上下界归 L2 规则表管理，不再写死在合约源码中。
- **影响与状态**：涉及 `World`、`Land`、`Resident`、`Governance`、`VotingBond`、`Message`、新增或接入官方金库焚毁路径及 `game-core` 选格检查。仅更新文档，尚未修改合约代码。

## 地图交易进度与回执

2026-12-23 · [FE-0025 回执细化](../requirements/functional/web.md#fe-0025) 将通勤成功短提示换为到场与实收路费。两类回执均无实扣 Gas 字段，省略该格，报价与链协议不变。

2026-12-23 · 已授权。[交互](../requirements/functional/web.md#fe-0025)将通勤长文、购地回执串和省略号替换为费用卡、逐格结果与分阶段等待，减少误读。[实现](../development/web/map.md#fe-0025)复用 SDK 事件与原有金额，无协议或数据迁移。

## 地图购地报价卡

2026-12-23 · [功能](../requirements/functional/web.md#fe-0024)将大段说明改为坐标标签、费用分块和按需查看的问号提示，便于签名前核对。[技术](../requirements/technical/web.md#fe-0024)保留精确金额和原签名流程，帮助层独立关闭。仅 Web，无数据迁移。[已实现并复测](../verification/web/map.md#fe-0024)，待验收。

## 私人挂牌与本人角色

2026-12-23 · [功能](../requirements/functional/web.md#fe-0023)撤掉易被误解为私人挂牌的首售价签，近景本人由图标改为出生角色行走和休息。[技术](../requirements/technical/web.md#fe-0023)复用公开位置、已确认路径及角色模型。已实现，待验收，需更新素材包与 Web，无数据迁移或挂牌协议变更。[Web 验证](../verification/web/map.md#fe-0023) · [素材验证](../verification/assets/README.md#ast-0018)

## 星尘等待揭晓

2026-12-23 · [功能](../requirements/functional/web.md#fe-0022)由仅底部文字改为逐格等待、定位与揭晓反馈，便于识别已登记范围。[技术](../requirements/technical/web.md#fe-0022)由选格图层扩展为按快照驱动星尘与翻转沙漏。已实现，待验收，同步更新素材和客户端，无协议或数据迁移。[Web 验证](../verification/web/map.md#fe-0022) · [素材验证](../verification/assets/README.md#ast-0017)

## 地图可读性

2026-12-23 · 补齐原交互稿漏显的四项图例，放在地形预览下方。复用旗盾与地块色样，价签沿用[私人挂牌规则](#私人挂牌与本人角色)。需同步更新素材包和 Web，交易与快照无变化。[联验](../verification/web/map.md#fe-0021-地图图例)通过，待用户验收。

2026-12-23 · [功能](../requirements/functional/web.md#fe-0021)已确认。角点和固定中心旗改为归属分色与定位标，增加途经点顺序和删除反馈，解决近景发灰。[技术](../requirements/technical/web.md#fe-0021)分离天气、地形与动画叠层，保留远景气氛。需同步构建素材和客户端，无链数据迁移。 [Web](../verification/web/map.md#fe-0021)与[素材](../verification/assets/README.md#ast-0016)已实现，待验收。

## 居民档案出生证常显

2026-12-23 · FE-0019 已确认。[钱包分区](#钱包分区)后档案有独立入口，[出生证](../requirements/functional/web.md#居民档案出生证常显)从可折叠改为常显。编号下补当前所属钱包，出生地撤去整行底色。[复用已匹配会话](../development/web/interface.md#钱包分区)，不改出生凭证、资产归属或链上接口，无需迁移。

## 无边框焦点反馈

2026-12-23 · FE-0018 已确认。点击后外圈干扰游戏画面，[焦点](../requirements/functional/web.md#游戏共享控件)由描边和光晕改为卡片内部明暗，保留键盘与系统高对比提示。仅调整 [Web 样式](../development/web/interface.md#fe-0018)，无需数据迁移。

## 钱包分区

2026-12-23 · FE-0019 已确认。[钱包](../requirements/functional/web.md#钱包分区)从档案内直接展开转移改为首页展示余额与库存，低频操作移至设置，交接分步核对，减少误触。沿用[原交接接口](../development/web/interface.md#钱包分区)，不改链、签名或存量数据。

## M005 五轮实施

2026-12-23 · 已在本机 DEV v28 完成[五轮验证](../verification/blockchain/M005.md)，覆盖[八项 P0](../planning/milestones/M005-exploration-and-purchase.md)。按授权采用[行程独立、购地逐格结算](../requirements/functional/land/exploration.md#到场购地与部分成交)。技术上从创世整图采样、一次随机与远程整批交割切换到[分轮生成和验证到场](../development/blockchain/M005.md)，新建 DEV 世界，无双写或旧产权迁移。旧程序保留，不再作为游戏默认入口。性能只记录。浏览器按链包确认的同一账户恢复连接，通用和 Vara 显示前缀不同也可核对余额。

## 购地须到场

2026-12-23 · 需求已确认，尚未实施。当前 DEV 购买未核对行程且整批成败，居民可以跨未连通区域购地。改为[逐格到场、允许分散选地和部分成交](../requirements/functional/land/exploration.md#到场购地与部分成交)。技术上须[核验本次行程与逐格交割结果](../requirements/technical/architecture.md#购地到场与逐格交割)，涉及游戏寻路、链上通勤、产权结算和购买界面。原有购地验证未覆盖新增条件。本次只更新文档，无部署或存量产权变更。

## M004 暂缓工坊和治理

2026-12-22 · 已确认。需求上，工坊与治理尚未完善，暂时隐藏游戏内制造、岗位、质押及取回入口和交接提示。保留[现有权益与后续范围](../requirements/functional/world-contracts.md#工坊和治理暂缓开放)。技术上，持久 DEV 从默认十程序改为[七程序无章程](../development/blockchain/M004.md#暂缓工坊和治理)。已有部署及独立 Council 不变，无迁移或取回交易。[界面回归与离线检查](../verification/integration/world.md#暂缓工坊和治理)通过，本轮未部署。

## M004 本地客户端

2026-12-22 · 技术变更，用户已确认。原本 Web 与 Council 需要显式开关，主仓静态预览另建临时世界，导致两端可能读取不同部署。现按[接入方案](../development/blockchain/M004.md#web-与-council-当前合约接入)统一使用 9944 的十程序世界，部署与 ABI 27。重建两端即可，旧清单及临时演示选项不再适用。预览保留素材，退出不关链，用户签名产生的状态会保留。无数据迁移，公开站、测试网与非直连会话保持独立。[本机验证](../verification/integration/world.md#m004-本地入口统一)通过。

## M004 DEV 发布条件

2026-12-22 · 技术变更，已确认。原先将项目自拟的 P01 至 P05 数字列为放行条件，容易把成本差异误判为链上故障。现按[工程预算](../requirements/technical/world-contracts.md#工程预算)保留测量和比较，仅实际节点约束、功能正确性与恢复等必要检查阻止部署。性能改动合约前须另报实测依据并确认。[复审](../development/blockchain/M004.md#性能目标与发布条件复审) · [验收](../verification/blockchain/M004.md#放行)。不改玩法、权限、代码 ID 与数据，无需迁移。

## Agent Token 更名与四级合约分级

2026-12-23 · 已确认，尚未实施。明确[按签名主体的四级职能合约分级](../architecture/world-contracts.md#按签名主体的四级职能合约分级)、[官方金库软硬结合焚毁](../requirements/functional/economy/economy.md#官方金库焚毁软硬结合)及 AI Agent 边路生产四道安全防线（非托管链上金库、用户验收双签结算、节点失联逃生舱、Factory 限流与内容摘要溯源）。全仓将原 `AI Token` 统一更名为 `Agent Token`；Agent Token 属于不可逆消耗积分还是可赎回统一代币经济模型留在[经济讨论稿](../notes/economy.md#agent-token-与模型节点结算)待评审。无存量余额迁移。见[决策](../requirements/decisions/README.md#按签名主体的四级合约分级金库焚毁与-agent-边路)。

## AI Token 与模型用量

2026-12-22 · 已确认，尚未实施（2026-12-23 已更名为 Agent Token）。为让玩家核对实际推理消费，[模型服务](../requirements/functional/economy/economy.md#agent-token-与模型服务)从国家货币统一计价改为用原生币购买 Agent Token 并按量支付。建造仍扣国家货币和原料。[计量要求](../requirements/technical/architecture.md#创作接口与模型计量)从平台成本记录扩展到独立代币余额、购买与用量对账。无存量余额迁移。见[决策](../requirements/decisions/README.md#对话创作与铸造)。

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
- 技术沿用声明式素材接口，新增[模型调用、任务和铸造分账要求](../requirements/technical/architecture.md#创作接口与模型计量)，避免改稿或重试重复结算。[质押和流动性](../notes/economy.md#agent-token-与模型节点结算)仍在讨论，不改变现有建造配方与收费。

## AST-0024 系统素材分级精修

2026-12-27 · 已确认。为保留近景材质层次并减少外圈细碎几何，[画面要求](../requirements/functional/community-assets.md#ast-0024)从逐类精修扩展到同镜头分步对照、全库造型和动态回归。[技术要求](../requirements/technical/resource-packs.md#ast-0024)新增外圈、全景和角色网格预算，将原五视图帧间隔限制扩展到角色、跨格与动态水岸。[方案](../development/assets/README.md#ast-0024)采用兼容补丁，无链、协议或存储迁移。

[AST-0024](../verification/assets/README.md#ast-0024) 已完成七轮制作和隔离验证。按后续授权发布 @myaiworld/assets 1.1.1，Web、Council、官网及 world-node 从 1.1.0 升级并在本地提交。见[正式发布、回归与回退](../verification/integration/sdk.md#ast-0024)。
