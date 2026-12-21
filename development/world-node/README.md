# 世界节点开发指南

[技术方案](../README.md) · [源码说明](../../../world-node/README.md) · [看板](../../planning/boards/world-node/README.md) · [验证](../../verification/world-node/README.md)

原件与公开缓存使用独立存储边界。清除缓存须保留原件，不能将原件同步至公共仓库。

## 实现与依赖

[进程入口](../../../world-node/src/index.ts)启动 [Fastify](../../../world-node/src/api/server.ts)，提供[签名登录](../../../world-node/src/api/auth.ts)、[玩家与会话记录](../../../world-node/src/api/players.ts)、[网络查询](../../../world-node/src/api/network.ts)与在线人数。调用链适配与共享算法，数据库和缓存不能覆盖权威链上状态。

同一份节点代码可以独立部署。每个实例持有自己的 PGlite 和登录挑战，跨实例不会自动共享会话。账户原件与缓存作为独立库保留，未接入网络接口。自动发现、跨节点复制、远程选点和新版合约对齐另行设计。

## 本地布局迁移

停服务后将原服务源码移到 world-node/src/api，启动入口放在 src/index.ts。测试合并到 test，npm 使用 @myaiworld/world-node。原服务 .local 整体随迁，保留环境子路径及文件权限。目标已存在时停止，禁止覆盖。核对迁移前后相对路径和文件摘要，再执行根构建、登录测试和静态隔离验证。

[账户原件](../../../world-node/src/accounts/originals.ts) · [公共缓存](../../../world-node/src/public/cache.ts) · [待审草案](../../notes/node-storage-design.md)

## 对接前核对

[登录与数据边界](../../architecture/overview.md#登录验收) · [现有模块与实验](../../verification/assets/assets.md#独立模块和实验) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
