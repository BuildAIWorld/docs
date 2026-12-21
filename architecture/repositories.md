# 模块与仓库映射

[架构](README.md) · [看板](../planning/README.md) · [跨模块协议](protocols.md)

本地共用一个父目录，已拆出的模块各自维护 Git 历史和版本。只为已有源码或工程职责设入口。

| 代号 | 现有源码与维护说明 | 交付边界 |
| --- | --- | --- |
| [BC](../planning/boards/blockchain/README.md) | [blockchain](https://github.com/BuildAIWorld/blockchain/blob/main/README.md) | Vara 合约、链适配与权威结算 |
| [CO](../planning/boards/council/README.md) | council（`council/README.md`） | 世界议事厅，一个静态工程下设公众议事厅和项目议事厅。目录已建，应用未开发 |
| [FE](../planning/boards/web/README.md) | web（`web/README.md`） | 浏览器交互、三维场景与钱包操作 |
| [WN](../planning/boards/world-node/README.md) | world-node（`world-node/README.md`） | 链下服务节点，统一维护 API、登录、玩家记录、原件与公共缓存 |
| [AST](../planning/boards/assets/README.md) | assets（`assets/README.md`） | 系统模型、公共素材与组织投稿边界 |
| [PKG](../planning/boards/packages/README.md) | [packages](https://github.com/BuildAIWorld/packages/blob/main/README.md) | protocol 数据契约与 game-core 纯计算 |
| [EXP](../planning/boards/experiments/README.md) | experiments（`experiments/README.md`） | 独立模拟、原型、离线断言与可复现输入 |
| [OPS](../planning/boards/devops/README.md) | scripts（`scripts/README.md`） · .github（`.github/README.md`） · 根构建（`package.json`） | 工作区编排、构建与 CI |
| [DOC](../planning/boards/docs/README.md) | [docs](../README.md) | 决策、设计、进度与交付证据 |

## 本地目录与候选仓库

保留共同父目录。候选边界共九个，分别为 workspace（根编排）、docs、blockchain、packages、assets、web、world-node、council、experiments。各模块共用一份 docs。[docs](https://github.com/BuildAIWorld/docs) 和 [blockchain](https://github.com/BuildAIWorld/blockchain) 由 BuildAIWorld 独立维护，默认分支 main。另见[共享包独立仓](#共享包独立仓)。其余模块仍由原工作区管理。

浏览器游戏使用 web，沿用 FE 编号。原服务端并入 world-node，后续统一使用 WN 编号。桌面应用若立项可用 desktop，目前不建目录。仓库边界与运行实例数独立，世界节点可按部署地点运行同一套程序。历史拆分时需同时追溯旧目录，见[原仓只读预演](../notes/repository-split.md)。

## 拆分交接

1. 保留文档仓库内部的需求、设计、看板、验收和变更相对链接。模块源码 README 随源码迁出，保留构建和运行说明。新增实际仓库时补充责任人、地址、版本与对应模块入口。
2. 将越出文档根的源码链接替换为已确认仓库链接。历史证据固定提交或发布标签，日常导航指向维护分支。代码仓库反向链接到文档仓库的对应页面。检查所有跨仓链接、图片、脚本和 CI 工作目录。
3. [Vara 快照](../development/blockchain/vara/README.md)的可执行接口与固定向量随 BC 一起锁定。BC 独立构建、Rust 和 TypeScript 测试只读取模块内文件。合仓时另查 DOC 与本地锁一致，拆仓后从固定版本的 DOC 导出复核，禁止构建时拉取远程文档。
4. 共享包分别核对 protocol 和 game-core 的版本与消费方，素材核对公开授权和内容标识。先在干净检出中独立构建，再跑跨仓集成和链接核验，最后切换入口。

[M001 复测](../verification/blockchain/handoff.md#收尾复测)已验证 BC 的 Vara 候选在没有 DOC 和应用源码时可构建。使用本机依赖和 protocol 分发内容。本轮验收见[首批独立仓](../verification/integration/README.md#首批独立仓)。

实验工作区单独迁出时按版本固定系统地图绘图（`assets/system/maps/README.md`）和品牌标志来源，更新独立构建配置。正式产品继续独立构建和发布。

[世界议事厅](../development/council/README.md)以 council 为未来独立仓库根，采用可在浏览器使用的版本化链适配。合约、ABI 和原生财务规则仍由 BC 维护。CO 与游戏 FE 独立部署，不依赖 WN 或官网上线。独立 Git 仓库和远程发布尚未创建。

## 共享包独立仓

[BuildAIWorld/packages](https://github.com/BuildAIWorld/packages) 为公开仓库，主分支 main，使用[共享包分发方案](../development/packages/README.md#pkg-0001-公共分发)。docs 和 blockchain 仍为私有。父工程 repositories.json 同时固定三个独立仓的组合。
