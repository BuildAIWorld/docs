# 区块链开发指南

[M005 探索生成与到场购地](M005.md)

[技术方案](../README.md) · [源码说明](https://github.com/BuildAIWorld/blockchain/blob/main/README.md) · [看板](../../planning/boards/blockchain/README.md) · [验证](../../verification/blockchain/README.md)

[M004 合约与性能方案](M004.md) · [目标架构](../../architecture/world-contracts.md) · [基线与验收](../../verification/blockchain/M004.md)

校验签名、路径、报价和权限，保留唯一账本与结算证据。路径搜索交给共享包。

## 实现与依赖

Vara 已完成[四轮隔离 DEV 评审](../../verification/blockchain/round-4.md)，含单人创世演练。正式章程与发布仍受阻。按[合约分工](contract-domains.md)分别维护游戏世界规则、项目权限与原生财务。

[Vara 接口与部署](vara/README.md) · [基础接口](foundations.md) · [环境](climate.md) · [大陆与行程](frontier.md)

## 对接前核对

[基础协议](../../verification/blockchain/foundations.md#第四轮验收基线) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 独立仓接入

在仓库根执行 npm ci 和 npm test。Vara 工作区从本仓 npm 锁解析共享协议，测试无需外部文档和游戏源码。合仓联调由父工程提供共享协议并单独校对文档。签名和部署脚本仅从显式环境或链仓自身的 .env 读取配置。参见[两仓方案](../devops/README.md#两仓独立检出)。
