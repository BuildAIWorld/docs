# 素材、玩家节点与多人同步实现清单

2026-12-20 · [文档导航](../README.md) · [产品规则](../requirements/community-assets.md) · [发布方案](../development/community-assets.md) · [存储与联机选型](../development/world-services.md)

本表依据工作区源码，未验证在线部署。下列三类状态分开维护。

## 已有代码接入客户端

- [护照素材表](../../frontend/src/features/passport/artwork.ts)和[样式映射](../../frontend/src/features/passport/catalog.ts)显式引用旧版示例国家。新增国家仍需修改代码。
- [官方房屋示例](../../frontend/src/engine/official/house.ts)使用[共享蓝图解释器](../../packages/game-core/src/blueprints/structure.ts)。现有官方样例不代表用户投稿已开放。

## 独立模块和实验

- [账户原件](../../world-node/src/accounts/originals.ts)、[外景缓存](../../world-node/src/public/cache.ts)和[存储测试](../../world-node/test/storage.test.ts)已有独立实现。[玩家节点说明](../../world-node/README.md)记录接入限制。
- [邻里模拟](../notes/neighborhood-demo.mjs)供离线演算，不能证明互联网可达率、持久副本数或多人容量。

## 未实现与验证入口

| 待开发 | 上线前至少验证 |
| --- | --- |
| 公共素材目录、审核、联署与版本加载 | 无需修改客户端即可加载新国家，拒绝越权与私人依赖，恢复旧版本 |
| 私人原件接入、备份和恢复 | 换机恢复演练、密钥丢失提示、清缓存不伤原件 |
| 住宅外景托管、镜像、可选邻居传输 | 屋主离线且访客无缓存，验证可用、损坏和缺失三种情况 |
| 多人分区、房间、授权与重连 | 验证断线、撤权、跨区切换、延迟和多人容量，漫游不移动链上居民 |
