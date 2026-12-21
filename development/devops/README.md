# 工程运维开发指南

[技术方案](../README.md) · 源码说明（`scripts/README.md`） · 工作流（`.github/workflows/README.md`） · [看板](../../planning/boards/devops/README.md) · [验证](../../verification/devops/README.md)

协调根脚本与 CI，单链部署保留在对应链模块内。构建本身不授权发布。

## 实现与依赖

已有启动编排、目录职责检查与 CI 配置。文档与链仓分别维护本仓检查。

工作区命令（`package.json`） · CI（`.github/workflows/ci.yml`） · 启动入口（`scripts/run.mjs`）

## 对接前核对

检查脚本说明（`scripts/README.md`） · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 两仓独立检出

按[仓库交接](../../architecture/repositories.md#拆分交接)先归档本地基线和映射，再过滤历史。docs、blockchain 为同级独立仓。父项目按路径忽略二者，通过固定版本清单记录配套提交，不建立子模块。检出后分别在两个目录使用 git。根目录检查器分别枚举三仓，根 CI 需要对两个私有仓有只读权限，禁止把凭证写入检出结果。

文档内相对引用由文档 CI 校验。跨仓引用指向已确认的 GitHub 仓库，验收引用固定提交。尚未发布的本地模块使用工作区相对路径标注，不能把未推送的内容链接到旧个人远端。链仓独立锁定 npm 工作区，使用从原仓基线打包的 protocol 0.2.0 分发件及完整性锁，源码仍由 packages 维护。独立 CI 验证 SDK 和离线用例。文档快照及五个 Wasm 另行复核。不得发布、部署或重建任何链实例。

父工作区用 repositories.json 固定两仓提交。scripts/checkout.mjs 仅在路径不存在时克隆和定位，已有检出不同于清单则报告差异并退出，禁止自动覆盖。需要联合联调时从父目录运行 npm ci，日常 dev 和 check 使用本地版本。父项目读取原有根环境配置后再委托链仓，独立入口不读取外部配置。联合检查显式执行 ABI 与共享文档对照。私有仓的联合 CI 仅从可信主分支运行，使用两仓只读令牌，不给外部 PR 发放权限。

## 多仓文档定位

首批两仓后新增公开 packages。父工程脚本和目录检查分别处理 docs、blockchain、packages，联合 CI 只向前两个私有仓提供跨仓只读令牌。各仓 AGENTS.md 按 README 导航处理 BuildAIWorld/docs 的 blob、tree、raw 链接，父工程从根进入 docs，其他独立仓从共同父目录定位。固定提交从本地 Git 历史读取。未检出或引用无对应本地内容时报告缺失，不自动联网。

## 世界议事厅独立检出

按[单一静态工程](../council/README.md#工程划分与导航)切出 council 路径的历史，父仓忽略该路径并在 repositories.json 记录配套提交。开发时在同级的 council 仓独立提交，文档从该仓根的 ../docs 读取。链实现不进入议事厅仓。

议事厅与游戏构建无运行依赖。父工程默认检出 docs、blockchain、packages。使用 `node scripts/checkout.mjs --with-council` 额外检出或核对 council。已有工作副本只检查、不覆盖。目录检查发现独立 council 时一并检查。游戏联合 CI 保持原只读访问范围，不增加私有仓凭据。

## OPS-0002 独立编排与实验

按[拆分交接](../../architecture/repositories.md#拆分交接)执行。先以原仓 3b4ab64 为基线保留本地 Git 备份、路径映射与旧远端。实验合并 frontend/atlas 和两份 docs/notes 演示的路径历史，去掉 experiments 前缀。编排仓仅取根工程文件、通用 scripts 和 CI 的历史，不包含旧链专用工具、游戏源码、本地数据或私钥。核对过滤树和提交映射后，单独提交适配。两个仓均以 main 为默认分支，默认私有。

- 实验仓与 DApp 分别锁定依赖。父仓保留 experiments:* 命令转发，按需使用 --with-experiments，默认检出与游戏 CI 不依赖实验。素材与复测参见[实验方案](../experiments/README.md#独立仓交付)。
- 编排仓最初放在共同父目录下的 workspace，现已更名为 [my-ai-world](#ops-0005-组织主仓更名)，使用自身清单固定已独立的同级仓。独立检查与 CI 不要求跨仓令牌。显式检出只创建缺失的同级仓，已有路径仅核对和报告，禁止覆盖开发中的工作树。检查脚本以自身位置解析路径，不依赖父目录有 Git。
- M002 期间原父仓仍负责 web、assets、world-node 的联调、环境和安装。独立编排仓可转交给现有本地联调入口，缺失时明确停止。保留父仓 .git、未提交修改、本地数据和原远端，不向组织推送原分支。三仓另行发布后再迁移启动逻辑和撤下旧父仓。
- 独立验收包含历史与文件范围、Git 备份、干净安装、离线测试、目录检查、实验构建、同级路径与拒绝覆盖检查、远端 SHA 和重新检出。文档只使用本地副本。

## OPS-0003 官网独立初始化

[官网入口草稿](../../notes/open-questions.md#静态官网与入口)中的建仓与初始化已确认。使用父工程下独立的 `website/` 对应组织 Pages 仓 `BuildAIWorld/buildaiworld.github.io`，默认分支 main。父仓仅忽略该目录并注明职责，不加入游戏 npm 工作区或配套版本清单。官网单独安装、构建和验证，不依赖私有仓检出。初始化阶段不配置发布流水线、域名、钱包或链上接口。后续发布调整见 [OPS-0004](#ops-0004-官网公开发布与玩法黑板)。

**首个可运行版本（已确认）**　[双入口](../../requirements/functional/README.md#官网双入口) · [静态站约束](../../requirements/technical/README.md#官网独立构建) · [验证](../../verification/devops/README.md#ops-0003)。　在 GitHub Free 组织下使用公开仓库。只提交官网独立工程，避免携带父仓历史、私有文档和环境配置。Node.js 24、npm、Vite、TypeScript 与 React，锁定 Babylon.js 依赖，待接入动态场景时再加载。用 `src/` 放入口、样式和获准公开的游戏品牌副本，`test/` 放语言、跳转与构建检查，统一由官网 README 说明。依赖与输出仅写入忽略的 node_modules 和 dist。

透明页头沿用游戏原版图标、字标和跟随浏览器的五语选择。双卡分流至游戏世界地图和 Council 首页。用 VITE_GAME_URL、VITE_COUNCIL_URL 分别指定正式 HTTPS 地址。本机开发预览可用回环地址，公网缺少有效配置时显示未开放。先提供静态首屏，探索、漫游、人物交互和建造动画另行设计。验证干净安装、单元测试、类型检查、静态构建、桌面及手机五语布局、两站跳转与地址缺省。核对公开文件、父仓忽略和远端默认分支。建仓和上传不包含主动开启 Pages。

## OPS-0004 官网公开发布与玩法黑板

用户已改为保持组织站上线。按[功能](../../requirements/functional/README.md#官网玩法黑板)和[技术要求](../../requirements/technical/README.md#官网公开发布与轮播)使用 GitHub Pages。为防止直接发布 TSX，在独立仓 .github/workflows/ 下配置官方 Pages Actions。仅 main 推送或手动触发。先执行 npm ci 和 npm run check，再单独授权部署任务上传的 dist，不使用长期凭据。两个链接继续由公开变量提供，不猜测生产地址。核验线上 HTML、静态资源和浏览器首屏。

在 src/ 内实现独立木框黑板，CSS 绘制木纹、黄铜铆钉与粉笔色正文，使用本地五语数组。逐字显示后停留约 5 秒，点按或键盘补全与翻页，另设暂停与继续。以最长句预留高度，清理定时器，切换语言不重置主题。延用首版群岛静态背景，完整 Babylon.js 文明模拟仍在后续。test/ 复测五语、手机和桌面、计时、暂停、切换语言、减少动态、键盘和入口。同步更新官网 README，提交并推送官网独立仓。

## OPS-0005 组织主仓更名

用户已确认将 BuildAIWorld/workspace 原地改名为 BuildAIWorld/my-ai-world，使用产品名 My AI World。保持同一 GitHub 仓库、历史、默认分支、可见性和固定版本清单。共同父目录仍为 build-ai-world，本地原编排仓整体更名为 my-ai-world，更新 origin、五种语言的仓库入口、父工程忽略规则与目录检查。主仓只承接产品介绍、开发入口、版本核对和现有编排能力。通过常用路径与测试验证同级布局和命令转发。

此阶段保留父工程的 Git、联调入口、所有原始修改与本地运行状态。原 devilyouwei/my-ai-world 的 README 移交通知须在迁移核验后另获用户明确确认，不提前宣告交接。其他三个游戏仓的独立发布按[拆分边界](../../notes/open-questions.md#m003-游戏三仓与原仓交接)单独对齐。

## OPS-0006

执行[已确认的本地范围与路径映射](../../notes/open-questions.md#m003-本地实施草案与授权范围)。先独立还原父仓，再依次迁移素材、节点、客户端，最后验证编排副本。Vara 选 d38025c，与 87484da 的 vara 目录仅 35 份 Markdown 不同。锁定构建输入及本地包摘要。按[技术要求](../../requirements/technical/README.md#m003-本地拆仓)检查隔离及 M002 回归。任何失败保留原入口，禁止提前切换。

### M003 公开交接

用户确认 BuildAIWorld/assets、world-node、web 直接公开。沿用 OPS-0006 的隔离检出和恢复点。先复核历史、许可、素材及文件白名单，再逐仓创建空仓，仅推 main 与已验证的候选文件。跨仓路径改为公开链接。受信包仍按固定源提交本地生成，以摘要及消费方锁文件核验，不发布 npm 或上传构建物。组织主仓按已发布的提交更新清单、五语入口、联合安装与 CI。CI 使用公开固定版本，不授予写权限。用空位置复验后切换组织入口，保留个人仓、旧环境和旧快速开始。未授权修改个人仓首页、归档或删除。

### M003 个人仓退役

2026-12-22 用户确认按顺序发布组织主仓五语世界观与协作说明，更新 BuildAIWorld/.github 主页、导航和仓库清单，从个人远端 main 独立检出仅修改五份 README，确认移交通知发布后归档为只读。保留原 Git 历史、未提交工作及本机运行数据。新检出通过联合启动后将个人父仓元数据、根工程工具与旧模块移至仓外恢复区，原目录改作无父 Git 的同级布局。保留本机 AGENTS.md、环境和运行状态，不清理其他独立仓。

## OPS-0007 Pages 临时入口与域名迁移

[入口行为](../../requirements/functional/README.md#购域名前的公开预览) · [同源边界](../../requirements/technical/README.md#pages-临时来源) · [官网现有工作流](#ops-0004-官网公开发布与玩法黑板)

1. 保留 BuildAIWorld/buildaiworld.github.io、web 和 council 三仓。使用 GitHub Actions 发布各自的 dist，只有 main 通过检查才允许部署。Council 新增 .github/workflows/pages.yml，保持相对资源与哈希路由。官网地址由 VITE_WEBSITE_URL 指定。保留两厅内返回 Council 的路径。
2. web 复用现有 .github/workflows 与公开依赖构建。单独的 Pages 模式仅挂载游戏已有地图，使用 /web/ 基路径和本地公开素材，跳过远程素材、账户与大陆业务。普通构建和本机开发不变。保留完整游戏仓名 web，不新增 game 仓，也不承诺静态站支持 /vara 深链。
3. 公网复测后设置官网 VITE_COUNCIL_URL 和 VITE_GAME_URL、议事厅 VITE_GAME_URL。将地图入口明确标为预览。两站首页品牌回官网，不携带会话或查询参数。检查桌面及手机五语、首页直达、双厅刷新与返回、资源状态和无敏感请求。回滚先撤入口变量并重建，再撤下对应预览或重发前一通过版本。
4. 购域名后另行确认正式站名、DNS、HTTPS 和托管。建议官网使用主域或 www，游戏使用 play 子域，议事厅使用 council 子域。先配置游戏主机的 /api、/ws、路由刷新、登录来源和各站独立的凭据边界，核验 HTTPS、WSS、钱包及公开 RPC。切换两站至根路径构建，逐一替换上述 URL 变量，重发并验证旧链接跳转和书签。保留源码仓名，无需按域名重命名。本轮不购买域名，不开放交易。

2026-12-22 已确认三仓提交推送和公开预览。两处游戏入口随 VITE_GAME_PREVIEW 标志标记为地图预览，正式迁移时与目标地址一起切换。Pages 仅接收工作流生成的静态文件。web 继续使用已有 CI 的固定输入，地图预览与常规客户端分开构建。

| 仓库 | 当前公开构建变量 | 迁移时调整 |
| --- | --- | --- |
| buildaiworld.github.io | VITE_GAME_URL 指向 https://buildaiworld.github.io/web/ ，VITE_COUNCIL_URL 指向 https://buildaiworld.github.io/council/ ，VITE_GAME_PREVIEW=true | 两个目标改为通过验证的独立 HTTPS 地址。完整游戏开放后移除预览标志 |
| web | VITE_WEBSITE_URL 指向 https://buildaiworld.github.io/ ，build:pages 基路径为 /web/ | 更新官网地址。独立服务部署完整客户端时改用正常构建与根路径，保留 API 与 WebSocket 配置 |
| council | VITE_WEBSITE_URL 指向 https://buildaiworld.github.io/ ，VITE_GAME_URL 指向 https://buildaiworld.github.io/web/ ，VITE_GAME_PREVIEW=true | 更新官网和游戏地址，完整游戏开放后移除预览标志。保留相对资源和两厅哈希路径 |

变量修改后须在对应仓库重新运行 main 的发布工作流。无须迁移链上数据。新来源无法直接读取旧主机的语言偏好，首次访问按浏览器设置解析。
