# 跨模块联合验收

[验证索引](../README.md) · [接口约定](../../architecture/protocols.md) · [M001](../../planning/milestones/M001-world-foundations.md)

记录需要多个模块共同通过的场景。列出各模块工作项、源码版本、部署与网络、测试数据、复现步骤、各端预期与实际结果、未覆盖路径。单模块证据仍由所属模块维护。

基础协议与新版前端的联合验收尚未开始。已有的[隔离链验证](../blockchain/round-3.md)仅覆盖其列明的场景。

## 浏览器与世界节点

[FE-0002](../../planning/boards/web/README.md#fe-0002) · [WN-0001](../../planning/boards/world-node/README.md#wn-0001) · [技术边界](../../requirements/technical/architecture.md#浏览器与链下节点)

本机 Node.js 24.18.0，在 ee2241e 基础上核验本地调整。离线 npm ci --dry-run 通过，npm run check 构建及 142 项测试通过，npm run experiments:test 通过 4 项，npm run experiments:build 通过。

在回环地址临时端口以 [createServer](../../../world-node/src/api/server.ts) 加载 web/dist，未传玩家数据库路径。请求带 HTML Accept 的 /vara/land/-27/91 返回网页，节点源码路径返回 404。将 PORT 指向该实例再启动 [Vite](../../../web/vite.config.ts)，首页、/api/health、/api/atlas 均可访问，/ws 收到 presence。通过 /@fs/ 请求 api、accounts 和 public 源文件均返回 403。

未启动持久链、连接真实钱包、测试跨地区同步或执行远程拆仓。
