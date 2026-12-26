# 链与素材 SDK 联验

[返回跨模块联合验收](README.md) · ABI 29、升级与回退矩阵、三端素材候选及前期样本。

## 节点 npm 切换

2026-12-26 · [WN-0013](../world-node/README.md#wn-0013) 已取代下文各轮保留旧节点包的限制。当前 Web 和节点四项直接依赖的版本、来源及摘要一致。历史联合清单不变。

## 素材 SDK 自动发布

[Web 部署](https://github.com/BuildAIWorld/web/actions/runs/51958604890)、[Council 部署](https://github.com/BuildAIWorld/council/actions/runs/51958616125)、[官网部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51958608385)均成功。公开站点 /web/、/council/、/ 的 HTML 和引用的首屏 JS、CSS 均可下载，浏览器交互回归在本机执行。

2026-12-26 · [OPS-0020](../devops/builds.md#ops-0020) · [npm 1.0.1](https://www.npmjs.com/package/@myaiworld/assets/v/1.0.1)。assets ef7a9a4，14 项测试通过，错误标签与版本被拒绝。189 文件中仅 package.json 和 README.md 与 1.0.0 不同。GitHub 构建、npm 回读、空缓存下载及三端锁文件 SHA-512 一致，值为 `sha512-+60mLoONLwoh1l20Mg2S9c2QEgqLLgAMUXS+GnKE7a7GZqrvIzZ5j6IcVIL7FEMEox06gyvOCWAXg4cNT+Lv1A==`。SLSA 记录的仓库、工作流、提交、标签和归档摘要均吻合。空项目安装并加载五个入口，三端逐文件核对一致。

本机 Node 24.18.0、npm 11.16.0。Web cc95941 通过 139 项测试、常规及静态和 Pages 构建，Chrome 1440 与 390 宽度各 563 项断言。Council 981cb53 通过 22 项测试、双构建、本地 DEV 治理查询与重连、双视口浏览器测试。官网 e8a9a3c 通过 6 项测试、构建、五语八视口和场景降级检查。未部署合约或执行钱包签名。

## 素材 SDK 正式发布

2026-12-26 · AST-0019、AST-0020。macOS、Node 24.18.0、npm 11.16.0。基于下方精修工作树，基础库升至 game-core 0.3.1、protocol 0.2.1。assets 的 npm run check 14/14、sdk:check、sdk:pack 和发布演练通过。与精修候选对比，文件清单相同，只有 package.json 的依赖变更。经授权使用 npm CLI 完成首次[公开发布](https://www.npmjs.com/package/@myaiworld/assets/v/1.0.0)，未用 GitHub Actions。未发布私有工作包、用户数据或组织投稿。

- 公共注册表 latest 1.0.0，189 文件，438349 字节。空缓存下载与审核归档逐字节相同。三端锁定同一 SHA-512 `sha512-Lrypdwd1C86SN+tjXANHfFklHkfA22Yj4FIUev+3mroVVkOlWt7cgL877TL9oQaug59GUswN2k/YG7I4IUvHFQ==`。空项目安装并加载 node、gateway、branding、council、models.js 成功。
- Web、Council、官网各自 npm ci --ignore-scripts。CI 移除素材仓检出和制包，主仓 scripts/asset-sdk.mjs 校验 npm 精确版本、来源与摘要字段。旧 game.json 联合版本及 world-node 不变。Vara 1.0.1 仍依赖 protocol 0.2.0。
- [Web](../web/client.md#fe-0028) · [Council](../council/contracts.md#co-0011) · [官网与主仓](../devops/builds.md#ops-0018)。本次仅本地回归，未推送 GitHub、部署网站或复测真实钱包交易。资产包后续 OIDC 绑定与标签保护另行安排。

## 系统素材精修

2026-12-26 · [需求](../../requirements/functional/community-assets.md#系统素材精修) · [采样与验收边界](../../requirements/technical/resource-packs.md#精修与采样)。本机工作树基于 assets 6d02ada、web 4c13cff、council 04eecf2、website c042b07。macOS、Apple M5、Node 24.18.0、npm 11.16.0、Chrome 159.0.8154.113、ANGLE Metal。只使用授权的本地候选，未发布、推送、部署或切换注册表。

1. [AST-0020](../assets/README.md#ast-0020) 复建 @myaiworld/assets 1.0.0，共 189 文件、438347 字节。SHA-512 为 `sha512-9NU9X/W6nH5+GX2UqOzgeeu6KSwapMgJd5tYyiLwKgd+mbNqEFuYmsgSc0/mK/k91mBNXYIuowGbYDua7BYS8w==`。保留[前一候选](#素材-sdk-三端联调)的 426055 字节归档和三个原始锁，回退时同时恢复匹配的调用方版本、原归档和锁。校验三端锁逐份只有该完整性值变化。
2. 三端分别以 npm ci --ignore-scripts 安装同一归档，运行主仓 scripts/asset-sdk.mjs 复核来源及摘要。运行各仓 npm run check 和浏览器回归。见 [FE-0029](../web/README.md#fe-0029)、[CO-0012](../council/README.md#co-0012)、[OPS-0019](../devops/README.md#ops-0019)。构建有大分块提示。无链端、公开协议、私人原件及组织投稿改动。

### 五视图复测

按[原负载输入](resources.md#五视图负载)重建本机测试。原点周围 225 格，漫游 3 × 3、预览 7 × 7、岛屿和探索各 225 格，二维详细格宽 18。漫游每格一批，其余三维各一批。四个 WebGL 场景和一个 Canvas 2D，关闭连续动画。每组 180 帧，每 12 帧切换覆盖，取 179 个间隔排序后的第 171 项为 P95，三轮取中位数。表中数字按旧版至精修版排列。比较同一驱动下的新旧包，不与早期记录的不同批次直接比较。

| 负载 | 三次 P95，毫秒 | 中位数，毫秒 | 常态三角形 | 替换共存峰值三角形 | JS 堆峰值，MiB |
| --- | --- | --- | --- | --- | --- |
| 混合 | 42.5 / 45.3 / 44.3 → 31.9 / 37.3 / 34.2 | 44.3 → 34.2 | 120346 → 111308 | 231088 → 231374 | 201.74 → 203.96 |
| 水域 | 18.6 / 18.7 / 18.7 → 17.7 / 17.7 / 17.8 | 18.7 → 17.7 | 18162 → 17802 | 52785 → 52065 | 84.47 → 81.02 |
| 窄屏水域 | 18.3 / 18.6 / 18.7 → 17.7 / 18.1 / 17.6 | 18.6 → 17.7 | 18162 → 17802 | 52785 → 52065 | 84.35 → 88.55 |

各组均在 10% 预算内。每帧共 12 次三维绘制，另做五轮覆盖和复原后，均恢复 12 网格、12 材质和原三角形数。额外独立复跑，释放四个引擎后强制回收，按上表顺序用 Runtime.getHeapUsage 读取旧版 5667184 / 5634904 / 5634848 字节，新版 5850180 / 5711028 / 5705464 字节。包含页面和脚本。另有[实际连续漫游](../web/README.md#fe-0029)和[逐帧水体测试](../assets/README.md#ast-0020)。混合切换仍可超过一帧。未验证真机、实际显存、长期泄漏、远程 CI 和线上托管。美术观感待用户验收。主仓目录检查、docs 链接检查、站点构建和涉及仓库的 git diff --check 通过。

## 素材 SDK 三端联调

2026-12-26 · 推送后补验。GitHub Actions 通过 [Assets](https://github.com/BuildAIWorld/assets/actions/runs/51926996905)、[Web](https://github.com/BuildAIWorld/web/actions/runs/51927062801)、[Council](https://github.com/BuildAIWorld/council/actions/runs/51927073727)、[官网](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51927083851)、[主仓](https://github.com/BuildAIWorld/my-ai-world/actions/runs/51927192378)、[Packages](https://github.com/BuildAIWorld/packages/actions/runs/51927014560) 和[区块链复验](../blockchain/releases.md#bc-0611)。以下为推送前的本机记录。未发布 Assets npm。

2026-12-26 · 本地通过，待用户验收。Node 24.18.0、npm 11.16.0、Chrome。本次授权覆盖本地包接入，不发版。[AST-0019](../assets/README.md#ast-0019) 的最终 179 文件候选取代此前归档。Web、Council 与官网锁定同一份 file:myaiworld-assets-1.0.0.tgz。通过主仓 scripts/asset-sdk.mjs 为三端分别准备归档，在应用外移走素材源码后逐仓 npm ci --ignore-scripts、npm run check，复验主仓 build:client、Web 静态和 Pages、Council 本地构建。篡改归档会被拒绝。未跟踪 tgz 不入库。

- [Web](../web/client.md#fe-0028)、[Council](../council/contracts.md#co-0011)、[主仓和官网](../devops/builds.md#ops-0018) 均完成。移动视口 390×844 本机 Chrome 访问 4177、4178，分别只连接 9944 和 19946。区块从 3384 到 3389 和 3388，无页面错误和 HTTP 失败。
- 其他回归包括 blockchain 141 项与 SDK 独立构建、packages 20 项与双包离线安装、experiments 5 项与构建、world-node 按原提交和原 0.2.0 归档在临时目录安装检查 17 项。九仓共 371 项自动化测试通过。构建有大分块提示。
- 推送前未验证用户真机、远端 CI、npm 发布和线上托管。远端 CI 结果见本节开头。临时 CI 需 assets 上游有配套 sdk:pack 和相同内容，锁不匹配将拒绝安装。发布核验后再统一替换三个应用的来源和本地制包步骤。历史验证记录保留。

## 共享 SDK 分阶段验收

2026-12-26 · [OPS-0020 发布](../devops/builds.md#ops-0020)后，[Web](../web/client.md#fe-0027) 与 [Council](../council/contracts.md#co-0010) 在 Node 24.18.0、npm 11.16.0 分别锁定 Vara 1.0.1。Web 与 Game Core 0.3.1 共用 Protocol 0.2.1。Vara 仍锁 Protocol 0.2.0，两端本地 Assets 仍锁 Game Core 0.3.0 与 Protocol 0.2.0。未强制覆盖传递依赖，未改变应用调用、部署清单、官网或节点。

2026-12-26 · 计划已确认，[合约离线验证及隔离部署发布](../blockchain/releases.md#bc-0610)通过，[SDK 发布及 npm 复验](../blockchain/releases.md#bc-0611)通过，两端与主仓本机验收通过，待用户真机确认。依据[功能](../../requirements/functional/client.md#客户端独立升级)、[技术约束](../../requirements/technical/README.md#三端共用链-sdk)、[交接要求](../../architecture/protocols.md#合约发布与客户端升级)与[链仓接口](../../development/blockchain/README.md#合约先行与共享-sdk)。逐阶段记录提交、环境、命令、输入、预期与实际、未覆盖项、证据链接和用户验收结论。失败时记录阻断点，复验通过前不推进。

| 顺序 | 复现与通过条件 | 证据归属 |
| --- | --- | --- |
| 1 合约离线 | 链仓运行 Rust 测试、独立合约基线检查和 npm test。十一程序重建复核。对候选元数据分别篡改代码 ID、方法头和回复路由均须失败。SDK、前端及节点源码无本阶段修改。 | [链仓](../blockchain/README.md) |
| 2 部署与 GitHub | 授权后在隔离 DEV 分别部署七程序游戏和十一程序治理世界。按下述样本读回实际值。链上代码、绑定、ABI、最终块和 GitHub 固定提交、标签、Release 摘要可相互核对。缺任一证据不进入 SDK。 | [链仓](../blockchain/README.md) |
| 3 SDK 与 npm | 链仓复验绑定和 npm test。用 npm pack 的实际包分别做三入口独立安装、类型检查和执行测试。检查包文件清单与浏览器构建依赖图。授权发布后从 npm 干净安装准确版本，核对完整性并重跑样例。无兄弟仓路径、私钥、本机地址或部署脚本。 | [链仓](../blockchain/README.md) |
| 4 Web | 仅在 npm 复验后改依赖。无链仓检出运行 npm ci、npm run check 和直连构建。复测非默认报价、跨区行程、探索与购地、出生与交接、发言和历史回执。换号、断线、异步旧响应或规则切换不得沿用旧报价。 | [Web](../web/README.md) |
| 5 Council | 独立执行 npm ci、npm run check、build:council、test:browser、test:dev。七程序不开放治理写入，旧十程序按声明兼容或明确拒绝，十一程序核验角色、名单与授权。固定块、撤权、错链、过期预览和未知动作均不得签名。旧链接仍能定位。 | [Council](../council/README.md) |
| 6 联合回归 | 两端分别做五语桌面与窄屏复测，普通静态站不加载 DEV 签名入口。按兼容矩阵分别验证仅换 Web、仅换 Council、两端均换和回退。主仓运行 npm test，复核节点旧归档未被替换。 | 本节汇总，保留各端实际版本与限制 |

**合约样本。** 在 Resident、World、Land 对照创世记录和同一合法治理排期。以满足通知期和结算约束的生效高度 H 为界，检查 H−1、H、H+1，保存实际高度。含零价、非默认通勤基价（10 的倍数）、销毁基点 0 和 10000、非默认正数窗口。查 0、未知编号、当前、待生效与历史版本。比对规则字段、实际订单结算与 Message 实际窗口，读取不改变状态。账本错位以隔离演练或可重放样本验证，标明来源，不能用模拟替代部署读回。

**SDK 样本。** 同一最终块出现规则分歧时，仅依赖该规则的操作被禁用。旧订单保留原版本，缺证据展示不可用。错误代码、绑定或 ABI 不得签名。业务接口兼容的两套 ABI 用同一调用样例验证。两份浏览器产物分别排除另一端专属实现和 Node 运行时。Node 24 无浏览器环境从 `/node` 读取网络状态，验证地址规范化、有效签名、被改消息和不可达 RPC，保持协议类型可赋值。未获支持的旧版必须安全拒绝，不以整体强制升级充当兼容测试。

**交付复验。** [Web](../web/client.md#fe-0027) 与 [Council](../council/contracts.md#co-0010) 分别锁定 npm 1.0.0。两端安装与构建均不引用链仓。Chrome 在同一七程序 ABI 29 游戏部署上分别加载保留的 ABI 28 浏览器适配器及 npm 1.0.0 构建产物，使用相同 openWilderness/open 和 snapshot 调用。

| 玩家 / 治理适配器 | 玩家结果 | 治理结果 |
| --- | --- | --- |
| 29 / 28 | 108 格 | COUNCIL_BINDING |
| 28 / 29 | DEV_CHAIN | 108 格，只读 |
| 29 / 29 | 108 格 | 108 格，只读 |
| 回退 28 / 28 | DEV_CHAIN | COUNCIL_BINDING |

旧版绑定不同首块，回退须同时恢复匹配的世界及客户端，未切换原持久库。此矩阵证明独立升级与拒绝不兼容绑定。首发未有第二个兼容 npm 版，不证明跨 ABI 双向可写。十程序没有匹配的历史新部署，本轮仅验证旧 ABI 拒绝与七、十一程序上线。

**重启。** [OPS-0017](../devops/builds.md#ops-0017) · 2026-12-26 本机两节点原地重启，七程序使用隔离库 abi29-19945，RPC 9944，Web 4177/#/vara。十一程序使用 abi29-19946，RPC 19946，Council 4178/#/project。重新校验两份公开配置、首块及程序绑定，npm 样例块 973 通过。Chrome 390×844 触屏模拟分别只连接指定 RPC，Web 979→985、Council 980→984，无页面异常或 HTTP 错误。Web 规则 1、人口 0。Council 规则 2、通勤 0.0002、实际窗口 7 和 150。网页 HTTP 200。设备顺序写入性能低于 Gear 建议值，本次未做性能达标承诺。仅本机回环。两条链的余额、居民和治理权限不互通。

**初始对照。** 旧版 Web 和 Council 均绑定旧世界，切到新链后 Chrome 分别提示离线和连接失败，未呈现可写表单。候选包两端在七程序同一最终块 `0xc6c0d21c497cb468b06fa9d2869294f64fe9ec3a11bc715846288113a48b743b` 对照，均为 108 格、人口 0、版本 1。两端错误首块与七程序治理预览均拒绝。

**节点范围。** 本轮只读基线检查已完成。主仓 `game.json` 对应 blockchain 提交 `d38025c50d7b9bd95224a93b784d97a9f55ed4e1` 在本机可读。对 world-node 现有 Vara 和 assets 0.2.0 两份 tgz 执行 SHA-256 核对，均与清单一致。用主仓 scripts/prepare.mjs 在仓外按旧提交重建两份包，摘要验证通过。节点工作树及锁文件未变。未运行后端测试，未验收后端迁移。运行时签名清单切换与公网部署另行评审。

## AST-0019

以下为三端切换前的单端试验，后续以[三端联调](#素材-sdk-三端联调)为准。

2026-12-26 · [素材候选](../assets/README.md#ast-0019)在临时目录复制当前 Web 的 src、test、构建配置、game-dev-v29.json、index.html 与 npm 清单及锁，排除 node_modules、归档和 .local。仅在副本 npm install --ignore-scripts 候选包，npm ls 确认 game-core 0.3.0 去重。npm run check 137/137、npm run build:static 通过。正式 Web、CI 和主仓预览仍走旧素材归档与目录，未宣称已完成注册表迁移。

另跑 blockchain npm test 141/141 与 vara 下 node scripts/sdk-package.mjs（game、council、node），packages npm test 20/20 与双包隔离检查，council npm run check 22/22，my-ai-world npm test 13/13。Web 和 Council 构建均有体积警告。未重新部署或签名，未改 world-node。
