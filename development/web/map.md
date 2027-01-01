# 探索、购地与交易反馈

## FE-0055

[三维预览](../../requirements/technical/web.md#fe-0055)在 Wilderness 传入当前会话。AtlasPreview 按采样窗口读取 naturalSurface，使用区块读取的取消与重试机制，库存和权属仍取当前快照。沿用 Web 已有 Babylon.js 正交相机和 WebGL 兼容路径。引擎以 Assets 1.3.1 的地面、水面和资源为输入，转换到以选中格为原点的局部坐标，按范围适配取景。缓存隔离地表、资源与样式，样式替换支持回滚。指针捕获只跟踪一次主指针拖动，反向调整相机角度，限制影响到预览画布。测试同边高程、负坐标、水岸、图层位置、读失败、切换选区和鼠标触摸方向。

已接入 Web。reliefSurface 每组最多读取四格。可见行后附水域周围已知邻格，仅用于核对入水口与岸线。atlasDistrict 将两组数据分别传给 surveyedSurface，地块数只计可见行。缺少上游水位或相邻地表不一致时显示平面示意，待已知邻域变化后重建。读取失败在下一最终块重试。atlasRelief 统一缩放地面、资源与动态水面，保留最近六组网格。见[本机回归](../../verification/web/README.md#fe-0055)。

## FE-0052

[探索报价恢复](../../requirements/technical/web.md#fe-0052)由 useGenesis 协调最终块与手动刷新，atlasData 合并并发、等待当前窗口完成并处理取消。Wilderness 将签名前的探索报价失败与交易状态分开，依据最新可报数、目标和位置显示五语反馈，用户主动重试。沿用已有断线和回执流程。web/test 注入延迟、失败及额度变化，复测并发、切换、选区、重试与签名边界。

## FE-0051

按[技术边界](../../requirements/technical/web.md#fe-0051)，src/features/genesis 将选择器与偏好、地表请求、投影、绘制适配分开。Wilderness 仅转交模式，atlasMap 保留相机和操作生命周期。近景按视口用 naturalSurface 读四角与水口，切换外观复用数据。沙盘使用有界高度位移与固定斜投影，以共边反求落点。远景保留分片缓存，按模式失效。旧素材缺少入口时保留原图。web/test 验证地表调度、投影往返、各样式切换及原有交互。正式回读后精确锁定 Assets 1.3.0，src/engine/survey 对已支持新版素材的坡面恢复近远景细节，复测通行、资源与三维返回。

[返回 Web 前端开发指南](README.md) · 从行程、逐格成交到回执复查。

## FE-0049

[暮蓝云海](../../requirements/functional/web.md#fe-0049) · [约束](../../requirements/technical/web.md#fe-0049) · [看板](../../planning/boards/web/README.md#fe-0049)。web/src/features/genesis 复用 atlasFog 云图，atlasData 在快照范围内判断共边，atlasMap 按已有 64 格块缓存边缘。先画雾和柔光，再画地形与原有操作层。远景按真实地貌和产权着色，创世环避开九格，近景复用素材包图符与已核验水口。无额外请求，不涉及三维漫游。web/test 检查负坐标跨片、走廊、局部窗口及标记布局，4177 复核桌面、窄屏、缩放回弹、点击和底栏。

概览缩绘同一素材包的地块底色，地表更新时同步失效，避免远近景山地色调跳变。延续 [FE-0047 的窄屏避让](../../verification/web/README.md#fe-0047)，atlas.css 在竖屏预览旁收窄工具栏，复核 05 上排地块可见及可点。

用 web/test/ui.browser.tsx 的 atlas 夹具补齐模拟读取窗口、累计揭晓数与四亿配额，核对产权、共边入口与局部揭晓后的轮廓变化，无需签名。

## FE-0047

2026-12-31 · [居民首屏回归](../../verification/web/README.md#居民首屏快速缩小)。按[原定回弹](../../notes/web-ui.md#建议交互与实施边界)，缩小下限始终取当前已知探索范围的 atlasFit，包含所有创世九格和本会话已核验地块。不得用整个坐标域替代。局部快照下拉到极限后恢复概览位置及比例，近景仍可跨出当前范围平移和定位。概览补读以已知范围中心为准，保留单窗限制。用 web/test/atlasData.test.ts 与 ui.browser.tsx 的居民局部快照覆盖先定位再急缩、偏心输入、未收齐、扩大边界和窄屏，4177 只读复测。

[功能](../../requirements/functional/web.md#fe-0047) · [技术](../../requirements/technical/web.md#fe-0047) · [原稿](../../notes/web-ui.md#开放世界地图取景与渐进加载)。web/src/features/genesis 的 atlasFog、atlasMap 只画云雾和真实地貌，删除 chart 与视口遮罩。atlasData 根据中心九宫格、当前地块和已核验边界计算取景，完整时保持外框，局部缺失时不硬锁。atlasMap 处理手势锚点、约一成弹性余量和约 250 毫秒回弹。Wilderness 管理返回取景，useGenesis 复用快照请求，先近后远，静止才刷新视口。保留地址和交易路径。web/test 覆盖负坐标、单点和多点、局部未知、拓展、回弹及旧响应。核对 4177 桌面、窄屏及双指，复测既有交易边界。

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
