# 工程运维开发指南

[技术方案](../README.md) · 源码说明（`scripts/README.md`） · 工作流（`.github/workflows/README.md`） · [看板](../../planning/boards/devops/README.md) · [验证](../../verification/devops/README.md)

协调根脚本与 CI，单链部署保留在对应链模块内。构建本身不授权发布。

## OPS-0018

清理不兼容的 preview:client、build:direct 与临时复制链 SDK 的逻辑。preview:direct 仅面向既有固定 DEV，拒绝旧参数及公网。历史联合 game.json 和链仓自身离线验证独立保留。主仓从 Web 已安装的依赖中按包名解析 Vite 和 SDK。asset-sdk.mjs 验证本地锁并拒绝未知应用、错误来源与摘要，缺包才制包。

官网 website 移除 test/sync-art.mjs 和 src/art.ts 拼接副本，改用同包 /gateway 的种子生成、海洋、岛群及云层。首页、首帧与语言入口复用 /branding 中的游戏徽标、字标和议事厅徽标。保留官网独立 Babylon 场景与交互。验证五语构建、链接、首屏、浏览器场景与资源预算。

主仓 build:client 校验 Vara 注册表锁和素材本地包锁及完整性。缺包时通过 assets 独立打包命令生成，三端相同摘要。preview:direct 从 Web 安装的素材 SDK 公开 /node 入口准备五组数据，通过原有离线预览后按摘要安装。当前 Web 不复制旧版跨仓归档。仅历史组合与 world-node 沿用 game.json 的归档。验证无 assets 兄弟仓构建与本地预览。见[同仓发布方案](../assets/README.md#ast-0019)。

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
