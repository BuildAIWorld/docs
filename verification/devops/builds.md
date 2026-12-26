# 构建、拆仓与联调

[返回工程运维验证](README.md) · 主仓编排、独立检出和各版 DEV 启动条件。

## OPS-0018

2026-12-26 · 主仓 npm test 14/14，含三端文件锁、错误来源及篡改拒绝。移除旧临时部署与显式测试网入口，历史 game.json、world-node 与链仓独立工具保留。官网删除拼接器及同字节副本，npm run check 6/6。test:browser 通过五语八种视口、河谷加载、暂停、上下文丢失及降级。 [三端联调](../integration/sdk.md#素材-sdk-三端联调)。

## OPS-0017

2026-12-26 · [编排方案](../../development/devops/README.md#共享-sdk-编排) · [联合验收](../integration/sdk.md#共享-sdk-分阶段验收)。主仓 npm test 13 项通过。scripts/web-assets.mjs 在空输出重建 assets 45cf296c，SHA-256 为 `5c943099198214178cfbaa6c63976f8d40ef66f2e2c8c97c3111e2e1f65f0a49`。scripts/prepare.mjs 按 game.json 重建旧包，摘要通过。preview:direct 通过 npm ci、类型检查、137 项测试、构建、五份资源目录和 Web 自身的最终块读取。启动时不安装本地 Vara 或访问链仓 dist。未变更 repositories.json，消费仓尚无本轮已发布提交。保留旧节点归档，本次不运行后端。

## OPS-0002

2026-12-21 · [workspace 独立提交](https://github.com/BuildAIWorld/my-ai-world/commit/e846e5473203b4ddfc5e00c7dfee91b68aa3c617) · [实验仓验收](../experiments/README.md#ops-0002)。两个私有仓已核验 main 与本地提交一致，分别使用自己的 Git、锁文件和 CI。原仓基线 3b4ab64 的备份通过 git bundle verify，本地 .local 下保存 pre-experiments-3b4ab64.bundle、experiments.map 和 workspace.map。只覆盖已提交历史。编排仓过滤后保留 24 次变更，适配前核对 24 个文件，开发约定中的本机绝对路径改为相对路径。两仓均未携带 DApp 目录历史。已核对路径、作者、时间、说明与常见凭据模式，未做完整安全审计。

从远端重新检出 workspace，Node.js 24.18.0 的五项测试和[远端 CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/50793161513)通过。使用本地四仓固定提交的独立副本和 SSH 检出的实验仓，在无父 Git 的临时目录执行 npm run check，五仓版本和 127 个同级及工作区目录通过。模拟父工程验证 dev、start 转发。实际开发目录 docs 有未提交编辑，严格检查报告 modified 并保留原状。

原父工程目录检查、三项脚本测试、隔离环境下 npm ci --dry-run 通过。本次未推送原父工程或共享文档，未执行游戏整套回归、真实节点启动和 M002 三仓发布。

## OPS-0005

2026-12-21 · [方案](../../development/devops/workspace.md#ops-0005-组织主仓更名) · [主仓提交](https://github.com/BuildAIWorld/my-ai-world/commit/1364a2b8061fc69a13c4eb0817a428bbe6f85d7e) · [CI 通过](https://github.com/BuildAIWorld/my-ai-world/actions/runs/50834429950)

- BuildAIWorld/workspace 原地改名为 BuildAIWorld/my-ai-world。前后仓库 ID 均为 1505562792，保持 public、main 与原有 27 个提交。旧仓 API 地址返回同一 ID 和新名称。新增一次主仓整理提交 1364a2b，远端 main、原检出与全新检出一致。GitHub 首页 README 与本地文件的 Git 对象一致。
- 本地目录改为 my-ai-world，origin 使用新 SSH 地址。五种语言的入口链接、文档配图和原游戏快速开始锚点均通过本地核对。保留私有 npm 工具标识 @myaiworld/workspace 及原五仓清单。原父工程更新忽略、检查脚本、测试和指南，未提交其余工作树。
- Node 24.18.0。在临时目录通过新 HTTPS 地址重新检出主仓，使用本机 Git 对象构造五个清单固定提交的独立副本。npm ci --ignore-scripts 和 npm run check 通过，含 7 项主仓测试和 117 个目录。用临时父工程验证 dev、start 转交，不启动真实链。原父工程 4 项目录测试、165 个目录、docs 链接和三仓差异检查通过。
- 日常工作区运行 npm run status 会报告五仓均已领先清单，docs 还有未提交改动。保留所有工作树、分支及清单版本。未向其他仓推送。devilyouwei/my-ai-world 的 main 仍为 29d02a3，原五语 README 和本地数据保留。三仓独立交付和移交通知均未实施。

## OPS-0006

2026-12-21 · 主仓副本 scripts 与 game.json 通过 9 项测试，联合目录检查 46 项。原五仓正式清单及个人仓均保留。[联合证据和限制](../integration/repositories.md#m003-本地拆仓复验)

父仓 3b4ab64，原远端 devilyouwei/my-ai-world，本地 origin/main 29d02a3。仓外 my-ai-world-m003/backup/.git 保存 base.bundle、index.patch、tree.patch、new.tar 和 files.sha256。bundle verify 通过。独立克隆后依次应用暂存补丁、工作区补丁并解开 76 个非忽略新文件，索引条目、状态、两层补丁及 340 份文件摘要全部一致。不含忽略的环境和运行数据。原仓资料仍需原地保留。

按[历史映射](../../notes/handoff.md#m003-本地实施草案与授权范围)在 work 生成历史，三个末端树逐个与父仓子树相等，fsck 通过。assets f1f96ac、world-node 5289e2d、web 93c4664 分别为 5、8、16 个历史提交，映射保存在 artifacts/*.map。末端号不含未提交工作。组织主仓副本基线 1364a2b。未对原仓和现有独立仓执行切换、提交或推送。

SDK 从 blockchain d38025c 的 vara/sdk、tsconfig、包元数据与许可独立构建，只打包 dist 及必要元数据。启动所用 node/gear.mjs 和 runtime.mjs 单独从固定版本导出，保留在 artifacts/vara-build/vara。受信包与运行入口摘要见主仓候选 game.json。启动传入非法网络时按预期中止。未启动真实开发链，未验证在线联合启动、部署、远端读写和 CI。应用仓的 CI 需受信调用方提供 game-packages，远端工作流接线未完成。正式仓与公开入口仍沿用原组合。

2026-12-22 · [my-ai-world c37b3df](https://github.com/BuildAIWorld/my-ai-world/commit/c37b3df) 公开 main 从 HTTPS 全新检出，9 项测试及[CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/50840328542)通过。[联合交接](../integration/repositories.md#m003-公开交接复验)

### M003 个人仓归档与本地切换

2026-12-22 · [方案](../../development/devops/workspace.md#m003-个人仓退役) · 用户已授权发布、归档和清理，结果待验收。

- 组织主仓 [16e0c3b](https://github.com/BuildAIWorld/my-ai-world/commit/16e0c3b) 恢复五语世界观，保留独立安装和联调入口。[主仓 CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/50841998911) 通过。组织 [.github 34743da](https://github.com/BuildAIWorld/.github/commit/34743da) 更新主页和 11 仓清单，远端主页对象与本机一致。
- 使用干净个人远端 29d02a3 单独提交 [4096c42](https://github.com/devilyouwei/my-ai-world/commit/4096c42)，仅五份 README，含移交声明、组织主页、主仓、反馈入口和仓库清单。[旧 CI](https://github.com/devilyouwei/my-ai-world/actions/runs/50842317096) 通过后归档，GitHub 确认 public、archived。未发布本地领先的 7 个提交。
- 共同目录保留 11 个独立 Git、AGENTS.md 和本机环境。仓外 my-ai-world-m003/handoff/legacy 保存原 .git、索引与工程文件。迁移后复核原状态、340 份文件摘要、两层补丁和 Git 对象连通性。原 .env、.local、world-node/.local、blockchain/vara/.local 前后文件系统标识一致。备份恢复说明见仓外 README。
- 迁移后主仓 npm test 与 npm run check:game 通过 9、2、17、92 项，目录检查覆盖 163 个目录。仅重启 5175，Chrome 首页和大陆入口可见，原 5173、5176 服务保留。3001 未启动，独立前端的官方资源请求回退，未在原数据上执行链上操作。固定游戏四仓一致，其他仓的本地修改和既有版本差异保留。

## OPS-0009

主仓 npm test 10 项通过。Node 24.18.0 下执行 npm run build:client 并指定隔离部署副本，通过包内容比对和 Web 的 93 项测试、构建与类型检查。未更改公开版本清单。见[隔离验证](../integration/world.md#fe-0001-隔离世界)。

2026-12-22 · 主仓 11 项通过。preview:client 拒绝非 DEV 选项及已占用的 9944。空闲端口下冷启动约 4 分 24 秒，包含 30 块代理延迟、部署、打包、Web 检查、World Node 构建和五组本地公共样品发布到临时目录。浏览器验证见[五轮联验](../integration/world.md#fe-0001-五轮联验)。向预览进程发送 SIGTERM 后，确认临时目录删除，Gear 和 API 释放 9944、3001。再运行 build:client，核对安装清单与原工作树的部署 8 一致，两次 Web 检查均通过 98 项。

预览进程从两个工作区分别加载相同版本的 Polkadot 依赖，运行时报告重复实例。Vite 提示大分块及依赖循环。未更改发行锁定包、默认部署或持久数据。本地联合构建仍需要同级源码和已安装的依赖。

## OPS-0013

2026-12-22 · [方案](../../development/devops/workspace.md#ops-0013) · [联验](../integration/world.md#静态游戏直连)。主仓 12 项测试通过。preview:direct 从空链完成合约核对和部署、隔离 SDK 构建、Web 校验、五组资源与静态 HTTP 启动。web/.local/static 的构建物支持相对路径。Vite 有大分块警告。普通 Pages 构建检查未发现钱包、游戏路径或 RPC 入口。

测试网命令 `npm --prefix my-ai-world run build:direct -- /绝对路径/manifest.json` 仅接收既有世界的公开清单。空清单在生成站点前被拒绝。使用保留域名 rpc.invalid 和占位 ID 在临时副本验证清单生成与 TypeScript 编译，只核对构建绑定，不作为公网实测。2026-12-22 本机解析 testnet.vara.network 得到 ENOTFOUND，独立 DNS 查询返回 NXDOMAIN。工作区没有这次扩展的测试网部署清单。未向 GitHub Pages 推送，未将本机部署写入公开站点。

2026-12-22 · [独立 Message 联验](../integration/world.md#独立-message-联验)。主仓 12 项测试通过。MAW_DIRECT_ALT=1 生成隔离站点 web/.local/direct。额外核验了含 Message 地址的测试网清单离线编译和错误绑定拒绝。复查默认测试网域名仍无法解析，候选 vara-testnet.drpc.org 对 chain_getBlockHash(0) 返回 Unknown network，未拿到测试网创世哈希或有效部署。

## OPS-0013 当前世界预览

2026-12-22 · OPS-0013 的 preview:direct 已复用当前 9944，保留五组素材，退出不关闭节点。[复现与结果](../integration/world.md#m004-本地入口统一)

## M005

2026-12-23 · 4177 复用 9944 的新世界与本地链包，退出保留节点。见[本地 DEV 复验与边界](../blockchain/M005.md)。
