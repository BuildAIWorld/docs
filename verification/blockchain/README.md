# 区块链验证

[BC-0613 批量限额与十一程序](releases.md#bc-0613)

[M005 五轮验收](M005.md) · [原始记录](M005-evidence.json) · [地图](M005-map.png) · [行程](M005-offer.png) · [成交](M005-done.png) · [刷新](M005-reload.png)

[验收索引](../README.md) · [看板](../../planning/boards/blockchain/README.md) · [实现边界](../../development/blockchain/README.md) · [源码说明](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/README.md)

[M004 性能与业务验收](M004.md) · [原始记录索引](M004.md#原始记录索引) · [七程序与十程序](M004.md#bc-0608-七程序与十程序入口)

在 `blockchain/` 运行 `npm test`。各次复测的版本、环境和未覆盖项见对应记录。

## 基础世界历史基线

- [M001 四轮交接单与本次复测](handoff.md)
- [正式创世前还缺什么](foundations.md)
- [通勤与探索实现进度](frontier.md)
- [Vara 世界注册与初代授权](registry.md)
- [基础世界第三轮 DEV 验收](round-3.md)
- [基础世界第一、二轮逐项复核](rounds-1-2.md)

- [第四轮 · 原生代理与基础协议](round-4.md) · [候选构建](round-4.md#bc-0407-候选构建) · [主网阻断表](round-4.md#bc-0408-冻结评审)

独立仓的 npm test 只覆盖链 SDK 和工具。[首批独立仓](../integration/repositories.md#首批独立仓)另核合约构建。

## 按接口版本复核

<a name="bc-0611"></a><a name="bc-0610"></a>

**[ABI 29 与 Vara SDK 发布](releases.md)**　BC-0610 合约、BC-0611 三入口 SDK、[BC-0612 地址簿发布与回读](releases.md#bc-0612)。

<a name="fe-0026"></a><a name="fe-0026-持久-dev-部署"></a><a name="合约管理台"></a><a name="多人世界同块只读核验"></a>

**[游戏、治理与同块查询](clients.md)**　World v4、管理台和多人状态复查。

<a name="bc-0501"></a><a name="bc-0502"></a><a name="bc-0503"></a><a name="bc-0504"></a><a name="首轮拆分结果"></a><a name="bc-0504-后续复核"></a>

**[早期适配与合约拆分](adapters.md)**　BC-0501 至 BC-0504 的验证与剩余限制。
