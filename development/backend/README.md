# 服务端开发指南

[技术方案](../README.md) · [源码说明](../../../backend/README.md) · [看板](../../planning/boards/backend/README.md) · [验证](../../verification/backend/README.md)

服务端验证会话和请求，调用链适配与共享算法。不得以缓存或数据库覆盖权威链上状态。

## 实现与依赖

已有登录、玩家记录和网络查询实现。新一轮服务端接口对齐尚未开工。

[服务入口](../../../backend/src/server.ts) · [认证](../../../backend/src/auth.ts) · [网络](../../../backend/src/network.ts)

## 对接前核对

[登录与数据边界](../../architecture/overview.md#登录验收) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
