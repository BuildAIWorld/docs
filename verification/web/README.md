# Web 前端验证

[验收索引](../README.md) · [看板](../../planning/boards/web/README.md) · [实现边界](../../development/web/README.md) · 源码说明（`web/README.md`）

在 `web/` 运行 `npm run check`。各次复测的版本、环境和未覆盖项见对应记录。

自动化测试（`web/test/README.md`）覆盖会话、地图、导航和角色等场景。[原有素材迁移](../assets/assets.md#本地迁移验证)有本机浏览器检查记录。下一轮须明确桌面、手机和目标链部署环境。

<a name="fe-0028"></a><a name="fe-0027"></a><a name="fe-0026"></a><a name="本机-dev-切换复测"></a>

**[链 SDK、素材与世界版本](client.md)**　FE-0026 至 FE-0028，含部署切换与旧版本拒绝。

<a name="m005"></a><a name="fe-0020-回执复核"></a><a name="漫游面板与色系"></a><a name="跨格面板稳定性"></a><a name="面板与色系初验"></a><a name="钱包分区与无边框焦点"></a><a name="居民档案位置卡"></a><a name="居民档案出生证常显"></a><a name="fe-0021"></a><a name="fe-0022"></a><a name="fe-0023"></a><a name="fe-0021-地图图例"></a><a name="大陆地块操作卡"></a><a name="fe-0024"></a><a name="fe-0025"></a>

**[探索、报价与交易回执](map.md)**　M005、FE-0020 至 FE-0025 及同期面板回归。

<a name="fe-0017"></a><a name="fe-0018"></a><a name="fe-0019"></a><a name="钱包弹窗复测"></a><a name="大陆浮动控件复测"></a><a name="深海柔光复测"></a><a name="大陆离线复测"></a><a name="统一加载与地块访问复测"></a><a name="地块视角工具精简复测"></a><a name="萤光凝聚与文字选取复测"></a><a name="连续漫游与渐进加载复测"></a><a name="大陆居民标记与俯瞰操作"></a><a name="俯瞰镜头连续跟随"></a>

**[首页、公共控件与连续漫游](interface.md)**　FE-0017 至 FE-0019 的视口、输入和动效复测。

<a name="fe-0001"></a><a name="fe-0016"></a><a name="m004-客户端联验"></a><a name="fe-0016-居民服务重复显示"></a><a name="fe-0016-暂缓工坊和治理"></a>

**[游戏接入与静态直连](world.md)**　FE-0001、FE-0016 与 M004 客户端联验。

<a name="fe-0002"></a><a name="fe-0003"></a><a name="fe-0004"></a><a name="fe-0005"></a><a name="fe-0006"></a><a name="fe-0007"></a><a name="fe-0008"></a><a name="fe-0009"></a><a name="fe-0010"></a><a name="fe-0011"></a><a name="fe-0012"></a><a name="fe-0013"></a><a name="fe-0014"></a><a name="fe-0015"></a>

**[资源更新与地图预览](resources.md)**　FE-0002 至 FE-0015 的浏览器覆盖。

## FE-0029

2026-12-26 · [地块表面与动态渲染](../../development/web/README.md#fe-0029) · [联验环境](../integration/sdk.md#系统素材精修)。npm run check 139/139，含类型与常规构建。build:static 与设置 VITE_WEBSITE_URL 为官网后的 build:pages 通过。parcel.test.ts 验证平地、斜射、左右脚、整地与岸线缓存。water.test.ts 验证首次环境快照先于清单、后续更新与撤销。保留树木、地表、水域及坏件撤销原断言。

- 在 940 × 530 的 Chrome 画布挂载实际 mountParcel，中心周围 25 格，水域零库存，其余每格 5 木 2 矿。点击木矿、切换俯瞰与跟随六次后网格和材质均恢复 70。按 Shift 与 D 由 (0,0) 经过 (1,0)、(1,−1) 两块高程 4，抵达 (2,−1) 整地，再用 Shift 与 A 返回。533 帧，帧间隔 P95 16.7 毫秒，定位点最高 1.773 米，逐帧与表面采样差为 0。跨格后缓存额外保留一个禁用的中心格，返程网格和材质各 76，卸载后引擎归零。减少动态效果时，加载稳定后半秒内帧号不变。
- 用本地 Vite 加载 test/ui.html?owned#walk 与 ?night#arrival，资源请求返回 404。1280 × 800 桌面版从 #32896 越过水面到 #32898，390 × 844 触屏视口检查减少动态效果和出生画面。均使用内置回退，无脚本报错。未连接真实服务、签名或改变库存。
