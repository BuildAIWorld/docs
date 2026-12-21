# 共享包验证

[验收索引](../README.md) · [看板](../../planning/boards/packages/README.md) · [实现边界](../../development/packages/README.md) · [源码说明](https://github.com/BuildAIWorld/packages/blob/main/README.md)

从工作区根运行 `npm test` 作为基础检查。专项复测按具体记录执行，标明环境、版本、结果和未验证项。

protocol [测试](https://github.com/BuildAIWorld/packages/blob/main/protocol/test/README.md)核对固定编码、边界与还原。game-core [测试](https://github.com/BuildAIWorld/packages/blob/main/game-core/test/README.md)核对离线选路与通行成本。对接链上验证时需使用相同输入逐项对照。

## PKG-0001

原父工程 d5b17e9 中提取 protocol、game-core 与共享 README，共 10 个有效历史提交。适配前 24 个文件与原目录 Git 树一致，历史排除旧链适配器。发布前检查历史文件、提交身份、路径和打包内容。保留 GPL-3.0-or-later WITH Classpath-exception-2.0。

- [公开仓库提交](https://github.com/BuildAIWorld/packages/commit/a7c9c51)通过[独立 CI](https://github.com/BuildAIWorld/packages/actions/runs/50774006288)。Node 24.18.0 和 npm 11.16.0 下重新检出，npm ci 与 npm test 通过 14 项测试并在隔离目录验证两个包的运行和类型入口。
- npm pack 后两个 0.2.0 压缩包分别含 9 个文件。两个子包运行 npm publish --dry-run --offline --access public 通过。尚未登录核对 @myaiworld 发布权限，未向 npm 发布。
- 在不含 packages 源码的工作区，以本地打包的两个依赖及 Vara SDK 离线安装真实 web 和 world-node，确认依赖均非软链接。类型检查、网页构建和节点 7 项测试通过。父工程本地联合检查 143 项通过，单独执行 ABI 比对通过。
- 父仓、docs、blockchain、packages 的 AGENTS.md 指向同一份本地 docs。跨仓文档链接和锚点按本地路径检查，未请求远程文档。
