# 文档验证

[验收索引](../README.md) · [看板](../../planning/boards/docs/README.md) · [实现边界](../../development/docs/README.md) · [文档首页](../../README.md)

在 `docs/` 运行 `python3 .github/check-links.py`。各次复测的版本、环境和未覆盖项见对应记录。

## 文档迁移与目录检查

第四轮准备期间完成文档分类与协作规则（`AGENTS.md`）调整。已核对仓库内路径和标题锚点。Node.js 24 下运行 `npm run check` 通过 137 项测试，含上级说明与独立指南的回归（`scripts/check-directories.test.mjs`）。运行 `node scripts/check-directories.mjs` 通过目录检查。[庄园示例](../../development/packages/estate-example.md#可复核的最小检查)迁移后 8 项断言通过。此次验证限于文档与工程工具，第四轮合约仍待开发。

## 模块化整理

[DOC-0001](../../planning/boards/docs/README.md#doc-0001) · [迁移范围](../../changes/foundations.md#第四轮准备--按模块拆分规划与验收)

- 在当前工作区确认八个模块均有看板、待办池、迭代、开发指南和验证入口。逐项核对文档目录说明、站内文件、标题锚点、图片及旧路径引用。运行 `node scripts/check-directories.mjs` 和 `git diff --check`。
- Node.js 24.18.0 执行 `npm run check`，构建和 137 项测试通过，包含 [ABI 快照比对](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/test/abi.test.mjs)。迁移后[庄园示例](../../development/packages/estate-example.md#可复核的最小检查)的 8 项断言通过。
- 在 blockchain/vara 运行 `cargo test --locked --offline --manifest-path contracts/genesis/Cargo.toml`，83 项单元测试、11 项集成测试通过。默认忽略 1 项大规模地形采样，未改采样算法。此次仅调整文档读取路径，未重新部署或执行第四轮合约验收。
- 文档仍在当前仓库。独立检出、跨仓构建、外部链接可用性与前端联调尚未验证。

## 链实现与源码说明边界

[DOC-0002](../../planning/boards/docs/README.md#doc-0002) 核对受 Git 跟踪及未忽略的新增源码。Rust 源文件及 Cargo.toml 均在 blockchain。项目岗位与治理在 [world-registry](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/world-registry/src/governance.rs)，[原生财务工具](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/project.mjs)、[钱包适配](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/sdk/wallet.ts)和合约均在同一链模块。council 仅含工程说明。

检查源码和包依赖中的链 SDK、RPC、签名调用、调用头与合约文件。游戏端与服务端分别经 钱包入口（`web/src/networks.ts`）和网络入口（`world-node/src/api/network.ts`）消费链 SDK。根脚本编排命令，环境示例提供配置，protocol 定义通用接口。Vara SDK 仍依赖共享包，部分开发命令引用合仓路径。独立分发与 CI 见[拆仓条件](../../architecture/repositories.md#拆分交接)。

逐语言比对计划功能迁移前后的正文，核对本地链接、标题锚点、目录职责和 Git 空白检查。仅文档及静态检查，没有重新部署、重跑链上场景或验证独立发布。

独立仓在根执行 python3 .github/check-links.py。迁移证据见[首批独立仓](../integration/repositories.md#首批独立仓)。

## 仓库首页

[DOC-0003](../../planning/boards/docs/README.md#doc-0003) 的复测步骤如下。

- 在独立检出运行 `python3 .github/check-links.py`。检查器仍校验自动化说明的内部链接。临时加入 `.github/README.md` 时应报告首页冲突，移除后通过。
- 在 workspace 执行 `npm test` 和 `node scripts/check-directories.mjs --siblings`。已验证可省略自动化目录说明、可保留工作流指南、仍检查普通项目目录。联合检查不改动同级检出。
- 发布时比对各仓默认分支和本地提交，确认根 README 为项目首页，标题与项目名一致。仅比对提交无法发现显示优先级问题。

## DOC-0004

[在线文档站](../../development/docs/README.md#doc-0004) · 2026-12-22，已发布并完成公网复测，待用户验收。

Node 24.18.0，site/ 下 npm run build 验证静态页面、资源、片段与搜索收录。Chrome 桌面 1360 和手机宽度 390 检查品牌、河谷、菜单、深色主题、快捷键、中文章节刷新及「土地」「世界议事厅」「Vara」「OPS-0003」检索。保留连字符后工作项编号可直接定位。讨论稿和实验不入索引。官网 website/src/ 新增五语入口，npm run check 与 npm run test:browser 通过，覆盖五语和五种视口。未覆盖真机和其他浏览器。

[文档站 ceb87ea](https://github.com/BuildAIWorld/docs/actions/runs/50925450840)与[官网 445ffcf](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50925727767)均已通过 Pages 构建和部署。文档独立快照验证 159 页、33,104 个站内链接与资源引用，139 页进入搜索。Chrome 在上述两种宽度复测[公网首页](https://buildaiworld.github.io/docs/)，四组检索均命中，点击 OPS-0003 进入变更记录对应章节。中文片段直达并刷新、主题切换、快捷键及手机抽屉通过。从[官网](https://buildaiworld.github.io/)切换五语，确认已有 /web/ 和 /council/ 地址保留，点击文档链接再进入世界规则页成功。

## DOC-0005

2026-12-26 · [工作项](../../planning/boards/docs/README.md#doc-0005) · [目录约定](../../development/docs/README.md#目录与专题页)

- 从文档仓根执行 `python3 .github/check-links.py`、`git diff --check` 和 `npm run build --prefix site`。从共同目录执行 `node my-ai-world/scripts/check-directories.mjs --siblings`。
- 复查[游戏入口](../../architecture/overview.md)、[购地退款](../../development/blockchain/M005.md#行程与结算)、[在场证明](../../requirements/technical/client.md#同格发言的核验顺序)和[素材切换](../../development/assets/resource-lifecycle.md#版本选择与增量加载)。旧目录页保留章节锚点，新链接直达正文。
- 本地 Node.js 24.18.0。独立构建提交清单并核对旧章节锚点、流程图和站内跳转。主要检查路径为根导航 → 模块目录 → 专题 → 对应验收。
- 本次只核对文档与构建产物，未重新执行合约部署、钱包交易或历史性能试验。原验证仍以各自的程序、区块和版本为准。
