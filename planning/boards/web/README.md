# Web 前端看板

[全部看板](../../README.md) · [待办池](backlog.md) · [迭代](iterations/README.md) · [技术说明](../../../development/web/README.md) · [验证](../../../verification/web/README.md)

已有世界首页、Vara 地图、角色和钱包交互。新版合约对齐尚未开工，排在基础协议评审之后。

## FE-0001

**Backlog · 基础世界接口差异核对**　[第一轮准备](iterations/round-01.md) · [M001 出口](../../milestones/M001-world-foundations.md)

按[四轮交接单](../../../verification/blockchain/handoff.md)和 [v26 接口清单](../../../development/blockchain/vara/vara-v26-abi.md#上层业务接入清单)，逐页核对当前接入与目标版本，列出可直接对接、依赖其他模块、仍待确认的内容。先向用户确认范围与验收条件，再改代码。

## FE-0002

**Done · 浏览器目录命名**　[浏览器工程](../../../development/web/README.md#浏览器工程) · [验证记录](../../../verification/web/README.md#fe-0002)。本地布局已确认，FE-0001 保持独立。

## FE-0003

[本地验证待验收](../../../verification/web/README.md#fe-0003)

**Testing · 公共资源加载与场景接入**　[M002](../../milestones/M002-dapp-resources.md) 的 Web 交付。解耦源码引用，加载并验证版本，按摘要复用、更新、降级，验证场景和原有交互。依赖 AST-0002 与 WN-0002 的接口，独立于 FE-0001。见[加载方案](../../../development/assets/resource-lifecycle.md)。

## FE-0004

**Testing · 通用加载、增量缓存与场景批量切换**　[M002 第二轮](../../milestones/M002-dapp-resources.md#第二轮与最终出口) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第二轮)。 [待验收](../../../verification/web/README.md#fe-0004)

## FE-0005

**Testing · 分场景加载、预压缩与公共资源缓存**　[M002 第三轮](../../milestones/M002-dapp-resources.md#第三轮加载性能) · [加载方案](../../../development/assets/resource-lifecycle.md#m002-第三轮)。 [待验收](../../../verification/web/README.md#fe-0005)

## FE-0006

**Testing · 多精度树木与地图共用在线配色**　[M002 第四轮](../../milestones/M002-dapp-resources.md#第四轮跨视图素材) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第四轮)。 [待验收](../../../verification/web/README.md#fe-0006)

## FE-0007

**Testing · 跨视图品种切换与采集命中**　[M002 第五轮](../../milestones/M002-dapp-resources.md#第五轮树木造型与品种) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第五轮)。 [待验收](../../../verification/web/README.md#fe-0007)

## FE-0008

**Testing · 公共资源整组切换与弱网复用**　[M002 第六轮](../../milestones/M002-dapp-resources.md#第六轮更新可靠性) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第六轮) · [前轮联验](../../../verification/integration/README.md#m002-第五轮) · [待验收](../../../verification/web/README.md#fe-0008)

## FE-0009

**Testing · 公开环境快照与五视图切换**　[M002 第七轮](../../milestones/M002-dapp-resources.md#第七轮树木季节与积雪) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第七轮) · [待验收](../../../verification/web/README.md#fe-0009)

## FE-0010

**Testing · 五视图地表与矿石组合切换**　[M002 第八轮](../../milestones/M002-dapp-resources.md#第八轮地表与矿石) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第八轮) · [待验收](../../../verification/web/README.md#fe-0010)

## FE-0011

**Testing · 山体加载与坡面环境切换**　[M002 第九轮](../../milestones/M002-dapp-resources.md#第九轮山体与坡面积雪) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第九轮) · [待验收](../../../verification/web/README.md#fe-0011)

## FE-0012

**Testing · 水面加载与冰雪快照**　[M002 第十轮](../../milestones/M002-dapp-resources.md#第十轮水域与冰雪覆盖) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第十轮) · [待验收](../../../verification/web/README.md#fe-0012)

## FE-0013

**Testing · 离线样稿与多视图负载复测**　[M002 收尾](../../milestones/M002-dapp-resources.md#第十一至十二轮收尾) · [实现方案](../../../development/assets/resource-lifecycle.md#m002-第十一至十二轮) · [待验收](../../../verification/web/README.md#fe-0013)

## FE-0014

**Testing · 独立构建与地图钱包回归**　[M003 本地方案](../../../development/devops/README.md#ops-0006)

[本地验证](../../../verification/web/README.md#fe-0014) · 本地验证已完成，后续公开交接见下。

2026-12-22 · [web 8db8f1e](https://github.com/BuildAIWorld/web/commit/8db8f1e) 已公开，[CI](https://github.com/BuildAIWorld/web/actions/runs/50839865399) 通过。[交接复验](../../../verification/integration/README.md#m003-公开交接复验) · 待验收。

## FE-0015

**Testing · Pages 地图预览**　[验收记录](../../../verification/web/README.md#fe-0015)　[方案](../../../development/web/README.md#fe-0015-公开地图预览)。

## FE-0017

**Testing · 游戏首页、手机指南针与星空入场**　[本地验证，待验收](../../../verification/web/README.md#fe-0017)　[球面焦点、时钟与入口](../../../development/web/README.md#fe-0017-游戏首页)。沿用 AST-0015 公开素材。

## FE-0018

**Testing · Web 共享控件**　[组件与页面接入](../../../development/web/README.md#fe-0018) · [本地验证，待验收](../../../verification/web/README.md#fe-0018)。

## FE-0019

**Testing · 公共组件与钱包**　[三阶段方案](../../../development/web/README.md#fe-0019) · [本地通过，待验收](../../../verification/web/README.md#fe-0019)。真机列入后续回归。

钱包弹窗 Reopened 后完成定位与退出修正。[复测通过，待验收](../../../verification/web/README.md#钱包弹窗复测) · [原验证](../../../verification/web/README.md#fe-0019)。

[大陆浮动控件与关闭键](../../../notes/web-ui.md#大陆浮动控件与关闭键)与网络弹窗关闭白条已修正，[复测通过，待验收](../../../verification/web/README.md#大陆浮动控件复测)。

2026-12-23 · Reopened，按[深海柔光与网络钱包组合](../../../notes/web-ui.md#深海柔光与网络钱包组合)修订，创建角色按钮悬停时的低对比度已修复。[本地复测通过，待验收](../../../verification/web/README.md#深海柔光复测)。

2026-12-23 · Reopened，按[大陆离线状态](../../../notes/web-ui.md#大陆离线状态)更新未加载地图时的提示。[本地复测通过，待验收](../../../verification/web/README.md#大陆离线复测)。

2026-12-23 · Reopened，按[统一加载与地块访问](../../../notes/web-ui.md#统一加载与地块访问)更新刷新、地块卡和返回操作。[本地复测通过，待验收](../../../verification/web/README.md#统一加载与地块访问复测)。

2026-12-23 · Reopened，按[地块视角工具精简](../../../notes/web-ui.md#地块视角工具精简)移除方向键并上移相机工具。[本地复测通过，待验收](../../../verification/web/README.md#地块视角工具精简复测)。

2026-12-23 · Reopened，[萤光凝聚与文字选取](../../../notes/web-ui.md#萤光凝聚与文字选取)已接入，[本地复测通过，待验收](../../../verification/web/README.md#萤光凝聚与文字选取复测)。

## FE-0020

Done · 本地 DEV · [M005](../../milestones/M005-exploration-and-purchase.md) · 探索阶段、地图与购买回执 · [方案](../../../development/blockchain/M005.md) · [五轮验证](../../../verification/blockchain/M005.md)
