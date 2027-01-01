# 工程运维开发指南

## OPS-0023

[ABI 45 联合版本](../../verification/integration/sdk.md#bc-0640)使用 npm 正式 Vara 11.0.0。按[追加授权](../../notes/deployment.md#全地形出生与随机定位)核对三端锁文件和安装摘要，依次验证应用、文档与主仓。保留其余版本和历史离线清单。

按[联合版本范围](../../notes/deployment.md#地表-8-正式分发与联合版本)推送已确认的各仓变更，验证应用 CI 与 Pages。独立 ABI 44 测试世界用公开 DEV 账户核对出生、购买、采集、移动、探索及余额，在正式实例仅做只读核验。主仓只记录各仓已推送版本，不带入并行开发内容。

[BC-0616](../blockchain/capacity.md#bc-0616) · 主仓在各仓已推送并验证后更新 repositories.json。保留历史 game.json。复用 9944，使用 npm run preview:direct 和 Council 预览，核对 3001 接口及普通公开构建隔离。见[验收](../../verification/devops/builds.md#ops-0023)。

[技术方案](../README.md) · 源码说明（`scripts/README.md`） · 工作流（`.github/workflows/README.md`） · [看板](../../planning/boards/devops/README.md) · [验证](../../verification/devops/README.md)

协调根脚本与 CI，单链部署保留在对应链模块内。构建本身不授权发布。

## OPS-0020

2027-01-02 · [BC-0639 本次分发](../blockchain/deployments.md#bc-0639)仅快进 blockchain/main 至已提交的 SDK 52d0ad8，核对同提交 CI 和只读演练，再推送 vara-sdk-v10.0.0。GitHub Actions 发布和回读通过后再更新三端，排除本机后续提交和未提交文件。

2027-01-02 · [本轮授权](../../notes/assets.md#assets-131-发布与四端更新)仅提交推送资产仓 AST-0027。以[1.3.1 本机候选](../../verification/assets/README.md#ast-0027)为基准，main 同提交 CI、只读演练和归档核对通过后推送 assets-sdk-v1.3.1。Actions 发布并验证，npm 正式包核对通过后再逐仓精确锁定、干净安装、比对文件和回归。官网复测门户与多语浏览器入口。保留原应用仓分支，仅本机更新，无 Pages 部署。

2027-01-01 · 按[本轮授权](../../notes/web-ui.md#地图素材发布与四端引入)提交推送 assets/main 的 AST-0026。正式版 1.3.0 与已验收候选对照，核对本机审包和独立安装，通过同提交 CI 与只读演练后，推送 assets-sdk-v1.3.0。仅 Actions 发布并核对 verify。通过后在 Web、Council、官网和 world-node 精确锁版、干净安装、逐文件核对与回归。仅本机接入，不推送应用或部署。

2026-12-27 · [BC-0620](../blockchain/README.md#bc-0620) 获单独授权。本地测试、审包、隔离安装和 DEV 只读验证通过后仅提交推送 blockchain 本轮改动，同一 main 提交通过 CI 与只读演练后创建并推送 vara-sdk-v4.4.0，由 GitHub Actions 发布 @myaiworld/vara 4.4.0。正式回读后仅本地接入 Council，不推送应用，不部署合约。

2026-12-27 · [BC-0619](../blockchain/README.md#bc-0619) 已单独授权仅提交推送链仓本轮修改，同一 main 提交通过 CI 和演练后创建并推送 vara-sdk-v4.3.0，由 GitHub Actions 发布 @myaiworld/vara 4.3.0。正式回读通过后本地接入 Council，无应用推送或合约部署。

2026-12-27 · [BC-0618](../blockchain/README.md#bc-0618) 已单独授权提交并推送链仓改动，同一 main 提交通过 CI 和只读演练后推送 vara-sdk-v4.2.0，由 GitHub Actions 发布 @myaiworld/vara 4.2.0 并回读。回读通过后仅在本地接入 Council，不推送应用或部署合约。

2026-12-27 · 本次授权提交并发布 [AST-0024 的 @myaiworld/assets 1.1.1](../../verification/integration/sdk.md#ast-0024)，随后在应用引入。以已验收归档为准，按下方受保护标签流程核对 main 的 CI、只读演练和 SHA-512，使用 assets-sdk-v1.1.1 发布。通过 npm 回读、独立安装和归档比对后，Web、Council、官网及 world-node 分别精确锁版、干净安装、构建和回归。保留 1.1.0 回退，不涉及链、节点部署或联合版本清单。

2026-12-27 · 已授权发布 @myaiworld/assets 1.1.0 并推送应用仓。以 [AST-0023 的本地验收包](../../verification/integration/sdk.md#轻快步态与连贯衣装联验)为基准，按 [业务 SDK 分发](../../requirements/technical/resource-packs.md#业务-sdk-分发)执行。在同一提交核对 CI、只读演练与归档摘要后推送 assets-sdk-v1.1.0。发布作业与 npm 独立回读通过后，Web、Council、官网及 world-node 精确锁版。Web 复测真实关节、地块动作和双构建，Council 和官网复测浏览器，节点复测网络、身份与资源隔离。推送应用提交，核验三站已有的 Pages 部署和节点 CI。保留旧包回退，不部署节点或改链。

2026-12-26 · 后续授权覆盖 Assets 1.0.1。由 assets/sdk-check.mjs 复用 sdk-package.mjs 的 pack 完成审核和隔离消费，publish.yml 先只读演练，再以 assets-sdk-v1.0.1 触发。限定 BuildAIWorld/assets、管理员创建、不可修改删除。正式回读按精确版本安装、核对归档及类型、浏览器构建后，三端独立更新，允许 Pages 部署。保留私有工作包版本，排除无关工作树修改。

2026-12-26 首次授权范围为 protocol 0.2.1、game-core 0.3.1、vara 1.0.1，先发布 Protocol 并核验后再发锁定该版本的 Game Core。Vara 保留已验证的 Protocol 0.2.0 和 ABI 29，不改合约或消费端。两仓 .github/release.mjs 负责包校验与隔离消费，publish.yml 负责演练、制包、OIDC 发布与注册表回读。仅管理员可创建对应发布标签，禁止改写和删除。首次三包授权不含 Assets，后续接入范围见本节开头。

[自动发布约束](../../requirements/technical/README.md#npm-自动发布) · [验收](../../verification/devops/builds.md#ops-0020)。各仓复用已有 .github/workflows 目录，文件名统一为 publish.yml。每个 npm 包只绑定自己所属的 BuildAIWorld 仓和该文件，使用直接发布权限。V 表示不含 v 的正式版本号。

| 仓库 | 标签 | 包 | 构建边界 |
| --- | --- | --- | --- |
| packages | protocol-vV | @myaiworld/protocol | 仅打包 protocol |
| packages | game-core-vV | @myaiworld/game-core | 仅打包 game-core，先验证其锁定的 protocol 已公开可用 |
| blockchain | vara-sdk-vV | @myaiworld/vara | 保留历史 ABI 校验，用 vara/scripts/sdk-package.mjs 生成公开目录，不发布工具工作区 |
| assets | assets-sdk-vV | @myaiworld/assets | 使用 sdk:pack 的审核归档，禁止发布私有工作包 |

1. 普通 CI 照常运行。发布流程另设只读手动演练，演练无法升级为发布。按包串行，检查仓库、标签、main 提交及上游版本。对标签设置 GitHub 规则，限制未经授权的创建、重写和删除。
2. 在干净执行器安装锁定依赖并运行仓库测试，检查包清单、仓库归属、导出、许可、敏感文件和生命周期脚本。隔离安装产物，验证类型和公开入口。记录提交、版本与 SHA-512。传递单一归档，发布作业重新核验，不执行仓库或包内脚本。
3. 按 npm 官网或 npm trust 配置已有包。尚未注册的包先由维护者完成首次发布。新绑定需在两天内完成首次可信发布，按真实发版计划设置。使用 GitHub OIDC，无 token 回退，不要求开发者每次在 npm 网页确认。
4. 发布前查公共注册表，已存在且摘要一致只做复验，冲突或查询异常则停止。新版本只提交一次，等待索引及归档可见。使用无凭证的新环境对比完整性并安装精确版本。超时记录待复核，禁止盲重试。成功后才允许消费端单独升级，不自动改应用、部署合约或递增版本。

## OPS-0018

清理不兼容的 preview:client、build:direct 与临时复制链 SDK 的逻辑。preview:direct 仅面向既有固定 DEV，拒绝旧参数及公网。历史联合 game.json 和链仓自身离线验证独立保留。主仓从 Web 已安装的依赖中按包名解析 Vite 和 SDK。asset-sdk.mjs 核对公开 SDK 精确版本、npm 归档地址与 SHA-512 字段，npm ci 验证下载字节。

官网 website 移除 test/sync-art.mjs 和 src/art.ts 拼接副本，改用同包 /gateway 的种子生成、海洋、岛群及云层。首页、首帧与语言入口复用 /branding 中的游戏徽标、字标和议事厅徽标。保留官网独立 Babylon 场景与交互。验证五语构建、链接、首屏、浏览器场景与资源预算。

主仓 build:client 校验 Vara 和 Assets 注册表锁。三端由各自锁文件安装 npm 包，CI 不再检出 assets 制包。preview:direct 从 Web 安装的素材 SDK 公开 /node 入口准备五组数据，通过原有离线预览后按摘要安装。当前 Web 不复制旧版跨仓归档。[当前节点](../world-node/README.md#wn-0013)和 Web 从 npm 安装。仅历史检出使用 game.json 归档。验证无 assets 兄弟仓构建与本地预览。见[同仓发布方案](../assets/README.md#ast-0019)。

### 主仓直连预览与地址簿（BC-0612）

接入 [Vara 2.0.0](../blockchain/deployments.md) 后，`my-ai-world/scripts/preview-client.mjs` 继续委托 Web 做预检和构建。预检与构建使用相同的导出条件。显示 SDK 实际核验的 RPC、世界标识与区块，拒绝空网络、非 dev 及强制指定世界。预检失败不得启动预览，也不得起第二条链、自动重置或改端口。遵守[单节点规则](../../requirements/technical/README.md#本地只运行一套-dev)。主仓只核对版本、锁文件和预检结果，不复制网络表或部署清单，不改变历史 `game.json` 的重建路径。按 [OPS-0020](#ops-0020) 核对正式 npm 包后再升级消费端，按[联合验收](../../verification/integration/sdk.md#网络与世界地址簿验收)复测。

## 实现与依赖

已有启动编排、目录职责检查与 CI 配置。文档与链仓分别维护本仓检查。

工作区命令（`package.json`） · CI（`.github/workflows/ci.yml`） · 启动入口（`scripts/run.mjs`）

## 对接前核对

检查脚本说明（`scripts/README.md`） · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 共享 SDK 编排

按[首次迁移](../../architecture/protocols.md#三个消费入口与首次迁移)，主仓在 npm 安装复验后分别使用前端锁定的 SDK 和经链仓验证的公开部署配置。游戏与治理演练分别核对首块与程序绑定，不在主仓编写 ABI 判断或导入链仓 dist。保留 world-node 的原包构建与完整性检查。完成后复测独立安装、启动和重启，记录实际端口、首块、世界和页面可达性。持久世界原数据目录不得被隔离验证覆盖。

OPS-0017 历史方式（已由 OPS-0018 取代）。Web 素材单独从 assets 提交 45cf296c494a3b2eba0c3ae99c7fd57da28c1464 归档构建，文件名带提交前缀，由 Web 锁文件校验。旧素材缺少当前气候、地图渲染接口。主仓准备脚本保留 game.json 指向的两份原归档，只供旧节点使用，不用安装后覆盖依赖的方式补新版接口。

## 多仓文档定位

[主仓清单](https://github.com/BuildAIWorld/my-ai-world/blob/main/repositories.json)记录八个同级检出的配套版本。各仓 AGENTS.md 按 README 导航处理 BuildAIWorld/docs 的 blob、tree、raw 链接，父工程从根进入 docs，其他独立仓从共同父目录定位。固定提交从本地 Git 历史读取。未检出或引用无对应本地内容时报告缺失，不自动联网。

## 专题索引

<a name="ops-0003-官网独立初始化"></a><a name="ops-0004-官网公开发布与玩法黑板"></a><a name="ops-0007-pages-临时入口与域名迁移"></a><a name="ops-0008-官网河谷"></a><a name="ops-0010-官网星球开场"></a><a name="ops-0011-河谷的一天"></a><a name="ops-0009-隔离启动"></a><a name="ops-0012-官网加载与缩放"></a><a name="ops-0014"></a><a name="ops-0015"></a><a name="ops-0016"></a>

**[官网场景与多语言发布](website.md)**　双入口、Pages 路径、分帧加载、分享与搜索。

<a name="两仓独立检出"></a><a name="世界议事厅独立检出"></a><a name="ops-0002-独立编排与实验"></a><a name="ops-0005-组织主仓更名"></a><a name="ops-0006"></a><a name="m003-公开交接"></a><a name="m003-个人仓退役"></a><a name="ops-0009-本地游戏联调构建"></a><a name="ops-0013"></a><a name="m005"></a>

**[多仓拆分与构建交接](workspace.md)**　按原轮次复现检出、构建与预览。当前命令见[主仓指南](https://github.com/BuildAIWorld/my-ai-world/blob/main/scripts/README.md)。

## OPS-0019

[已确认范围](../../requirements/functional/community-assets.md#系统素材精修) · [约束](../../requirements/technical/resource-packs.md#精修与采样)。通过 /gateway 共享河谷水流和星球外观，官网保留时间、灯光、投影和剧情，核对降落、过桥、暂停及响应式浏览器测试。

## OPS-0021

[六阶段方案](../blockchain/capacity.md)使用唯一 9944 的 ABI 30 十一程序。按 OPS-0020 分别核对两包发布、SHA-512、独立安装和消费端锁。主仓核对 Web 与节点四包同版，保留历史 game.json 规则。在已验证应用提交可从各自 main 获取后，更新联合清单的对应 SHA 和实际配套的素材版本。历史文档和实验固定版本不随之改写。复验单节点预检、两端预览、静态隔离与整套安装，见[联合记录](../../verification/integration/capacity.md)。
