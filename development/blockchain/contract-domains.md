# 基础世界合约的职责划分

[设计原则](https://github.com/BuildAIWorld/blockchain/blob/main/README.md#智能合约设计原则) · [第四轮实测](../../verification/blockchain/round-4.md) · [v26](vara/vara-v26-abi.md) · [平台约束](../../requirements/technical/project-console.md)

**现阶段先按权限与账本划分维护责任。** 世界规则与项目治理同属基础协议。职责归类回答“谁能决定什么”，既有 L0 至 L4 分级回答“规则能怎样变更”。二者分别记录。本页的既有程序与接口限制适用于 BC-0504 源码重构。后续 [M004 新创世](M004.md)允许改变程序、地址、存储和调用头。以[自然物理及治理边界](../../architecture/world-contracts.md)和[业务结果](../../requirements/functional/world-contracts.md)评审新方案。

合约、原生授权、调用编码、签名和链上回执的维护位置统一为 [blockchain](https://github.com/BuildAIWorld/blockchain/blob/main/README.md)。按业务拆分也只在这个模块内部进行。静态议事厅和游戏端只能通过公开 SDK 调用。见[实现与文档归属](../../architecture/boundaries.md#链实现与文档归属)。

## 当前实现与维护范围

| 责任 | 当前载体 | 允许决定的事实 | 不能越过的边界 |
| --- | --- | --- | --- |
| 世界起源与物理规则 | [注册中心](https://github.com/BuildAIWorld/blockchain/blob/6852d7b650eb0340dffa4eea5e1b6b6f6217be11/vara/contracts/world-registry/src/lib.rs)的绑定、空间与天空，主账本的地形、气候、资源与移动 | 世界及唯一账本、区块时钟、空间定位、揭晓和资源守恒 | 项目岗位不能改创世原貌、指定探索赢家或重写既有记录 |
| 游戏内身份与产权 | [出生入口](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/birth/README.md)及[主账本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md) | 出生、控制人、地权、库存、预约、资金及退款 | 管理者不能代替玩家签收。项目收款账户只承接应得款项 |
| 项目职责与技术审核 | [Offices 和 Review](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/world-registry/src/governance.rs) | G1 在任者与技术审核单席的交接、代次及公示记录 | 任职不改变居民资格、资产、财务代理或历史创始人 |
| 世界治理与业务授权 | 同一注册中心的 Governance、[Admission](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/world-registry/src/admission.rs)及[质押程序](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/voting-bond/README.md) | 章程范围内的世界决议、业务准入与撤销、居民投票证据 | 技术批准与世界批准分开，执行效果由目标程序落实。项目组不能代替 G3 居民表决 |
| 项目财务 | Vara 原生 Pure Proxy、代理公告、多签及可选否决，见[操作说明](vara/vara-project-control.md) | 控制 P 的支出与代理关系 | 没有自建资金管理合约。财务签名不授予游戏特权。财务否决与游戏应急分开 |
| 可扩展业务 | [工坊](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/workshop/README.md)及后续独立模块 | 经授权的资源消费、签发、产出及本模块历史 | 工坊是业务接入样例。只有准入和继任的约束属于基础协议 |

游戏内国家成立后的国库、总统、护照、国家投票仍归游戏业务。个人钱包可以同时是玩家和项目负责人，必须按当次动作核验不同的资格。

## 解耦次序与验收

1. **现在**　以此表和 ABI 服务为责任边界。注册中心仍同时承载世界注册、天空、准入、治理与岗位。项目财务经原生运行时执行。平台只读状态并构造签名请求，不复制账本或维护有权名单。
2. **接入平台前**　由链模块整理浏览器可用的只读查询、交易构造与最终结果验证。分别维护游戏、治理、原生财务调用清单。脚本中的本机账户、文件系统及节点进程留在开发工具。平台不得直接打包这些脚本。各组接口独立测试。
3. **有独立升级需要时再评审物理拆分**　先核对创世盐、不可变绑定、可信调用方、跨程序消息来源、代次、撤销高度、重放和在途订单。若需要独立治理程序，先约定限定动作、参数摘要、适用世界、有效期和唯一执行记录，由目标账本验权。未确认接口前不新建代理合约、通用管理员或第二份资产账本。
4. **回归条件**　无章程实例不能补权。岗位交接令旧批准失效，财务轮换不改变世界，撤销不追溯已结算权益。拒绝跨世界、旧代次、重复交付、资格不足与越权修改。拆分必须回放[基础四轮](../../planning/boards/blockchain/iterations/README.md)，正式放行按[阻断表](../../verification/blockchain/round-4.md#bc-0408-冻结评审)另审。

## BC-0504 合约分工与首轮重构

[工作项](../../planning/boards/blockchain/README.md#bc-0504) · [验证](../../verification/blockchain/adapters.md#bc-0504) · [基础协议](../../requirements/technical/protocol-foundations.md) · [居民与国家护照](../../requirements/functional/identity/world-passport.md#身份与编号)

每项事实只允许一个账本写入。以下按业务归类，部署仍遵循上文的解耦次序。普通游戏使用 WorldRegistry、Genesis、Birth，启用分区留言时另接 Message。Workshop 与 VotingBond 分别供制造和治理场景使用。Extension 限协议演练，旧 Passport、Land、Gather 只作历史回归。未来地权和国家护照不能直接复用旧程序的授权。

### 首轮范围与验收

以链仓 `1c1f358` 为对照，在现有 `vara/contracts/genesis/src` 中分离两段内部实现。保持 Sails 服务、方法顺序、参数、错误返回、状态编码、创世绑定和各构建开关不变。无新目录、地址、跨程序消息或数据迁移。

1. 出生属于居民登记。Birth 校验申请并转发来源、消息和附款。Wilderness 和 Catalog 的两个入口仍共用 Genesis 的 `register_birth`，将该实现从 lib.rs 移入 residents.rs。保留来源检查、重复请求处理、版本与报价校验、出生档案、首次控制、初始位置、可选地区索引和费用回执的原有顺序。拒绝时区分直接退回与登记退款，不能重复入账。
2. 将共享的 `execute` 移入独立内部文件，集中处理操作资格、批量限制、费用和回执。入口保留各业务动作和参数，原有地权、采集、整地与探索模块继续判断业务结果。不得引入异步等待或第二份余额。同步更新合约目录和 Genesis 源码指南。
3. 对比普通和 social 构建，核对两条出生入口、过期与重复请求、交接冲突、位置与在场、产权付款、采集守恒和退款。运行 Rust 回归、SDK 测试、ABI 文档检查、五程序摘要和 social、Message 独立构建检查。摘要变化时检查差异并单独评审，禁止直接刷新锁定值。未覆盖路径单列，部署另行授权。

### 后续拆分的先决条件

| 候选职责 | 当前写入方与拆分前必须验证的条件 |
| --- | --- |
| Resident | Genesis 写出生、永久编号、控制版本、交接、保护与人口索引。钱包交接不改变世界内的居民编号和出生事实。身份证明不能代替资产授权。拆出前验证交接与在途操作互斥，出生和初始位置能共同完成或恢复。 |
| World 与 Land | Genesis 写位置、探索、地块、产权和资源。移动与探索共用真实到达记录，揭晓只生成一次资源，采集与库存、购地与付款分别守恒。库存和结算先留在账本内部。 |
| Environment 与 Catalog | 注册中心的天空与 Genesis 的气候先统一计算口径。模型与物品目录保留版本历史。先验证同块复算、旧版本引用及撤销边界，再评估独立部署。 |
| Governance 与 WorldRegistry | 先分清岗位、审核、表决与准入执行。决议限定世界、目标、动作、参数摘要、代次与有效期。注册中心登记授权，目标程序验权并防止重复执行。不得为无章程世界补权。 |
| 独立业务 | Message 保存发言，Workshop 保存制造与产出，VotingBond 保管质押。新增业务不复制控制人、位置或基础余额。发言证明针对证明时点，不能直接用于后来发生的扣款。 |

物理拆分前逐项定义请求标识、授权在哪一步生效、撤销后在途请求的处理、超时查询、幂等重试与补偿。至少回放位置初始化失败、交接后旧授权迟到、重复交付和结算回执丢失。Genesis 最终是否仅负责创世、库存是否独立部署均待评审。

## 当前部署差异

| 环境 | 管理平台可依赖的事实 |
| --- | --- |
| 默认游戏 DEV | 既有部署与隔离实例分开。先核验清单和实际响应，不按网页版本推断新服务 |
| 普通无章程实例 | 维持创世清单，无后装章程。不能靠钱包登录获得动态授权 |
| v26 单人 DEV 样例 | 一个签名人可兼任 G1、技术和延迟财务 1/1。空委员不能进入 G2，无应急代理。单人脚本使用临时链和公开测试签名人 |
| 预设两席样例 | 用于验证 G2 与 G3、预留工坊和产出继任。该路径未实现空委员会首次组建 |
| rehearsal 构建 | [主账本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/lib.rs)的 ScheduleRules 和 Pause 受构建开关、绑定和授权约束。普通构建拒绝。不得把演练角色与 v26 章程拼成同一套权限 |

单人日常管理首先需要可持续使用的 DEV 世界和本人钱包签名流程。当前一次性脚本、公开密钥和既有网页部署不能代替这一交付。

## 公开查询与行权对照

以 [v26 候选构建](../../verification/blockchain/round-4.md#bc-0407-候选构建)为参考。表中为程序已暴露的能力，浏览器接入尚未开发。读取前核对 [Descriptor 与注册绑定](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/worldRegistry.ts)，按部署选择接口。下列元组位置从 1 开始。

| 公开对象 | 读取与核对 | 写操作与权限 |
| --- | --- | --- |
| 已登记居民 | [Census](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/lib.rs) 第 2 项为居民记录数，第 3 项为可居住统计。后者不能当人数 | 通过出生入口登记，钱包更换不新增记录。运营平台只读 |
| 探索与地图 | Status 第 4 项为累计揭晓格数。无需访客地址，使用公开查询地址忽略个人字段。Territory 第 2 项为当前容量，Config 第 2 项为上限。按[分片](vara/vara-v24-abi.md)读取 Chunk 和 ClosedRound | 漫游和竞探由游戏提交。不得用包围矩形面积代替已揭晓格数 |
| 项目业务款项 | [Money、Order 与 Receipt](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/assets.ts)，按付款人、nonce 和支付分项核对。Config 第 9 项与注册清单中的收款 P 一致 | 账本按规则结算。管理端不能根据到账缺失自动再次付款 |
| 项目资金与控制 | 原生 system.account、proxy.proxies、proxy.announcements、multisig.multisigs，核对 P、代理、门槛、公示与未完成签批 | [原生财务](vara/vara-project-control.md)按有效门槛发起和执行，否决成员仅在被授权时可取消未执行公告 |
| 章程与岗位 | Mandate 取历史创始人及阶段。Current 查技术岗 1、G1 岗 2 和末序号，Change 按序号分页。G2 后 G1 空值不回退 | Schedule 提交指定继任人，Finish 由现任撤销或由任意人转发成熟决定。公示 6 个 Gear 块（约 18 秒），自批准第 100 块（约 5 分钟）起失效 |
| 决议与准入 | Latest → 按序号查 Preimage → 校验摘要 → Motion，按阶段补 Ballots、Proposal、目标账本授权。Transition 和 Writer 核对继任 | Propose、Approve、Vote、Execute 依阶段分开。审核掩码 1、世界掩码 2。掩码 3 仅限合规的初始兼任。撤销按治理轨，G3 继任须再核验封存 |
| 游戏参数 | Rules、RuleVersion、BirthRules 对照当前费率与有效期。区分当前值、已批准待生效值和历史版本 | 只为明确启用的动作构造交易。不得将技术审核人、素材发布者、财务控制人互相替用 |

### 财务核对

[账本守恒](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/funds.rs)按最小单位核对。总收款等于待结算、待支付、项目已发送、退款已发送、锁存和已验证销毁之和。待支付含不同受益人。当前已验证销毁为零。项目已发送与已到账是同一笔业务的不同进度，不可相加。

按项目支付分项、消息 ID、程序来源、收款 P、金额与最终区块中的对应转账事件核对。以世界、账本、订单、分项与消息去重。余额还会受注资、转出、押金及无关款项影响。首版先展示余额、预留、项目已发送及可核验的到账明细。按日统计使用明确的起止最终块与近似时间映射，标注节点历史覆盖范围。

现有 Order 查询需要付款钱包与 nonce，不能仅靠它列出全世界订单。缺少完整订单索引、历史事件或归档 RPC 时，明细标为「已核验部分」，不发布伪精确的累计实收。财务公告只有摘要时标明原文缺失，不能签署。官方可发布公开提案原文供浏览器重新计算摘要，公共只读页不得以官网说明替代链上批准证据。

### 验收样本

复用[第四轮证据](../../verification/blockchain/round-4.md)。创世初始已揭晓 108 格，首期 65,536 格，最终上限 39,765,626,880 格。两人争抢相同 10 格后显示 118 格。分别显示 0.03 与 0.07 TVARA 的退款，忽略同块其他转入。项目收益不计入该批探索款。财务演练的延迟为 30 个原生块（约 90 秒）。每次都重新读取有效代理配置，不能把这个演练值当作固定参数。
