# 拆仓与分发变更

[返回需求与技术变更记录](README.md) · 模块归属、共享包与最初的仓库交接。

## OPS-0002 编排与实验独立仓

2026-12-21 · 工程变更。原 npm 实验工作区迁为独立仓，固定三份授权输入和锁文件，父工程按需检出并转发命令。编排仓从原根提取通用文件，按版本清单管理五个同级仓。M002 保留原父工程和原启动方式，不迁出游戏目录。[技术方案](../development/devops/workspace.md#ops-0002-独立编排与实验) · [验收通过](../verification/devops/builds.md#ops-0002)。

## CO-0009 世界议事厅独立仓

2026-12-21 · 工程变更。为单独开发两厅，原父仓的 council 路径移交 [BuildAIWorld/council](https://github.com/BuildAIWorld/council) 独立维护，本地目录不变。新工作区按需[检出议事厅](../development/devops/workspace.md#世界议事厅独立检出)，已有目录先核对工作区，不覆盖开发者改动。共享文档、链实现和游戏 CI 权限边界不变。[仓库验收](../verification/council/preview.md#co-0009)通过，站点尚未开发。

## PKG-0002 共享包首次上架 npm

- **2026-12-21 · 分发**　为方便独立仓安装，`@myaiworld/protocol` 和 `@myaiworld/game-core` 从本地打包验证进入 npm 公开分发，均为 0.2.0。包名、接口、父工程工作区和现有依赖锁定方式不变。
- **验收**　[公开下载、匿名安装和类型检查](../verification/packages/README.md#pkg-0002)通过。

## PKG-0001 公开共享包与本地文档

- **需求**　[公共共享包与本地文档](../requirements/technical/architecture.md#公共共享包与本地文档)明确两个共享包分别维护版本，AI 代理按各仓根定位本机文档。
- **工程**　[共享包](../development/packages/README.md#pkg-0001-公共分发)迁入 BuildAIWorld/packages。父工程保留本地 npm workspace，固定三个独立仓及联合检出。两包沿用 @myaiworld 名称。现有链仓分发件不变。
- **验收**　[独立 CI、压缩包安装和联合验证](../verification/packages/README.md#pkg-0001)通过。公开源码与 npm 发布分别执行。

## FE-0002 与 WN-0001 本地目录调整

- **需求**　[浏览器与链下节点](../requirements/technical/architecture.md#浏览器与链下节点)按平台命名，统一维护服务和存储，便于不同地点部署同一份链下程序。链协议与资产权限保持原边界。
- **技术**　浏览器工程改为 web，原 API 并入 world-node，合并文档、测试与看板。npm 包 @myaiworld/api 改为 @myaiworld/world-node，原数据库目录随迁。已有检出更新前先停服务，按[迁移说明](../development/world-node/README.md#本地布局迁移)保留忽略文件，更新后重新安装工作区依赖。
- **范围**　[本地检查通过](../verification/integration/repositories.md#浏览器与世界节点)，待确认后按[候选边界](../architecture/repositories.md#本地目录与候选仓库)逐仓处理。

## OPS-0001 文档与区块链首批拆仓

- **技术**　[原单仓预演](../notes/repository-split.md)中的文档与区块链按[独立仓方案](../architecture/repositories.md#本地目录与候选仓库)分别提取，保留路径历史与授权边界。只在原父工作区记录版本，不改游戏规则和资产。
- **迁移**　基线 81632d086cff034dab05a90b2ad9091c44bda26a。原程序、合约构建和私有运行数据位置不变。每仓独立提交，原远端不随之更新。联合工作区的 CI 读取私有仓需要额外的只读权限。未拆模块按工作区相对路径标注。
- **验收**　[历史、构建及交接](../verification/integration/repositories.md#首批独立仓)。可见性默认为私有，公开发布另行确认。

## DOC-0002 链实现与说明文档归属

- **规范**　[模块边界](../architecture/boundaries.md#链实现与文档归属)与开发约定（`AGENTS.md`）明确游戏、治理、财务的链实现同归 blockchain。调用方只使用公开接口。
- **迁移**　源码 README 中的开发过程说明归回 docs。五种语言的[计划功能原文](../notes/feature-outlook.md)集中保留，议事厅两入口和职责沿用[独立方案](../development/council/README.md)。源码保留当前技术、命令、接口与规范。
- **影响**　仅调整文档和导航，未变更程序、部署或业务规则。见[核对范围](../verification/docs/README.md#链实现与源码说明边界)。
