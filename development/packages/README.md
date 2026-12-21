# 共享包开发指南

[技术方案](../README.md) · [源码说明](../../../packages/README.md) · [看板](../../planning/boards/packages/README.md) · [验证](../../verification/packages/README.md)

先构建 protocol，再构建 game-core。协议定义稳定数据和编码，游戏核心负责离线选格、寻路和估价。两者不发起链上操作。

## 实现与依赖

已有共享类型、路径编码与离线算法。新一轮接口同步尚未开工。

[协议](../../../packages/protocol/README.md) · [游戏算法](../../../packages/game-core/README.md) · [几何检查示例](estate-example.md)

## 对接前核对

[路径算法验证](../../verification/blockchain/frontier.md#已完成的独立算法) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
