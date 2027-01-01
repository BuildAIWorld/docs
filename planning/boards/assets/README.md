# 游戏素材看板

## AST-0027

**Done** · [素材 SDK 移除游戏库依赖](../../../development/assets/README.md#ast-0027)。[1.3.1 发布回读](../../../verification/assets/README.md#解耦正式发布)和[四端本机接入](../../../verification/integration/sdk.md#ast-0027)完成。

## AST-0026

**Testing** · [连续地表与四种画法](../../../development/assets/README.md#ast-0026)已[发布 1.3.0 并完成回读](../../../verification/assets/README.md#ast-0026)，待视觉验收。

[全部看板](../../README.md) · [待办池](backlog.md) · [迭代](iterations/README.md) · [技术说明](../../../development/assets/README.md) · [验证](../../../verification/assets/README.md)

[素材 SDK](#ast-0019)与[动态资源包](../../../verification/assets/resource-packs.md)分别跟踪。系统模型和资源校验归本模块，通用渲染与交互归 Web。

## AST-0001

**Done · 公共资源协议与拆仓设计**　2026-12-21 确认 A1.1 至 A1.6 的设计边界，仅完成文档。见[六项设计索引](../../../development/assets/README.md#按任务阅读)和[未执行的分项验收](../../../verification/assets/resource-packs.md)。[创作规则](../../../requirements/functional/community-assets.md) · [技术边界](../../../requirements/technical/resource-packs.md) · [接口方案](../../../development/assets/resource-packs.md) · [验收条件](../../../verification/assets/assets.md#资源包验收)。该项只包含设计，实施范围见 AST-0002。地表与气候美术独立安排。

## AST-0002

2026-12-23 · [地块地界本地通过，待验收](../../../verification/assets/README.md#地块地界)。

[本地验证待验收](../../../verification/assets/README.md#ast-0002)

**Testing · 系统素材稳定入口与官方资源数据**　[M002 首次交付](../../milestones/M002-dapp-resources.md)。先支持首页小屋，覆盖输入校验、可复现生成、兼容回退与依赖边界。按[接口方案](../../../development/assets/resource-packs.md)和[验收计划](../../../verification/assets/resource-packs.md)实施。

## 建议顺序

| 阶段 | 预期交付 | 依赖 |
| --- | --- | --- |
| A1 | 明确维护权、数据接口、失败语义和兼容规则，评审公开示例 | 已记录，参数与字段待实测 |
| A2 | 为既有 UI 和游戏素材建立独立构建入口，解除 Web 与实验对兄弟仓源码的依赖 | A1 |
| A3 | 制定首版清单、构件目录、打包校验工具及正反例 | A1，拆仓前与 A2 联验 |
| A4 | 已授权公开源码仓与 CI，npm 暂缓 | [公开交接](../../../development/devops/workspace.md#m003-公开交接) |
| A5 | 官方应用按需加载、增量更新及缓存，先用测试包验收 | A3 与本地只读分发，首轮无须 A4 |
| A6 | 组织投稿、治理授权、发布归档、链上登记及议事厅预览 | A5 与各相关模块授权 |

[未决事项](../../../notes/assets.md#资源包首版待评审)按相应阶段复核。M002 先做 A2、A3 和 A5 的本地链路，后续用途与 A6 另行排期。实施时按[模块职责](../../../architecture/repositories.md#素材独立仓规划)分别建项。

## AST-0003

**Testing · 多资源目录、校验和打包**　[M002 第二轮](../../milestones/M002-dapp-resources.md#第二轮与最终出口) · [实现方案](../../../development/assets/M002.md#m002-第二轮)。 [待验收](../../../verification/assets/README.md#ast-0003)

## AST-0004

**Testing · 树木跨视图定义、校验与打包**　[M002 第四轮](../../milestones/M002-dapp-resources.md#第四轮跨视图素材) · [实现方案](../../../development/assets/M002.md#m002-第四轮)。 [待验收](../../../verification/assets/README.md#ast-0004)

## AST-0005

**Testing · 树形格式、样本、校验与打包**　[M002 第五轮](../../milestones/M002-dapp-resources.md#第五轮树木造型与品种) · [实现方案](../../../development/assets/M002.md#m002-第五轮)。 [待验收](../../../verification/assets/README.md#ast-0005)

## AST-0006

**Testing · Council 品牌、双厅插画、守望者与奥林匹斯场景**　[首页组件](../../../development/council/home.md#首页动画组件)使用可信图元与动作定义，字标以放大的 Council 区分站点，配合 [CO-0001](../council/README.md#co-0001)。[验证记录](../../../verification/assets/README.md#ast-0006)。

## AST-0007

**Testing · 季节树形数据与绘制**　[M002 第七轮](../../milestones/M002-dapp-resources.md#第七轮树木季节与积雪) · [实现方案](../../../development/assets/M002.md#m002-第七轮) · [待验收](../../../verification/assets/README.md#ast-0007)

## AST-0008

**Testing · 地表与矿石数据及绘制**　[M002 第八轮](../../milestones/M002-dapp-resources.md#第八轮地表与矿石) · [实现方案](../../../development/assets/M002.md#m002-第八轮) · [待验收](../../../verification/assets/README.md#ast-0008)

## AST-0009

**Testing · 山体数据与多视图绘制**　[M002 第九轮](../../milestones/M002-dapp-resources.md#第九轮山体与坡面积雪) · [实现方案](../../../development/assets/M002.md#m002-第九轮) · [待验收](../../../verification/assets/README.md#ast-0009)

## AST-0010

**Testing · 水体样式与分层绘制**　[M002 第十轮](../../milestones/M002-dapp-resources.md#第十轮水域与冰雪覆盖) · [实现方案](../../../development/assets/M002.md#m002-第十轮) · [待验收](../../../verification/assets/README.md#ast-0010)

## AST-0011

**Testing · 官方成品独立校验与批量换风格**　[M002 收尾](../../milestones/M002-dapp-resources.md#第十一至十二轮收尾) · [实现方案](../../../development/assets/M002.md#m002-第十一至十二轮) · [待验收](../../../verification/assets/README.md#ast-0011)

## AST-0012

**Testing · 受信入口及校验工具独立交付，仅放行 A4 本地部分**　[M003 本地方案](../../../development/devops/workspace.md#ops-0006)

[本地验证](../../../verification/assets/README.md#ast-0012) · 本地验证已完成，后续公开交接见下。

2026-12-22 · [assets 9190f96](https://github.com/BuildAIWorld/assets/commit/9190f96) 已公开，[CI](https://github.com/BuildAIWorld/assets/actions/runs/50839180582) 通过。[交接复验](../../../verification/integration/repositories.md#m003-公开交接复验) · 待验收。

## AST-0013

**Testing · 官网河谷待验收**　[本地验证](../../../verification/assets/README.md#ast-0013) ·　[实现方案](../../../development/assets/README.md#ast-0013)

## AST-0014

**Testing · 官网星球开场待验收**　[本地验证](../../../verification/assets/README.md#ast-0014) · 　[方案](../../../development/assets/README.md#ast-0014)

## AST-0015

**Testing · 游戏天气和球面**　[方案](../../../development/assets/README.md#ast-0015-游戏天气与球面) · [Web 联调](../web/README.md#fe-0001) · [本地验证，待验收](../../../verification/assets/README.md#ast-0015)

## AST-0016

**Testing · 地图归属与途经点**　[原稿图例复测](../../../verification/assets/README.md#ast-0016-地图图例)　[验证，待验收](../../../verification/assets/README.md#ast-0016)　[方案](../../../development/assets/README.md#ast-0016)

## AST-0017

**Testing · 星尘汇聚与等待揭晓**　[验证，待验收](../../../verification/assets/README.md#ast-0017)　[方案](../../../development/assets/README.md#ast-0017)

## AST-0018

**Testing · 私人挂牌与本人角色**　[验证，待验收](../../../verification/assets/README.md#ast-0018)　[方案](../../../development/assets/README.md#ast-0018)

## AST-0019

**Testing · 业务仓独立分发**　[方案](../../../development/assets/README.md#ast-0019) · [候选验证](../../../verification/assets/README.md#ast-0019)。[npm 发布与三端回归](../../../verification/integration/sdk.md#素材-sdk-正式发布)通过，待用户验收。

## AST-0020

**Testing · 步态问题重开，关联 [AST-0021](#ast-0021)**。原验证记录保留。

**上轮 Testing · 系统素材精修**　[方案](../../../development/assets/README.md#ast-0020) · [本地验证](../../../verification/assets/README.md#ast-0020)通过，已随 1.0.0 发布，待用户验收。

## AST-0021

**Testing · 角色观感与步频复开后待验收**，见 [AST-0022](#ast-0022)。

**上轮 Testing · 全身关节与地貌分层**　[方案](../../../development/assets/README.md#ast-0021) · [复验](../../../verification/assets/README.md#ast-0021)，本地候选通过，待用户验收。

## AST-0022

**Testing · 角色联动复开后待验收**　[AST-0023](#ast-0023)

**上轮 Testing · 居民造型与平稳步态**　[复验](../../../verification/assets/README.md#ast-0022)通过，待用户验收。　[方案](../../../development/assets/README.md#ast-0022) · [确认稿](../../../notes/assets.md#可爱居民与平稳步态)

## AST-0023

2026-12-27 · [素材 1.1.0 发布复验](../../../verification/assets/README.md#ast-0023)通过。

**Testing · 连贯衣装与协调步态**　[本机复验](../../../verification/assets/README.md#ast-0023)通过，待用户验收。　[方案](../../../development/assets/README.md#ast-0023)

## AST-0024

**Testing · 系统素材与建模全面优化**　[七轮本地复验](../../../verification/assets/README.md#ast-0024)与[正式发布与四仓引入](../../../verification/integration/sdk.md#ast-0024)通过。1.1.1 已发布，用户目视验收待记录。　[七轮计划](../../../notes/assets.md#制作顺序) · [开发方案](../../../development/assets/README.md#ast-0024)。

## AST-0025

2027-01-01 · Reopened → Testing · 坡地纹理与低矮碎石候选 1.2.1-rc.0 已隔离验证，未发布。[复测记录](../../../verification/assets/README.md#坡地隔离候选)，待用户验收。

**Testing** · [连续地形与定向水流](../../../development/assets/README.md#ast-0025)及[自然环境七轮精修](../../../development/assets/README.md#自然环境七轮精修)完成。2026-12-31 · [1.2.0 正式发布与回读](../../../verification/assets/README.md#自然环境精修与正式归档)通过，待用户目视验收。[引用层升级](../../../verification/integration/sdk.md#引用层升级)与 [FE-0048](../web/README.md#fe-0048) 本机通过。
