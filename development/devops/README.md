# 工程运维开发指南

[技术方案](../README.md) · [源码说明](../../../scripts/README.md) · [工作流](../../../.github/workflows/README.md) · [看板](../../planning/boards/devops/README.md) · [验证](../../verification/devops/README.md)

协调根脚本与 CI，单链部署保留在对应链模块内。构建本身不授权发布。

## 实现与依赖

已有启动编排、目录职责检查与 CI 配置。独立仓库流水线尚未开工。

[工作区命令](../../../package.json) · [CI](../../../.github/workflows/ci.yml) · [启动入口](../../../scripts/run.mjs)

## 对接前核对

[检查脚本说明](../../../scripts/README.md#目录职责检查) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
