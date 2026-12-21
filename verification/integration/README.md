# 跨模块联合验收

[验证索引](../README.md) · [接口约定](../../architecture/protocols.md) · [M001](../../planning/milestones/M001-world-foundations.md)

记录需要多个模块共同通过的场景。列出各模块工作项、源码版本、部署与网络、测试数据、复现步骤、各端预期与实际结果、未覆盖路径。单模块证据仍由所属模块维护。

基础协议与新版前端的联合验收尚未开始。已有的[隔离链验证](../blockchain/round-3.md)仅覆盖其列明的场景。

## 浏览器与世界节点

[FE-0002](../../planning/boards/web/README.md#fe-0002) · [WN-0001](../../planning/boards/world-node/README.md#wn-0001) · [技术边界](../../requirements/technical/architecture.md#浏览器与链下节点)

本机 Node.js 24.18.0，在 ee2241e 基础上核验本地调整。离线 npm ci --dry-run 通过，npm run check 构建及 142 项测试通过，npm run experiments:test 通过 4 项，npm run experiments:build 通过。

在回环地址临时端口以 createServer（`world-node/src/api/server.ts`） 加载 web/dist，未传玩家数据库路径。请求带 HTML Accept 的 /vara/land/-27/91 返回网页，节点源码路径返回 404。将 PORT 指向该实例再启动 Vite（`web/vite.config.ts`），首页、/api/health、/api/atlas 均可访问，/ws 收到 presence。通过 /@fs/ 请求 api、accounts 和 public 源文件均返回 403。

未启动持久链、连接真实钱包、测试跨地区同步或执行远程拆仓。

## 首批独立仓

[OPS-0001](../../planning/boards/devops/README.md#ops-0001) · [仓库映射](../../architecture/repositories.md#本地目录与候选仓库)

从原工作区 81632d0 的 24 个主线提交提取文档和区块链。文档排除已转入实验的两个旧脚本，链仓追溯 packages/chain。过滤后两边分别有 18、15 个有效提交，153、211 个文件，适配前 Git 树与原子目录完全一致。单独保存了原仓 bundle 及新旧提交对照，不随仓分发。

隔离检出使用 Node.js 24.18.0、固定 protocol 0.2.0 分发包及本机 Cargo 缓存。链仓独立 npm ci、SDK 编译及 70 项测试通过。独立输出目录重新运行 check:foundations，122 项 Rust 测试通过，1 项按原标记忽略，五个程序的字节长度和摘要与[原始基线](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/foundations.json)一致。未读写真实钱包或启动、部署、重置链。此项验证不代表主网放行。

在 GitHub 创建两个私有仓并重新克隆，逐仓验证 main 与本地提交一致、对象完整。首批 [DOC 检查](https://github.com/BuildAIWorld/docs/actions/runs/50771523038)和 [BC 检查](https://github.com/BuildAIWorld/blockchain/actions/runs/50771556648)均通过。重新检出后 2,155 个内部与两仓互链目标通过，SDK 的 70 个用例通过，文档与 ABI 一致。切换后父工作区联合 npm run check 通过 143 项（含上述 70 项），另核对 167 个目录说明。

父仓保持原远端，联合工作流在本地配置。若发布父工程，可信主分支的联合 CI 需要配置 BUILDAIWORLD_READ_TOKEN，仅授权两个私有仓的内容读取。新仓自己的 CI 无需该令牌。
