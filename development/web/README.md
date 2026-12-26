# Web 前端开发指南

[技术方案](../README.md) · 源码说明（`web/README.md`） · [看板](../../planning/boards/web/README.md) · [验证](../../verification/web/README.md)

核对链版本和可见地块快照后渲染。界面状态不能授予资产或交易权限。系统模型由素材模块维护。

## FE-0028

Web 从 npm 锁定 @myaiworld/assets 1.0.1。Vite 图标与离线测试通过 /node 的 icons、sample、packer 和清单工具读取。CI 从锁文件独立安装。验收包括干净安装、类型、测试、直接与 Pages 构建及图标访问边界。见[同仓发布方案](../assets/README.md#ast-0019)。

## 实现与依赖

[玩家入口](integration.md#玩家入口迁移)使用链 SDK 的 `/game`。FE-0001 的五轮联调保留为早期接入记录。

应用入口（`web/src/README.md`） · 引擎（`web/src/engine/README.md`） · 测试（`web/test/README.md`）

## 对接前核对

[首页与大陆方向](../../requirements/functional/world/continent.md#首页的大陆选择与方向后续前端) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

## 专题索引

<a name="玩家入口迁移"></a><a name="fe-0027-玩家端解耦待确认"></a><a name="fe-0026-vara-world-v4-对齐"></a><a name="fe-0016"></a>

**[链 SDK 与客户端接入](integration.md)**　玩家入口、World v4 和直连构建。运行时切换部署仍待确认。

<a name="m005"></a><a name="fe-0020-回执复核"></a><a name="漫游面板与色系"></a><a name="fe-0021"></a><a name="fe-0022"></a><a name="fe-0023"></a><a name="fe-0024"></a><a name="fe-0025"></a>

**[探索、购地与交易反馈](map.md)**　从行程、逐格成交到回执复查。

<a name="fe-0017-游戏首页"></a><a name="fe-0018"></a><a name="fe-0019"></a><a name="大陆地块操作卡"></a><a name="钱包分区"></a><a name="连续漫游与渐进加载"></a><a name="大陆居民标记与俯瞰操作"></a>

**[首页、钱包与连续漫游](interface.md)**　组件、镜头、居民标记和地图操作卡。

<a name="浏览器工程"></a><a name="fe-0015-公开地图预览"></a><a name="fe-0001-游戏对齐"></a><a name="地块环境采样"></a><a name="居民服务"></a><a name="地表显示与核对"></a><a name="探索轮次与新地形接入"></a>

**[早期地图与世界接入](baseline.md)**　保留代理、公开预览、FE-0001 和地形改造的原始范围。

## FE-0029

[已确认范围](../../requirements/functional/community-assets.md#系统素材精修) · [约束](../../requirements/technical/resource-packs.md#精修与采样)。通过 models.js 适配 parcelScene、parcelStream 与附近居民，统一坡面采样、资源选择与相机定位。场景管理材质、时间和释放，平面及静帧回退。sceneTrees 挂载即传入已知公开环境，缺清单时也能替换内置地表与冰雪，仍按视图组撤销。验证地块过界、首次显示、拾取、更新、回退、缩放及减少动态效果。
