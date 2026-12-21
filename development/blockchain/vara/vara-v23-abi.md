# Vara DEV v23 · 居民位置、通勤和边界登记

[创世准入、回放和产出接口增量](vara-v24-abi.md)包含当前注册中心构造、分区查询和普通版独立业务接入条件。

## Genesis · 构造

开发期重开世界，构造只接受新创世参数。原始状态由程序生成，已移除外部快照字段。其余 Wilderness 方法的签名继续从 [Wilderness 表](vara-v13-abi.md)核对。

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `New` · 构造 | `developer: ActorId, birth: ActorId, network: [u8; 32], codes: [[u8; 32]; 2], authorities: (ActorId, ActorId), root: ActorId, attest: [u8; 16]` | `Self` | `0x474d0110000000000000000000000000` |

## WorldMobility · Genesis

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `Journey` · 查询 | `token:u64,seq:u64` | `Option<((ActorId,u128),MessageId,u32,(u64,u64),u64,(u16,Vec<u8>),(u64,u32,u16,u8,u32),u128,u32)>` | `0x474d01107e8fdf2d5d2ce0a700000000` |
| `Move` · 写入 | `nonce:u128,token:u64,origin:(u64,u64),route:(u16,Vec<u8>),quote:(u64,u32,u16,u8,u32),scope:(u32,u32)` | `CommandReply<u8>` | `0x474d01107e8fdf2d5d2ce0a701000000` |
| `Position` · 查询 | `token:u64` | `Option<(u64,u64,u32,Option<(ActorId,u128)>)>` | `0x474d01107e8fdf2d5d2ce0a702000000` |
| `QuoteRoute` · 查询 | `start:u64,route:(u16,Vec<u8>)` | `Option<(u64,u128)>` | `0x474d01107e8fdf2d5d2ce0a703000000` |
| `TravelManifest` · 查询 | `()` | `(u16,u16,u8,u16,u128,[u8;9])` | `0x474d01107e8fdf2d5d2ce0a704000000` |
| `TravelTotals` · 查询 | `()` | `(u128,u128)` | `0x474d01107e8fdf2d5d2ce0a705000000` |

## WorldExploration · Genesis

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `Exploration` · 查询 | `who:ActorId,nonce:u128` | `Option<(u64,u64,u64,u64,Option<u64>,u32,u8,u128,u128,Vec<(u64,u8,u128)>)>` | `0x474d011046936de14a7844fe00000000` |
| `MoveAndRegister` · 写入 | `nonce:u128,token:u64,origin:(u64,u64),route:(u16,Vec<u8>),request:(u32,Vec<u64>),quote:(u64,u32,u16,u8,u32),scope:(u32,u32)` | `CommandReply<u8>` | `0x474d011046936de14a7844fe01000000` |
| `Register` · 写入 | `nonce:u128,token:u64,origin:(u64,u64),request:(u32,Vec<u64>),quote:(u64,u32,u16,u8,u32),scope:(u32,u32)` | `CommandReply<u8>` | `0x474d011046936de14a7844fe02000000` |
| `SurveyLimits` · 查询 | `()` | `(u16,u8,u8,u8)` | `0x474d011046936de14a7844fe03000000` |

## 状态归属和程序边界

