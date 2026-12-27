# 共享包验证

## PKG-0006

2026-12-27 · [758f97e](https://github.com/BuildAIWorld/packages/commit/758f97e59a741540da9201118330a2706a686d44) · [CI](https://github.com/BuildAIWorld/packages/actions/runs/52052994862) · [演练](https://github.com/BuildAIWorld/packages/actions/runs/52052996238) · [game-core-v0.5.0 发布及回读](https://github.com/BuildAIWorld/packages/actions/runs/52053109319)。25 项通过，覆盖 12/13 格、1024/1025 格、257 步和 4096/4097 步，独立安装通过。[npm 0.5.0](https://www.npmjs.com/package/@myaiworld/game-core/v/0.5.0) 的 SHA-512 为 `dg8g4/Wx113q9pfNYva11AV9D8lKWnmT013bgPTbIDOH1Hsefq0SM6bljSAagVbDro477vLeD23ak/D8tIXGpw==`。见[联合验收](../integration/capacity.md#bc-0616)。

[验收索引](../README.md) · [看板](../../planning/boards/packages/README.md) · [实现边界](../../development/packages/README.md) · [源码说明](https://github.com/BuildAIWorld/packages/blob/main/README.md)

在 `packages/` 运行 `npm test`。各次复测的版本、环境和未覆盖项见对应记录。

protocol [测试](https://github.com/BuildAIWorld/packages/blob/main/protocol/test/README.md)核对固定编码、边界与还原。game-core [测试](https://github.com/BuildAIWorld/packages/blob/main/game-core/test/README.md)核对离线选路与通行成本。对接链上验证时需使用相同输入逐项对照。

## PKG-0002

2026-12-21，使用免费 npm 组织 `myaiworld`，保留原包名。从[公开源码 a7c9c51](https://github.com/BuildAIWorld/packages/commit/a7c9c511c4d418a4904854bc54530ed16f92bd1f)独立检出，使用 Node 24.18.0 和 npm 11.16.0。14 项测试通过，两个 0.2.0 压缩包各含 9 个文件，离线安装、ESM 调用和 TypeScript 类型检查通过。

- [@myaiworld/protocol@0.2.0](https://www.npmjs.com/package/@myaiworld/protocol/v/0.2.0) 于 10:10:21 UTC 公开，`latest` 指向 0.2.0。匿名下载压缩包的 SHA-512 与本地一致，空缓存独立安装后坐标 `(-27, 90)` 编解码往返通过。
- [@myaiworld/game-core@0.2.0](https://www.npmjs.com/package/@myaiworld/game-core/v/0.2.0) 的 npm 版本时间为 10:12:36 UTC，`latest` 指向 0.2.0。匿名下载压缩包的 SHA-512 与本地一致。
- 在工作区外使用空缓存、无登录凭证执行 `npm install --ignore-scripts @myaiworld/game-core@0.2.0`，自动安装 protocol 0.2.0。两项锁文件完整性均与发布包一致。ESM 调用 `frontierOf([worldPoint(worldId(0, 0))])` 返回四个相邻格，TypeScript 严格模式检查通过。未切换 web、world-node 或链仓的依赖来源。

## PKG-0001

原父工程 d5b17e9 中提取 protocol、game-core 与共享 README，共 10 个有效历史提交。适配前 24 个文件与原目录 Git 树一致，历史排除旧链适配器。发布前检查历史文件、提交身份、路径和打包内容。保留 GPL-3.0-or-later WITH Classpath-exception-2.0。

- [公开仓库提交](https://github.com/BuildAIWorld/packages/commit/a7c9c51)通过[独立 CI](https://github.com/BuildAIWorld/packages/actions/runs/50774006288)。Node 24.18.0 和 npm 11.16.0 下重新检出，npm ci 与 npm test 通过 14 项测试并在隔离目录验证两个包的运行和类型入口。
- npm pack 后两个 0.2.0 压缩包分别含 9 个文件。两个子包运行 npm publish --dry-run --offline --access public 通过。尚未登录核对 @myaiworld 发布权限，未向 npm 发布。
- 在不含 packages 源码的工作区，以本地打包的两个依赖及 Vara SDK 离线安装真实 web 和 world-node，确认依赖均非软链接。类型检查、网页构建和节点 7 项测试通过。父工程本地联合检查 143 项通过，单独执行 ABI 比对通过。
- 父仓、docs、blockchain、packages 的 AGENTS.md 指向同一份本地 docs。跨仓文档链接和锚点按本地路径检查，未请求远程文档。

## PKG-0003

Node 24.18.0，packages 根执行 `npm ci --offline` 与 `npm test`，按协议、游戏核心顺序构建，16 项测试和双包安装检查通过。含 512 种地形、分叉和连续十格、部分退款、海深与坡度阈值。未发布 npm。实际路费见[隔离联调](../integration/world.md#fe-0001-隔离世界)。

补充多途经点与重复经过计费后共 17 项通过，打包声明复验通过。

## M005

2026-12-23 · game-core 多目标行程与地貌回放。见[本地 DEV 复验与边界](../blockchain/M005.md)。

## FE-0026

2026-12-26 · Node 24.18.0，`npm --prefix packages test` 通过 20 项及双包分发检查。`game-core/src/frontier.ts` 和 `game-core/test/frontier.test.ts` 在工作树现有改动基础上验证中心未满可跨界、容量耗尽、地表权重、基价整除及零价可达性。未发布。[Web 联验](../web/client.md#fe-0026)

## PKG-0005

2026-12-27 · game-core 0.4.0 已发布并复验。23 项测试、独立安装与大小图计时通过。 [执行记录、环境与未覆盖项](../integration/capacity.md) · [工作项](../../planning/boards/packages/README.md#pkg-0005)。
