# 世界议事厅开发方案

## CO-0038

[BC-0640](../blockchain/contract-domains.md#bc-0640) 经 npm 回读后锁定 Vara 11.0.0。移除平地出生统计，核对版号、地理查询输出和多语标签。

## CO-0037

按 [BC-0639](../blockchain/deployments.md#bc-0639) 在 npm 正式回读后精确锁定 @myaiworld/vara 10.0.0。用 /council 对齐累计生成、库存与供应查询，核对多语言、同一最终块、规则窗口与分区。运行普通构建、只读检查和 4178 直连浏览器验证。

## CO-0036

按[本轮正式分发](../devops/README.md#ops-0020)在公开回读通过后精确锁定 Assets 1.3.1，核对清装文件与正式包，移除素材带入的旧游戏库。保留 Vara 9.0.0 和其 Protocol 依赖。复验普通与治理构建、浏览器入口、查询及权限隔离。

## CO-0035

按 [BC-0638](../blockchain/deployments.md#bc-0638) 与[发布范围](../../notes/deployment.md#abi-43-sdk-发布与三端接入)，正式回读通过后精确锁定 Vara 9.0.0。使用 /council 提供的七项窗口，按原序追加观察和宽限，展示、编辑、差异、校验和五语文案一致。消息窗口仍只用第 4 和第 5 项。核对轮次查询、历史版本、权限、公开构建隔离及 4178 预览。

## CO-0034

按[素材分发](../../requirements/technical/resource-packs.md#业务-sdk-分发)精确锁定[已回读的 Assets 1.3.0](../../verification/integration/sdk.md#ast-0026)。沿用 /council 和品牌入口。检查公共与治理构建、只读查询和权限隔离。

## CO-0033

[ABI 42 接入](../blockchain/deployments.md#sdk-正式发布与消费) · 正式回读后精确锁定 Vara 8.0.0。使用 /council 的地块视图、坐标与新只读目录核验同块分区和地权，移除旧 WorldTiles 方法假设。保持查询权限、五语展示和普通站点隔离。重建 4178 项目厅。

## CO-0032

[ABI 38 正式换版](../blockchain/deployments.md#bc-0630) · Council 锁定 Vara 7.0.0，验证七字段地块、地表批读、治理权限与 4178 直连。按[发布顺序](../../requirements/technical/README.md#合约与客户端发布顺序)执行。

## CO-0031

[ABI 38](../blockchain/frontier.md#bc-0629) · 查询继续读取 SDK 目录和同块回包，移除可售位标签。World 提供发现者与优先截止，Land 提供产权。保持只读、坐标定位和原有权限。 [本地验证](../../verification/council/README.md#co-0031)。

## CO-0029

[ABI 37](../blockchain/frontier.md#bc-0626) · 核验地块定位、查询目录、版本识别及权限隔离，去掉旧世界切换。 仅本地隔离测试。

## CO-0028

[BC-0625 本地特许](../blockchain/frontier.md#本地联调边界) · 通过 /council 展示和定位地块地址，保留坐标查询、世界核验与原有治理权限。复验旧锁、非法输入和坐标往返。

## CO-0027

[BC-0621](../blockchain/frontier.md#bc-0621) · 议事厅锁定 Vara 5.0.0，核对新地址簿、十一角色与新增只读查询，保留会话及治理边界。验证类型、测试及构建。

[CO-0026 同一标签页恢复钱包](project-council.md#co-0026)

[CO-0025 世界规则变更与生效进度](project-council.md#co-0025)

[CO-0024 只在提交交易时签名](project-council.md#co-0024)

[CO-0023 世界规则自动准备排程](project-council.md#co-0023)

[CO-0022 项目议事厅居中载入动画](project-council.md#co-0022)

[CO-0021 已部署程序卡片](project-council.md#co-0021)

[CO-0020 Vara 地址展示与职责识别](project-council.md#co-0020)

[CO-0019 钱包弹窗与免签职责](project-council.md#co-0019)

[CO-0018 世界概览与链菜单](project-council.md#co-0018)

[CO-0017 世界规则与项目厅表单](project-council.md#co-0017) · [本机核验](../../verification/council/README.md#co-0017)

## CO-0016

[按业务拆分 React 目录与治理操作](project-council.md#co-0016) · [工作项](../../planning/boards/council/README.md#co-0016) · [本机核验](../../verification/council/README.md#co-0016)。沿用下方 CO-0015 的 SDK 与单节点。

## CO-0015

[BC-0616](../blockchain/capacity.md#bc-0616) · Council 由 /council 同块读回上限、当前、开轮、排程和历史。五语展示购地格数、单次通勤步数和三项探索额度。按快照动态限制输入，五项纳入提案、差异和执行结果。见[验收](../../verification/council/README.md#co-0015)。

[当前版本](#co-0032)沿用 [ABI 31 五项限额](#co-0015)，历史联验见 [Vara SDK 4.1.0 单钱包部署](../../verification/blockchain/releases.md#bc-0617)。以下保留 [ABI 29 治理入口](#治理入口迁移)与[独立验收](../../verification/council/contracts.md#co-0010)。原入口为[ABI 28 合约管理台](project-council.md#合约管理台) · [隔离联验](../../verification/council/contracts.md#合约管理台)。下文 M004 与六轮数据保留为历史范围。

[独立仓](https://github.com/BuildAIWorld/council/blob/main/README.md) · [功能](../../requirements/functional/governance/project-console.md) · [技术边界](../../requirements/technical/project-console.md) · [看板](../../planning/boards/council/README.md) · [验收](../../verification/council/README.md)

普通静态站保留公开预览。本机只使用与 Web 共用的 DEV 9944。现行构建命令见[治理入口迁移](#治理入口迁移)。原方案见 [M004 当前世界](../blockchain/M004.md#web-与-council-当前合约接入)。[六轮 DEV 实施](project-council.md#六轮-dev-实施)曾接入独立回环节点，浏览器覆盖范围见[本机联调](../../verification/council/contracts.md#六轮-dev-联调)。其余流程为设计目标。合约现状、字段和测试值以[基础合约与公开查询对照](../blockchain/contract-domains.md#公开查询与行权对照)为准。

[工程边界](../../architecture/boundaries.md#链实现与文档归属)适用于两个入口。提案和岗位授权即使仅由议事厅使用，合约、原生代理、签名载荷编码、回执解析及其测试也全部由 blockchain 维护。浏览器通过公开 SDK 直连节点，页面只组织展示、确认和调用。

## CO-0011

替代下文旧版人工同步。由 [Assets SDK](../assets/README.md#ast-0019) 的 /council 提供 olympus 和 guardian，/branding 提供两个徽标、字标、两厅插图。Vite 首屏及 React 使用同一品牌资源。三维渲染、交互与后备帧留在 Council。核对原字节、静态和本地构建、无钱包浏览及场景测试。

## 治理入口迁移

**当前本机操作。** [单节点规则](../../requirements/technical/README.md#本地只运行一套-dev)已生效。使用 `npm run build:council`。复用 4178 预览，未启动时用 `npm run preview:council`。另一个终端运行 `npm run test:dev`。与 Web 共用 9944 的 ABI 31 十一程序。按章程、连接状态及岗位核验权限。无需演练开关，不启动其他节点。

按[三端协议](../../requirements/technical/README.md#三端共用链-sdk)和[原分期](../../notes/council-integration.md#分期与交付门槛)第 1–4 期执行。SDK 先提供具名角色、最终块、能力、缺失条件、金额单位、期限、结构化差异及不可编辑的预览引用。SDK 将原始方法映射为业务动作，未知查询可诊断，未知写操作不生成表单。签名及广播前重新核对世界、岗位、任期与账户。

npm 安装复验通过后才接入 `/council` 的实现和类型。先对照只读结果，再替换岗位表单与诊断页，保留旧链接映射，禁止双提交。移除本地类型副本、仅转发类型的空壳模块和 dist 注入。测试与应用直接导入 @myaiworld/vara/council。静态站、回环演练、固定块只读限制不变。[验收](../../verification/integration/sdk.md#共享-sdk-分阶段验收)

### 地址簿迁移（BC-0612）

[Vara 4.1.0](../blockchain/README.md#bc-0617) 经 npm 回读已在本地接入。普通静态站保持关闭直连。本地构建只连接同一 DEV，继续限制回环来源。不得从 URL 或站点存储选择其他部署。

- 移除 `COUNCIL_PROFILE` 对游戏、治理的分流和旧演练默认值。与 Web 一样只选择 `VARA_NETWORK`，SDK 解析同一世界。旧参数不得选择已退役的节点。
- 移除 `deployment.ts` 的文件读取与两份摘要、`game-dev-v29.json` 和 `council-dev-v29.json`。替换 Vite 的 `__councilWorlds`、`__councilRehearsal`、`__councilManagement` 注入。构建模式只限制入口，不决定权限。
- `src/project/session/liveProject.ts`、`src/project/Dashboard.tsx` 与 `test/dev.mjs` 改用 SDK 选择接口与已验证描述，去掉 `open(pin)` 和按演练标志推断 RPC 的逻辑。按[联合验收](../../verification/integration/sdk.md#网络与世界地址簿验收)对照独立部署证据确认实际连接目标。ABI 29 七程序只读。新世界治理能力仍按岗位和账户核验。切换历史块后不得提交。

## 工程划分与导航

沿用一个 council 仓库和一次静态发布。以下是功能分区与建议路由，已实现三个路由及栏目导航，业务数据与操作尚未接入。

| 区域 | 建议链接 | 归属 |
| --- | --- | --- |
| 世界议事厅 | `#/` | 两个并列入口、当前世界与钱包状态。无需先登录或选身份 |
| [公众议事厅](public-forum.md) | `#/forum` | 建议浏览、起草、署名发布、回应与排期追踪 |
| [项目议事厅](project-council.md) | `#/project` | 项目概览、岗位、回应、治理、财务和按岗待办 |
| 共享能力 | 两厅共用 | 世界选择、钱包会话、签名预览、按最终块核验、证据链接与错误反馈 |

采用片段路由作为静态子路径部署的候选方案。详情链接须包含可识别的世界、记录类别与编号。允许直接进入任一厅。项目厅按[顶部导航](project-council.md#顶部导航)回首页换厅，公众厅保留原入口。分享链接不包含会话、私钥、待签调用或任职声明。

## 两厅共享同一条事实链

公开建议 → 项目回应 → 开发工作项 → 验收与发布。涉及链上权限时额外关联正式提案、批准与账本结果。记录各自的来源、版本和标识，分别更新。项目议事厅不复制另一份建议正文。公众议事厅无需访问私有管理数据即可核对决定。

[公众建议与回应](../../requirements/technical/project-console.md#两厅之间的信任边界)的发布通道待定。以下读取与写入说明面向已存在的链上记录。不得将现有开发脚本或注册中心提案接口当作已上线的公众意见服务。

## 直连链的读取顺序

1. 加载公开部署清单，区分本机唯一 DEV、测试网与主网。核对网络和目标代码。未知版本保留可验证信息，关闭不匹配的写入口。不能让链接参数直接指定签名目标。
2. 固定最终块哈希，读取注册、主账本、岗位与代理。每个模块独立显示加载、空数据、未启用或不可用。缓存键至少包含链、世界、程序、版本及块哈希。换链或切换世界时丢弃迟到响应。
3. 先取汇总，再按可见范围加载地图片和历史页。使用 Latest、Current 返回的末序号倒序分页，对已知编号重读实时状态。历史记录缺失时显示覆盖范围，不能将缺页当成无提案。
4. 平台调用浏览器可用的链适配接口。为治理、原生财务和世界查询分别准备适配入口，避免依赖 Node 文件系统、开发密钥和游戏登录 API。需要链端新增能力时由 BC 维护。

## 从临时演练走向日常使用

日常 DEV 复用 9944，测试不得另起节点。个人钱包创世需链模块提供可核对的部署流程、清单和签名调用，不能将脚本中的 Alice 换成浏览器保管的私钥。只读看板在共享部署验证。个人钱包操作在具备授权的世界上单独验收。

静态发布时验证仓库子路径、深链接刷新、HTTPS 页面连接可用 RPC、钱包扩展和历史查询降级。生产站不能依赖本机节点。开发入口与生产环境分别构建。官网只负责介绍及导航。临时公开地址与工作流见 [CO-0006](home.md#co-0006-临时公开预览)。正式独立域名和钱包支持待定。

## M005

v28 清单识别与常规检查，七程序无治理入口。[v28 实现与调用](../blockchain/M005.md) · [联合验证](../../verification/blockchain/M005.md)

## 专题索引

<a name="独立前端初始化"></a><a name="首页动画组件"></a><a name="沉浸式布局"></a><a name="开场与操控"></a><a name="游戏按钮外观"></a><a name="渐进加载与缩放"></a><a name="场景互动"></a><a name="更新与复测"></a><a name="首页合约核对"></a><a name="语言解析"></a><a name="co-0006-临时公开预览"></a>

**[双厅首页与公开预览](home.md)**　静态入口、场景降级、语言选择与部署边界。

## CO-0012

[已确认范围](../../requirements/functional/community-assets.md#系统素材精修) · [约束](../../requirements/technical/resource-packs.md#精修与采样)。使用 npm 正式包的 /council，回归守望者、神殿、暂停与双端布局，保持治理接口不变。

## CO-0013

按[治理边界](../../requirements/technical/project-console.md#世界运行限额)接入[批量限额](../blockchain/capacity.md)。提案与规则页从同一最终块分别呈现硬上限、当前版本、开轮版本、待生效版本、已用量、历史与决策依据。G1 按父版本填写限额和 Gear 生效高度（已发布 ABI 30 为四项，[ABI 31](../blockchain/capacity.md#bc-0616) 为五项），G2/G3 同一表单发起动议，审批沿用 SDK 资格、任期、技术复核和投票流程。过期或版本改变废弃预览。执行记录和 World 匹配的排期、激活分列。无权限、断线、固定块及公开构建不得提交。按[联合验收](../../verification/integration/capacity.md)复测。
