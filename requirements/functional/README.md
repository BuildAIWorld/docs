# 功能需求

[需求总览](../README.md) · [技术约束](../technical/README.md) · [实现状态](../../planning/README.md)

[M004 新世界行为对照](world-contracts.md)按自然物理、居民权益、游戏业务和 Council 汇总验收范围。

记录用户确认的玩法、角色权利、界面行为和可观察的验收结果。每条规则写清谁在什么条件下能做什么、失败后怎样处理，以及如何验收。同一功能涉及权限和数据约束时链接技术需求。

[自然世界](world/README.md) · [身份](identity/README.md) · [土地](land/README.md) · [经济](economy/README.md) · [治理](governance/README.md) · [跨领域素材规则](community-assets.md)

| 主题 | 规则入口 |
| --- | --- |
| 项目运营 | [创世、扩员与职务交接](governance/project-roles.md) · [世界议事厅 · 公众与项目](governance/project-console.md) |
| 大陆与自然 | [创世与演进](world/continent.md) · [地表与气候](world/climate.md) · [网格与拼接](land/land-grid.md) |
| 进入和探索 | [阶段 A](land/phase-a-world.md) · [通勤与连续探索](land/frontier.md) · [探索与购地](land/exploration.md) |
| 创作和产权 | [阶段 B](land/phase-b-building.md) · [素材归属](community-assets.md) |
| 国家与身份 | [建国与总统职权](governance/founding.md) · [护照与国籍](identity/world-passport.md) |
| 财政与交易 | [财政与治理](governance/fiscal-governance.md) · [经济](economy/economy.md) · [阶段 C](economy/phase-c-economy.md) |

早期阶段文档保留当时的场景。探索范围以通勤与连续探索的已确认规则为准。旧方案、示例参数和待评审段落不作为验收依据。新设想先放[草稿](../../notes/README.md)。

## 专题索引

<a name="静态游戏与居民互动"></a><a name="客户端独立升级"></a>

**[静态游戏与客户端升级](client.md)**　[选择网络与世界](client.md#选择网络与世界) · [直连约束](../technical/client.md) · [客户端验收](../../verification/integration/sdk.md#共享-sdk-分阶段验收)

<a name="游戏共享控件"></a><a name="fe-0019"></a><a name="连续漫游与渐进加载"></a><a name="大陆居民标记与俯瞰操作"></a><a name="钱包分区"></a><a name="居民档案出生证常显"></a><a name="漫游面板与色系"></a><a name="fe-0021"></a><a name="fe-0022"></a><a name="fe-0023"></a><a name="fe-0024"></a><a name="fe-0025"></a>

**[钱包、漫游与地图交易](web.md)**　[显示与交互约束](../technical/web.md) · [Web 方案](../../development/web/README.md)

<a name="官网双入口"></a><a name="官网分享与介绍"></a><a name="官网玩法黑板"></a><a name="购域名前的公开预览"></a><a name="官网实时河谷演示"></a><a name="官网页头图标"></a><a name="在线文档站"></a>

**[官网与在线文档](sites.md)**　[静态发布约束](../technical/sites.md) · [官网方案](../../development/devops/website.md)

<a name="fe-0027-游戏换版体验待确认"></a>

[待评审的运行时换版方案](../../notes/deployment.md#fe-0027-游戏换版体验待确认)
