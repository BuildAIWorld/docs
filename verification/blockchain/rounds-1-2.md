# 基础世界第一、二轮逐项复核

[路线图](../../development/blockchain/vara/vara-contracts.md#基础协议收尾顺序) · [需求](../../requirements/technical/protocol-foundations.md) · [合约分级与发布边界](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/README.md) · [各阶段证据](foundations.md)

[完成归档](../README.md) · [第三轮验收](round-3.md) · [当前进度](foundations.md)

**归档时前两轮 DEV 主流程已跑通，未冻结主网协议。** 路线图的轮次与 P1–P11 的专题编号不同。第一轮是 v19 创世空间与原貌，第二轮是 v20 独立工坊和 v21 通用资产演练。v22 环境、v23 位置与通勤是其后补上的物理规则。下表中的“普通版”指本次新建的 v23 DEV 世界，不表示默认网页或主网已启用。演练只证明指定构建中的行为。

所有时长按本机每块约 3 秒折算。游戏裁决读 Gear 高度，原生代理读原生高度，二者不能按同号关联。表中只写高度的地方表示一个事件或坐标，不表示持续时间。

## 收尾后采用的接口与验收口径

[当前接口](../../development/blockchain/vara/vara-v24-abi.md)作为新 DEV 世界的联调入口。普通版部署号 23、账本 schema 17，演练部署号 20、账本 schema 16，出生 schema 4、地表 3、人物目录 2。后文“早期复核”中的旧构建结果只作对照。主网基线仍未建立。

- **起点。** [生成器](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/terrain.rs)加入小湖场，筛选时在实际地表确认每个中心到首期河湖的四邻距离不超过 64 格（1,024 米）。未保证路线免费、沿途已揭晓或水可直接饮用。256 组固定输入共试 2,775 个地表候选，最多 76 次，上限 128 次。正式创世仍需预先承诺筛选输入和失败重试条件。
- **实测。** 优化测试覆盖 33,554,432 格，干燥平地和高原合计 19,568,335 格（约 58.32%），水域中心 10,009,338 格（约 29.83%）。32 个世界共 384 个中心，16、32、64 格内有河湖的分别为 202、359、384 个。最远 49 格（784 米）。[气候测试](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/climate.rs)每组采用独立固定大气样本，按一个游戏年取样（首年 204,536 块，约 7 天 2 小时 27 分钟）。384 处都有降雨、地面积雪，至少一半期次气温在 5 至 25℃。全样本极值 −13.8 至 31.7℃。这是模拟结果，不把天气作为选种门槛。
- **连续探索。** [注册回归](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/travel-check.mjs)完成 256 步往返和无效登记退款，8 人争 4 格后又揭晓 8 和 32 个独立目标，已知数 108 → 112 → 120 → 152。16 个 Chunk 的置位总数与终态一致。三轮都能用封单时的居民、付款钱包和 nonce 找回原订单。最后一轮首单逆序提交 10 格，节点估算 24,589,437,366 gas。跨 Region 同一目标和只剩 1–3 个名额另以[同一账本单测](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/travel_tests.rs)核验总池与退款。
- **独立工坊。** [集成回归](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs)在普通版先出生，再部署创世预留程序，使用同一居民买地、采集 4 木材、预留和消耗 2 木材，第二笔先阻止交接，再取消退款，最后库存 2、托管 0、消耗 2。旧控制人失效，资产沿用居民身份。产出以工坊确认后的 10 块（约 30 秒）为一期，重复领取只生效一次。不要求事先部署全部清单成员。未用本轮接入测试替代治理、撤权和两代升级验收。
- **部署边界。** 本地节点拒绝过大的 Wasm。按轮合并日志，演练构建增加收敛优化。[模拟上传脚本](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/check-world-wasm.mjs)用本地节点的 gear_calculateGasForUpload 复验普通、生命周期演练和工坊演练三份构建，优化后大小依次为 303,308、306,067 和 304,889 字节。普通版代码 ID 为 `0xffe31fd6db02f5c1488c777e77e133cfaab860c0da899ce05b9d6fe2b096d649`。完整注册与工坊回归在统一版本字段前运行，不能将早期实例当作最终版本的正式验收。后续新业务留在独立程序，持续核对节点插桩后的实际限制。

- **最终版实链复验。** 在临时 DEV 链用上面的普通版代码 ID 执行 [`--survey`](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs)，读回账本 17 和地表 3。两位居民在同一格出生，对同样的 10 个连续目标按相反顺序登记，均未移动。揭晓数 108 → 118，无重复归属。合计预付 0.20 TVARA，按回执锁存 0.10 TVARA、退款 0.10 TVARA，待结算款为零。锁存未减少原生发行量。
- **最终版构建与测试。** 普通账本 83 项、P4 模型 11 项、注册中心 9 项、出生 2 项、工坊 2 项通过。两份演练构建各通过 66 项账本和 11 项模型测试。另跑上文地表大样本。Vara TypeScript 构建和 SDK 64 项测试通过。

## 第一轮 · 创世空间、原始地表与资源

| 需求 | 核对结果与代码依据 | 留给发布前的工作 |
| --- | --- | --- |
| 一条网络一片大陆，容量与坐标分离 | 普通版。世界键由网络哈希和起源程序组成。每格 16 × 16 米，Vara 上限 39,765,626,880 格，含水面约 1,018 万平方公里。[常量与初始化](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/map.rs) | 上限是该构建的常量。其他大陆需另定创世清单。当前注册中心只约束自己的世界，无法禁止同一网络部署别的程序 |
| 格号永久唯一，跨区共边 | 普通版。首期 256 × 256 保留 0–65535，外围坐标两轴均为 −524288 至 524287。拒绝别名和越界回绕。64 格一边的 Chunk、1024 格一边的 Region 均按负坐标向下取整。[编码](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/coordinates.rs) · [分区](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/world-registry/src/spatial.rs) | 已有逻辑分区、分区位图及跨边界争用单测。当前仍是一份可写账本，缺多分区并发、跨区失败恢复和全球预算协调 |
| 12 个均匀发源地，无初始国家 | 普通版。4 × 3 分区，每轴偏移最多 6 格，中心至少相距 52 格。每处揭晓 3 × 3，108 格均可购买，中心同权。每处至少六格可出生，含中心十字。首期内 64 格范围有河湖。无护照门槛。[生成与筛选](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/terrain.rs) | 当前中心数固定为 12，尚不可按创世参数配置。最多尝试 128 个候选种子，失败中止创世。正式创世要防止人为挑种子，约定失败重试和可复核的选种过程 |
| 玩家塑造最终轮廓 | 普通版。[开放条件](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/grid.rs)采用[后定规则](../../requirements/functional/land/frontier.md#3-首期与外围)。首期全部揭晓才可从下一轮向外共边扩展，无需售完。不自动填满外接矩形，水陆都占名额。末轮剩余额度不足时先排目标再分配 | 早期“随机屏蔽外圈”已被替代。玩家可形成狭长方向、内洞或直边。坐标域和容量均有硬上限 |
| 山、平原、高原、河湖海、森林、矿带 | 普通版。四角高程、中心水体、起伏、干湿混合、林地和矿带按固定种子与绝对位置计算。共边与揭晓顺序有回归。现有七种粗分类，林矿另设连续值。[地表接口](../../development/blockchain/vara/vara-v19-abi.md) | 不等于完整生态目录。河湖为采样分类，没有流域模拟。新增展示类型可映射原物理类，改变原有通行、出生或资源判定需另审 |
| 可出生地与产权解耦 | 普通版。只查已揭晓的干燥平地或高原，四角高差不超过 12 分米。拒绝混合岸格、陡坡与水体。允许他人私产、重复使用同一地点，不买地、无宽限期。[登记与测试](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/residents.rs) | 出生与整备条件不同。[整备](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/development.rs)允许自有的 1–3 类，含部分混合岸格。正式建筑不能直接沿用整备资格 |
| 原貌、工程、临时覆盖分层 | 普通版。出生、出售、采集、整备和天气不覆写创世地表。已存初始储量，现存数量另记 | 平整、填海、挖渠的工程层未开放。未来需单独保存工程范围、版本与生效高度 |
| 有限天然资源 | 普通版。木材和矿石总池分别为上限格数的 16 倍和 8 倍。揭晓从总池扣，采集转库存，投入转托管、安装或消耗。无自然刷新。[库存](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/resources.rs) · [守恒检查](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs) | 主账仍固定两种资源。人工造林、繁育和新增同质产物的来源不能冲回天然池 |
| 迷雾与公平揭晓 | 部分。未揭晓格不返回局地地表，但 Territory 公开生成种子，已知算法可预估地质。结算在截止后取随机值并保存来源高度，未证明随机输入在封单后才不可预测。[结算入口](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/lib.rs) · [竞探](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/exploration.rs) | 正式经济上线前必须区分“接口隐藏”和“无法预知”。核验来源高度、偏置、超时和不可用时退款，不能把隐藏交给客户端 |
| 超大世界实际承载 | 部分。[WorldAtlas](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/atlas.rs)可按区读取 64 行位图、按轮增量查原付款键，保留每页至多 256 格查询。当前 SDK 仍分页读取已揭晓集合，检查点涉及全量核对 | 上限不是容量压测结果。需分区写入、增量索引与归档、从事件重建并保留去重和历史证明 |

## 第二轮 · 业务准入与可扩展资产

| 需求 | 核对结果与代码依据 | 留给发布前的工作 |
| --- | --- | --- |
| 部署与准入分离 | 普通版仅允许[创世清单](../../development/blockchain/vara/vara-v24-abi.md)预留的程序自证，默认空清单。[v20 准入](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/world-registry/src/admission.rs)在隔离世界验证代码、盐、程序、类型版本、授权与撤销 | 工坊用单一演练治理调用方。真实审批来源、撤销、失序消息和旧权限失效需第三轮验证 |
| 居民主动预留、按单消费 | [工坊演练](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/trade.rs)用该演练世界的居民与木材，每人一笔，最长 120 个 Gear 块（约 6 分钟）。先占额度和材料，签发一次。撤销后保留已发物品，不可继续消费。未结时阻止交接，取消或清退后可换钥 | 普通版支持预留工坊，不能把演练物品迁入普通世界 |
| 共享额度与多配方 | 本次修正 [v21 预留](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/extension/src/ledger.rs)。原实现允许两笔订单同时占用最后一份额度。现按授权、类型分别保证累计发行加预留不超过上限，捕获、加工、周期产出同时适用。失败不占料，成功转发行，退回只释放一次 | 已更新 [Definition 和 Permit 返回布局](../../development/blockchain/vara/vara-v21-abi.md)。多分区及跨程序共享预算尚未验证 |
| 资源可追加、个体与数量分账 | v21 独立演练。示例库存木材 20、矿石 10。类型顺延，区分捕获、产出、加工。个体按授权与序号追溯，报废不复用，产出按来源个体和资源记轮次，换主或配方不重领。产出周期 10 个 Gear 块（约 30 秒），预留到期 60 个 Gear 块（约 3 分钟） | 普通世界已另接独立工坊和按个体计期的派生产品，未导入 v21 模拟余额。通用组织、可转让产品与跨程序共享授权另验 |
| 持有主体与控制人分离 | v21 只模拟一个居民与一个同号组织。控制版本与产权版本分开。测试覆盖换钥、过户、回收、重复和拒绝路径。[用例](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/extension/src/tests.rs) | 组织代表权、按类别限定持有人、真实居民证明、跨账本交接冲突与交易授权待做 |
| 人物、地形和新实体 | [人物目录](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/catalog.rs)预置 24 个模型，原版可追溯。演练可追加第 25 个并保留旧版本。发布素材不授予发行权。v21 可登记新类型，核心保留类别受限 | 初版 24 项现有非零描述摘要，完整渲染文件及其长期存储留给素材层。建筑可共用产权与结构，医院等经营许可独立。动物生态、护照多本与后续增发都未接入新世界 |
| 研发与玩家治理独立 | [v21 双批准](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/extension/src/approval.rs)要求两个不同地址确认同一摘要。批准人和发行者均可为 DEV 测试账户，填入摘要不证明发行地址实际运行该程序 | 第三轮绑定真实来源和程序，明确创世清单、创始人有限权限、团队轮换、居民决议和交接。玩家数量不能直接授予研发签名权 |

## 后加的物理规则及关联边界

| 逐项检查 | 当前结果 | 仍缺什么 |
| --- | --- | --- |
| 地理方向与半球 | [坐标映射](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/solar.rs)上北下南，向东 X 增、向南 Z 增。东半球，北纬 80° 至南纬 10°，Z = 81920 为赤道，创世附近约北纬 40° | 映射允许大陆南端跨赤道，玩家决定的实际轮廓不保证跨过。若要求必跨赤道，需先解决与自由轮廓的冲突 |
| 昼夜、日长和四季 | 首次授权 Gear 高度 H0 定相位，按经度、纬度与后续块高算本地天空和南北季节。游戏一天 560 块（约 28 分钟），首个回归年 204536 块（约 7 天 2 小时 27 分钟）。出生保留受理块高与同块时间戳，时间戳只作现实日期 | 实际出块速度影响现实体验，不影响先后。链下负责光照、插值和表现，不能改受理高度 |
| 气温、雨季、晴阴雨雪、积雪和结冰 | [v22 环境](../../development/blockchain/vara/vara-v22-abi.md)在普通版按需复算。每游戏 2 小时为一期，46 或 47 块（约 138 或 141 秒）。近 48 期共 2240 块（约 112 分钟）计算地面、树冠、冻融和水面冰。公开区域天气与已揭晓格局地覆盖分开 | 可复算、可预报。暂无农产、航运或路费影响。正式经济引用要固定取样高度、版本、可验证输入及历史重放 |
| 位置、移动与探索分工 | [v23](../../development/blockchain/vara/vara-v23-abi.md)同一 Genesis 程序内分服务。出生初始化位置，WorldMobility 验证起点、版本、最多 256 步已知共边路径和地形费用。WorldExploration 核实到场并登记。资金账分别处理两笔费用。预览、寻路和人物表现归链下 | 共享一次写入保留原子性。现在山、水和私人地可通行，通行不授予使用权。购地、采集和整备没有新增到场限制 |
| 连选与出生范围 | 遵循[到场规则](../../requirements/functional/land/frontier.md)。每轮最多 8 名居民，每人一次，每单 1–10 格与落脚格四邻连通，全轮最多 32 个申请格次。可跨未知格连续探索，不能跨未知格通勤 | 链外寻路与预览仍需对齐。地理连通以共同揭晓为准，竞争失败不夺取别人的发现权 |
| 竞探、优先权和组合退款 | 登记 8 块（约 24 秒），最迟再过 8 块、共 16 块（约 48 秒）可公开清退。可售新地优先期 200 块（约 10 分钟）。通勤失败整单退，合法到达但登记失败保留路费、退探索款，结算不覆盖后续移动 | 共边竞探与已知格通勤已验证。需覆盖跨区重复申领、历史重建和正式随机源 |
| 出生、换钱包、护照与资产 | [出生入口](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/birth/src/lib.rs)独立，世界账本保留原签名人与出生事实。每钱包最多出生一次、同一时刻最多控制一名居民。双方签名转移控制权，默认 600 块（约 30 分钟），控制版本递增。位置、库存、优先权和地权随居民编号。仅接收不耗用出生名额，换钥不转走签名钱包的原生余额和退款。出生不授国籍 | 属于世界内唯一身份登记，无通用外部 NFT 交易接口。多本护照、城市沿革、失钥恢复、政治权利与债务另审。后续模块不得以原出生钱包作为当前资产所有人 |
| 收费、支付与项目权限 | [分账](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/funds.rs)按受理版本。DEV 出生、转移、无主地首次购买单价均为 1 TVARA，转移由发起方预付。成功后项目和待销毁各半。探索每成功格 0.01 TVARA，与路费均全额待销毁。[原生项目权限](../../development/blockchain/vara/vara-project-control.md)采用 Pure Proxy、2/3 多签、30 个原生块（约 90 秒）延迟、独立否决 | **合约锁存没有证明原生总发行量减少。** 正式销毁或永久锁定的验收、真实独立密钥与轮换、国库和国家税务均未完成。项目收款权限不能代替治理权限 |
| 玩家保护与权限证明 | [守护配置](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/security.rs)要求新守护人确认，支持对交接否决，退款仍归原付款人。[一次性控制证明](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/identity.rs)绑定受众和控制版本 | 不等于找回、代签、投票或消费许可。真实外部程序的异步核验、失联处置和保护配置换代需复测 |
| 调价、应急与继任 | 普通版无治理或应急绑定。演练按合约受理版本区分新旧报价，已受理沿用原版本，陈旧报价拒绝并退附款。比例固定。限停模型最长 120 块（约 6 分钟） | 第三轮须保留独立应急多签只限时停新单的边界，验证范围内改价、旧单退出、停写核对、两代程序单向交接和失败恢复。不能用 DEV 重开证明交接 |

## 早期复核与旧版对照

- 仅开发期清理。删除历史居民快照读入器、合约导入路径、构造字段和专用构建。旧构建参数与三种迁移参数均已测试拒绝。[部署工具](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs)普通复用先匹配 v23 与三份构建，再校验链上绑定。隔离验收始终新建世界。另在临时目录用 v8 清单执行普通部署，新建 v23 后再次运行，验证同一地址通过复用检查。仓库的默认网页地址仍为 v8，本轮未重置原节点。旧国家、护照等仍有独立调用方，不作为本轮新创世依赖。
- 接口按[当前构造](../../development/blockchain/vara/vara-v23-abi.md#genesis--构造)校验，历史表保留作证据。普通、生命周期、工坊三份优化账本分别 290744、304825、303071 字节。构建、Vara TypeScript、SDK 64 项、普通账本 75 项、P4 模型 11 项、注册中心 8 项、出生 2 项、工坊 1 项、独立扩展 12 项通过。两个演练构建各通过 64 项账本与 11 项模型回归。
- 另跑 [地表大样本](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/terrain.rs)的优化测试。32 个世界各取 16 片 256 × 256 区域，共 33,554,432 格。按地貌可出生约 60.58%，中心为水体约 27.13%。这是确定性样本，不代表最终扩张形状、人口或城市比例。
- 临时链 v23 使用 [registry 回归](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/travel-check.mjs)。验证首次授权、拒绝伪造、气候与隐藏格、受理块和生日、首售、256 步往返、8 名居民竞争 4 格、登记期间再移动、两轮分别揭晓 8 与 24 个不同目标及资金归零核对。这里的归零指待结算款。账本代码 ID 与优化文件一致，`0xc67ba21c147939131efc9be058b2db0ee71f3867f986b97dc8fa8a37fa35b111`。

- 首期淡水抽样按每处发源地中心到首期内最近河格或湖格的四邻距离测量。32 个世界都出现河湖。384 个中心中，16 格内有 48 个，32 格内有 137 个，64 格内有 256 个。**其余 128 个超过 64 格（1,024 米），最远 338 格（5,408 米）。** 不含首期外的未知地表，不计地形路费，也不代表已有可取水库存。本次地表 3 已将附近淡水加入筛选，另测完整气候周期。
- v20 工坊在独立演练世界部署，核对程序派生地址、版本、库存、伪造结算拒绝、重复制作只扣一次、未结阻止交接、撤销与退料重放、交接后库存和已发物品保留。工坊演练账本代码 ID 与文件一致，`0x5e152c16f5b07636c426f4bd1822a1f1de73f6e7d6fb927d6e8856a6416bf19f`。
- [独立扩展实测](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/extension.mjs)核对最后一个捕获名额从已发行 0、预留 1 变成已发行 1、预留 0，第二主体在结算前已无法预留。产出 4，初始矿石 10，消耗 3、回收 2、另一次撤销退料后剩 9，托管 0。代码 ID 与文件一致，`0xb63a5e55b9126a49edad2887e356741c5c783be530a13469caa1606ab6eb31f4`。

### 复测入口

在 blockchain/vara 下使用专用的本地 DEV 链，按顺序执行以下命令。链上回归共用测试签名人，不能并发执行。大样本只在本机运行，不增加合约查询入口。

```sh
node scripts/contract.mjs --genesis --lifecycle
npm run build
node scripts/check-world-wasm.mjs
node scripts/genesis.mjs --smoke --registry
node scripts/genesis.mjs --smoke --survey
node scripts/genesis.mjs --smoke --integrated
node scripts/extension.mjs
node scripts/genesis.mjs --smoke --workshop
cd contracts/genesis
cargo test --release --locked --lib survey_spread_and_resources -- --ignored --nocapture
```

## 进入第三轮前的判断

1. 继续保留唯一的身份、产权、位置和资金写入方。以已验证的预留工坊为样例，将正式技术审核和世界治理接入同一授权路径，不导入模拟库存。
2. 区分可公开复算的地貌趋势、封单取样的经济结果和真正保密的输入。正式创世仍须验证防挑种、封单后信标和失效退款。将跨区容量、资源扣减、历史去重纳入单向交接检查。
3. 按[第三、四轮流程](../../development/blockchain/vara/vara-contracts.md#基础协议收尾顺序)接入真实治理与程序继任，再对拟发布构建做权限、守恒、容量与成本复测。保留高层业务的扩展接口，不把医院、动物和护照玩法写死在物理层。
