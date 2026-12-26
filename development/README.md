# 技术方案与操作指南

[总导航](../README.md) · [技术需求](../requirements/technical/README.md) · [实现进度](../planning/README.md)

记录已进入设计或开发的实现路径、数据流、接口、取舍、运行与复测步骤。区分设计目标、当前构建和历史版本。尚未确认的想法先进入[草稿](../notes/README.md)。实际验收结果见[模块验证](../verification/README.md)。

- **架构和顺序**　[工程边界](../architecture/overview.md) · [基础接口](blockchain/foundations.md) · [Vara 网络与世界地址簿（BC-0612）](blockchain/deployments.md) · [Vara 交付顺序](blockchain/vara/vara-contracts.md) · [本机操作](blockchain/vara/vara.md)
- **治理与财务**　[项目收款与职权交接](blockchain/vara/vara-project-control.md) · [第四轮出口](blockchain/vara/vara-contracts.md#第四轮收尾与出口)
- **世界与资源**　[地形及行程](blockchain/frontier.md) · [气候](blockchain/climate.md) · [公共素材发布](assets/community-assets.md) · [庄园检查示例](packages/estate-example.md)


## 模块指南

- [区块链](blockchain/README.md)　Vara 合约、链适配与权威结算
- [世界议事厅](council/README.md)　[公众建议](council/public-forum.md)与[项目治理](council/project-council.md)，共享静态站与隔离治理演练
- [Web 前端](web/README.md)　浏览器交互、三维场景与钱包操作
- [世界节点](world-node/README.md)　链下 API、登录、玩家记录、原件与公共缓存
- [游戏素材](assets/README.md)　系统模型、公共素材与组织投稿边界
- [共享包](packages/README.md)　protocol 数据契约与 game-core 纯计算
- [实验](experiments/README.md)　独立模拟、依赖边界与采纳流程
- [工程运维](devops/README.md)　工作区编排、构建与 CI
- [文档](docs/README.md)　决策、设计、进度与交付证据

## 跨模块阅读路径

| 从哪里入手 | 下一步 |
| --- | --- |
| [Vara 版本快照](blockchain/vara/README.md#vara-版本快照) | [合约与 SDK](blockchain/README.md#合约先行与共享-sdk) → [玩家端](web/integration.md)或[治理端](council/README.md#治理入口迁移) |
| [购地与退款](blockchain/M005.md#行程与结算) | [离线算法](packages/README.md#m005) → [地图反馈](web/map.md) → [逐格核对](../verification/blockchain/M005.md#八项核对) |
| [资源校验](assets/resource-lifecycle.md) | [动态内容](assets/M002.md)与[构建依赖](assets/README.md#ast-0019)分别验收 |
| [官网入口](devops/website.md) | [文档转换](docs/README.md#doc-0004)与[官网验收](../verification/devops/website.md) |
