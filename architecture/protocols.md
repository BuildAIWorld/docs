# 跨模块协议与版本

[架构](README.md) · [基础协议要求](../requirements/technical/protocol-foundations.md) · [联合验收](../verification/integration/README.md)

| 交接 | 生产与消费 | 核对依据 |
| --- | --- | --- |
| 坐标、路径、估价 | protocol 定义数据和编码，game-core 离线计算，Vara 校验最终输入并结算 | [共享包](../development/packages/README.md) · [行程边界](../development/blockchain/frontier.md) |
| 世界状态、身份与订单 | 合约返回权威状态，SDK 解码，前后端按部署版本消费 | [Vara 快照](../development/blockchain/vara/README.md) · [接口原则](../development/blockchain/foundations.md) |
| 项目观测与行权 | [链模块](../development/blockchain/contract-domains.md)提供查询、编码与验证，公开管理平台展示可复核快照、按岗位请求签名 | [静态平台约束](../requirements/technical/project-console.md) · [岗位交接](../development/blockchain/vara/vara-v26-abi.md) |
| 公共资源包 | 官方定义构件与字段，创作者交付纯数据，应用负责校验和渲染。链上版本、作品修订和渲染能力分别核对 | [安全约束](../requirements/technical/resource-packs.md) · [声明式接口](../development/assets/resource-packs.md) · [发布与更新](../development/assets/resource-lifecycle.md) |
| 地表与素材 | 链上标识和状态映射到授权素材，前端渲染，世界节点隔离私人数据 | [环境](../development/blockchain/climate.md) · [素材](../development/assets/README.md) · [节点](../development/world-node/README.md) |

修改公共接口前明确生产方、调用方、数据版本、失败语义和兼容范围。交接时同时记录各模块构建、目标程序地址与实际部署环境，保留可复现样本。区分接口修订、世界版本与存储 schema，单凭版本号大小无法确认接入情况。
