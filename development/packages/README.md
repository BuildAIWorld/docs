# 共享包开发指南

## PKG-0014

按[联合分发](../../notes/deployment.md#地表-8-正式分发与联合版本)从 npm 0.8.0 直接升级至 0.10.0。比较旧类型与运行结果，移除 replayTerrain6 和 remaining，迁移到下述接口。Protocol 维持 0.3.0。按 [OPS-0020](../devops/README.md#ops-0020) 在同一提交完成演练、发布和归档校验。

[BC-0639](../blockchain/contract-domains.md#bc-0639) 的本地 Game Core 0.10.0 候选。以 replayTerrain8(centers) 代替带预算的旧入口。batch 对失败输入原子拒绝，generated() 返回累计生成量副本。旧类型、旧文件、剩余池接口删除。隔离安装核对类型和 Rust 样本，保持 Protocol 0.3.0。

## PKG-0013

配合 [BC-0634](../blockchain/frontier.md#bc-0634)，Game Core 独立复算地表 7。按中心槽和共边两层接收样本，复用普通推进与资源计算。校验批次、坐标边界、空锚点、共边和库存。替换地表 6 公开入口，破坏性变更，候选 0.9.0。测试逐字段对照 Rust。

离线回归固定各槽样本，改变九个中心的坐标及外围样本，逐项比较中心返回值。与合约测试使用同一组相邻和隔列坐标，验证拒绝断开集合不消耗资源且不影响随后合法扩散。样本由测试提供，包内不引入链上取样或验签。

## PKG-0012

[ABI 38 正式换版](../blockchain/deployments.md#bc-0630) · Game Core 0.8.0，核对公开类型变动、地表复算、独立安装和 npm 回读，沿用 Protocol 0.3.0。按[发布顺序](../../requirements/technical/README.md#合约与客户端发布顺序)执行。

## PKG-0011

[ABI 38](../blockchain/frontier.md#bc-0629) · Game Core 的地表结果移除可售位。titleState 先判产权，再判截止高度和发现者。复算继续由调用方传入剩余总池。核对同输入原貌、期限切换与所有权优先。Protocol 不改。 [本地验证](../../verification/packages/README.md#pkg-0011)。

## PKG-0009

[ABI 37](../blockchain/frontier.md#bc-0626) · Protocol 全域统一行优先键，邻接、路由、极值与八码独立复验。Game Core 独立创世与扩散，不依赖旧回放，跨语言核对、保留离线复算与库存守恒。 仅本地隔离测试。

## PKG-0008

2026-12-28 · [正式需求](../../requirements/functional/land/exploration.md#坐标与展示编号) · [合约边界](../blockchain/frontier.md#bc-0625)。Protocol 保持 worldId、worldPoint、路由和旧格号字节，新增 plotCode(x,z)、plotPoint(code) 与 plotLocation(x,z)。x、z 分别加 524288，依次从最高位取 x、z，40 位每五位按 0123456789bcdefghjkmnpqrstuvwxyz 编码。每次处理五位或单轴，禁止用 JS 32 位运算符移位整段 40 位。只接收八个规范字符。前四字符标识 Region，前 28 位标识 Chunk，不能直接截为六字符。偏移按局部 z×64+x，按整数坐标求邻接。使用游戏轴向，不经气候经纬度。

跨世界传递由 plotAddress 和 resolvePlotAddress 校验 {version:1, genesis, root, code}，绑定均为小写 0x 加 64 位十六进制。不同绑定或版本拒绝。未来单轴越界时预留外区格式，偏移坐标按 2²⁰ 取欧几里得商余，商对指大区，余数沿用八码。原区不加前缀。外区启用前需新版本，v1 拒绝前缀。测试覆盖极值、负边界、前导零、非法码、跨世界、往返、分区前缀和隔离安装。

## PKG-0007

[BC-0621](../blockchain/frontier.md#bc-0621) · game-core 0.6.0 增加独立地表 5 批量回放。保留地表 4 入口。仅依赖已发布协议与纯计算。拒绝无锚点、重复、超限与坏输入，按同一创世、批序及逐格取样验证角点、趋势、水口、植被、矿带和扣池。

**回放顺序。** 公开函数 `replayTerrain5(centers, stock)` 接收发源地中心格号和创世木矿总池。两个阶段的 Map 都用格号作键，值为 32 字节。首次调用 `batch(originDraws, true)` 一次传入全部创世格，每格取创世种子与格号的哈希。12 个中心共 108 格。随后按终局轮次调用 `batch(draws)`，每轮只传入获准格的域 1 输入，至多 64 格。每个新连通分量都要通过四邻接到已揭晓区。保留原批界，过期且未发放的轮次不调用。对照 `remaining()` 和已发初储总和。旧地表 4 仍用 `replayReveals`。

**职责与校验。** 链仓核验最终块、签名、活动、抽签与获准集合，提供逐格输入。纯计算包不接触 RPC 或钱包。按[整数递推与舍入](../blockchain/frontier.md#共点趋势与两遍平滑)重放高度及趋势，按[水系与生态规则](../blockchain/frontier.md#水口地貌与生态)对照 SurfaceAt、Habitat、Watershed 和初储。可用[第 2 轮向量](../blockchain/frontier.md#第-2-轮回放向量)检查域、字节序与三格水口。单独一格的 32 字节无法替代前序状态和同批其余输入。见[正式包回读](../../verification/packages/README.md#pkg-0007)。

## PKG-0006

[BC-0616](../blockchain/capacity.md#bc-0616) · Game Core 0.5.0 在 planPurchase 第五参数接收当前购地限额，最多 1024。步数最多 4096。目标数至多 12 时可精确规划，超过时第六参数须为含起点、访问所有目标且以目标结束的完整路径。拒绝越界、缺访、错位或不相邻。显式路线只复算并计费，不声称最优。见[验收](../../verification/packages/README.md#pkg-0006)。

[技术方案](../README.md) · [源码说明](https://github.com/BuildAIWorld/packages/blob/main/README.md) · [看板](../../planning/boards/packages/README.md) · [验证](../../verification/packages/README.md)

先构建 protocol，再构建 game-core。协议定义稳定数据和编码，游戏核心负责离线选格、寻路和估价。两者不发起链上操作。

## 实现与依赖

已有共享类型、路径编码与离线算法。新一轮接口同步尚未开工。

[协议](https://github.com/BuildAIWorld/packages/blob/main/protocol/README.md) · [游戏算法](https://github.com/BuildAIWorld/packages/blob/main/game-core/README.md) · [几何检查示例](estate-example.md)

## 对接前核对

[路径算法验证](../../verification/blockchain/frontier.md#已完成的独立算法) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## PKG-0001 公共分发

BuildAIWorld/packages 为公开的 npm 工作区。根包保持私有，protocol 和 game-core 分别构建 ESM 与类型声明，保留 @myaiworld 名称、0.2.0 初始版本和原许可。两包分别定版本，game-core 明确锁定兼容的 protocol。源码与测试只覆盖可离线复算的逻辑，不包含旧 packages/chain、合约实现、钱包、部署及私人文档。

独立 CI 在无私有仓访问权限下安装、检查类型、测试并打包。检查发布清单和许可，在工作区之外安装两个压缩包，验证运行时与类型入口。先验证 protocol，再验证 game-core。公共发布前单独核实 npm 组织授权、包名和版本，经明确授权后才发布。禁止把发布凭证放在源码。普通推送 CI 仅检查，发布仅允许[授权版本标签](../devops/README.md#ops-0020)触发。

父工程通过固定提交检出 packages，开发时仍链接本地源码。web 和 world-node 保留版本依赖。npm 发布前用压缩包验证独立消费，链仓原有的锁定分发包保持不变。公开历史保留相关提交和署名，作者邮件统一使用同一账号已有的 GitHub 隐私地址。

发布时先提交已验证的 protocol 压缩包，待公共 registry 返回目标版本并核对下载内容后，再提交依赖该版本的 game-core。若 npm 返回 202，等待处理完成，避免重复提交。使用空缓存、无登录凭证的独立目录只安装 game-core，核对自动安装的 protocol 版本、两个包的完整性、运行时与类型入口。见[首次发布记录](../../verification/packages/README.md#pkg-0002)。

## PKG-0003

按[通勤方案](../blockchain/frontier.md#1-链外寻路和链上计价)和[连续探索](../../requirements/functional/land/frontier.md#连续探索)，以揭晓格自然地表计算 v1 通勤费，已知终点用 A*，探索按连通分量取共同落脚点并寻最低成本路径。开放集合覆盖目标而非只含第一圈，选择扩展遵守首期及总容量。保留旧高度估价入口。测试十格乱序、分叉、不可达、跨边界、费率阈值及部分退款。

## M005

game-core 多目标行程与地貌回放。[v28 实现与调用](../blockchain/M005.md) · [联合验证](../../verification/blockchain/M005.md)

## PKG-0005

按[批量限额方案](../blockchain/capacity.md)和[验收条件](../../verification/integration/capacity.md)扩充 game-core。Protocol 的坐标、方向和路径编码保持不变。调用方把同一快照的可报数量传入 `planRoute` 的探索目标，把购地上限传入 `planPurchase` 的第五个参数。拆账用原订单的限额。省略上限时保留每次 10 格探索与 4 格购地，已发布 0.4.0 的上限为 20 和 8。[PKG-0006](#pkg-0006) 扩充购地与步数范围。

购地按非负入格费逐步扩展起点及各个目标间的路径。对同一到达格，只有在已有路径步数和费用都不大于当前路径时才能丢弃当前路径。保留短而贵、长而便宜的不同方案，走过起点或已访问目标继续计费。随后按已访问目标集合及最后到达目标组合各段，在 256 步内先比较总价再比较总步数。格号与集合分别索引，不把大坐标压成位运算的 32 位整数。任意可行路线都能按首次访问顺序拆段，替换为步数和费用均不增加的段后仍覆盖全部目标。回传前按原地图重新验路并计价。测试以小图穷举核对总价及步数，大图计时另记。
