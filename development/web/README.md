# Web 前端开发指南

[技术方案](../README.md) · 源码说明（`web/README.md`） · [看板](../../planning/boards/web/README.md) · [验证](../../verification/web/README.md)

核对链版本和可见地块快照后渲染。界面状态不能授予资产或交易权限。系统模型由素材模块维护。

## 实现与依赖

已有世界首页、Vara 地图、角色和钱包交互。新版合约对齐尚未开工，排在基础协议评审之后。

应用入口（`web/src/README.md`） · 引擎（`web/src/engine/README.md`） · 测试（`web/test/README.md`）

## 对接前核对

[首页与大陆方向](../../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 浏览器工程

目录改名为 web，保持 @myaiworld/web 包名、开发端口和同源 /api、/ws 代理。根启动器从 web/dist 提供静态文件。开发服务器拒绝整个世界节点目录，实验站也不得读取游戏入口或节点源码。根构建、测试和隔离验证见[节点联调](../../verification/integration/README.md)。

## FE-0015 公开地图预览

按 [OPS-0007](../devops/README.md#ops-0007-pages-临时入口与域名迁移) 使用 Pages 专用入口，复用游戏世界地图与语言，品牌返回官网。静态构建只使用内置模型，Vara 提供本地化的预览提示。验证产物和网络请求，不引入大陆、钱包或节点运行流程。
