# 工程运维验证

[验收索引](../README.md) · [看板](../../planning/boards/devops/README.md) · [实现边界](../../development/devops/README.md) · 源码说明（`scripts/README.md`） · 工作流（`.github/workflows/README.md`）

在 `my-ai-world/` 运行 `npm test`。各次复测的版本、环境和未覆盖项见对应记录。

检查脚本（`scripts/README.md`）覆盖模块指南和上级目录说明。当前工作区的[迁移回归](../docs/README.md#模块化整理)不覆盖未来独立仓库的流水线。

跨仓核验见下方记录。

[首批独立仓](../integration/repositories.md#首批独立仓)记录本地复验。远程检查以各仓 Actions 为准。

<a name="ops-0018"></a><a name="ops-0017"></a><a name="ops-0002"></a><a name="ops-0005"></a><a name="ops-0006"></a><a name="m003-个人仓归档与本地切换"></a><a name="ops-0009"></a><a name="ops-0013"></a><a name="ops-0013-当前世界预览"></a><a name="m005"></a>

**[构建、拆仓与联调](builds.md)**　主仓编排、独立检出和各版 DEV 启动条件。

<a name="ops-0003"></a><a name="ops-0004"></a><a name="ops-0007"></a><a name="ops-0008"></a><a name="ops-0010"></a><a name="星球展平后的空帧"></a><a name="ops-0011"></a><a name="ops-0012"></a><a name="ops-0014"></a><a name="ops-0015"></a><a name="ops-0016"></a>

**[官网与 Pages 验收](website.md)**　入口、语言、首屏、动画、搜索与分享。

## OPS-0019

2026-12-26 · [官网河谷与星球](../../development/devops/README.md#ops-0019)使用[同一候选](../integration/sdk.md#系统素材精修)的 /gateway。npm run check 6/6，test:browser 通过。Chrome 检查星球至河谷投影、桥位、昼夜水面、播放暂停、切换语言、反复挂载、上下文丢失及降级。五语八尺寸、触控与入口检查通过。未部署 Pages 或验证实机。

## OPS-0021

2026-12-27 · 六仓固定版本、单 DEV 双端检查、主仓独立及联合 CI 通过。 [执行记录、环境与未覆盖项](../integration/capacity.md) · [工作项](../../planning/boards/devops/README.md#ops-0021)。
