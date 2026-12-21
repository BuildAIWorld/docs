# M002 DApp 资源独立更新

[项目看板](../README.md) · [六项设计](../../development/assets/README.md#按任务阅读) · [更新范围](../../requirements/functional/community-assets.md#哪些内容能独立更新) · [发布与加载](../../development/assets/resource-lifecycle.md) · [验收计划](../../verification/assets/resource-packs.md)

2026-12-21 · 用户确认在同一工作区推进 web、assets、world-node 的职责解耦及动态加载。先打通官方公共外观的本地更新。保留 assets 目录，不拆仓、不发布 npm 或 GitHub，不改 blockchain、合约、链 SDK 或独立 packages 仓。链上业务接入 FE-0001 另行推进。

## 第一次交付

**可观察目标**　用同一份已构建 Web 打开首页，看到 Vara 村落。仅更新本地官方资源数据，重新取资源后可看到小屋外观变化。无需重新打包 Web、编辑应用源码、重启区块链或签名。未配置服务、网络异常或更新损坏时，仍能进入游戏。小屋仅承担展示，不创建链上资产。

| 顺序 | 责任与工作项 | 交接结果 |
| --- | --- | --- |
| 1 | [AST-0002](../boards/assets/README.md#ast-0002) · A2、A3 | 通过工作区内部稳定入口隔离系统美术与应用。给出内置回退、严格的数据格式、资源清单、校验与生成方式、可复现的更新样例 |
| 2 | [WN-0002](../boards/world-node/README.md#wn-0002) · 本地分发 | 只读提供可独立替换的官方目录和按摘要定位的公开文件。目录可重新验证，数据可缓存。隔离原件、登录服务与未审核投稿 |
| 3 | [FE-0003](../boards/web/README.md#fe-0003) · A5 | 独立加载器按目录和能力选择、验证、缓存并交付数据。Babylon.js 仅消费校验结果。内置启动、失败回退和视图释放不依赖外部更新成功 |
| 4 | 三端联验 | 以同一构建产物复现两版内容，保留具体命令、版本、错误路径与结果。分别在[素材](../../verification/assets/README.md)、[世界节点](../../verification/world-node/README.md)、[Web](../../verification/web/README.md)和[联合验证](../../verification/integration/README.md)归档 |

## 接口与限制

- **素材**　首个对象沿用现有官方小屋和受限的预览图元，按[创作接口](../../development/assets/resource-packs.md#现有基础与缺口)校验。预览单位不能混成建造单位。为不同用途保留扩展入口，不把渲染函数、脚本、CSS、绝对路径或任意网络地址交给动态数据。可信构建入口和下载件严格分离。
- **分发**　用本地受控的官方来源演练目录选择，不将普通节点返回的摘要当作链上授权。清单至少区分格式、用途、修订、内容摘要与长度。先准备不可变内容再切换目录，限制读取范围和资源开销。客户端无需依赖节点私有实现，后续可替换为静态源。
- **消费**　首页入口 `web/src/engine/world.ts` 目前通过大陆绘图生成村落。保留默认构图、拖拽与缩放、未开放地区灰度和交互。更新时按需处理目标资源，不反复创建引擎或触发整页重载。区分内置、已验证、更新失败等状态。限制超时、并发和迟到响应，拒绝错误摘要、未知格式、越界构件、降版和同版本替换。
- **安全**　按[技术边界](../../requirements/technical/resource-packs.md)设计。有条件复用现有目录，新增项目目录先单独确认。跨工作区构建和测试配置只做必要调整。保留本地未提交工作。代码改动先核对现行需求与本计划，新增业务或超出已确认边界时先补方案并确认。

## 联合验收

1. 在测试用官方目录准备两个可明显区分的合法版本。记录构建指纹和冷启动结果。切换目录后验证同一 Web 构建呈现新版，排除 Vite 热替换、重新构建和改源码造成的假象。
2. 复测缓存命中、断网、损坏、超限、缺文件、重放与切换中的迟到响应。验证服务不可读任意路径或私人文件，客户端不执行作品代码，不传钱包凭据。
3. 覆盖素材校验、只读 API、Web 渲染及边界测试，运行相关构建、类型检查、目录和文档检查。未实测的浏览器、设备与性能指标单列。
4. 根据第一条链路迁移其余 Web 素材引用，清点已解耦和仍内置的用途。保留原有测试与美术。正式组织投稿、治理、预览隔离部署及持久安全停用另行验收。无独立仓发布依赖，A4 暂缓，A6 未启动。

## 第二轮与最终出口

[最终需求](../../requirements/functional/community-assets.md#m002-最终验收目标) · [分项验收](../../verification/assets/resource-packs.md#m002-最终验收)

第二轮以现有小屋样例接通通用资源管理、多资源目录与增量更新，复测首轮兼容性。主责为 [AST-0003](../boards/assets/README.md#ast-0003)、[WN-0003](../boards/world-node/README.md#wn-0003)、[FE-0004](../boards/web/README.md#fe-0004)。后续逐项验证跨视图、多精度、环境组合、独立预览和性能。三端以同一构建运行，批量美术重制和链上气候业务另排。

## 第三轮加载性能

按[下载与缓存](../../requirements/technical/resource-packs.md#a15-下载与缓存)和[运行方案](../../development/assets/resource-lifecycle.md#m002-第三轮)落实已确认的第三轮。范围为 [FE-0005](../boards/web/README.md#fe-0005) 与 [WN-0004](../boards/world-node/README.md#wn-0004)。不变更美术、季节规则、入场动画、钱包流程和资源目录协议。

- Web 生产构建预压缩，节点按请求协商，只有带内容指纹的构建资源可长期缓存。HTML 与目录保持可复查，普通客户端仍可取原文件。
- 分场景按需加载，页面共用版本复查。退出时释放订阅、进行中的请求与场景资源。持久内容按摘要复用、复核和淘汰。保留后续精度、环境与解码器选择位置。
- 同条件比较冷、热导航的资源传输量、场景挂载与入口出现时间。检验直达、返回、失败重试、再次加载、缓存损坏、目录变化和第二轮双入口。数据为本地测量，不设未经设备验证的上线阈值。

## 第四轮跨视图素材

按[同一素材跨视图](../../requirements/functional/community-assets.md#m002-最终验收目标)、[技术边界](../../requirements/technical/resource-packs.md#m002-跨视图资源)与 [M002-02](../../verification/assets/resource-packs.md#m002-最终验收) 先接通已有树木样本。由 [AST-0004](../boards/assets/README.md#ast-0004) 归拢内置定义与各精度画法，[FE-0006](../boards/web/README.md#fe-0006) 用实际绘图入口验证。保持原美术、世界输入、交互与采集规则。不同视图的汇总图标不代表独立的链上树木。同时落实已确认的[官方树木在线更新](../../requirements/technical/resource-packs.md#m002-树木配色)，[WN-0005](../boards/world-node/README.md#wn-0005) 提供新清单。固定构建复查换色、故障与小屋兼容。

## 第五轮树木造型与品种

[AST-0005](../boards/assets/README.md#ast-0005)、[WN-0006](../boards/world-node/README.md#wn-0006)、[FE-0007](../boards/web/README.md#fe-0007) 按[运行方案](../../development/assets/resource-lifecycle.md#m002-第五轮)实现官方库存树木造型与品种。仅用已有目录和松树、枫树代表样本复测 [M002-01、02、04](../../verification/assets/resource-packs.md#m002-最终验收)，不改首页装饰、季节、经济规则或链仓。

## 第六轮更新可靠性

[FE-0008](../boards/web/README.md#fe-0008) 按[加载与切换方案](../../development/assets/resource-lifecycle.md#m002-第六轮)补测前五轮未覆盖的同步渲染失败、弱网和目录竞态。复用原有清单、只读服务和现有目录，保持五秒期限与原采集行为。核对[素材实现清单](../../verification/assets/assets.md)。

## 第七轮树木季节与积雪

[AST-0007](../boards/assets/README.md#ast-0007)、[WN-0007](../boards/world-node/README.md#wn-0007)、[FE-0009](../boards/web/README.md#fe-0009) 按[第七轮方案](../../development/assets/resource-lifecycle.md#m002-第七轮)接入树木四季与林冠积雪。沿用现有目录，不接链、不计算气候、不扩展至其他素材。

## 第八轮地表与矿石

[AST-0008](../boards/assets/README.md#ast-0008)、[WN-0008](../boards/world-node/README.md#wn-0008)、[FE-0010](../boards/web/README.md#fe-0010) 按[第八轮方案](../../development/assets/resource-lifecycle.md#m002-第八轮)实现地面、矿石外观与环境组合，保持原采集和五视图兼容。

## 第九轮山体与坡面积雪

[AST-0009](../boards/assets/README.md#ast-0009)、[WN-0009](../boards/world-node/README.md#wn-0009)、[FE-0011](../boards/web/README.md#fe-0011) 按[第九轮方案](../../development/assets/resource-lifecycle.md#m002-第九轮)接入可独立更新的山体及坡雪，复用现有目录和交互。

## 第十轮水域与冰雪覆盖

[AST-0010](../boards/assets/README.md#ast-0010)、[WN-0010](../boards/world-node/README.md#wn-0010)、[FE-0012](../boards/web/README.md#fe-0012) 按[第十轮方案](../../development/assets/resource-lifecycle.md#m002-第十轮)接入水面独立更新和冰雪覆盖，复用现有目录和交互。

## 第十一至十二轮收尾

按[收尾方案](../../development/assets/resource-lifecycle.md#m002-第十一至十二轮)落实[最终验收](../../verification/assets/resource-packs.md#m002-最终验收)。第十一轮完成官方成品独立校验、离线样稿和批量更新，第十二轮固定构建复查性能、缓存、资源释放、交互与目录边界。对应[AST-0011](../boards/assets/README.md#ast-0011)、[FE-0013](../boards/web/README.md#fe-0013)、[WN-0011](../boards/world-node/README.md#wn-0011)。

[逐项核对](../../verification/assets/resource-packs.md#m002-逐项核对) · [成品联验](../../verification/integration/README.md#m002-第十一轮) · [性能与边界](../../verification/integration/README.md#m002-第十二轮)。
