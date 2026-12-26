# 世界议事厅验收计划

## CO-0011

2026-12-26 · Council 切换 /council 与 /branding。删除前核验五份 SVG 及 olympus.ts 和原件一致。删除两个仅转发类型的文件，直接使用 Vara SDK 类型。npm run check 22/22，build:council、test:dev、test:browser 通过。覆盖五语十种视口、降级、加载重试及本机治理读取。 [三端联调](../integration/README.md#素材-sdk-三端联调)。

## CO-0010

2026-12-26 · [迁移方案](../../development/council/README.md#治理入口迁移) · [联合结果](../integration/README.md#共享-sdk-分阶段验收)。锁定 npm Vara 1.0.0。npm ci、npm run check（22 项）、build:council、test:browser、test:dev 通过。静态站五语十种视口、刷新与 WebGL 降级通过，产物无回环 RPC、世界标识和 injectedWeb3。COUNCIL_PROFILE=game 复验七程序无登录，默认十一程序演练验证金库查询、六栏、固定块只读、非法世界、订单查询、窄屏五语和断线恢复。SDK 负责判断动作、期限、输入及结果结构。数字链接 0、10 和账本 4 保持兼容，未知账本拒绝。

Chrome 使用链仓 council-chrome.mjs 的 verifyLogin，仅签 DEV 登录挑战。治理授权预览目标 `0xbda1a6dacbdabb2d63b1c8c053b45af119889c7598cb5567a2213e5c7c30ee5d` 与部署证据吻合，拒签未广播，换号清空预览。真实授权、执行与撤权由[临时节点测试](../blockchain/README.md#bc-0611)另验。本次未迁移旧世界或部署公网。待真机验收。

[验证索引](../README.md) · [独立仓](https://github.com/BuildAIWorld/council/blob/main/README.md) · [看板](../../planning/boards/council/README.md) · [开发方案](../../development/council/README.md)

**[六轮 DEV 联调](#六轮-dev-联调)完成本机自检，待用户验收。** [第四轮](../blockchain/round-4.md)仅证明部分链端能力。以下是未来 CO 的验收条件。每次记录构建版本、网络、程序摘要、钱包类型、最终块与公开凭证。不得上传助记词、会话材料或私人钱包文件。

| 工作项 | 待验证场景 | 通过条件 |
| --- | --- | --- |
| CO-0001 | 未安装钱包，分别从首页、两厅直达链接进入 | 无登录墙，能切换并查看公开资料。切换不改变身份，链接参数不能授予职权 |
| CO-0007 | 未出生的普通钱包签名建议，在另一台设备打开 | 不检查护照、土地或项目岗位。签署人与原文可复核。签名后断线不显示发布成功，相同签名不重复创建 |
| CO-0007 | 登录签名重用、替换建议正文、切换钱包 | 无法把登录签名当建议或将建议变成投票与批准。新作者重新确认后才能签名 |
| CO-0008 | 开发者个人建议、在任者回应、岗位移交后重试 | 个人建议不带官方身份。历史回应可核查，离任者无权代表原岗作新决定。财务权限不自动授权代表项目发言 |
| CO-0008 | 采纳后未排期、局部交付、正式治理被拒绝 | 两厅共享原建议与处理理由，排期、发布和链上生效分别标明。建议热度不能直接执行或更改既有产权 |
| CO-0001 | 无扩展浏览器访问，关闭游戏后台 | 不提示登录。按同一最终块核对居民记录、容量和已揭晓格数。示例初始 108 格，两人争抢相同 10 格后为 118 格，居民转移不增加人口 |
| CO-0002 | 访客通过分享链接核查提案和公告 | 可对照目标、摘要、审批、时间与生效状态。空委员会、无章程、权限未知和历史缺页分别显示，不捏造提案正文 |
| CO-0003 | A 同时担任 G1、技术、财务。普通钱包登录，切链、切号或撤权 | A 可分别预览三项职责。普通钱包没有岗位批准权。旧预览失效，钱包拒签不提交，退出登录仍能监督 |
| CO-0004 | A 仅移交技术岗给 B | 公示 6 个 Gear 块（约 18 秒），自批准第 100 块（约 5 分钟）截止。执行前旧人履职，执行后 B 只取得审核权，A 保留 G1 与财务。重复执行无效，过期和撤销正确展示 |
| CO-0004 | G1 工坊准入、撤销和参数修改 | 缺一轨批准时不能生效。普通构建不允许调价或暂停。执行后核对目标账本，撤销不得抹掉存量资产 |
| CO-0005 | 1/1 转 2/3，再替换一人，旧组有未完成多签 | 当前门槛和公告到期前不能行权。复用有在途记录的组被工具拒绝。P 与其他岗位不变。否决组未授权时不显示为有效保护 |
| CO-0005 | 同一块既有退款又有额外转入，归档 RPC 部分缺失 | 能区分订单、退款、业务到账和其他转入。余额不被当作累计收益。缺失明细显示覆盖区间，不重发付款 |
| CO-0006 | 静态子路径直接打开、刷新、断网和恢复 | 不访问游戏后端或私人服务。断网时禁写且标记旧快照，恢复后重新验权。产物无私钥、DEV 签名脚本或生产环境未授权入口 |

每项以后单独追加证据和未覆盖范围。静态托管成功不等于主网授权。

## 渐进加载与缩放

2026-12-21 · CO-0001、CO-0006，本地工作树，待验收。依据[首页要求](../../requirements/functional/governance/project-console.md#首页与世界动态)与[实现方案](../../development/council/README.md#渐进加载与缩放)。涉及 index.html、src/main.tsx、src/HeroBackground.tsx、src/stage.ts、src/homeZoom.ts、src/App.tsx、样式及五语提示。

macOS、Node.js 24、Chrome，Vite 生产预览 /council/，1280 × 800，禁用缓存。Chrome DevTools 模拟 187500 字节每秒下行、150 毫秒延迟。分别取改动前后一次首页冷启动，从导航开始计时。首个内容取 first-contentful-paint，其余在浏览器帧中观察页头、场景 active 与入口解除隐藏。后两项表示开始呈现，不含淡入结束。

| 观察点 | 改动前 | 改动后 |
| --- | ---: | ---: |
| 首个可见内容 | 1.01 秒 | 0.20 秒 |
| 页头挂载 | 0.97 秒 | 0.97 秒 |
| 三维首帧提交 | 2.92 秒 | 2.08 秒 |
| 入口开始出现 | 5.89 秒 | 5.11 秒 |

常规推镜的 WebP 请求从约 244 kB 降为零。场景脚本实际压缩传输约 155 kB，构建输出约 609 kB，Vite 仍提示体积。以上是单机模拟样本，不代表公网时延。

- npm run check 通过 9 项测试、类型检查和构建。npm run test:browser 验证五语、十组尺寸、交互和无 WebGL。test/loading.mjs 阻断主脚本再重载，延迟场景验证加载期间切换语言和钱包说明，检查跳过、超时直达、迟到不重播、下载失败降级和两厅恢复缩放。
- 390 × 844 Chrome 移动模拟，双指间距由 72 增至 232 像素。首页 visualViewport.scale 保持 1，公众议事厅变为约 3.47。键盘和组合滚轮合成事件检查仅首页拦截，其他快捷键保留。Hallmark 无失败，单屏提示符合要求。
- 未部署或验证真实公网、缓存配置、iOS 和 Android 真机。系统级缩放、浏览器菜单或强制辅助功能不在网页可控范围。

## 游戏按钮外观

2026-12-21 · CO-0001，macOS、Node.js 24、Chrome，本地工作树待验收。依据[首页需求](../../requirements/functional/governance/project-console.md#首页与世界动态)和[实现方案](../../development/council/README.md#游戏按钮外观)。src/App.tsx 和 src/game-emblem.svg 使用游戏原版地块，src/style.css 和 src/tokens.css 实现切角、厚边和按压状态。

- npm run check 通过 9 项测试、类型检查和生产构建。npm run test:browser 在 /council/ 验证悬停抬升、按下、键盘焦点、减少动态和五语各十组尺寸。检查图标、文字和暂停键不重叠。320 × 568 中文单行可读。Hallmark 无失败，仅提示单屏。
- [联验](../integration/README.md#议事厅场景)核对原版地块与地图跳转。未测试手机真机、正式域名和游戏业务。

## 开场与游戏入口

2026-12-21 · CO-0001、AST-0006，macOS、Node.js 24.18.0、Chrome，本地工作树，待验收。[首页要求](../../requirements/functional/governance/project-console.md#首页与世界动态) · [实现方案](../../development/council/README.md#开场与操控) · [游戏地图与字标联验](../integration/README.md#议事厅场景)。

- src/App.tsx、src/HeroBackground.tsx、src/style.css 控制开场和交互，src/stage.ts、src/motion.ts 与 src/planet.ts、src/planet.frag 维护镜头和球面。src/gameAddress.ts 校验入口。npm run check 的 9 项测试、类型检查与构建通过。含横竖斜三方向转一整圈、惯性及取消、回弹边界与衰减、链接配置。Vite 仍提示按需加载的场景包约 609 kB，gzip 约 156 kB。
- 运行 node test/posters.mjs 更新四份稳定视角首帧。npm run test:browser 在 /council/ 子路径检查开场隐藏入口、推镜后入场、暂停跳过、触摸纵拖及取消、滚轮与球外纵划、键盘、五种语言各十组尺寸、减少动态和无 WebGL。控件互不遮挡，首页无滚动。Hallmark 无失败，两项提示为单屏与圆角控件。
- 本地预览另查桌面和手机开场，390 × 844 模拟触摸上下划后 scrollY 保持 0，Escape 和站内返回跳过开场。360 × 240 极矮窗口能滚到下方入口。
- iOS 与 Android 真机、跨浏览器下拉刷新与系统回弹、生产游戏域名及游戏后端未验证。未接入链或钱包。

## 双厅入口牌与地貌

2026-12-21 · CO-0001、AST-0006。macOS、Node.js 24.18.0、Chrome，本地工作树。见[需求](../../requirements/functional/governance/project-console.md#首页与世界动态)、[方案](../../development/council/README.md#沉浸式布局)和[素材联验](../integration/README.md#议事厅场景)。待用户验收。

- src/App.tsx、src/style.css、src/i18n.ts 与 src/HeroBackground.tsx 维护五语标题、双牌和后备图。npm run check 通过 6 项测试、类型检查和构建。动态加载的场景包约 607 kB，gzip 约 155 kB，Vite 仍提示体积。
- npm run test:browser 在 /council/ 子路径验证五语和下列[沉浸式首页](#沉浸式首页)九组尺寸，另加 800 × 600。逐一核对无滚动、品牌与控件不重叠、卡片或按钮可见、四类 WebP 能解码。375 × 667 和 390 × 844 保留双牌，320 × 568、844 × 390 和 568 × 320 使用按钮。检查桌面双牌靠近下边缘悬停时抬起且保持命中、减少动态的键盘聚焦和回车、触屏直达、钱包提示、拖动、暂停恢复及无 WebGL 跳转。
- src/planet.frag、src/stage.ts 和 src/olympus.ts 的本地场景在 0、10、20、30 秒检查海岸、草地、林区、橙红岩层、山脊积雪与云雨。运行 node test/posters.mjs 重新生成四幅首帧。Hallmark 渲染无失败，单屏提示符合要求。
- 未覆盖手机真机、安全区、字体放大、跨浏览器性能和链上读写。场景仅作演示。

## 沉浸式首页

2026-12-21 · CO-0001、AST-0006，待用户验收。macOS、Node.js 24、Chrome，工作树版。入口 `src/App.tsx`、`src/style.css`、`src/HeroBackground.tsx`。渲染见 `src/stage.ts`、`src/planet.frag` 与[场景联验](../integration/README.md#议事厅场景)。执行 `node test/posters.mjs` 生成四种首帧，检查无轨道线和旧游戏品牌。

- `npm run check` 的 6 项测试、类型检查和构建通过。Three.js 场景按需加载，动态包约 605 kB，gzip 后约 155 kB，仍有 Vite 体积提示。
- `npm run test:browser` 在 Chrome 为五种语言分别检查 1920 × 1080、1440 × 900、1280 × 720、768 × 1024、390 × 844、375 × 667、320 × 568、844 × 390、568 × 320，画布与视口相等，首页无溢出，品牌、语言、入口与暂停按钮未碰撞。另在 1440 和 375 宽度验证钱包提示、Escape 关闭、导航、键盘访问、拖动、暂停和减少动态。375 宽度模拟触控与取消。无 WebGL 时可打开项目厅，页面未请求站外资源。
- Hallmark 渲染审查无失败，唯一提示为页面只有一屏，符合需求。未验证真机安全区、系统字体缩放、钱包登录或实时链上数据。

## 三维首页

2026-12-21 · CO-0001 部分交付，待用户验收。macOS、Node.js 24、Chrome。独立仓运行 `npm run check`，6 项测试、类型和生产构建通过。场景动态包约 601 kB，gzip 后约 153 kB，触发 Vite 的单包体积提醒。检查 `test/scene.test.tsx` 的关节变化、注视、相同时间姿态、山体位置和旋转，抽查 0、10、20、30 秒的球面植被、雪线和云层。

`npm run test:browser` 使用 Chrome 软件 WebGL 兼容选项，在 1440 和 375 宽度下验证拖动捕获、暂停连续帧相同、恢复后帧变化、减少动态、两厅与五语回归。另模拟 WebGL 2 不可用进入项目厅。Hallmark 检查首页 375、1280、1440、1920 宽度，无阻断项，保留短首页和紧邻场景的页脚，职责说明移至两厅。未测真机功耗、长时帧率、其他浏览器及实际链数据。

## 五语切换

2026-12-21 · CO-0001 待用户验收。独立仓 `src/i18n.ts`、`src/Language.tsx`、`src/App.tsx` 与 `src/style.css`。同下方静态预览环境。`npm run check` 通过五项测试、类型检查和构建，覆盖语言偏好顺序、无效标签、英文回退和中文脚本优先。`npm run test:browser` 在 Chrome 1440 与 375 像素宽度下验证 Tab 聚焦、五语选择、旗帜、标题、HTML lang、当前财务栏目保留、刷新、恢复自动、模拟浏览器语言变化和禁用存储。另查看 320、375、1160 像素下的英文、日文和繁中页头。未验证其他系统的 emoji 字体、原生菜单样式及跨应用联调。

## 双厅静态预览

2026-12-21 · CO-0001、CO-0006 部分完成，待用户验收。独立仓 `src/App.tsx`、`src/main.tsx` 与 `vite.config.ts`，macOS、Node.js 24.18.0、npm 11.16.0。执行 `npm ci`、`npm run check`、`npm run test:browser`。三项渲染测试、类型检查及生产构建通过。Chrome 在 1440 和 375 像素宽度下从 `/council/` 打开，切换两厅、刷新财务栏目及直达公众厅通过，无横向溢出或站外请求。复测入口为 `test/navigation.test.tsx` 与 `test/browser.mjs`。

本次无网络或钱包配置，未验证世界切换、链上数据、签名、RPC 降级与线上托管。

## CO-0009

2026-12-21 · 本地工作区与 GitHub 私有仓。以父仓 `3b4ab64` 为基线，仅提取 council 路径。三个历史版本的原目录树与新仓对应提交的根文件树逐一相同。保留独立开发约定、忽略规则和原许可。[独立仓基线](https://github.com/BuildAIWorld/council/commit/834403031d3c22affe5e4ef9bda1e69e871612d6)已推送 main。

在临时工作区用本地夹具替代游戏依赖，默认检出跳过 council。使用 `node scripts/checkout.mjs --with-council` 通过 SSH 从真实远端检出固定版本，初始工作树干净。修改临时 README 后再次运行会报告差异并保留内容。父仓目录检查和 3 项目录测试通过。未启动应用、部署 Pages 或行使任何链上权限。

## CO-0006 临时公开交付

2026-12-22 · [Council e822a5d](https://github.com/BuildAIWorld/council/commit/e822a5d252511bf2200d15673ff8ff351a937994) · [构建与发布](https://github.com/BuildAIWorld/council/actions/runs/50847705524)。本机 npm run check 的 10 项测试、类型检查、构建、npm run test:browser 的五语十种尺寸、开场、降级与刷新通过。带临时配置的构建和公网 Chrome 复验 1280×800 与 375×812 均通过。首页品牌回官网，游戏预览指向 /web/，两厅 /council/#/forum 与 /council/#/project 可分享、刷新、返回 Council。未见脚本异常或业务接口请求。Vite 提示按需加载的 Three.js 分块较大。未接入钱包、RPC 或链上治理。

## 项目厅顶部导航

2026-12-22，CO-0001 本地静态版通过，待用户验收。[需求](../../requirements/functional/governance/project-console.md#项目厅导航)与[实现](../../development/council/project-council.md#顶部导航)。旧双厅预览中项目厅直切公众厅的路径改为经首页选择，公众厅原入口保留。

- Node 24.18.0，council/src/App.tsx、ProjectCouncil.tsx、projectTopics.ts、i18n.ts、style.css 和 project.css。npm run check 通过 11 项测试、类型检查和构建，首页三维 stage 分包仍有体积警告。
- npm run test:browser 在本机 Chrome 的 /council/ 子路径通过。test/navigation.test.tsx 验证六个栏目编号与返回入口。test/browser.mjs 覆盖 1440 和 375 宽度、六栏切换、键盘展开、刷新恢复、关联跳转、前进后退、品牌回首页、五语切换。test/loading.mjs 验证两厅均恢复阅读缩放。首页日文 1920 宽度曾出现一次布局断言失败，后续完整回归通过，原因未定位。
- Hallmark 对项目概览路由、ProjectCouncil.tsx 和 project.css 执行应用渲染检查，0 FAIL、0 REFLEX、0 WARN。修正窄屏标题折行、英文导航截断和中等宽度关联链接换行。当前仅为核对说明，没有连接节点、授权钱包、发布或部署。链上数值、记录筛选和签名流程未验。

## 六轮 DEV 联调

2026-12-22 · CO-0001 至 CO-0005，兼测 CO-0006。Council 基于 7604a90 的本机工作树，链端见 [BC-0502](../blockchain/README.md#bc-0502)。范围以[六轮需求](../../requirements/functional/governance/project-console.md#六轮-dev-联调)、[技术边界](../../requirements/technical/project-console.md#六轮-dev-信任边界)和[实施方案](../../development/council/project-council.md#六轮-dev-实施)为准。Node 24.18.0、Chrome、Playwright Core，使用公开 DEV 测试身份。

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

2026-12-22 · 基于 `7604a90` 的本机工作树，未提交。执行 `npm run check` 和独立 DEV 构建。13 项测试、类型检查、常规及本机项目厅构建通过。读取第 1 阶段岗位、两组三名成员的代理策略、财务和地图，验证提案预览与切号。[复现与限制](../integration/README.md#m004-客户端联验)。

2026-12-22 · 本地 build:council 使用同一世界，修正居民合约和 RPC 来源显示，首连中断后可恢复。[复现与结果](../integration/README.md#m004-本地入口统一)

## M005

2026-12-23 · v28 清单识别与常规检查，七程序无治理入口。见[本地 DEV 复验与边界](../blockchain/M005.md)。

## 合约管理台

2026-12-26 · CO-0001 至 CO-0006，已自检，待用户验收。[实施与边界](../../development/council/project-council.md#合约管理台) · [隔离链证据](../blockchain/README.md#合约管理台)。

- macOS、Node 24.18.0、Chrome。Council `npm run check` 通过 21 项测试、类型检查与静态构建。`npm run test:browser` 通过桌面、手机、五语十种视口、导航刷新、降级及手势。`src/Forum.tsx` 与 `PreviewGuide.tsx` 检索说明，未把对话当成正式回应。
- 从隔离 SDK 目录执行 `npm run build:council`、`npm run preview:council`、`npm run test:dev`，通过六栏、金库直达和查询、职责入口、土地、订单、决议原文、历史固定、五语窄屏与断线恢复。`Dashboard`、`WorldViews`、`ContractExplorer`、`Duties` 与 `ManagementFields` 对应快照、业务详情、合约检索、登录及按角色预览。两份公共类型与链仓逐字节一致。
- 公开预览无钱包写入；七程序仅离线核对只读门禁，未迁移本机旧清单。没有用个人浏览器钱包实签，未验证所有写入组合，未发布。
