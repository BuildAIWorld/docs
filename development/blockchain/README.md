# 区块链开发指南

[技术方案](../README.md) · [源码说明](../../../blockchain/README.md) · [看板](../../planning/boards/blockchain/README.md) · [验证](../../verification/blockchain/README.md)

校验签名、路径、报价和权限，保留唯一账本与结算证据。路径搜索交给共享包。

## 实现与依赖

Vara 已完成[四轮隔离 DEV 评审](../../verification/blockchain/round-4.md)，含单人创世演练。正式章程与发布仍受阻。按[合约分工](contract-domains.md)分别维护游戏世界规则、项目权限与原生财务。

[Vara 接口与部署](vara/README.md) · [基础接口](foundations.md) · [环境](climate.md) · [大陆与行程](frontier.md)

## 对接前核对

[基础协议](../../verification/blockchain/foundations.md#第四轮验收基线) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
