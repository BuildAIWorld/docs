# 世界节点开发指南

[技术方案](../README.md) · [源码说明](../../../world-node/README.md) · [看板](../../planning/boards/world-node/README.md) · [验证](../../verification/world-node/README.md)

原件与公开缓存使用独立存储边界。清除缓存须保留原件，不能将原件同步至公共仓库。

## 实现与依赖

已有账户原件和公共缓存的独立实现。常驻节点及网络同步尚未开工。

[账户原件](../../../world-node/src/accounts/originals.ts) · [公共缓存](../../../world-node/src/public/cache.ts) · [待审草案](../../notes/node-storage-design.md)

## 对接前核对

[现有模块与实验](../../verification/assets/assets.md#独立模块和实验) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
