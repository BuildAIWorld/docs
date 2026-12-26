# 模块与仓库映射

[架构](README.md) · [看板](../planning/README.md) · [跨模块协议](protocols.md)

本地共用一个父目录，已拆出的模块各自维护 Git 历史和版本。只为已有源码或工程职责设入口。

| 代号 | 现有源码与维护说明 | 交付边界 |
| --- | --- | --- |
| [BC](../planning/boards/blockchain/README.md) | [blockchain](https://github.com/BuildAIWorld/blockchain/blob/main/README.md) | Vara 合约、链适配与权威结算 |
| [CO](../planning/boards/council/README.md) | [council](https://github.com/BuildAIWorld/council/blob/main/README.md) | 世界议事厅，一个静态工程下设公众议事厅和项目议事厅。已独立构建双厅静态预览 |
| [FE](../planning/boards/web/README.md) | [web](https://github.com/BuildAIWorld/web/blob/main/README.md) | 浏览器交互、三维场景与钱包操作 |
| [WN](../planning/boards/world-node/README.md) | [world-node](https://github.com/BuildAIWorld/world-node/blob/main/README.md) | 链下服务节点，统一维护 API、登录、玩家记录、原件与公共缓存 |
| [AST](../planning/boards/assets/README.md) | [assets](https://github.com/BuildAIWorld/assets/blob/main/README.md) | 系统模型、公共素材与组织投稿边界 |
| [PKG](../planning/boards/packages/README.md) | [packages](https://github.com/BuildAIWorld/packages/blob/main/README.md) | protocol 数据契约与 game-core 纯计算 |
| [EXP](../planning/boards/experiments/README.md) | [experiments](https://github.com/BuildAIWorld/experiments/blob/main/README.md) | 独立模拟、原型、离线断言与可复现输入 |
| [OPS](../planning/boards/devops/README.md) | [my-ai-world](https://github.com/BuildAIWorld/my-ai-world/blob/main/README.zh-Hans.md) · 八仓固定组合与游戏联调 | 工作区编排、构建与 CI |
| [DOC](../planning/boards/docs/README.md) | [docs](../README.md) | 决策、设计、进度与交付证据 |

## 本地目录与候选仓库

保留共同父目录。候选边界共九个，分别为 my-ai-world（项目主仓与编排）、docs、blockchain、packages、assets、web、world-node、council、experiments。各模块共用一份 docs。[docs](https://github.com/BuildAIWorld/docs) 和 [blockchain](https://github.com/BuildAIWorld/blockchain) 由 BuildAIWorld 独立维护，默认分支 main。另见[共享包独立仓](#共享包独立仓)和[世界议事厅独立检出](../development/devops/README.md#世界议事厅独立检出)。[实验与编排](../development/devops/README.md#ops-0002-独立编排与实验)也已迁到同级仓。原 workspace 已按 [OPS-0005](../development/devops/README.md#ops-0005-组织主仓更名) 更名为 my-ai-world。M003 已由 BuildAIWorld 公开维护 web、assets、world-node。个人远端已归档。共同目录不设父 Git，另有组织主页 [.github](https://github.com/BuildAIWorld/.github) 和官网 [website](https://github.com/BuildAIWorld/buildaiworld.github.io) 两个独立仓。[移交验证](../verification/devops/README.md#m003-个人仓归档与本地切换)。

浏览器游戏使用 web，沿用 FE 编号。原服务端并入 world-node，后续统一使用 WN 编号。桌面应用若立项可用 desktop，目前不建目录。仓库边界与运行实例数独立，世界节点可按部署地点运行同一套程序。历史拆分时需同时追溯旧目录，见[原仓只读预演](../notes/repository-split.md)。

## 拆分交接

1. 保留文档仓库内部的需求、设计、看板、验收和变更相对链接。模块源码 README 随源码迁出，保留构建和运行说明。新增实际仓库时补充责任人、地址、版本与对应模块入口。
2. 将越出文档根的源码链接替换为已确认仓库链接。历史证据固定提交或发布标签，日常导航指向维护分支。代码仓库反向链接到文档仓库的对应页面。检查所有跨仓链接、图片、脚本和 CI 工作目录。
3. [Vara 快照](../development/blockchain/vara/README.md)的可执行接口与固定向量随 BC 一起锁定。BC 独立构建、Rust 和 TypeScript 测试只读取模块内文件。合仓时另查 DOC 与本地锁一致，拆仓后从固定版本的 DOC 导出复核，禁止构建时拉取远程文档。
4. 共享包分别核对 protocol 和 game-core 的版本与消费方，素材核对公开授权和内容标识。先在干净检出中独立构建，再跑跨仓集成和链接核验，最后切换入口。

[M001 复测](../verification/blockchain/handoff.md#收尾复测)已验证 BC 的 Vara 候选在没有 DOC 和应用源码时可构建。使用本机依赖和 protocol 分发内容。本轮验收见[首批独立仓](../verification/integration/README.md#首批独立仓)。

EXP 维护[固定输入](https://github.com/BuildAIWorld/experiments/blob/main/art.json)和独立构建，仅用于重现实验。OPS 维护[同级仓版本](https://github.com/BuildAIWorld/my-ai-world/blob/main/repositories.json)和检出工具。两个仓由 BuildAIWorld 维护，版本与证据见[交接记录](../verification/devops/README.md#ops-0002)。

[世界议事厅](../development/council/README.md)由 [BuildAIWorld/council](https://github.com/BuildAIWorld/council) 公开仓独立维护，采用可在浏览器使用的版本化链适配。合约、ABI 和原生财务规则仍由 BC 维护。CO 与游戏 FE 独立部署，不依赖 WN 或官网上线。本地路径仍为 council，临时发布范围见[公开预览](../requirements/functional/README.md#购域名前的公开预览)。

## 官网独立仓

原九仓拆分范围之外新增 [BuildAIWorld/buildaiworld.github.io](https://github.com/BuildAIWorld/buildaiworld.github.io)，本地为 website。仅提供两站入口，不改变游戏和议事厅各自的构建、登录与发布。工程初始化见 [OPS-0003](../planning/boards/devops/README.md#ops-0003)。临时地址由组织和实际仓名确定。见 [Pages 路径与购域名后迁移](../development/devops/README.md#ops-0007-pages-临时入口与域名迁移)。

## 素材独立仓规划

保留一个 assets 仓，按维护主体区分官方与组织，按用途区分 UI 和三维数据，按交付方式区分官方构建依赖与动态纯数据包。前两类用途可独立构建。浏览器端、实验和未来的其他客户端通过稳定入口消费，禁止直接导入组织目录。详见[资源包方案](../development/assets/resource-packs.md)与[拆仓检查](../planning/boards/assets/README.md)。

| 主责 | 拆分后的交接 |
| --- | --- |
| assets | 维护获授权的素材、机器可读规范、构件目录、预览样例和包校验工具。只发布经审核的版本 |
| web 与其他官方应用 | 实现应用级建模、着色、交互、资源加载和可信信息绘制。通用纯计算可由共享包复用，组件规范只保留一份 |
| world-node | 可提供公共包镜像与缓存，独立管理私人原件。客户端可直接访问静态发布源 |
| blockchain | 独占合约、链 SDK、授权核验、资产登记和结算实现。素材包只引用已授权标识，不包含链操作 |
| council | 可展示候选版本和差异、发起授权与治理操作。无权通过页面绕开发布校验 |

**部署隔离**　代码仓、静态发布地址与浏览器来源是三种边界。即使拆成独立仓，同一主机下的多个 GitHub Pages 路径也不能隔离登录状态。游戏、议事厅、已审素材和未审预览按[浏览器隔离方案](../development/assets/resource-lifecycle.md#浏览器与静态部署)规划。真实域名与托管尚未确定。

## 共享包独立仓

[BuildAIWorld/packages](https://github.com/BuildAIWorld/packages) 为公开仓库，主分支 main，使用[共享包分发方案](../development/packages/README.md#pkg-0001-公共分发)。docs 和 blockchain 仍为私有。父工程 repositories.json 固定 docs、blockchain、packages 与可选的 council。

### M003 本地候选

assets 输出受信美术和校验接口，节点服务只读成品，Web 消费程序包与受限 JSON。组织主仓负责组合和验证，采用[公开版本清单](https://github.com/BuildAIWorld/my-ai-world/blob/main/repositories.json)。[交接步骤](../development/devops/README.md#ops-0006)

## 业务 SDK 同仓维护

packages 维护 protocol 与 game-core。blockchain/vara 负责 @myaiworld/vara，assets 负责 @myaiworld/assets。SDK 独立构建和发版，应用按需锁版。Web 使用模型、校验器和 /node 构建工具，Council 使用 /council 与 /branding，官网使用 /gateway 与 /branding。world-node 沿用历史归档。见[分发规则](../requirements/technical/resource-packs.md#业务-sdk-分发)。
