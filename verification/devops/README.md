# 工程运维验证

[验收索引](../README.md) · [看板](../../planning/boards/devops/README.md) · [实现边界](../../development/devops/README.md) · 源码说明（`scripts/README.md`） · 工作流（`.github/workflows/README.md`）

从工作区根运行 `node --test scripts/check-directories.test.mjs` 作为基础检查。专项复测按具体记录执行，标明环境、版本、结果和未验证项。

检查脚本（`scripts/README.md`）覆盖模块指南和上级目录说明。当前工作区的[迁移回归](../docs/README.md#模块化整理)不覆盖未来独立仓库的流水线。

跨仓核验见下方记录。

[首批独立仓](../integration/README.md#首批独立仓)记录本地复验。远程检查以各仓 Actions 为准。
