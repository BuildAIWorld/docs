# 构建、拆仓与联调

## OPS-0023

2027-01-02 · [全地形出生与三端发布](../integration/sdk.md#bc-0640)。主仓 15 项测试、目录核对和 check:game 通过，Assets 35、节点 17、Web 175 项。Council 另测 55 项。联合清单沿用原基础包、素材和实验提交，更新 blockchain、三端与 docs。历史 game.json 不变。

2027-01-02 · [地表 8 联合版本](../integration/sdk.md#地表-8-联合版本)采用已推送的八仓提交。主仓 15 项、目录检查和 check:game 通过。联合清单仅更新 repositories.json。

2026-12-27 · 主仓 15 项测试和目录检查通过。check:game 通过，Assets 17 项、节点 17 项、Web 145 项。直连预检、Web 与 Council 联合浏览器回归通过。Web 与节点共用 Assets 1.1.0、Protocol 0.2.1、Vara 4.0.0、Game Core 0.5.0。见[联合验收](../integration/capacity.md#bc-0616)。

## OPS-0022

2026-12-27 · [单钱包联合启用](../integration/sdk.md#单钱包联合启用)。主仓 15 项测试、共享 DEV 预检和两个入口的同链检查通过。使用主仓 preview:direct、治理 preview:council 和节点 start，全部仅回环监听。待用户验收。

[返回工程运维验证](README.md) · 主仓编排、独立检出和各版 DEV 启动条件。

## OPS-0020

2027-01-02 · [Game Core 0.10.0](../packages/README.md#pkg-0014) 跳过旧候选，正式发布一次。元数据先于归档可用，单独复验成功。

2027-01-02 · [Assets 1.3.1 演练、正式发布与回读](../assets/README.md#解耦正式发布)完成。[四端正式安装](../integration/sdk.md#ast-0027)通过。官网 6 项测试、类型、构建及 test:browser 通过，含五语、八种视口、触屏、跳转、河流加载与降级。追加授权后 Web、Council 和官网 Pages 部署成功。

2027-01-01 · [Assets 1.3.0 的审包、演练、发布和回读](../assets/README.md#地图素材正式发布)及[四端本地接入](../integration/sdk.md#ast-0026)通过。官网使用正式锁清装，6 项测试、类型和构建及 test:browser 通过。覆盖五语、八个视口、触屏和偏好、双链接与缺省目标、河谷加载、暂停、重挂载、上下文丢失及降级。未部署。

2026-12-27 · 素材 1.1.1 经受保护标签发布，独立安装与四仓回读通过。官网 576462f 通过 6 项测试与浏览器检查，未部署 Pages。见[正式包联验](../integration/sdk.md#ast-0024)。

2026-12-27 · 完成受保护标签发布、四仓升级与官网 OPS-0018 的 Pages 复验。见[素材发布联验](../integration/sdk.md#素材正式版与四仓升级)。

2026-12-26 · Assets 第二批接入。[只读演练](https://github.com/BuildAIWorld/assets/actions/runs/51957924529) 仅构建。[正式工作流](https://github.com/BuildAIWorld/assets/actions/runs/51958052528) 对 ef7a9a4 的 assets-sdk-v1.0.1 成功构建、OIDC 发布及回读。规则 30561797 仅管理员可创建，30561795 禁止更新与删除，匹配 assets-sdk-v*。npm 信任仅绑定 BuildAIWorld/assets 的 publish.yml，允许直接发布与暂存发布。未对远端执行破坏性改删测试。主仓 8def958 的[脚本与历史联合环境 CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/51958051445) 均通过。[消费端验证](../integration/sdk.md#素材-sdk-自动发布)。

2026-12-26 · [自动发布方案](../../development/devops/README.md#ops-0020)。本轮仅覆盖下表三个包。未发布 Assets，未修改消费端、合约或部署。两仓的 `.github/workflows/publish.yml` 调用 `.github/release.mjs`。本机 Node 24.18.0、npm 11.16.0，GitHub 托管 Ubuntu 使用相同 Node 版本。packages 20 项、blockchain 141 项测试通过。

| 包与版本 | 提交 | 只读演练 | 标签发布与回读 | GitHub 与 npm 归档 SHA-512（Base64） |
| --- | --- | --- | --- | --- |
| protocol 0.2.1 | 03c049a | [演练](https://github.com/BuildAIWorld/packages/actions/runs/51953371910) | [protocol-v0.2.1](https://github.com/BuildAIWorld/packages/actions/runs/51953459119) | `UTz/2L4mB6QVuhvuTioRPB8khV5qNLxtdzSIPC5MyG/783AueM3Hfufcy/M//sY+V3eNBrZifhUF3Zx7Rqsajw==` |
| game-core 0.3.1 | 03c049a | [演练](https://github.com/BuildAIWorld/packages/actions/runs/51953821991) | [game-core-v0.3.1](https://github.com/BuildAIWorld/packages/actions/runs/51953892779) | `nffRJSNWfAcDMFtd2Zx1FdlDAFKgZwsvELpQrQ4q/oGdGndDKvbzYMrjaMj5rOTSSzIE/tzpAyszgyrRCyx4RQ==` |
| vara 1.0.1 | 12c3eba | [演练](https://github.com/BuildAIWorld/blockchain/actions/runs/51953393086) | [vara-sdk-v1.0.1](https://github.com/BuildAIWorld/blockchain/actions/runs/51953584079) | `2xc0UUjRj+cubTxbYKeqGUJyH3vghuMPLc8eQuzQOddHdA5JuCWuFJzWIA97RWA2hIMHbQq9oFVgYnghC8oBfA==` |

三个正式工作流的构建、发布、回读均通过。npm latest 均为表列版本。回读作业在独立环境安装精确版本并验证运行时入口及严格类型。核对 npm 的 SLSA 记录，工作流、标签、提交及归档摘要均对应本轮发布。先验证 Protocol，再演练和发布锁定 Protocol 0.2.1 的 Game Core。Vara 保留 Protocol 0.2.0 和 ABI 29。

两基础包本机候选归档摘要与正式包相同。Vara 本机候选为 `sha512-6T2osLP4guEkOaccKC69LKqKtfaM3kq0wlmxew/uTsANkuuIyTWWeQdcyMhKsHBwtb9mKVwOHdJ6hcSCMOAweQ==`，与正式包不同。解包比较 34 个文件，29 个字节一致，另外 5 个为 types 下的 genesis、councilCapabilities、foundationWallet、wallet、protocol 声明文件。用 TypeScript 语法树递归排序联合类型成员后文本一致。跨环境构建不能保证字节复现，发布以同次 GitHub 构建、上传和 npm 回读的摘要为准。

两仓普通推送和标签 CI 均通过。演练仅构建，发布和回读作业跳过。只有发布作业有 OIDC 写权限。三个包的 npm 信任各自绑定表中仓库的 publish.yml，允许直接发布和暂存发布。GitHub 规则分别限制标签创建和防止改写、删除，管理员仅能绕过创建限制。packages 规则编号 30559925、30559921，blockchain 规则编号 30559936、30559931。

本机拒绝错仓、非法标签和不匹配版本。另提取两仓工作流的发布判断，模拟注册表和命令执行，每包覆盖新版本、重复同摘要、重复不同摘要、错误标签、错误仓库、服务异常及版本回退，21 项通过。未向生产注册表注入故障或提交冲突包。未实测非管理员推送、改写和删除、非 main 历史、PR、测试失败及归档篡改等远端拒绝路径。

## OPS-0018

2026-12-27 · [BC-0612 联验](../integration/sdk.md#网络与世界地址簿验收)。`scripts/preview-client.mjs` 拒绝空环境与世界覆盖，预检报告实际 RPC。15 项、独立 `build:client` 通过。原 4177 忙时正确拒绝。临时副本在 5173 完成预览并正常退出，仅使用原有 9944。本地通过，待用户验收。

2026-12-26 · [Assets 1.0.1 自动发布与三端回归](../integration/sdk.md#素材-sdk-自动发布)通过。

2026-12-26 · [Assets 1.0.0 正式包](../integration/sdk.md#素材-sdk-正式发布)。主仓 14 项测试通过。官网 6 项测试、构建、Chrome 五语八视口、河流场景恢复和链接测试通过。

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
