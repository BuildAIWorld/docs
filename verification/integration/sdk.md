# 链与素材 SDK 联验

[返回跨模块联合验收](README.md) · ABI 29、升级与回退矩阵、三端素材候选及前期样本。

## 素材 SDK 三端联调

2026-12-26 · 推送后补验。GitHub Actions 通过 [Assets](https://github.com/BuildAIWorld/assets/actions/runs/51926996905)、[Web](https://github.com/BuildAIWorld/web/actions/runs/51927062801)、[Council](https://github.com/BuildAIWorld/council/actions/runs/51927073727)、[官网](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51927083851)、[主仓](https://github.com/BuildAIWorld/my-ai-world/actions/runs/51927192378)、[Packages](https://github.com/BuildAIWorld/packages/actions/runs/51927014560) 和[区块链复验](../blockchain/releases.md#bc-0611)。以下为推送前的本机记录。未发布 Assets npm。

2026-12-26 · 本地通过，待用户验收。Node 24.18.0、npm 11.16.0、Chrome。本次授权覆盖本地包接入，不发版。[AST-0019](../assets/README.md#ast-0019) 的最终 179 文件候选取代此前归档。Web、Council 与官网锁定同一份 file:myaiworld-assets-1.0.0.tgz。通过主仓 scripts/asset-sdk.mjs 为三端分别准备归档，在应用外移走素材源码后逐仓 npm ci --ignore-scripts、npm run check，复验主仓 build:client、Web 静态和 Pages、Council 本地构建。篡改归档会被拒绝。未跟踪 tgz 不入库。

- [Web](../web/client.md#fe-0028)、[Council](../council/contracts.md#co-0011)、[主仓和官网](../devops/builds.md#ops-0018) 均完成。移动视口 390×844 本机 Chrome 访问 4177、4178，分别只连接 9944 和 19946。区块从 3384 到 3389 和 3388，无页面错误和 HTTP 失败。
- 其他回归包括 blockchain 141 项与 SDK 独立构建、packages 20 项与双包离线安装、experiments 5 项与构建、world-node 按原提交和原 0.2.0 归档在临时目录安装检查 17 项。九仓共 371 项自动化测试通过。构建有大分块提示。
- 推送前未验证用户真机、远端 CI、npm 发布和线上托管。远端 CI 结果见本节开头。临时 CI 需 assets 上游有配套 sdk:pack 和相同内容，锁不匹配将拒绝安装。发布核验后再统一替换三个应用的来源和本地制包步骤。历史验证记录保留。

## 共享 SDK 分阶段验收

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
