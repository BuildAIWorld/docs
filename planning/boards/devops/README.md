# 工程运维看板

## OPS-0023

2027-01-02 · [ABI 45 和 Vara 11.0.0 三端联验](../../../verification/integration/sdk.md#bc-0640)通过，待验收。

2027-01-02 · [地表 8 分发与联合验证](../../../verification/integration/sdk.md#地表-8-联合版本)通过，待验收。

**Testing** · [单 DEV 联合版本](../../../development/devops/README.md#ops-0023) · [验证](../../../verification/devops/builds.md#ops-0023)。待联合体验验收。

## OPS-0022

**Testing** · 单节点与游戏治理联合启用，见 [BC-0614](../../../development/blockchain/deployments.md#bc-0614) 和[联合验证](../../../verification/integration/sdk.md#单钱包联合启用)。

[全部看板](../../README.md) · [待办池](backlog.md) · [迭代](iterations/README.md) · [技术说明](../../../development/devops/README.md) · [验证](../../../verification/devops/README.md)

已有启动编排、目录职责检查与 CI 配置。文档与链仓分别维护本仓检查。

跨仓联合检查由本看板跟踪。

## OPS-0020

2027-01-02 · [Game Core 0.10.0 分发与复验](../../../verification/devops/builds.md#ops-0020)通过。

2027-01-02 · [Assets 1.3.1 发布、官网和四端本机回归](../../../verification/devops/builds.md#ops-0020)通过。

2027-01-01 · [素材 1.3.0 正式发布与四端本机回归](../../../verification/devops/builds.md#ops-0020)通过，未推送应用或部署。

2026-12-27 · [素材 1.1.1 发布与应用复验](../../../verification/devops/builds.md#ops-0020)通过。

2026-12-27 · [素材 1.1.0 发布复验](../../../verification/devops/builds.md#ops-0020)通过。

**Testing · 四包自动发布和回读均通过** · [四包 GitHub 自动发布](../../../development/devops/README.md#ops-0020) · [验收证据和未测路径](../../../verification/devops/builds.md#ops-0020)。

## OPS-0018

2026-12-27 · Testing · 主仓预览改用 SDK 预检结果。[本地复验](../../../verification/devops/builds.md#ops-0018)通过，待用户验收。未推送。

**Testing · 素材 SDK 已切换 npm 并回归**　[方案](../../../development/devops/README.md#ops-0018) · [验证，待验收](../../../verification/devops/builds.md#ops-0018)

## OPS-0017

**Testing · 共享 SDK 编排**　依赖 [BC-0611](../blockchain/README.md#bc-0611) 发布复验。[实施范围](../../../development/devops/README.md#共享-sdk-编排) · [联合验收](../../../verification/integration/sdk.md#共享-sdk-分阶段验收)。

## OPS-0001

**Done · 首批独立仓**　[联合方案](../../../development/devops/workspace.md#两仓独立检出) · [迁移验证](../../../verification/integration/repositories.md#首批独立仓)。文档和区块链先行，其他模块保持原布局。

## OPS-0002

**Done · 非 DApp 拆仓**　[验收](../../../verification/devops/builds.md#ops-0002)。　[实验与编排交接](../../../development/devops/workspace.md#ops-0002-独立编排与实验)。保持 M002 的三个模块与本地联调入口。

## OPS-0003

**Testing · 官网独立初始化**　[范围](../../../development/devops/website.md#ops-0003-官网独立初始化) · [验证](../../../verification/devops/website.md#ops-0003)。建仓、首屏与首版推送完成，待验收。已撤下首次分支自动部署，后续正式发布见 [OPS-0004](#ops-0004)。

## OPS-0004

**Testing · 官网发布与玩法黑板**　[设计与复测](../../../development/devops/website.md#ops-0004-官网公开发布与玩法黑板) · [证据](../../../verification/devops/website.md#ops-0004)。

## OPS-0005

**Testing · My AI World 主仓更名**　[范围](../../../development/devops/workspace.md#ops-0005-组织主仓更名) · [本地与远端验证](../../../verification/devops/builds.md#ops-0005)。原仓继续联调，三仓拆分另开会话，旧首页公告待单独确认。

## OPS-0006

**Testing · 父仓恢复和联合编排**　[M003 本地方案](../../../development/devops/workspace.md#ops-0006)

[本地验证](../../../verification/devops/builds.md#ops-0006) · 本地验证已完成，后续公开交接见下。

**Testing · 公开交接**　[三仓公开与主仓组合](../../../development/devops/workspace.md#m003-公开交接)，原仓保留。

2026-12-22 · [my-ai-world c37b3df](https://github.com/BuildAIWorld/my-ai-world/commit/c37b3df) 已公开，[CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/50840328542) 通过。[交接复验](../../../verification/integration/repositories.md#m003-公开交接复验) · 待验收。

**Testing · 个人仓已归档，本地切换待验收**　[发布和本地切换](../../../development/devops/workspace.md#m003-个人仓退役) · [复验及恢复点](../../../verification/devops/builds.md#m003-个人仓归档与本地切换)。

## OPS-0007

**Testing · Pages 临时入口与域名迁移**　[公网复测](../../../verification/integration/repositories.md#ops-0007)已通过，购域名后另行迁移。　[方案](../../../development/devops/website.md#ops-0007-pages-临时入口与域名迁移) · [地图](../web/README.md#fe-0015) · [议事厅](../council/README.md#co-0006)

## OPS-0008

**Testing · 官网河谷待验收**　[本地验证](../../../verification/devops/website.md#ops-0008) ·　[实现方案](../../../development/devops/website.md#ops-0008-官网河谷)

## OPS-0009

**Testing · 本地游戏联调构建**　[方案](../../../development/devops/workspace.md#ops-0009-本地游戏联调构建) · [FE-0001](../web/README.md#fe-0001) · [本地验证，待验收](../../../verification/devops/builds.md#ops-0009)

## OPS-0010

**Testing · 官网星球开场空帧修复已发布，待验收**　[本轮回归](../../../verification/devops/website.md#星球展平后的空帧) · [此前手机镜头回归](../../../verification/devops/website.md#ops-0012) · [原验证](../../../verification/devops/website.md#ops-0010) · [方案](../../../development/devops/website.md#ops-0010-官网星球开场)

## OPS-0011

**Testing · 河谷的一天已发布，待验收**　[本地验证](../../../verification/devops/website.md#ops-0011) ·　[方案](../../../development/devops/website.md#ops-0011-河谷的一天)

## OPS-0012

**Testing · 官网加载与缩放已发布，待验收**　[发布验证](../../../verification/devops/website.md#ops-0012) ·　[方案](../../../development/devops/website.md#ops-0012-官网加载与缩放) · [同步回归](#ops-0010)

## OPS-0013

[M005 联验](../../../verification/blockchain/M005.md) · 4177 复用 9944 的新世界与本地链包，退出保留节点。

**In Progress · 独立静态游戏及联调**　[实施与验收](../../../development/devops/workspace.md#ops-0013) · [独立 Message 已在 DEV 通过，待验收](../../../verification/devops/builds.md#ops-0013)。[本地入口联验](../../../verification/integration/world.md#m004-本地入口统一)通过。测试网联验受外部节点和部署限制。

## OPS-0014

**待验收 · 官网页头图标**　[方案](../../../development/devops/website.md#ops-0014) · [验证](../../../verification/devops/website.md#ops-0014)

## OPS-0015

**Testing · 紧凑黑板与手机双入口已发布，待验收**　[发布验证](../../../verification/devops/website.md#ops-0015) ·　[方案](../../../development/devops/website.md#ops-0015) · [原版黑板](#ops-0004)

## OPS-0016

**Testing · 官网分享与五语搜索**　[方案](../../../development/devops/website.md#ops-0016) · 已发布，[公网验证](../../../verification/devops/website.md#ops-0016)通过，待验收。

## OPS-0019

**Testing · 官网河谷与星球**　[方案](../../../development/devops/README.md#ops-0019) · [本地验证](../../../verification/devops/README.md#ops-0019)通过，待用户验收，未发布。

## OPS-0021

Done · 核验多仓制品、单节点预览和应用交付。[六阶段方案](../../../development/blockchain/capacity.md) · [验证](../../../verification/integration/capacity.md)。
