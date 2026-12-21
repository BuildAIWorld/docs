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
