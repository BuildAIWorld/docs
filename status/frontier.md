# 通勤与探索实现进度

2026-12-20 · [文档导航](../README.md) · [产品规则](../requirements/frontier.md) · [技术方案](../development/frontier.md)

## 已有合约行为

[网格](../../blockchain/vara/contracts/genesis/src/grid.rs)限制首期全部 65,536 格揭晓后才能向外围扩散。[竞探](../../blockchain/vara/contracts/genesis/src/exploration.rs)按共边判断可探索性，容量末轮按随机输入分配剩余名额。外框只用于定位，不会自动补齐。当前合约仍未校验居民通勤位置。

## 已完成的独立算法

[链外规划模块](../../blockchain/vara/sdk/frontier.ts)按已知格进入费用和链上开放前沿求最低路费，支持指定终点、同批共同出发格、手选路线复算、两位方向编码与回放。第一版统一使用 Dijkstra，旧海拔试验费表仅用于离线验证。金额拆分用于预测回执，不产生扣款或链级销毁。

[单测](../../blockchain/vara/test/frontier.test.ts)覆盖 512 种小图权重组合、绕行、重复进入、断开区域、首期接缝、登记被拒和超时。工作区 npm run typecheck、npm test（97 项）及 Genesis Rust 库单测（31 项）通过。未做链上部署验证。

## 待开发

- 连续地形与资源模拟、创世选址和正式费表校准。
- 合约位置、路径、合并交易、分账和可核验销毁。验证有效通勤后登记被拒的独立回执与退款。
- 钱包接口、地图交互、漫游恢复、历史回放、真实交易和最大路径燃料测试。
