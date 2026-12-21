# Vara DEV v20 · 独立业务合约与库存结算

工坊构造和全部 Trade 调用头已更新，见 [v25](vara-v25-abi.md)。本表只描述当时的演练。

[需求](../../../requirements/technical/protocol-foundations.md#独立业务准入与居民资产) · [演练记录](../../../verification/blockchain/foundations.md#v20-独立工坊) · [既有服务](../foundations.md)

DEV v20 使用世界账本 schema 14、出生 schema 4、地表 2 和时钟 3。原有服务与构造的调用头保持不变。追加注册服务 5 项、账本服务 7 项、工坊程序 4 项。新的账本状态含授权、订单和每名居民最近一次预留的序号，旧世界继续按原部署清单解释。普通构建的清单只有原世界和出生入口，工坊写入关闭。

## 生效规则

1. 在隔离演练中，治理地址为第 10 类指定发布者。发布者提交 1 号类型的第 1 版摘要。素材更新只能新增版本。注册中心的治理角色才可以提名发行程序，项目收款、应急和素材发布没有提名权。
2. [注册中心](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/world-registry/src/admission.rs)按代码摘要和 32 字节盐推导程序地址。提名号从 1 顺序追加，同一地址最多一次。Proposal 依次保存代码、盐、地址、目录三元组（类别、类型、版本）、每件消耗的木材与矿石、该发行号的终身总量上限、绑定证明状态、撤销请求状态。每份授权限定一种不可替换的配方。类别 1 至 9 保留。
3. [工坊](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/workshop/src/lib.rs)向构造时固定的根程序证明发行号与目标账本。根核对消息发送者和账本地址，只能向自己的世界账本发送固定的 InstallIssuer。账本核对根、初代授权、目录历史及参数。Issuer 返回不可变条款、预留件数、已发件数、登记高度、撤销高度，0 表示尚未撤销。
4. **账本受理决定生效顺序。** 注册中心已请求撤销、账本尚未收到时仍按原授权执行。同块按执行次序。已撤销记录永久保留，迟到的绑定不能恢复。若撤销先到，登记为已撤销，占用原号。任何人可 RelayIssuer 重发当前决定，不能传入地址或金额。账本要求按号登记，前序未绑定会阻止后序首次登记，需要补交或先撤销前序。根的发送成功不保证账本执行成功。
5. 普通构建的治理角色为空，不能追加或撤销。演练治理由公开 DEV 签名人模拟，正式投票、准入审核、治理延迟及业务继任仍待实现。程序地址证明不能保证任意第三方代码遵守其声明，准入需审核固定代码及其权限范围。

## 资源与物品

[世界账本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/trade.rs)独占扣料和签发。受理只依据 Gear 高度，以下换算按每块约 3 秒估计，游戏日速度不参与。

| 操作 | 状态及校验 |
| --- | --- |
| Reserve | 居民本人签名。固定发行号、居民、控制版本与规则版本、上一个已受理的订单号（初始为 0）、截止高度和初代范围 (0, 1)。拒绝过期、重复、待转移、超配额、材料不足或暂停期间的预留。一次只允许一笔未结的外部预留。成功返回正序号，失败为 0。 |
| HELD = 1 | 从居民可用库存转入托管，同时占用一份发行额度。截止高度为开区间上界，最远 120 块，约 6 分钟。ControlOf 的冲突位 16 阻止控制权交接。模块 3 暂停阻止新增，清退和已受理订单仍可结束。 |
| Make → Settle | 工坊取实际来信地址，连同订单号、控制版本转发。账本核对发行程序、居民当前控制钱包与版本。单条账本消息同时消耗托管、占用已发行额度、写入终态 2 和居民编号，失败返回 0。 |
| ISSUED = 2 | 物品键为（网络创世哈希、世界起源、类别、发行号、订单号）。取消的号码保留空缺。控制人变化不改物品身份。工坊检查回复头、路由、长度和非零居民号，再存本地索引。回复丢失时当前控制人重发 Make，可在过期或撤销后重建，旧钱包无权代办。 |
| Release → RELEASED = 3 | 居民随时可取消。达到截止高度或授权撤销后，任何人可清理。库存原量退给原居民并归还额度，触发者不能指定收款人。不会随时间自动扫描全表。结算与退回互斥。 |

TradeOrder 依次返回发行号、居民号、受理时的控制版本、受理高度、截止高度、状态和终结高度。LatestOrder 按居民读取最近序号。工坊 Item 返回账本地址、发行号、居民号。缺少工坊索引时以账本为准。[issuedAsset](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/business.ts)在同一最终块查订单、授权、原版摘要和当前控制人。签名出生钱包不参与后续控制判断。用户自行持有的原生币不在转移范围内。

## 构建与限制

本地节点启动后，从仓库根运行 `npm run workshop:test -w @myaiworld/vara`。使用随机盐和本机 DEV 测试币，项目测试收款地址沿用本机配置，避免与其他资金测试并行。不会写默认清单。构建检查签名、Sails 元数据和跨程序写死的三个调用头。

Gear 对插桩后程序有大小限制。普通版无动态业务写入，rehearsal 仅开旧地产演练，workshop 开独立发行且关旧地产演练。后两者均开放隔离治理、拒绝旧快照。三者不可互换，需核验代码摘要。既有物品仍归原居民，本轮不支持物品单独交易、零成本发行、多配方市场或跨分区结算。将来替换有存量的程序须走交接，不能靠重新提名覆盖旧号。

## WorldRegistry · 回复路由 4

| 方法 | 参数 | 返回 | 调用头 |
| --- | --- | --- | --- |
| `AttestIssuer` · 写入 | `id: u64, ledger: ActorId` | `bool` | `0x474d01107b90337c6d2d779f00000000` |
| `Nominate` · 写入 | `id: u64, code: [u8; 32], salt: [u8; 32], edition: (u32, u32, u32), cost: [u64; 2], cap: u64` | `bool` | `0x474d01107b90337c6d2d779f01000000` |
| `Proposal` · 查询 | `id: u64` | `Option<([u8; 32], [u8; 32], ActorId, (u32, u32, u32), [u64; 2], u64, bool, bool)>` | `0x474d01107b90337c6d2d779f02000000` |
| `RelayIssuer` · 写入 | `id: u64` | `bool` | `0x474d01107b90337c6d2d779f03000000` |
| `RevokeIssuer` · 写入 | `id: u64` | `bool` | `0x474d01107b90337c6d2d779f04000000` |

## Genesis · 回复路由 5

| 方法 | 参数 | 返回 | 调用头 |
| --- | --- | --- | --- |
| `InstallIssuer` · 写入 | `id: u64, terms: (ActorId, (u32, u32, u32), [u64; 2], u64), revoked: bool` | `bool` | `0x474d0110cc71dbfc144becce00000000` |
| `Issuer` · 查询 | `id: u64` | `Option<((ActorId, (u32, u32, u32), [u64; 2], u64), u64, u64, u32, u32)>` | `0x474d0110cc71dbfc144becce01000000` |
| `LatestOrder` · 查询 | `token: u64` | `u64` | `0x474d0110cc71dbfc144becce02000000` |
| `Release` · 写入 | `serial: u64` | `bool` | `0x474d0110cc71dbfc144becce03000000` |
| `Reserve` · 写入 | `id: u64, token: u64, expected: (u64, u32), last: u64, until: u32, scope: (u32, u32)` | `u64` | `0x474d0110cc71dbfc144becce04000000` |
| `Settle` · 写入 | `serial: u64, wallet: ActorId, version: u64` | `u64` | `0x474d0110cc71dbfc144becce05000000` |
| `TradeOrder` · 查询 | `serial: u64` | `Option<(u64, u64, u64, u32, u32, u8, u32)>` | `0x474d0110cc71dbfc144becce06000000` |

## Workshop · 回复路由 1

| 方法 | 参数 | 返回 | 调用头 |
| --- | --- | --- | --- |
| `New` · 写入 | `root: ActorId, ledger: ActorId, issuer: u64` | `Self` | `0x474d0110000000000000000000000000` |
| `Bind` · 写入 | `()` | `bool` | `0x474d01101faf3f73fd5c44ed00000000` |
| `Item` · 查询 | `serial: u64` | `Option<(ActorId, u64, u64)>` | `0x474d01101faf3f73fd5c44ed01000000` |
| `Make` · 写入 | `serial: u64, version: u64` | `bool` | `0x474d01101faf3f73fd5c44ed02000000` |
