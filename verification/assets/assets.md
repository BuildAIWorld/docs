# 素材、玩家节点与多人同步实现清单

2026-12-20 · [文档导航](../../README.md) · [产品规则](../../requirements/functional/community-assets.md) · [发布方案](../../development/assets/community-assets.md) · [存储与联机选型](../../notes/world-services.md)

本表依据工作区源码，未验证在线部署。下列三类状态分开维护。

## 已有代码接入客户端

- [系统素材索引](../../../assets/system/README.md) 按场景与对象列出入口。现有居民与动物、近景树矿、地形、村落与房屋、导航地标、帆船、地图图层、程序化特效、证件和插画均由开发团队维护。
- [渲染适配](../../../frontend/src/engine/README.md) 负责图元转网格、材质绑定、相机、交互、动画与释放。地形分配、储量、交易和权属不随画面迁移。[官方房屋](../../../assets/system/buildings/house.ts) 仍经[蓝图解释器](../../../packages/game-core/src/blueprints/structure.ts)展开。
- [护照样例](../../../assets/system/templates/passport/README.md) 与[签发映射](../../../frontend/src/features/passport/catalog.ts) 分离。Aurora、Solara 沿用旧版展示逻辑。当前没有正式组织包，新增正式组织尚不能自动接入。
- [Vite](../../../frontend/vite.config.ts) 的公开静态根仅为 `assets/system/static`。开发服务器排除[组织投稿目录](../../../assets/organizations/README.md)，见[静态目录测试](../../../frontend/test/asset-boundaries.test.ts)。仓库不保存玩家私有作品。

## 本地迁移验证

- 日常回归运行 `npm run check` 和 `node scripts/check-directories.mjs`。重点查看[系统模型](../../../frontend/test/public-assets.test.ts)、[居民动作](../../../frontend/test/character.test.ts)、[地面拾取与资源](../../../frontend/test/plots.test.ts)及静态目录测试。
- 本次迁移在本地对照迁移前的输出。17 组场景几何、颜色、索引或高度结果一致，24 款居民各自的 6 种动作状态下模型与变换矩阵一致。对照基线仅用于本次核验，后续升级美术时允许改变外观。
- 浏览器检查覆盖首页大陆、群岛、岛屿、探索底图、漫游、人物图集、二维地图缩放、区域预览、独立沙盘和两套护照示例。使用本地数据，没有连接真实钱包或提交链上交易。

## 独立模块和实验

- [独立沙盘](../../../experiments/simulation/world-evolution/README.md) 使用[地图绘图素材](../../../assets/system/maps/README.md)。运行 `npm run experiments:test` 验证推演逻辑，执行 `npm run experiments:world` 后在[独立沙盘](http://127.0.0.1:5174/)检查图层。
- [账户原件](../../../world-node/src/accounts/originals.ts)、[外景缓存](../../../world-node/src/public/cache.ts)和[存储测试](../../../world-node/test/storage.test.ts)已有独立实现。[玩家节点说明](../../../world-node/README.md)记录接入限制。
- [邻里模拟](../../experiments/infrastructure/neighborhood.md)供离线演算，不能证明互联网可达率、持久副本数或多人容量。

## 未实现与验证入口

| 待开发 | 上线前至少验证 |
| --- | --- |
| 组织投稿、审核、联署与版本加载 | 无需修改客户端即可加载新国家，拒绝越权与私人依赖，恢复旧版本 |
| 私人原件接入、备份和恢复 | 换机恢复演练、密钥丢失提示、清缓存不伤原件 |
| 住宅外景托管、镜像、可选邻居传输 | 屋主离线且访客无缓存，验证可用、损坏和缺失三种情况 |
| 多人分区、房间、授权与重连 | 验证断线、撤权、跨区切换、延迟和多人容量，漫游不移动链上居民 |
