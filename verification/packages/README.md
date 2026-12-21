# 共享包验证

[验收索引](../README.md) · [看板](../../planning/boards/packages/README.md) · [实现边界](../../development/packages/README.md) · [源码说明](../../../packages/README.md)

从工作区根运行 `npm test` 作为基础检查。专项复测按具体记录执行，标明环境、版本、结果和未验证项。

[protocol 测试](../../../packages/protocol/test/README.md)核对固定编码、边界与还原。[game-core 测试](../../../packages/game-core/test/README.md)核对离线选路与通行成本。对接链上验证时需使用相同输入逐项对照。

新一轮专项验收尚未开始。
