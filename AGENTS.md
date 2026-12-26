# 共享文档仓库

## 共享文档只读本地副本

遇到 https://github.com/BuildAIWorld/docs 及其文件、目录链接，直接读本机 docs，不请求 GitHub 网页、API 或远程 raw 文件，不要自动 clone、fetch、pull。以下路径从仓库根计算，不从当前文件或 shell 子目录计算。

本仓根就是文档根，不要再拼接 docs/。 文档根为 .，先定位 ./README.md。

- 仓库首页读取文档根 README.md。去掉链接中的 /blob/main/、/tree/main/ 或 /raw/main/，把余下的相对路径接到文档根。目录读其 README.md。查询参数不属于路径，# 后是标题锚点。URL 解码后不得越出文档根。
- 例如 https://github.com/BuildAIWorld/docs/blob/main/development/packages/README.md#pkg-0001-公共分发 对应 ./development/packages/README.md，在文件内找 PKG-0001。main 引用以本地工作树为准，包括尚未提交的修订。
- 固定提交、标签或特定分支使用本地 git -C <文档根> show <版本>:<相对路径>，不要切换共享工作树。缺少检出、版本或文件时说明缺失的本地路径并询问，不要自行改读远程或替换版本。公共包的独立安装、构建和测试不依赖私有文档。

先读 [文档树](README.md#directory-map)、[职责](architecture/boundaries.md)、[看板](planning/boards/README.md)和目标路径各级 README。联合工作区同时遵守父目录 AGENTS.md。先检查状态、暂存区和目标差异，列明范围与验证方式，不覆盖或提交其他会话的改动。

- 未确认的讨论留在 notes。确认后区分功能、技术与跨领域决定，更新 requirements 和 architecture，方案写入 development。用户确认对应文档后才能改代码。每个新增项目目录须先列明路径、理由和 README 覆盖方式并取得明确授权。
- 任务状态由 planning 对应模块看板维护。完成后同步验证证据、变更与迭代记录。代码仓 README 仅维护技术和使用规范。共享文档只在本仓维护。
- 不放合约、钱包文件、私人素材和本机数据。每级文档目录维护 README。仓根的 `.github/` 及其子目录免于此要求。自动化说明用 `.github/AUTOMATION.md`，不要让 `.github/README.md` 覆盖仓库首页。运行 `python3 .github/check-links.py` 及 `git diff --check`。仅在用户要求时提交和推送。

## 合约更新顺序

按[发布顺序](requirements/technical/README.md#合约与客户端发布顺序)执行。先更新 docs 并经用户确认，再改 blockchain 合约，测试通过后部署到目标链并在 GitHub 发布对应版本。两项完成后才改 SDK，测试通过后按下文 GitHub Actions 流程发布。npm 回读通过后，受影响的 Web、Council 和 world-node 分别锁版、适配接口或语义变化并回归。上一步未通过不得提前进入下一步。签名、部署、推送和发布须有明确授权。

更新需求与方案时注明合约和 SDK 的兼容范围、前后版本差异、受影响客户端和验收条件。分阶段记录部署与 GitHub 版本、npm 版本与完整性、各消费端升级和回退证据，不把前一阶段通过视为全链路验收。

每条链只维护一个版本化 SDK 包。Web 使用 /game，Council 使用 /council，world-node 使用 /node。三个入口按同一版本发布，各消费仓独立锁定、升级与验收，历史版本按原清单重建。

## 业务 SDK 与素材发布顺序

遵循[同仓分发规则](requirements/technical/resource-packs.md#业务-sdk-分发)。packages 只管理 protocol、game-core 等公共基础库。blockchain/<链> 与 assets 各自维护实现及对外 SDK，分别锁定内容或合约版本、SDK 版本与兼容范围。禁止向基础库或应用搬运业务实现。

素材需求或格式变更先更新 docs 并确认。制作后校验授权、规范和摘要，预览最终字节、验收并发布版本化内容，保留可回退版本。兼容的动态纯数据只切换已审核清单，禁止执行投稿代码。内置模型、纹理代码或接口变化再更新 assets SDK，禁止将私人原件和组织投稿打入 npm。

两类 SDK 均须独立构建、测试、审包并在空项目验证安装及类型。经授权由 GitHub Actions 发布到 npm，回读通过后受影响应用才能分别锁定版本、适配并回归。禁止新增兄弟源码、dist 或本地归档依赖。候选包只用于隔离验证，旧应用在迁移前保留原锁。发布、部署与推送单独授权。

Web、Council 和官网从 npm 精确锁定 @myaiworld/assets，提交对应锁文件。升级前核验正式归档摘要和独立安装，应用 CI 不检出素材仓制包。当前 world-node 与 Web 对齐 npm 版本，仅历史 game.json 检出保留旧包重建路径。

## npm 自动发布

按 [OPS-0020](development/devops/README.md#ops-0020) 执行。四个公共包由所属仓库的 GitHub Actions 工作流 `.github/workflows/publish.yml` 发布。下表中 `X.Y.Z` 为正式版本号。

| 仓库 | npm 包 | 发布标签 |
| --- | --- | --- |
| packages | `@myaiworld/protocol` | `protocol-vX.Y.Z` |
| packages | `@myaiworld/game-core` | `game-core-vX.Y.Z` |
| blockchain | `@myaiworld/vara` | `vara-sdk-vX.Y.Z` |
| assets | `@myaiworld/assets` | `assets-sdk-vX.Y.Z` |

1. 手动更新公开包版本，验证测试、导出及隔离安装。将改动经授权推送到 main，普通推送与 PR 不会发布 npm。
2. 在 main 手动运行 `publish.yml`，将完整标签名填入 `candidate` 做只读演练。确认 CI、演练和待发布提交一致。演练不会发布。
3. 逐包、逐版本取得明确发布授权后，由管理员在已验证的 main 提交上创建并推送对应受保护标签。禁止移动或删除标签。仅 GitHub 托管的发布作业通过 npm Trusted Publishing（OIDC）发布已校验的归档并生成来源证明，禁止本地直接发版或使用长期 npm 令牌。
4. 等待 `verify` 从公共注册表回读，核对精确版本、SHA-512 和独立安装结果。相同版本且摘要一致仅复验，摘要冲突立即停止。超时先核实 npm 状态，禁止盲目重发。通过后才可升级消费端，发包不自动部署应用。

验收记录关联发布提交、标签、演练和正式运行链接、归档摘要及各消费端的锁定版本和回归结果。
