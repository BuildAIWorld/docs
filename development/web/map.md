# 探索、购地与交易反馈

[返回 Web 前端开发指南](README.md) · 从行程、逐格成交到回执复查。

## FE-0037

[地图选格上限](../../requirements/functional/web.md#fe-0037) · Wilderness 在添加未知格或可购格之前拦截超额点击，保留选择、预览与交易状态。Capacity 用 surveyAllowance 或 batch 对比选择数，在底部卡片显示选满、换格、超额差值或零额度。统计面板不显示选格反馈。沿用[实时约束](../../requirements/technical/web.md#fe-0037)，在 web/test 复测两类上限、操作入口、动态调低、五语和窄屏。

## FE-0036

[漫游购地卡](../../requirements/functional/web.md#fe-0036) · LandVisit 在原 MapTray 内用地图卡片包裹 PurchaseQuote，传入原行程、语言和规则。复用 CloseButton，签名沿用 PendingAction、原附款和提交回调。没有行程的报价仍走 visit-offer。useOrderNotice 返回结构化购地结果时为 PurchaseReceipt 加独立可关闭底板，普通反馈保持原样。短屏限制内容高度，避免长路线遮住操作。按[技术约束](../../requirements/technical/web.md#fe-0036)在 web/test 的模拟页面检查原地和移步、费用说明、禁签、等待、成交与未成交，回归地图卡片。

## M005

地图和 3D 到场购买、逐格回执、前缀重连与余额。[v28 实现与调用](../blockchain/M005.md) · [联合验证](../../verification/blockchain/M005.md)

### FE-0020 回执复核

按[收款与历史](baseline.md#探索轮次与新地形接入)及[原订单恢复](../blockchain/M005.md#恢复连接与订单)核对 v28。地图和 3D 的购地结果共用终点、各目标状态、路费及应退金额，不用未发现或已发起退款推断到账。只在 SDK 的支付凭据为 credited 时标记已入账。最近探索和购地各保留一个按世界、原付款人区分的订单号，供交易详情在另一类操作之后重查。只认 SDK 在同一最终块读出的结果，存储不可用时保留当前会话的查询能力。签名恢复必须由玩家主动触发。

读取初储待交付时保留上一份完整地图，暂停依赖新快照的操作。区分断网、交付等待、轮次封单、等待结算与可清退，均以最终块核对。购地报价在控制版本或出发位置变化后失效。核对五语、原地与多格购地、部分成交、过期、换账户、刷新和后续订单。独立 DEV 的签名测试和持久世界的只读检查分别记录。

### 漫游面板与色系

[交互](../../requirements/functional/web.md#漫游面板与色系)。ui/controls 通过 tone 和 CSS 变量分配层级，Button 保持 variant，LandVisit 以 titleState 匹配 mine，复用原通勤回调，ResidentPanel 读取同一快照。parcelScene 按视角切换[地界绘制](../assets/README.md#地块地界)，用 #walk、#arrival 和手机模拟检查。

## FE-0021

Wilderness 维护有序途经点，按序号移除，坐标定位不重置计划。将起点、途经点和已报价路径分别传入 atlasMap。细节级别（每格至少 17 CSS 像素）先画天气与暗角再画已知地块。独立透明图层绘制动态路线和焦点。Wilderness 在预览下方独立排布[原稿图例](../../requirements/functional/web.md#fe-0021)，复用角标图稿与覆盖色。图例只读，随语言切换，窄屏换行避让地图控件。核对预览开关、色样与地块一致、价签不改变首售格。AtlasPreview 传入各格归属，atlasRelief 缓存键包含归属，定位网格独立变换。核对五语、缩放、转动、清空和失败保留。[素材](../assets/README.md#ast-0016)

## FE-0022

Wilderness 按当前快照过滤等待格，用 surveyPhase 及网络状态驱动底栏。atlasMap 在既有透明图层投影等待格，命中只查看。按格中心包围盒和视口余量取景。仅同一居民从等待变为已公开时播放短暂绽放，不依赖获胜归属。刷新、切换与断线均按快照复核，测试加入离线模拟数据。[系统图形](../assets/README.md#ast-0017)

## FE-0023

atlasMap 复用 neighbors 的已确认路径，按段插值和步幅计算朝向，短程自然收步，长程压缩回放。sceneTerrain 按需加载 Babylon 正交透明小画布，复用 explorer，模型随投影定位并避让焦点与角标。同格标一次总数。每格 44 CSS 像素起显示模型，定位本人时目标格宽至少 48 像素。移出视口暂停，切换角色和退出时释放。核对近远切换、缺失模型、多人和减少动态。[素材](../assets/README.md#ast-0018)

## FE-0024

[地图购地报价卡](../../requirements/functional/web.md#fe-0024)由 Wilderness 在购地行程报价时挂载 PurchaseQuote。沿用 origin、path、fare、deposit、reserve、maximum、validBefore 和 canPay，签名仍由原按钮读取 value 并提交。复用 Disclosure 和 Dialog，将费用说明作为问号旁的独立小浮层，避免下层误触。保留原有非购地报价。用 web/test 的模拟行程覆盖原地、通勤、多格、余额、精度、展开和关闭。

## FE-0025

Wilderness 记录当前动作及报价、钱包签名、发送后确认阶段，TravelLog 复用恢复进度。PurchaseQuote 按动作复用路线及费用布局。useOrderNotice 同步即时与延迟回执，用 purchaseOf 展示原始逐格结果。测试模拟通勤报价、购地回执与按钮阶段，核对窄屏布局和错误恢复。[需求](../../requirements/functional/web.md#fe-0025)

FE-0025 同步覆盖 LandVisit 已有购地、采集及开荒的报价和签名按钮，复用地图进度文案与购地回执。

FE-0025 在 SDK finalized 后单列回执核对。短屏地图卡进入等待时把进度按钮滚入可视区，保留原有面板滚动和减少动画设置。

FE-0025 通勤结果沿用 PurchaseReceipt。Wilderness 将本次提交的终点传给 useOrderNotice，配对即时或延迟的独立通勤成功回执。验证拒绝、组合登记和缺少终点时不会显示到场，单格路费和坐标不受新选区影响。
