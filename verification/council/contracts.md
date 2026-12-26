# 治理入口与合约演练

[返回世界议事厅验收计划](README.md) · SDK 迁移、六轮 DEV 及管理台验证。

## CO-0011

2026-12-26 · [Assets 1.0.1 自动发布与三端回归](../integration/sdk.md#素材-sdk-自动发布)通过。

2026-12-26 · [Assets 1.0.0 正式包](../integration/sdk.md#素材-sdk-正式发布)。22 项测试、普通和治理构建、test:dev、test:browser 均通过。覆盖 ABI 29 本地治理查询、断线重连、桌面与移动布局及 WebGL 后备。

2026-12-26 · Council 切换 /council 与 /branding。删除前核验五份 SVG 及 olympus.ts 和原件一致。删除两个仅转发类型的文件，直接使用 Vara SDK 类型。npm run check 22/22，build:council、test:dev、test:browser 通过。覆盖五语十种视口、降级、加载重试及本机治理读取。 [三端联调](../integration/sdk.md#素材-sdk-三端联调)。

## CO-0010

2026-12-27 · [BC-0612 联验](../integration/sdk.md#网络与世界地址簿验收)。本地 `build:council` 与浏览器只访问同一 DEV。`src/liveProject.ts` 与 `src/Dashboard.tsx` 按 SDK 目标和已验证能力开放入口。23 项、公开站和直连浏览器通过。七程序未开放治理登录或写入。本地通过，待用户验收。

2026-12-26 · [OPS-0020](../devops/builds.md#ops-0020) 发布后回归。Council 直接依赖仅升级 Vara 至 1.0.1。npm run check 22/22，build:council、test:browser、test:dev 通过。Chrome 覆盖桌面与移动布局、加载失败和恢复、ABI 29 本地治理世界六区查询、五语及断线重连。以工作树 package.json、package-lock.json 和本地 Assets 候选包在临时目录执行 npm ci --ignore-scripts 与 npm ls，依赖树通过。未复测钱包签名、广播或真实交易回执。

2026-12-26 · [迁移方案](../../development/council/README.md#治理入口迁移) · [联合结果](../integration/sdk.md#共享-sdk-分阶段验收)。锁定 npm Vara 1.0.0。npm ci、npm run check（22 项）、build:council、test:browser、test:dev 通过。静态站五语十种视口、刷新与 WebGL 降级通过，产物无回环 RPC、世界标识和 injectedWeb3。COUNCIL_PROFILE=game 复验七程序无登录，默认十一程序演练验证金库查询、六栏、固定块只读、非法世界、订单查询、窄屏五语和断线恢复。SDK 负责判断动作、期限、输入及结果结构。数字链接 0、10 和账本 4 保持兼容，未知账本拒绝。

Chrome 使用链仓 council-chrome.mjs 的 verifyLogin，仅签 DEV 登录挑战。治理授权预览目标 `0xbda1a6dacbdabb2d63b1c8c053b45af119889c7598cb5567a2213e5c7c30ee5d` 与部署证据吻合，拒签未广播，换号清空预览。真实授权、执行与撤权由[临时节点测试](../blockchain/releases.md#bc-0611)另验。本次未迁移旧世界或部署公网。待真机验收。

## 六轮 DEV 联调

2026-12-22 · CO-0001 至 CO-0005，兼测 CO-0006。Council 基于 7604a90 的本机工作树，链端见 [BC-0502](../blockchain/adapters.md#bc-0502)。范围以[六轮需求](../../requirements/functional/governance/project-console.md#六轮-dev-联调)、[技术边界](../../requirements/technical/project-console.md#六轮-dev-信任边界)和[实施方案](../../development/council/project-council.md#六轮-dev-实施)为准。Node 24.18.0、Chrome、Playwright Core，使用公开 DEV 测试身份。

| 范围 | 实际结果 |
| --- | --- |
| 概览 | 无扩展可读。双世界、固定快照刷新、键盘进入地图、非法世界或快照、断开和手动恢复通过。重启隔离节点后重新切换两个世界。 |
| 居民与土地 | 首世界从 0 人、108 格到 1 人、110 格。初始和开放容量均 65536。第 1 轮可从地图查到探索订单 2。第二世界保留初始状态。 |
| 岗位与治理 | 创始人兼岗、空委员会、G1 交接撤回、技术岗换任及代次、决议 1 准入和 2 撤销。验证原文、审批、执行与实际授权分开显示。 |
| 财务 | 业务收款 1.02、已发 0.5、锁存 0.52 TVARA。出生订单 1 在历史可用时核到 0.5 入账，裁剪后标为无法核验并列发送高度。外部注资不计为业务收入。撤回交易按原生块 532 重查收录事件通过。2/3 付款公告倒计时、671 块的 0.015 TVARA 转出和回执链接刷新通过。 |
| 钱包 | 浏览器注入测试桥只签登录挑战，预览、拒签和切号清空通过。实际提交由链仓测试进程调用同一 SDK，见链端证据。 |
| 构建 | npm run check 通过 13 项、类型及静态构建。npm run test:browser 覆盖子路径、五语十种视口和加载降级。npm run build:council、npm run test:dev 覆盖六栏、375 与 1280 宽、五语切换和失效状态。Hallmark 渲染检查无失败或警告。普通 dist 未含 DEV 入口、节点地址、钱包签名接口或首世界 ID。 |

[启动与复测](https://github.com/BuildAIWorld/council/blob/main/README.md#local-vara-dev)。未用个人扩展确认真实交易，未做跨设备、长期归档或生产环境验证。首屏待办只覆盖已加载的近期记录。普通站和公开回应未开放发布或签名。用户验收未完成。

## M004 客户端联验

2026-12-22 · 基于 `7604a90` 的本机工作树，未提交。执行 `npm run check` 和独立 DEV 构建。13 项测试、类型检查、常规及本机项目厅构建通过。读取第 1 阶段岗位、两组三名成员的代理策略、财务和地图，验证提案预览与切号。[复现与限制](../integration/world.md#m004-客户端联验)。

2026-12-22 · 本地 build:council 使用同一世界，修正居民合约和 RPC 来源显示，首连中断后可恢复。[复现与结果](../integration/world.md#m004-本地入口统一)

## M005

2026-12-23 · v28 清单识别与常规检查，七程序无治理入口。见[本地 DEV 复验与边界](../blockchain/M005.md)。

## 合约管理台

2026-12-26 · CO-0001 至 CO-0006，已自检，待用户验收。[实施与边界](../../development/council/project-council.md#合约管理台) · [隔离链证据](../blockchain/clients.md#合约管理台)。

- macOS、Node 24.18.0、Chrome。Council `npm run check` 通过 21 项测试、类型检查与静态构建。`npm run test:browser` 通过桌面、手机、五语十种视口、导航刷新、降级及手势。`src/Forum.tsx` 与 `PreviewGuide.tsx` 检索说明，未把对话当成正式回应。
- 从隔离 SDK 目录执行 `npm run build:council`、`npm run preview:council`、`npm run test:dev`，通过六栏、金库直达和查询、职责入口、土地、订单、决议原文、历史固定、五语窄屏与断线恢复。`Dashboard`、`WorldViews`、`ContractExplorer`、`Duties` 与 `ManagementFields` 对应快照、业务详情、合约检索、登录及按角色预览。两份公共类型与链仓逐字节一致。
- 公开预览无钱包写入；七程序仅离线核对只读门禁，未迁移本机旧清单。没有用个人浏览器钱包实签，未验证所有写入组合，未发布。
