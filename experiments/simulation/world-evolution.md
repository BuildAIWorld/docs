# EXP-0001 大陆推演

[看板](../../planning/boards/experiments/README.md#exp-0001) · 运行与源码（`experiments/simulation/world-evolution/README.md`） · [验证记录](../../verification/experiments/README.md#exp-0001)

> 本实验保留填满中心区后扩张的对照条件。实际游戏已允许沿共边提前扩区，详见[现行规则](../../requirements/functional/world/continent.md)和[跨区测试](../../verification/packages/README.md#fe-0026)。

**假设**　从多个聚落沿共边前沿扩散，填满初始区域后解除边界限制，可以让探索路径影响外围轮廓。

## 可复现输入

| 参数 | 取值 |
| --- | --- |
| 模拟空间 | 1024 × 1024 的内存缓冲，中央 256 × 256 为创世区域 |
| 发源地 | 12 处，每处 3 × 3，合计 108 格 |
| 扩张 | 只沿四邻共边扩张。未满 65,536 格时限制在创世区域，全满后开放外围 |
| 随机序列 | 重置种子 132。自动向外围生长时每步抽取 7 个候选，保留距离和噪声综合排名最小的格子 |
| 停止条件 | 总计 131,072 格，清空前沿 |

## 复现与评估

在 experiments 仓根运行 `npm run world`。初始展示“向外开拓”，点“创世”重新开始。四个阶段分别重置到 108、38,000、107,000 和 131,072 格。可自动播放、暂停、拖动、缩放及点击地块。比较同一阶段自动生长与手动引导的外缘，复测时保持操作顺序一致。

原有用例（`experiments/simulation/world-evolution/world.test.js`）验证填满前不能向外引导，填满后向东扩张 2,048 格能到达指定东侧样本，西侧对照仍未揭晓。该用例检查连通与容量，不验证公平性、链上随机性或真实世界规模。

**采纳边界**　保留为视觉与规则研究样本。正式大陆范围和探索约束分别查阅[大陆需求](../../requirements/functional/world/continent.md)及[通勤和探索](../../requirements/functional/land/frontier.md)。本次迁移不采纳模拟上限或种子。
