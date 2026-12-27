# 共享包开发指南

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
