# 跨模块联合验收

[BC-0640 · 全地形出生与全世界随机定位](sdk.md#bc-0640)

[地表 8 联合版本 · Game Core 0.10.0、Vara 10.0.0、Assets 1.3.1](sdk.md#地表-8-联合版本)

[AST-0027 · Assets 1.3.1 正式发布与四端接入](sdk.md#ast-0027)

[AST-0026 · 大陆地图四种风格、Assets 1.3.0 与四端引入](sdk.md#ast-0026)

[BC-0639 · 地表 8 与 SDK 10.0.0 正式包三端联验](sdk.md#bc-0639)

[BC-0638 自主结算与 Vara 9.0.0](sdk.md#bc-0638)

[AST-0025 素材 1.2.0 与应用引入](sdk.md#ast-0025)

[BC-0636 九中心新世界与 Vara 8.0.0](sdk.md#bc-0636)

[BC-0630 ABI 38 正式 DEV 换版](sdk.md#bc-0630)

[BC-0629 ABI 38 隔离候选联验](sdk.md#bc-0629)

[BC-0628 正式 DEV 换版与重启](sdk.md#bc-0628)

[BC-0627 私有 DEV 测试绑定联验](sdk.md#bc-0627)

[BC-0626 ABI 37 无绑定候选联验](sdk.md#bc-0626)

[BC-0625 坐标地址与三端隔离验证](sdk.md#bc-0625)

[BC-0621 地表 5、未来信标、DEV 多钱包探索和三端联验](sdk.md#bc-0621)

[BC-0620 Vara SDK 4.4.0 与 Council 规则变更](sdk.md#bc-0620)

[BC-0619 Vara SDK 4.3.0 与 Council 免签选址](sdk.md#bc-0619)

[BC-0618 Vara SDK 4.2.0 与 Council 自动排程](sdk.md#bc-0618)

[AST-0024 系统素材 1.1.1 正式发布、四仓引入与隔离验证](sdk.md#ast-0024)


[BC-0617 Vara 地址与三个应用](sdk.md#bc-0617)

[BC-0616 五项限额与单钱包世界切换](capacity.md#bc-0616)

[BC-0614 单钱包联合启用](sdk.md#单钱包联合启用)

[BC-0613 批量限额验收](capacity.md) · [验证索引](../README.md) · [接口约定](../../architecture/protocols.md) · [M001](../../planning/milestones/M001-world-foundations.md)

记录需要多个模块共同通过的场景。列出各模块工作项、源码版本、部署与网络、测试数据、复现步骤、各端预期与实际结果、未覆盖路径。单模块证据仍由所属模块维护。

[M004 本机联验](world.md#m004-客户端联验)已验证部分客户端路径，完整切换仍待验收。已有的[隔离链验证](../blockchain/round-3.md)仅覆盖其列明的场景。

<a name="素材-sdk-三端联调"></a><a name="共享-sdk-分阶段验收"></a><a name="ast-0019"></a>

**[链与素材 SDK 联验](sdk.md)**　[本地单节点复核](sdk.md#本地单节点复核)、[网络与世界地址簿验收](sdk.md#网络与世界地址簿验收)、ABI 29、升级与回退矩阵、[素材正式版与四仓升级](sdk.md#素材正式版与四仓升级)、[素材 SDK 自动发布](sdk.md#素材-sdk-自动发布)、[首次发布](sdk.md#素材-sdk-正式发布)、[系统素材精修](sdk.md#系统素材精修)、[可爱居民与平稳步态](sdk.md#可爱居民与平稳步态联验)、[轻快步态与连贯衣装](sdk.md#轻快步态与连贯衣装联验)、三端候选及前期样本。

<a name="m005"></a><a name="fe-0001-隔离世界"></a><a name="fe-0001-五轮联验"></a><a name="从空链复现"></a><a name="静态游戏直连"></a><a name="独立-message-联验"></a><a name="慢响应与重连"></a><a name="m004-客户端联验"></a><a name="m004-本地入口统一"></a><a name="直连钱包余额回归"></a><a name="暂缓工坊和治理"></a><a name="直连钱包地址对齐"></a><a name="fe-0020-与七程序对齐"></a>

**[游戏与治理世界联验](world.md)**　M005 回放入口、隔离世界、静态直连与 M004。

<a name="m002"></a><a name="m002-第二轮"></a><a name="m002-第三轮"></a><a name="m002-第四轮"></a><a name="m002-第五轮"></a><a name="m002-第六轮"></a><a name="议事厅场景"></a><a name="m002-第七轮"></a><a name="m002-第八轮"></a><a name="m002-第九轮"></a><a name="m002-第十轮"></a><a name="本机复测条件"></a><a name="资源更新和降级"></a><a name="单格绘制开销"></a><a name="m002-第十一轮"></a><a name="独立校验与离线预览"></a><a name="运行中更新"></a><a name="m002-第十二轮"></a><a name="五视图负载"></a>

**[M002 资源更新联验](resources.md)**　十二轮样本、加载开销、切换与降级。

<a name="浏览器与世界节点"></a><a name="首批独立仓"></a><a name="m003-本地拆仓复验"></a><a name="m003-公开交接复验"></a><a name="ops-0007"></a>

**[拆仓与独立部署复验](repositories.md)**　首批独立仓、M003 交接和 Pages 临时来源。
