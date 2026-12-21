# 功能需求

[需求总览](../README.md) · [技术约束](../technical/README.md) · [实现状态](../../planning/README.md)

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

## 官网双入口

官网首版在同一屏展示游戏世界地图和[世界议事厅首页](governance/project-console.md#一个平台两个公开入口)的两张平级入口卡。透明页头仅放游戏原版图标、字标与语言选择。跟随浏览器或手选简体中文、繁體中文、日本語、English、한국어。桌面和手机均可切换语言并进入目标站。未配置的站点显示未开放，不影响另一个入口。两站仍可直接访问。见[技术要求](../technical/README.md#官网独立构建)。

### 官网玩法黑板

在两个入口上方放一块原创木框黑板，采用经典角色扮演游戏的对话框风格。用当前界面语言逐字写出一句玩法介绍，写完稍停再轮换。主题包括从迷雾边缘探索、发现者优先购地、选择出生地、建造家园与共同建立文明。区分本地演示和未来玩法，不宣称主网开放。点按黑板可补全当句或读下一句，可暂停自动轮换。切换语言后保持当前主题，减少动态时直接显示整句并手动翻页。桌面和手机上保持双卡可见、位置稳定。官网公开可访问，未配置的目标继续提示暂未开放。

### 购域名前的公开预览

官网两卡直接打开游戏世界地图和世界议事厅。两站首页的品牌可返回官网，议事厅内页仍先返回 Council 首页。议事厅保留双厅直达与刷新。临时游戏入口明确标识地图预览，使用现有世界地图、五语和图形降级，选择 Vara 时说明完整玩法尚未开放，不触发登录或链上操作。议事厅的游戏入口明示为地图预览。各自本机和正常游戏构建保留原有流程。
