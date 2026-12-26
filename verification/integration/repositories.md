# 拆仓与独立部署复验

[返回跨模块联合验收](README.md) · 首批独立仓、M003 交接和 Pages 临时来源。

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

## M003 本地拆仓复验

2026-12-21 · [恢复和历史](../devops/builds.md#ops-0006) · [素材](../assets/README.md#ast-0012) · [节点](../world-node/README.md#wn-0012) · [客户端](../web/resources.md#fe-0014)

macOS Apple M5，Node 24.18.0，npm 11.16.0，Chrome 159.0.8154.60。verify 从各历史基线全新检出，覆盖候选的非忽略文件和显式提供的私有包。未提交，不能直接用历史末端号复现。assets、world-node、web、my-ai-world 分别核对 144、29、166、26 个文件，父目录无 node_modules。各自 npm ci --ignore-scripts，三模块 npm run check 和主仓 npm test 通过。主仓 npm run check:game 复跑通过。Web 构建仍有分块大小和第三方依赖警告。

复测包位于仓外 artifacts/replay。local.mjs 沿用第十一、十二轮断言，从 web 解析 esbuild 与入口，从节点安装包运行成品工具。在 verify 执行 node ../artifacts/replay/local.mjs 和 node ../artifacts/replay/navigation.mjs。证据见 artifacts 下 verify-replay.log、verify-nav.log、before.sha256、unchanged.log、rebuild.log。

| [M002 条件](../assets/resource-packs.md#m002-最终验收) | 本机复验 |
| --- | --- |
| 01 | 两批摘要与第十一轮相同，HTML 重建逐字节相同。375 宽下 73、81 张图可解码，无脚本、外部请求或横向溢出。仅替换官方成品，首页与五视图画面均改变。229 个应用构建文件在更新前后及再构建后摘要一致。 |
| 02 | 复跑 trees、模型与地图测试，覆盖缺层降级、稳定身份和隐藏边界。五视图刷新通过。 |
| 03 | 固定样本复跑季节树形、干湿、坡雪、冰雪消退与地图选择测试，环境往返后快照一致。 |
| 04 | 首批下载 14，更新只下载新增 11，预热和环境切换额外下载 0。坏件、旧版、迟到响应及释放按模块测试与浏览器断言核对。 |
| 05 | 小屋、树木、地表、矿石、山体、水域沿用现有格式。混合、纯水、窄屏水面实测见日志。扩展图元和交互仍需程序支持。未实测实体手机或逐一人工比对 24 款人物。 |

1280 和 390 宽均由首页进入 /vara，显示创世程序离线，钱包面板可打开和取消，无 POST 请求或页面异常。未验证在线地图、真实签名与交易。仅为本地复测，未执行正式交接。

## M003 公开交接复验

2026-12-21 至 22 · [公开交接](../../development/devops/workspace.md#m003-公开交接) · [主仓清单](https://github.com/BuildAIWorld/my-ai-world/blob/c37b3df/repositories.json) · [联合 CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/50840328542)

BuildAIWorld 四个仓均为 public、main。assets 9190f96、world-node 86f37cd、web 8db8f1e 和主仓 c37b3df 分别 2、17、92、9 项通过。独立主仓测试与联合 game 任务均通过。Vara 源固定 d38025c。此前 Linux 上两份消费仓 CI 因文件权限影响 npm 打包摘要而中止。用 022 重现，编排工具 efe5b75 固定构建进程 umask 为 077 后复验通过，摘要检查和消费锁均保留。没有上传包或发布 npm。

本机在独立临时目录重新检出公开三仓及主仓。blockchain 用本机固定提交副本，未拉取 docs。用 npm run checkout:game、npm run setup:game 指定新输出路径、npm run check:game 和 npm test 复验。远端重建包与 game.json 一致，公开版 M002 两批五视图复测通过，更新下载 11 个新正文，预热后 0 个。临时复验日志见仓外 artifacts/remote-main.log、public-replay.log 和 public-nav.log。

本机 5173 已被使用，未停止其他进程。独立构建版用 3017 端口，启动隔离 Gear 2.2.1 DEV，校验创世哈希。健康检查通过，带 Accept text/html 的 /vara 与构建首页逐字节相同。Chrome 从地图进入 /vara，显示 Vara DEV，打开并取消钱包面板。已结束本轮服务。未部署游戏创世合约，未验证真实钱包、签名、交易或完整链上玩法。

父仓 340 份文件摘要、暂存与工作区补丁及状态均与恢复点相符。组织主仓原检出快进至 c37b3df。原父工程三个目录仍属个人 Git，日常独立开发应在共同父目录为空的新布局开始。个人仓公告待单独确认。

## OPS-0007

2026-12-22 · Node.js 24.18.0、npm 11.16.0、Chrome。官网默认构建 npm run check、npm run test:browser 通过。按仓库变量重建后，本地以正式域名模拟页面请求验证桌面、手机、五语、双卡和议事厅路由。公网检查见下。

[官网 dca0eb9](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/dca0eb9e24d9166493ec9fbd0df0979ffe2c9c4c) · [官网部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50848195789) · [游戏 FE-0015](../web/resources.md#fe-0015) · [议事厅 CO-0006](../council/preview.md#co-0006-临时公开交付)。三仓 main 发布通过。Chrome 在 1280×800、375×812 下实测官网五语和预览标识、点击进入地图与品牌返回、进入议事厅、两个厅分别直达与刷新、品牌逐级返回。桌面额外点击议事厅游戏入口，新标签打开预览地图。未观察到非预期请求或脚本异常。未验证实体手机。临时预览不含钱包登录、世界节点、交易和正式域名。
