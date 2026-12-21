# Web 前端开发指南

[技术方案](../README.md) · [源码说明](../../../frontend/README.md) · [看板](../../planning/boards/frontend/README.md) · [验证](../../verification/frontend/README.md)

核对链版本和可见地块快照后渲染。界面状态不能授予资产或交易权限。系统模型由素材模块维护。

## 实现与依赖

已有世界首页、Vara 地图、角色和钱包交互。新版合约对齐尚未开工，排在基础协议评审之后。

[应用入口](../../../frontend/src/README.md) · [引擎](../../../frontend/src/engine/README.md) · [测试](../../../frontend/test/README.md)

## 对接前核对

[首页与大陆方向](../../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
