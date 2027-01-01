# My AI World · Documentation

[BC-0639 · 地表 8](development/blockchain/contract-domains.md#bc-0639) · [ABI 44 与 SDK 10.0.0 正式发布](verification/blockchain/releases.md#vara-1000-正式发布) · [地表 8 联合版本](verification/integration/sdk.md#地表-8-联合版本)

[在线阅读](https://buildaiworld.github.io/docs/) · [世界规则](requirements/README.md) · [架构](architecture/README.md) · [进度](planning/README.md) · [验收](verification/README.md) · [变更](changes/README.md)

My AI World is a blockchain simulation of exploration, ownership and governance. The specifications and development records are in Simplified Chinese.

## Quick start

[ABI 44 逐格生成资源](verification/blockchain/releases.md#bc-0639)与 Vara 10.0.0 已发布，[Game Core 0.10.0 与三端接入](verification/integration/sdk.md#地表-8-联合版本)及[同版十轮与配对实验](verification/experiments/README.md#abi-44-全量重测)已完成。

[ABI 43 自主探索](verification/blockchain/releases.md#bc-0638)已部署并发布合约。Vara 9.0.0 已发布，[三端本机接入](verification/integration/sdk.md#bc-0638)通过。[十轮与平行世界复测](verification/experiments/README.md#exp-0009)已完成。

[ABI 42 九中心新世界](verification/blockchain/releases.md#bc-0636)已在同链部署。SDK 8.0.0 已发布，[三端本机联验](verification/integration/sdk.md#bc-0636)通过。

[4 亿格与全地形首售](requirements/functional/land/exploration.md#全地形首售)已在 [ABI 38 正式 DEV](verification/integration/sdk.md#bc-0630) 启用。保留[本地对照](verification/integration/sdk.md#bc-0629)与 [ABI 37 原部署](verification/integration/sdk.md#bc-0628)。

想知道一块地怎样从未知变成私产，可以先看[探索与购地](requirements/functional/land/exploration.md)，再看[行程与结算图](development/blockchain/M005.md#行程与结算)，最后核对[部分成交和退款的真实回执](verification/blockchain/M005.md#八项核对)。

## Delivery and integration

接入前先确认网络、世界、程序绑定与接口版本。公开预览、本机唯一 DEV 和正式网络的权限与验收范围各自独立。

| 要核对的版本 | 入口 |
| --- | --- |
| 本地唯一 DEV（9944） | [开发约束](requirements/technical/README.md#本地只运行一套-dev) · [操作](development/blockchain/vara/vara.md#本地单节点操作) · [单节点核对](verification/integration/sdk.md#本地单节点复核) |
| 当前 DEV 单钱包世界 · ABI 44 · 9 中心 · Vara 10.0.0 | [地址簿修订 10](development/blockchain/deployments.md#bc-0639) · [实测](verification/integration/sdk.md#bc-0639) |
| 历史 DEV 单钱包世界 · ABI 43 · 9 中心 · Vara 9.0.0 | [地址簿修订 9](development/blockchain/deployments.md#bc-0638) · [实测](verification/blockchain/releases.md#bc-0638) |
| 历史应用绑定 · ABI 42 · 9 中心 · Vara 8.0.0 | [地址簿修订 8](development/blockchain/deployments.md#bc-0636) · [实测](verification/blockchain/releases.md#bc-0636) |
| 历史单钱包创世 · ABI 38 十一程序及独立验签器 · Vara 7.0.0 · Game Core 0.8.0 · Protocol 0.3.0 | [地址簿修订 7](development/blockchain/deployments.md#bc-0630) · [合约与 SDK](verification/blockchain/releases.md#bc-0630) · [三端联验](verification/integration/sdk.md#bc-0630) |
| 历史单钱包创世 · ABI 37 十一程序及独立验签器 · Vara 6.0.0 · Game Core 0.7.0 · Protocol 0.3.0 | [地址簿修订 6](development/blockchain/deployments.md#bc-0628) · [合约与 SDK](verification/blockchain/releases.md#bc-0628) · [三端联验](verification/integration/sdk.md#bc-0628) |
| 历史单钱包创世 · ABI 31 十一程序 · Vara 4.1.0 | [地址接口](development/blockchain/README.md#bc-0617) · [发布](verification/blockchain/releases.md#bc-0617) · [三端本地验收](verification/integration/sdk.md#bc-0617) |
| 同一部署初版 · ABI 31 十一程序 · Vara 4.0.0 · Game Core 0.5.0 | [地址簿修订 4](development/blockchain/deployments.md#bc-0616) · [合约与 SDK](verification/blockchain/releases.md#bc-0616) · [三端联验](verification/integration/capacity.md#bc-0616) |
| 历史单钱包创世 · ABI 30 十一程序 · Vara 3.0.1 | [地址簿修订 3](development/blockchain/deployments.md#bc-0614) · [部署与发布](verification/blockchain/releases.md#bc-0614) · [三端联验](verification/integration/sdk.md#单钱包联合启用) |
| 历史 ABI 30 十一程序 · Vara 3.0.0 · Game Core 0.4.0 | [限额与交付方案](development/blockchain/capacity.md) · [发布证据](verification/blockchain/releases.md#bc-0613) · [六阶段联验](verification/integration/capacity.md) |
| Vara 2.0.0 网络与世界地址簿（BC-0612） | [主方案与接口选择](development/blockchain/deployments.md) · [职责](architecture/protocols.md#网络与世界的部署绑定) · [发布](verification/blockchain/releases.md#bc-0612) · [本地验收](verification/integration/sdk.md#网络与世界地址簿验收) |
| Vara ABI 29 与 SDK 1.0.1 基线 | [首次自动发布](verification/devops/builds.md#ops-0020) · [合约及 npm 发布证据](verification/blockchain/releases.md) · [客户端兼容矩阵](verification/integration/sdk.md#共享-sdk-分阶段验收) |
| 素材 SDK 1.1.0 npm 正式包 | [四仓升级与 Pages](verification/integration/sdk.md#素材正式版与四仓升级) · [自动发布与三端回归](verification/integration/sdk.md#素材-sdk-自动发布) · [首次发布](verification/integration/sdk.md#素材-sdk-正式发布) · [精修候选与三端联验](verification/integration/sdk.md#系统素材精修) · [前一版](verification/integration/sdk.md#素材-sdk-三端联调) · [发布条件](requirements/technical/resource-packs.md#业务-sdk-分发) |
| 早期 DEV | [Vara 版本索引](development/blockchain/vara/README.md) · [里程碑](planning/milestones/README.md) · [主网冻结评审](verification/blockchain/round-4.md#bc-0408-冻结评审) |

<a name="文档树与职责"></a>

## Directory map

| 目录 | 在这里查什么 |
| --- | --- |
| [requirements](requirements/README.md) | 功能行为、技术约束与跨领域决定 |
| [architecture](architecture/README.md) | 谁负责写入，模块之间交换什么，代码在哪个仓库 |
| [development](development/README.md) | 各模块如何实现、调用、迁移与复测 |
| [planning](planning/README.md) | 里程碑串联依赖，模块看板维护工作项状态，迭代页回顾交付 |
| [verification](verification/README.md) | 实测版本、环境、结果、未验证项及跨模块证据 |
| [changes](changes/README.md) | 新旧规则差异、原因和兼容影响 |
| [notes](notes/README.md) · [experiments](experiments/README.md) | 候选方案与未决问题，已立项实验的输入、复现与局限 |
| [templates](templates/README.md) · [assets](assets/README.md) | 记录模板与公开文档配图 |
| [site](site/README.md) · [.github](.github/AUTOMATION.md) | 静态站构建、链接检查与发布 |

<a name="按阶段查找"></a>

## Follow a change

[讨论](notes/README.md) → [确认行为](requirements/functional/README.md)和[约束](requirements/technical/README.md) → [跨模块协议](architecture/protocols.md) → [模块方案](development/README.md) → [工作项](planning/boards/README.md) → [联合验证](verification/integration/README.md)

<a name="按主题查找"></a>

## Topic index

| 主题 | 规则与设计 | 验证 |
| --- | --- | --- |
| STDiff 两项生成原则 | [EXP-0009 实验重设计（待确认）](experiments/simulation/stdiff.md) | [ABI 44 既有记录](verification/experiments/README.md#abi-44-全量重测) |
| Vara 世界、地权与资源职责 | [BC-0635](development/blockchain/contract-domains.md#bc-0635) | [验证](verification/blockchain/releases.md#bc-0635) |
| Vara 多中心创世 | [BC-0634](development/blockchain/frontier.md#bc-0634) · [PKG-0013](development/packages/README.md#pkg-0013) | [验证](verification/blockchain/releases.md#bc-0634) |
| Vara 地块坐标 | [BC-0633](development/blockchain/frontier.md#bc-0633) | [验证](verification/blockchain/releases.md#bc-0633) |
| Vara 统一世界与 4 亿格容量 | [BC-0632](development/blockchain/frontier.md#bc-0632) · [设计取舍](notes/vara-world.md) | [现状审计](notes/vara-world.md#现状审计) · [验证计划](notes/vara-world.md#验证计划) · [ABI 39 部署与验证](verification/blockchain/releases.md#bc-0632) |
| ABI 37 新世界 | [BC-0626](development/blockchain/frontier.md#bc-0626) · [离线对照](experiments/simulation/activity.md#exp-0007) | [进度](planning/boards/blockchain/README.md#bc-0626) |
| 坐标身份与分块读取 | [BC-0625](development/blockchain/frontier.md#bc-0625) · [PKG-0008](development/packages/README.md#pkg-0008) | [合约进度](planning/boards/blockchain/README.md#bc-0625) · [协议进度](planning/boards/packages/README.md#pkg-0008) · [本地联验](verification/integration/sdk.md#bc-0625) |
| World 精简与 STDiff 直接计算 | [BC-0624](development/blockchain/frontier.md#bc-0624) | [ABI 35 本地验证](verification/blockchain/releases.md#bc-0624) |
| 地块编号与 STDiff 正交因子 | [BC-0623](development/blockchain/frontier.md#bc-0623) | [ABI 34 本地验证](verification/blockchain/releases.md#bc-0623) |
| 交易与地形 | [BC-0622](development/blockchain/frontier.md#bc-0622) | [EXP-0006](experiments/simulation/activity.md) |
| 渐进地形实验 | [EXP-0005 离线对照](experiments/simulation/terrain.md) | [分布和准则验证](verification/experiments/README.md#exp-0005) |
| 大陆与气候 | [自然世界](requirements/functional/world/README.md) · [环境计算](development/blockchain/climate.md) | [同块查询](verification/blockchain/clients.md#多人世界同块只读核验) |
| 身份、土地与经济 | [居民](requirements/functional/identity/README.md) · [土地](requirements/functional/land/README.md) · [经济](requirements/functional/economy/README.md) | [世界合约](verification/blockchain/README.md) |
| 探索与购地容量 | [现行限额](development/blockchain/capacity.md) · [万人场景草案](notes/vara-capacity.md) · [购地实验](experiments/infrastructure/purchase.md) | [批量限额联验](verification/integration/capacity.md) · [购地压测](verification/blockchain/README.md#bc-0615) · [ABI 31 本机验证](verification/blockchain/README.md#bc-0616) |
| 治理与职权 | [治理](requirements/functional/governance/README.md) · [议事厅](development/council/README.md) | [演练](verification/council/README.md) |
| 游戏、素材与节点 | [Web](development/web/README.md) · [资源更新](development/assets/README.md) · [世界节点](development/world-node/README.md) | [资源联验](verification/integration/resources.md) |
| 基础库与交付 | [共享包](development/packages/README.md) · [工程运维](development/devops/README.md) | [独立安装](verification/packages/README.md) · [构建](verification/devops/README.md) |

<a name="维护约定"></a>

## Contributing

Read [AGENTS.md](AGENTS.md) and the nearest directory guide. Run these checks from the docs repository root. The [site build](site/README.md) uses Git-tracked content.

```sh
python3 .github/check-links.py
git diff --check
npm run build --prefix site
```

## License

[GNU GPL v3.0 or later with the Classpath exception 2.0](LICENSE)

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
