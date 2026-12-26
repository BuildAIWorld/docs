# BuildAIWorld 多仓拆分草案

> [OPS-0005 更名](../development/devops/workspace.md#ops-0005-组织主仓更名)后，草案及历史表中的 workspace 对应当前 my-ai-world 主仓。

> [OPS-0002 交接](../verification/devops/builds.md#ops-0002)后已独立六仓。下图无父 Git 的布局为最终目标，当前保留原父工程和 M002 三个模块。

> 素材拆仓以[资源包方案](../development/assets/resource-packs.md#拆仓与程序交付)和[拆仓顺序](../planning/boards/assets/README.md)为准。下文同级目录检出用于还原旧工作区，独立交付前需解除跨仓相对源码依赖。

> **本地布局已更新**　下文十仓统计保留为原提交的只读预演。现行[九个候选边界](../architecture/repositories.md#本地目录与候选仓库)将 frontend 改为 web，backend 并入 world-node。实际拆分时要合并两条历史路径并处理同名文件，不能直接复用旧表。先确认本地布局，再逐仓迁移。

[草稿索引](README.md) · [现行仓库映射](../architecture/repositories.md) · [职责与依赖](../architecture/boundaries.md) · [基础协议交接](../verification/blockchain/handoff.md)

**docs 与 blockchain [已完成首批拆仓](../verification/integration/repositories.md#首批独立仓)。[共享包](../verification/packages/README.md#pkg-0001)已独立开源并[发布到 npm](../verification/packages/README.md#pkg-0002)。下图为最终候选布局，历史预演数字仅对应旧基线。

## 一台电脑，一个父目录，九个项目仓库

父目录没有 Git 元数据。每行对应一个同名的 BuildAIWorld 仓库，各自有独立的 .git、分支、暂存区、README 和 CI。

```text
build-ai-world/
├── workspace/     本地启动、仓库清单、版本组合、集成检查和项目入口
├── docs/          唯一的需求、方案、讨论、看板、变更与验收记录
├── packages/      protocol 与 game-core，共用一个仓库，分别构建及版本化
├── blockchain/    所有网络的合约、治理、原生财务、ABI、SDK、部署和链测试
├── assets/        系统素材、受信任绘图代码与获授权的公共素材
├── web/           游戏 Web 界面、渲染和交互
├── world-node/    链下 API、玩家会话、原件与公共缓存隔离
├── council/       公众和项目议事厅共用的静态站工程，目前只有 README
└── experiments/   独立模拟、原型和实验测试
```

组织已有公开的 `BuildAIWorld/.github`，保留原样，计入后共 10 个。旧个人仓库保留原有历史，另计。官网、其他客户端或管理端没有独立源码时不另建仓。项目治理和财务实现始终在 blockchain 内，议事厅只调用公开 SDK。一个人维护期间，两个共享包及各链下的业务合约均无需单独建仓。

日常在模块目录独立开发、提交和推送。在父目录使用 `git -C web status`、`git -C docs status` 等明确目标。联调用 workspace 统一启动。无需在父目录提交子仓指针。对比方案中，父仓加子模块可以锁定组合，但频繁切换时需维护额外的指针提交。这里建议让 workspace 的版本清单承担组合复现职责。

## 当前根目录如何处理

| 当前文件或目录 | 拆出后的归属与处理 |
| --- | --- |
| 五份 README、项目介绍、快速开始 | workspace 维护。跨仓图片和源码链接改为已核实的目标地址。每个模块保留自己的技术 README |
| AGENTS.md | workspace 维护共同开发约定，docs 维护需求和决策。各仓根配短入口及模块规则，标明共享规则版本和本地相对路径。独立检出时也提供可访问的固定版本链接，不能假定工具会读取兄弟目录 |
| LICENSE | workspace 保留原件。分发时将适用的 GPLv3 许可文本和声明带入相应仓库，素材另核授权和来源，私人原件不迁出 |
| .github/README.md、.github/workflows/README.md、ci.yml | 现有文件随 workspace 迁出，改为集成检查。各模块维护能独立执行的检查。组织同名仓库不接收原项目的工作流 |
| scripts/ | workspace 维护跨仓启动和一致性检查。run.mjs 需按新父目录解析路径，check-directories.mjs 要逐仓枚举文件。链专属命令仍委托 blockchain |
| package.json、package-lock.json | 原件随 workspace 历史保留。拆仓后 workspace 只锁编排工具。每个 Node 工程按自身依赖生成并提交锁文件，packages 和 blockchain 可各自使用内部工作区。独立安装不依赖父目录 node_modules |
| tsconfig.json、tsconfig.base.json、tsconfig.test.json | 原件随 workspace。各工程本地持有编译和测试配置，跨仓集成改为调用各项目命令，删除对原根目录的隐式依赖 |
| .gitignore、.prettierrc | workspace 保留基准，按实际语言和运行目录下放。独立仓须自行忽略本地环境、钱包、节点数据、构建目录和缓存 |
| .env.example | workspace 说明联调所需配置，各模块只声明自身变量。区块链节点与 RPC 的实现和默认值归 blockchain |
| .env、.local、各模块本机数据、钱包文件 | 原地保留，禁止进 Git 和迁移包。预演用隔离配置和空数据。切换前停服务、备份、逐项核验，避免新旧进程同时写同一个数据库 |
| .git、node_modules、dist、target、tsbuildinfo | 原 Git 元数据只留在旧仓。构建依赖与产物各自重建，不能把旧仓的 .git 搬进父目录或新仓 |

## 多窗口共用一份 docs

1. 每个窗口选择对应的代码仓为主目录，同时允许读取同级 docs。以文档工作项编号、相对路径和已确认的文档提交号说明范围。新功能先确认文档，再写代码。
2. 单人开发初期由一个协调窗口负责 docs 的写入、提交和推送。其他窗口并行写自己仓的代码和技术 README，回传工作项、接口变化、提交号、验证证据和未决问题。协调窗口合并记录。不要在同一 docs 检出中并发切分支、暂存或重置。
3. 需要多人同时编辑文档时，可为不同任务另开临时 worktree 和分支，由同一个 docs 远端合并。代码仓不复制文档，不强制每仓嵌一个 docs 子模块。
4. 跨仓接口按提供方、消费方、集成验证的顺序交付。由 workspace 记录九仓中其他八仓的兼容提交号、包版本和验证命令。workspace 自身由当前提交或标签定位。更新清单前检查所有相关提交均可在各自远端获取。
5. 本地可以使用正在开发的兄弟仓。CI 使用固定版本，缺少依赖时明确报错。自动协调命令应先显示各仓路径、分支、改动和领先状态，避免隐式替其他窗口拉取、切换、提交或推送。

## 拆分前必须消除的隐式依赖

| 关系 | 当前证据 | 迁移时的处理 |
| --- | --- | --- |
| packages → blockchain、web、素材、world-node | protocol、game-core 已配置公开分发，vara 仍是 private 本地包，主要依靠根 npm workspaces 解析 | 保持现有导入名。先构建 protocol，再构建 game-core 与 Vara SDK。首期用固定源码提交构建并打包本地依赖，CI 按清单重建。避免把本机绝对路径写入锁。是否接入包注册表后议 |
| blockchain → web、world-node、council | 链仓已锁定 protocol 分发包，脚本从链仓配置读取环境。浏览器治理接口尚有缺口 | 模块独立完成编译，显式配置环境。合约与 SDK 读取模块内 ABI 锁，DOC 一致性检查单独指定快照。个人钱包持久 DEV、治理查询和签名工具继续由链仓交付 |
| assets → web、experiments | 前端直接引用兄弟仓 TS、TSX、静态资源和 Vite publicDir。预演检出指向 assets 的相对路径字符串分别有 61、11 处，含测试和配置 | 先按固定提交将 assets 检出到约定的同级位置，核对 React、渲染引擎和共享包的解析。随后按需提供版本化素材出口。禁止公开挂载组织投稿目录 |
| world-node、assets、council | 节点已有 npm 工作区，测试依赖根工具，web 还跨目录检查节点导入。assets、council 没有各自的根 package.json | 节点拆出时迁入自身边界测试，跨仓检查归 workspace。其余按实际能力设置检查 |
| DOC 与各仓 | 基线 Markdown 扫描得到跨仓文件或图片引用 710 处，其中从 docs 指向外部 443 处。docs 内含路径的相对引用 1,569 处 | 保留 docs 内部相对链接，按映射改写跨仓链接及图片引用。日常导航指向维护分支，验收证据固定到实际提交。核对权限，避免公开站点依赖私有资源 |

## 只读预演结果（原十仓基线）

基线为本地 main 的 `ee2241e4f7cdfa33ed2e64be9e63d23630ae67b1`，共 23 个线性提交，无合并提交。原个人远端 main 实测仍为 `29d02a3`，落后本地 4 个提交。从旧远端直接克隆会漏掉 M001 的本地成果。以下结果不含这份未提交草案。

逐次读取 Git 树，按下列规则在内存中分组。累计 797 个不同历史路径，每个快照的所有条目各归一处，未发现目标重名。按相对路径、文件模式和 blob 标识重算树标识，九个现有模块与原仓对应子树完全一致。workspace 汇集 22 个根级文件及脚本，含 .github。表中变化次数按连续快照比较，不能视作已生成的新提交号。

| 候选仓库 | 当前文件 | 内容变化次数 | 基线树标识前 12 位 |
| --- | ---: | ---: | --- |
| workspace | 22 | 21 | d11d7fe348df |
| docs | 157 | 17 | 64545c91d6c8 |
| packages | 24 | 10 | eed59ab50c39 |
| blockchain | 211 | 15 | c623a9fa5565 |
| assets | 79 | 9 | 877d5f2ea202 |
| frontend | 142 | 15 | 70ac24d4e465 |
| backend | 13 | 7 | 838a95b98145 |
| world-node | 8 | 2 | f9748b84ece2 |
| council | 1 | 1 | 9fc0b4bcef53 |
| experiments | 17 | 4 | 582f14298edb |
| 合计 | 674 |  |  |

历史归属按以下顺序处理。

- 先将 `apps/web/`、`apps/api/` 和 `packages/chain/` 分别映射到 `frontend/`、`backend/` 和 `blockchain/vara/`。之后继续处理文件再迁出的情况。
- 将 `frontend/atlas/` 归入 experiments 的 `simulation/world-evolution/`。将 docs/notes 下两个演示脚本分别归入 experiments 的 `infrastructure/blueprint/demo.mjs`、`infrastructure/neighborhood/demo.mjs`。
- 对照原仓 `git log --name-status --diff-filter=R -M50% HEAD`，只归并由 frontend 迁入 assets 的 22 条具体旧路径。保留仍由前端维护的渲染和交互代码。实际迁移前冻结逐文件清单，检查未被自动识别的重写。
- 九个模块分别去掉一级前缀。其余已核对的根文件、scripts 与 .github 归 workspace。出现未知目录时停止自动归类。原仓留存供追溯，拆分后新旧提交号逐仓对照。

## GitHub 核验与执行顺序

本机 GitHub CLI 和 SSH 身份均为 devilyouwei。BuildAIWorld 的成员状态为 active，角色为 admin。GitHub GraphQL 的 viewerCanAdminister 与 viewerCanCreateRepositories 均为 true。组织允许创建公开和私有仓库。通过 SSH 只读访问现有 .github 的 HEAD 成功。新仓的写权限、组织规则和 CI 仍须建仓后验证。建仓走已认证的 GitHub API，Git 传输走 SSH。无需把密钥复制进任何仓库。

1. **确认方案和基线。** 决定仓库名、可见性、预演目录和草案是否随基线提交。建议先私有预演，逐仓确认公开。旧仓保持不变。不要直接使用落后的 origin/main。
2. **本地预演。** 经目录授权后，在隔离位置从本地确定的提交创建独立副本。先保存并验证可恢复的 Git 备份和提交映射。只在副本中做历史过滤，保留原作者、时间和说明。源仓与新仓不共享可变 Git 元数据。
3. **先核内容，后改工程。** 先逐仓比对基线树、文件总数与历史映射。再单独提交 README、许可、忽略规则、依赖、构建与 CI 适配。重查完整历史中的密钥、个人数据、素材授权和超大文件，文件名检查不能代替内容审查。
4. **逐仓验收。** 优先 docs，再处理 blockchain。每个仓库先验证独立检出和链接，代码模块验证依赖、构建和测试，链仓另核五个 Wasm 摘要。需要尚未迁出的依赖时固定原仓提交。当前仓验收和远程切换完成后再处理下一仓。不得自动重置现有 DEV 链。
5. **远程和切换。** 单仓获准后创建对应空仓，推送并从空位置按清单重新拉取和验收。保留旧工作区与本机数据，在新布局中验证后再切换常用路径。旧仓是否归档、是否补推个人远端及是否公开分别决定。失败时切回原目录，不能强推覆盖或删除旧仓。

原只读预演没有生成独立检出、验证独立安装或执行任何 GitHub 写操作。当前机器没有检测到 git-filter-repo。真正过滤历史时再选择并验证工具。