[收尾顺序](vara-contracts.md#基础协议收尾顺序) · [设计与用例](../frontier.md) · [验收](../../../verification/blockchain/frontier.md)

普通新世界用部署版 23、账本 schema 17、出生 schema 4、坐标 v1、原貌 v3、人物目录 v2。注册中心钉住世界、账本、分区及执行代次。居民编号只在该世界内唯一。开发期已移除旧快照导入。普通版允许启用创世预留工坊。动态准入和撤销仍使用隔离的 v20 演练构建。

| 服务或模块 | 唯一职责 | 明确边界 |
| --- | --- | --- |
| 出生和控制权 | 成功登记时按居民编号初始化一次位置，维护签名钱包及控制版本 | 出生格永久保留。换钱包不删除位置或行程，不重算出生地 |
| [WorldMobility](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/mobility.rs) | 核验路径、计价、写位置与按版本索引的行程 | 不寻路，不揭晓未知格，不变更地权。步行模式 1 允许通过已知水域、山地和私人地 |
| [WorldExploration](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/frontier.rs) | 校验落脚格与目标集的四邻连通性，冻结登记原文和抵达版本 | 仅使用实际位置或同消息的合法终点。复用[竞探](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/exploration.rs)的开放范围、容量、随机源和结算 |
| [资金账本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/funds.rs) | 同一付款键下分别入账路费和探索预付，核对待付、锁定与退回 | 结算和超时均无权回滚位置。到账以原生付款证据为准 |
| [WorldClimate](vara-v22-abi.md) | 按世界种子、时钟、高度、坐标和已公开地表重算环境 | 沿用 v22 只读接口。天气、积雪、采伐和地权不改变 v1 路费、出生资格或通行 |

位置与登记共用一个 Genesis 程序和一份账本，先验签名语义，再一次写入，不在中间发跨程序消息。地图游览、路径搜索、人物插值、光照、雨雪和 3D 组件留给客户端。将来拆出环境查询时固定世界、模型版本、取样块及原貌证明，旧调用保留原模型。在经济结算中引用天气须在受理时约定取样高度和可验证输入，禁止采信客户端天气或用事后查询替换结果。

规则分级沿用[合约总览](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/README.md)。L0 固定坐标、时钟、原貌、位置连续性和授权边界。L1 只追加出生事实和行程。L2 探索费及窗口按受理版本结算。v1 路费和步态没有调价或切换入口。新交通方式、工程通道或长途远征需另发版本并保留旧算法，替换权威模块走 L3 单向交接。L4 扩展业务可读位置、订单和逐格结果，不能自行写入。普通构建不配置治理方，不开放管理员移动、改价、封存或改天气。

## 消息、报价与回放

- 追加服务 7、8。三个写入口共用付款键 (消息来源, 非零 nonce)、居民编号、origin (起点格号, 当前位置版本)、quote (控制版本, 规则版本, 路费版本, 模式, 排他截止高度)、scope (分区, 执行代次)。创世作用域为 (0,1)。签名交易绑定网络、程序、方法和附款。已建单的付款键不能重用。未建单的失败不占用 nonce。
- Position 返回 (当前格号, 版本, 最近写入高度, 最近行程付款键)。刚出生为版本 0、引用空。每次成功行程即刻加一，即使返回原格。Journey 从 1 起按序读取 (付款键, 原消息号, 受理高度, origin, 终点, route, quote, 路费, 请求轮次)。单独通勤的轮次为 0。无居民或序号无效返回空。
- route 为 1 至 256 步及恰好向上取整的方向字节，每字节从低位起四步，西、东、负 Z、正 Z 依次为 0、1、2、3。尾部未用位必须清零。按坐标逐步求邻居，禁止用格号直接加减跨行。Vec 编码时传原始数值数组，避免把方向数组误读为带长度前缀的 SCALE。QuoteRoute 仅校验路径并返回终点和路费，不能代替实际受理时的授权、版本和余额检查。
- TravelManifest 返回 (原貌版本, 路费版本, 模式, 最大步数, 基价, 九项权重)。基价 100000000 最小单位，即 0.0001 TVARA。起点免费，每次进入格收基价 × 权重 ÷ 10。水域优先，河湖 30，海面下超过 100 分米为深海 80，其余海域 50。陆地高差超过 80、40、12 分米分别为 50、30、15，其余高度达到 1000 分米取 15，其他取 10。岸带加 15，非岸带且天然森林值至少 250 加 5。无重复加成。
- request 为 (指定轮次, 目标格号列表)。SurveyLimits 返回探索规则版本 2、单人 10 格、整轮 32 个申请格次、每轮 8 人。Config 与 Rules 的原批量字段保留给购地（4 格）。同轮不同居民竞争同一格各占一次申请。每名居民每轮一次，1 至 10 个互异且已开放的未知格与签名落脚格组成四邻连通图，无需按点击顺序排列。不允许借用他人待揭晓格。旧 Wilderness.Register 在 v23 拒绝并退附款。

## 受理与结算

| 写入返回 | 处理结果 | 附款，不含网络费 |
| --- | --- | --- |
| 0 | 授权、版本、路径、作用域、精确金额或批量长度无效，未建单 | 消息原路退附款。重复键不会覆盖已有订单 |
| 0 | 单独登记通过前置校验，但目标、轮次或名额不符 | 建拒绝订单，全退探索预付 |
| 1 | 成功登记 | 若有通勤先锁路费，探索预付待结算 |
| 2 | 单独通勤成功 | 锁定路费 |
| 3 | 合并交易已抵达，登记被拒 | 锁定路费，全退探索预付 |

- 只在通勤受理时改变位置。暂停移动拒绝整笔带路径请求，暂停探索可保留已完成的通勤。有效期按受理高度严格小于截止高度，回归用 120 块（约 6 分钟）。DEV 初始探索价每格 0.01 TVARA，登记窗口 8 块（约 24 秒），延迟结算至多再用 8 块，合计 16 块（约 48 秒）后可清退。可售格优先期 200 块（约 10 分钟）。现实用时均按每块约 3 秒估算。
- Exploration 返回 (居民, 控制版本, 出发格, 抵达版本, 可选行程序号, 指定轮次, 登记状态, 实收路费, 退款金额, 原顺序逐格结果)。每项为 (目标, 状态, 探索实收)。状态 0 拒绝、1 等待、2 成交、3 超时，逐格另有 4 落选。单独登记不新增行程。等待时可继续通勤，但交接居民须先结清。
- Receipt 动作 1、23、24 对应单独登记、通勤、组合。组合登记被拒时 Receipt 状态 0 仍可能有非零实收。待结算时实收已经包含路费，结束后实收等于路费加胜出格费用。退款是否到账另查付款腿与最终块事件。TravelTotals 是资金总账锁定额中属于路费的子项，返回 (待销毁, 已有销毁凭证)，后者当前为 0。禁止重复相加或将锁定当作链级销毁。
- 行程索引按居民分页，正文只存在原订单。归档核对版本连续性、路径复算、落点、受理高度和路费合计。普通世界无法进入治理停写阶段，检查点仅做离线回归。大规模增量核对和跨代迁移归第三轮。

## 构建及复核

在独立 Vara DEV 节点及其项目收款配置就绪后，从 blockchain/vara 依次运行下列命令。使用公开测试账户。隔离回归会将余额不足的 Bob、Charlie 和 Dave 补到 100 TVARA，并给临时参与者分发测试币。请与同一项目的其他收支串行执行。验收脚本不替换默认网页清单。

```sh
node scripts/contract.mjs --genesis --lifecycle
npm run build
node scripts/genesis.mjs --smoke --registry
node scripts/genesis.mjs --smoke
```

普通、治理、工坊三个构建分别过节点上传预检。以节点插桩后的可接受性为硬条件，普通优化文件接近 300000 字节即重新评估拆分。优先移出无状态查询和新业务，禁止为节省体积省略授权或付款检查。链上验收脚本见 [travel-check.mjs](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/travel-check.mjs)。
