# 共享文档仓库

先读 [文档树](README.md#文档树与职责)、[职责](architecture/boundaries.md)、[看板](planning/boards/README.md)和目标路径各级 README。联合工作区同时遵守父目录 AGENTS.md。先检查状态、暂存区和目标差异，列明范围与验证方式，不覆盖或提交其他会话的改动。

- 未确认的讨论留在 notes。确认后区分功能、技术与跨领域决定，更新 requirements 和 architecture，方案写入 development。用户确认对应文档后才能改代码。每个新增项目目录须先列明路径、理由和 README 覆盖方式并取得明确授权。
- 任务状态由 planning 对应模块看板维护。完成后同步验证证据、变更与迭代记录。代码仓 README 仅维护技术和使用规范。共享文档只在本仓维护。
- 不放合约、钱包文件、私人素材和本机数据。每级目录维护 README。运行 `python3 .github/check-links.py` 及 `git diff --check`。仅在用户要求时提交和推送。
