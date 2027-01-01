# 共享包验证

## PKG-0014

2027-01-02 · Game Core 0.10.0 已发布。f130aff 的 [CI](https://github.com/BuildAIWorld/packages/actions/runs/53172556180)、[演练](https://github.com/BuildAIWorld/packages/actions/runs/53172564491)及 [Actions 发布和回读](https://github.com/BuildAIWorld/packages/actions/runs/53172659867)通过。第一次 verify 取得元数据后下载归档返回 404。确认公共归档与本机候选逐字节相同后仅重跑 verify。npm SHA-512 为 `zjW9p/9/JGjmrhV0KSwJ8LG8DDOIquBh2Tknt17oEp6oTdeMBzxlqqUaEMPsIDEIIeW5nBW+bU1xjfUUoiOlOw==`。干净缓存验证独立安装、ESM 和类型通过。

- 跳过未发布的 0.9.0。0.8.0 和 0.10.0 的公开运行时导出只替换地表入口，frontierOf、负坐标键与非法费用回执结果相同。旧调用在原版可运行，新版静态类型与加载均拒绝旧导出。0.x 不兼容升级按次版本发版。改用 replayTerrain8(centers) 与 generated()，移除资源总池参数及 remaining()。保持 Protocol 0.3.0。
- Node 24.18.0、npm 11.16.0。35 项测试、两包构建及审包通过。用 npm 正式包复核[链上回归](../blockchain/releases.md#abi-44-联合回归)和[联合版本](../integration/sdk.md#地表-8-联合版本)。

2027-01-01 · [Game Core 0.10.0 本机候选](../../development/packages/README.md#pkg-0014)。Node 24.18.0，npm test 构建 Protocol 后构建 Game Core，35 项测试和隔离安装的 ESM、类型检查通过。旧 terrain7 源码与构建产物移除。新入口 replayTerrain8(centers) 的类型只接受中心列表，generated() 返回数值副本。在独立项目用 tsc --strict --noEmit 和 Node 检查新入口与初值，旧导出、余额查询和传入预算的调用均未通过类型检查。无预算参数和剩余池查询。覆盖失败批次不入账、逆序、九中心与总量核对。归档 SHA-256 为 `a42d173bdb494f79f4fca569b20371e1d6c127a12379f364d6ae33d3f3b43adf`。未发布。[与 Rust 比对](../integration/sdk.md#bc-0639)。

## PKG-0013

2026-12-29 · [地表 7](../../development/packages/README.md#pkg-0013) Game Core 0.9.0 本机候选。移除 replayTerrain6 和 Terrain6，公开 replayTerrain7 和 Terrain7，Protocol 未改。packages 根 `npm test` 通过 33 项、构建、独立安装和类型验证。固定时间平移、非法中心、批内乱序、对角断开、共享边、水位和双池覆盖。离线审计使用本机候选产物与链仓已安装的 @noble/curves 1.9.7 运行，未引入跨仓依赖。单中心 9 格、九中心 81 格、首轮 84 格及跨分区后 102 格与对应 Quicknet 签名逐项通过，见[实测](../blockchain/releases.md#bc-0634)。未发布。

2026-12-29 · 补充[创世与正交回归](../blockchain/releases.md#创世与正交回归)。packages 下 `npm ci --offline --no-audit --no-fund`、`npm test` 通过，35 项测试、两包构建、类型检查、独立安装及导出验证通过。game-core/test/terrain7.test.ts 用独立合成样本做九槽、三种输入、八次平移共 216 次中心全字段比较，换输入后角点改变。三组断开列均返回 TERRAIN_ANCHOR，双池未动，随后合法八格与逆序全新复算逐格相同。未改生产代码和依赖。

## PKG-0012

2026-12-29 · [Game Core 0.8.0](https://www.npmjs.com/package/@myaiworld/game-core/v/0.8.0) · [提交](https://github.com/BuildAIWorld/packages/commit/1bb5f15fda110f7d7ed30270ec4b0bf08ee24a53) · [CI](https://github.com/BuildAIWorld/packages/actions/runs/52353135957) · [演练](https://github.com/BuildAIWorld/packages/actions/runs/52353150705) · [发布及验证](https://github.com/BuildAIWorld/packages/actions/runs/52353398078)。[上版对照](#pkg-0011)已覆盖生成与权属变化。Protocol 仍为 0.3.0。干净安装后 32 项测试通过，包声明与独立安装通过。演练和本地 tarball 完全一致。管理员创建受保护标签，GitHub 记录了创建限制的管理员例外。发布作业完成后最初仍返回 404，未重复推送。最终 Actions 回读、本地 npm 下载逐字节对照、空项目安装均通过。SHA-512 为 `sha512-HF5CKt29XFi4L4DeUvpjyPB95i98YS8zh0KBKXpa5xe0DvEcxDMBl4YZe8J8gXER4KyMG0fvlVK0c2+7tRod0Q==`。

## PKG-0011

2026-12-29 · [隔离联验](../integration/sdk.md#bc-0629) · [Game Core](https://github.com/BuildAIWorld/packages/tree/main/game-core) 在 packages 运行 `npm test`，32 项通过，独立安装校验通过。检查优先截止前后、区分他人、优先期内成交与创世直接开放。

与本地 df85e2c 的 terrain6.ts 对照。以 (0,0) 为中心生成 3 × 3，随后 128 批各 64 格。批次 b 和格序 i 从 0 开始，x = 2 + i mod 8，z = 8b + floor(i/8)。每格输入为 UTF-8 字符串 `38/` 接十进制坐标键的 SHA-256 字节。新旧两组使用各自总池且都未触顶。8,201 格中旧版 1,884 格不可售。剔除旧可售位后，地表、流向、边界与初储等所有输出逐值相同。这是离线固定输入对照，未模拟区块随机性或资源接近耗尽时的同值性。

## PKG-0010

2026-12-29 · [DEV 换版](../../development/blockchain/deployments.md#bc-0628) · [源码与锁文件](https://github.com/BuildAIWorld/packages/commit/df85e2c59c7e947d5f3840f7c767e4ea064d5d3f)。干净安装测试 32 项通过，空项目 ESM、声明与 [CI](https://github.com/BuildAIWorld/packages/actions/runs/52337667263) 通过。每个标签都指向同一 main 提交，分别完成只读演练、OIDC 发布、来源证明、公共 npm 回读与独立安装。

| 包 | GitHub Actions | npm 与本地 SHA-512 |
| --- | --- | --- |
| @myaiworld/protocol 0.3.0 | [演练](https://github.com/BuildAIWorld/packages/actions/runs/52337678724) · [发布及回读](https://github.com/BuildAIWorld/packages/actions/runs/52337873577) | `sha512-hgIG18nmSuYO3E/sJTOCAFur+zpMIxdHXvKEWuou1WjtEJhX3Bj7CfcR7HRCMV+DX+a7LJGnC2goQC/N17r1Lw==` |
| @myaiworld/game-core 0.7.0 | [演练](https://github.com/BuildAIWorld/packages/actions/runs/52339405564) · [发布及回读](https://github.com/BuildAIWorld/packages/actions/runs/52339585104) | `sha512-6Z5QEYWL0H94ZqLFfeflYgKo8a81bljez9VhmpmuPxNYyBkG45My7ui9mu5CaS5rzlF8qAVfZckjRbYVQb5kww==` |

Protocol 的元数据先于归档可见。前两次 GitHub 验证下载归档返回 404。独立下载与 CI 归档一致后无缓存安装通过，第三次验证成功，仅重跑 verify，未再次发布。

## PKG-0009

2026-12-28 · [网格 2 坐标与地表 6 复算](../../development/packages/README.md#pkg-0009) · [隔离条件](../integration/sdk.md#bc-0626)。Protocol 的 worldGrid.ts 使用统一 40 位键，验证中心 65,536 个位置、端点、负坐标和行界。Game Core 的 terrain6.ts 接收已验证扰动，复用同一成形逻辑实现初始与新增格，删除 reveal.ts、terrain5.ts 和旧包入口。按依赖顺序构建，通过 `npm test` 32 项及两个 ESM 包独立安装与声明校验。另见[逐格对照](../experiments/README.md#exp-0007)。

## PKG-0008

2026-12-28 · [八位网格地址与分区定位](../../development/packages/README.md#pkg-0008) · [隔离环境与限制](../integration/sdk.md#bc-0625)。在 packages 运行 `npm test`，32 项通过，含构建、独立安装和类型验证。protocol/src/plotAddress.ts 与 worldGrid.ts 共享单轴边界。逐一验证中心 65536 个码的唯一性、原键往返、世界绑定、极值、负坐标分区和经纬截断区分。

## PKG-0007

2026-12-28 · [地表 5 回放](../../development/packages/README.md#pkg-0007) · [提交 c00d783](https://github.com/BuildAIWorld/packages/commit/c00d78335b1411d257b4e3483eabf7078af11a37) · [CI](https://github.com/BuildAIWorld/packages/actions/runs/52149781977) · [演练](https://github.com/BuildAIWorld/packages/actions/runs/52149784076) · [game-core-v0.6.0 发布及回读](https://github.com/BuildAIWorld/packages/actions/runs/52149913352)。

Node 24.18.0，28 项通过。候选、公开归档和本地空项目复验的完整性同为 `sha512-TtzJ4O45AzfXlgfP/1pEr+66m2uLdWJF3vS5bG0JT5R0oVFdtnRZy7YSueZKQCMmB3YaQTjRF8rzyhF/e1BP1w==`。保留旧版入口。由链仓提供已核验输入，独立回放两个 DEV 世界 178 和 388 格，逐格比较角点、趋势、流向、生态、初始木矿及可售性，见[链上证据](../blockchain/releases.md#bc-0621)。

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
