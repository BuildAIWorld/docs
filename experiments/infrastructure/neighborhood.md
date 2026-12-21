# EXP-0002 邻里副本

[看板](../../planning/boards/experiments/README.md#exp-0002) · [运行与源码](../../../experiments/infrastructure/neighborhood/README.md) · [验证记录](../../verification/experiments/README.md#exp-0002)

**假设**　读取时先取当前版本的摘要，可以从邻居恢复房主离线后的内容，并排除旧副本和错误数据。

运行 `npm run experiments:neighborhood`。固定坐标为房主 (0, 0)、邻居 (1, 1)、访客 (9, 9)，三者缓存半径均为 1。单进程内存表模拟登记信息，无随机输入。

先发布喷泉 v1 并让邻居缓存，房主离线后访客应能读取，远处副本只进入临时缓存。发布 v2 后仅有旧副本或篡改数据时应返回 unavailable。邻居重新同步后可恢复读取，未知地块返回 unknown。

**采纳边界**　仅验证样本的选择与校验逻辑。真实发现、磁盘持久化、传输成本和隐私策略仍需独立评估。保留[邻里方案](../../notes/neighborhood.md)与[世界节点现状](../../development/world-node/README.md)，本次不改节点协议。
