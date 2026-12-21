# 工程运维开发指南

[技术方案](../README.md) · 源码说明（`scripts/README.md`） · 工作流（`.github/workflows/README.md`） · [看板](../../planning/boards/devops/README.md) · [验证](../../verification/devops/README.md)

协调根脚本与 CI，单链部署保留在对应链模块内。构建本身不授权发布。

## 实现与依赖

已有启动编排、目录职责检查与 CI 配置。文档与链仓分别维护本仓检查。

工作区命令（`package.json`） · CI（`.github/workflows/ci.yml`） · 启动入口（`scripts/run.mjs`）

## 对接前核对

检查脚本说明（`scripts/README.md`） · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 两仓独立检出

按[仓库交接](../../architecture/repositories.md#拆分交接)先归档本地基线和映射，再过滤历史。docs、blockchain 为同级独立仓。父项目按路径忽略二者，通过固定版本清单记录配套提交，不建立子模块。检出后分别在两个目录使用 git。根目录检查器分别枚举三仓，根 CI 需要对两个私有仓有只读权限，禁止把凭证写入检出结果。

文档内相对引用由文档 CI 校验。跨仓引用指向已确认的 GitHub 仓库，验收引用固定提交。尚未发布的本地模块使用工作区相对路径标注，不能把未推送的内容链接到旧个人远端。链仓独立锁定 npm 工作区，使用从原仓基线打包的 protocol 0.2.0 分发件及完整性锁，源码仍由 packages 维护。独立 CI 验证 SDK 和离线用例。文档快照及五个 Wasm 另行复核。不得发布、部署或重建任何链实例。

父工作区用 repositories.json 固定两仓提交。scripts/checkout.mjs 仅在路径不存在时克隆和定位，已有检出不同于清单则报告差异并退出，禁止自动覆盖。需要联合联调时从父目录运行 npm ci，日常 dev 和 check 使用本地版本。父项目读取原有根环境配置后再委托链仓，独立入口不读取外部配置。联合检查显式执行 ABI 与共享文档对照。私有仓的联合 CI 仅从可信主分支运行，使用两仓只读令牌，不给外部 PR 发放权限。

## 多仓文档定位

首批两仓后新增公开 packages。父工程脚本和目录检查分别处理 docs、blockchain、packages，联合 CI 只向前两个私有仓提供跨仓只读令牌。各仓 AGENTS.md 按 README 导航处理 BuildAIWorld/docs 的 blob、tree、raw 链接，父工程从根进入 docs，其他独立仓从共同父目录定位。固定提交从本地 Git 历史读取。未检出或引用无对应本地内容时报告缺失，不自动联网。
