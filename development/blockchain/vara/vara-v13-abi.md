# Vara DEV v13 接口快照

[创世前检查表](../../../verification/blockchain/foundations.md) · [长期接口约定](../foundations.md) · [现有业务语义](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)

本表仅对应仓库中的三个 DEV v13 程序。保存程序、方法、参数顺序、Rust 返回类型和完整 16 字节调用头，便于逐项比对。参数从各程序的 Rust 定义提取，调用头按 Sails 元数据导出并与 SDK 核对。尚未冻结正式 ABI。网页保留的 v8 实例继续使用它自己的调用头。

- 参数顺序与源码一致。省略 Rust 接收者。`Id`、`TokenId` 均为 u64，`ActorId` 和 `MessageId` 各为 32 字节。`Receipt` 是 `(u8, u8, u32, Vec<u64>, u128, u128, u32)`，依次为操作、状态、轮次、地块、实扣、退款、规则版本。
- `New` 为构造入口，`Self` 表示构造程序。各程序构造头相同，必须核对目标代码与参数。普通方法由服务区分。附款来自链消息。`CommandReply<bool>` 表示布尔回复及可能的退回附款。不能把转发成功或出站消息等同于业务完成或资金到账。
- `普通构建禁用` 仍占用调用头。只读查询不授予写入能力。下表注明主要调用限制，细节以对应代码和业务文档为准。
- 复核时在各程序目录执行 `cargo run --locked --example headers`，对照各节链接的 SDK 文件及此表。新增版本应另存快照，并保留旧版解析。只核对调用头不能证明字段含义、付款路径和状态转换兼容。

## WorldRegistry · Directory

[合约定义](https://github.com/BuildAIWorld/blockchain/blob/6852d7b650eb0340dffa4eea5e1b6b6f6217be11/vara/contracts/world-registry/src/lib.rs) · [调用头](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/worldRegistryHeaders.ts) · 含构造共 5 项

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `New` · 构造 | `network: [u8; 32], salt: [u8; 32], codes: [[u8; 32]; 3], project: ActorId, roles: (ActorId, ActorId)` | `Self` | `0x474d0110000000000000000000000000` |
| `Activate` · 公开重发固定授权 | `()` | `bool` | `0x474d01102c70ad8a5086b15600000000` |
| `AttestBirth` · 出生程序 | `origin: ActorId, enroll: [u8; 16], callback: [u8; 16]` | `bool` | `0x474d01102c70ad8a5086b15601000000` |
| `AttestLedger` · 世界账本 | `network: [u8; 32], birth: ActorId, codes: [[u8; 32]; 2], project: ActorId, roles: (ActorId, ActorId), enroll: [u8; 16], callback: [u8; 16]` | `bool` | `0x474d01102c70ad8a5086b15602000000` |
| `Descriptor` · 查询 | `()` | `([u8; 32], [ActorId; 2], [[u8; 32]; 2], ActorId, (ActorId, ActorId), u32, u32, u32)` | `0x474d01102c70ad8a5086b15603000000` |

## Birth · Registry

[合约定义](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/birth/src/lib.rs) · [调用头](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/birthHeaders.ts) · 含构造共 6 项

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `New` · 构造 | `world: ActorId, entry: [u8; 16], root: ActorId, attest: [u8; 16]` | `Self` | `0x474d0110000000000000000000000000` |
| `Binding` · 查询 | `()` | `(ActorId, [u8; 16], u32)` | `0x474d01108a49ef93eb1ade7500000000` |
| `Born` · 玩家签名转发 | `nonce: u128, tile: u64, name: String, model: u32, gender: u8, rules: u32, valid_before: u32, scope: (u32, u32)` | `CommandReply<bool>` | `0x474d01108a49ef93eb1ade7501000000` |
| `Grant` · 指定注册中心 | `partition: u32, generation: u32, start: u32` | `bool` | `0x474d01108a49ef93eb1ade7502000000` |
| `Registration` · 查询 | `()` | `(ActorId, u32, u32, u32)` | `0x474d01108a49ef93eb1ade7503000000` |
| `RequestBinding` · 公开触发自证 | `()` | `bool` | `0x474d01108a49ef93eb1ade7504000000` |

## Genesis · Wilderness

[合约定义](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/lib.rs) · [调用头](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/genesisHeaders.ts) · 含构造共 58 项

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `New` · 构造 | `developer: ActorId, birth: ActorId, snapshot: Vec<u8>, network: [u8; 32], codes: [[u8; 32]; 2], authorities: (ActorId, ActorId), root: ActorId, attest: [u8; 16]` | `Self` | `0x474d0110000000000000000000000000` |
| `Account` · 查询 | `serial: u64` | `Option<ActorId>` | `0x474d011096e72156d3af4b8d00000000` |
| `Announce` · 普通构建禁用 | `next: ActorId, code: [u8; 32], proposal: [u8; 32]` | `bool` | `0x474d011096e72156d3af4b8d01000000` |
| `Archive` · 普通构建禁用 | `proposal: [u8; 32], digest: [u8; 32]` | `bool` | `0x474d011096e72156d3af4b8d02000000` |
| `BalanceOf` · 查询 | `who: ActorId` | `u64` | `0x474d011096e72156d3af4b8d03000000` |
| `BirthRules` · 查询 | `()` | `(u128, Vec<u64>)` | `0x474d011096e72156d3af4b8d04000000` |
| `Buy` · 居民操作 | `nonce: u128, token: u64, ids: Vec<Id>, expected: (u64, u32), valid_before: u32, priority_mask: u8, scope: (u32, u32)` | `CommandReply<bool>` | `0x474d011096e72156d3af4b8d05000000` |
| `CanAct` · 查询 | `caller: ActorId, subject: (u8, u64), expected: (u64, u32), action: u8` | `bool` | `0x474d011096e72156d3af4b8d06000000` |
| `Census` · 查询 | `()` | `(ActorId, u64, u64, u16)` | `0x474d011096e72156d3af4b8d07000000` |
| `Checkpoint` · 查询 | `()` | `Option<[u8; 32]>` | `0x474d011096e72156d3af4b8d08000000` |
| `Config` · 查询 | `()` | `(u32, u64, Vec<Id>, u128, u128, u32, u32, u8, ActorId)` | `0x474d011096e72156d3af4b8d09000000` |
| `Controller` · 查询 | `token: u64` | `Option<(ActorId, u64)>` | `0x474d011096e72156d3af4b8d0a000000` |
| `Enroll` · 已绑定出生程序 | `who: ActorId, message: MessageId, nonce: u128, tile: Id, name: String, model: u32, gender: u8, quoted: u32, valid_before: u32, scope: (u32, u32)` | `bool` | `0x474d011096e72156d3af4b8d0b000000` |
| `EstateOrder` · 查询 | `id: u64` | `Option<(Id, u64, u64, u32, u64, u64, u64, [u64; 2], (u16, u16), u8, [u64; 2], bool)>` | `0x474d011096e72156d3af4b8d0c000000` |
| `Evidence` · 查询 | `round: u32` | `Option<([u8; 32], u32)>` | `0x474d011096e72156d3af4b8d0d000000` |
| `Expire` · 公开到期清理 | `nonce: u128, round: u32` | `CommandReply<bool>` | `0x474d011096e72156d3af4b8d0e000000` |
| `ExpireOffer` · 公开到期清理 | `token: u64, ticket: u64` | `bool` | `0x474d011096e72156d3af4b8d0f000000` |
| `Grant` · 指定注册中心 | `partition: u32, generation: u32, start: u32` | `bool` | `0x474d011096e72156d3af4b8d10000000` |
| `Handover` · 依交接动作核权 | `nonce: u128, action: u8, token: u64, target: ActorId, ticket: u64, expected: (u64, u32), valid_before: u32, scope: (u32, u32)` | `CommandReply<bool>` | `0x474d011096e72156d3af4b8d11000000` |
| `HandoverFee` · 查询 | `()` | `u128` | `0x474d011096e72156d3af4b8d12000000` |
| `Handovers` · 查询 | `who: ActorId` | `(u64, bool, Option<(u64, ActorId, ActorId, u64, u32)>, Vec<(u64, ActorId, ActorId, u64, u32)>, u32)` | `0x474d011096e72156d3af4b8d13000000` |
| `Harvest` · 居民操作 | `nonce: u128, token: u64, id: Id, kind: u8, remaining: u32, n: u32, revision: u64, expected: (u64, u32), scope: (u32, u32)` | `CommandReply<bool>` | `0x474d011096e72156d3af4b8d14000000` |
| `Inventory` · 查询 | `who: ActorId` | `(u64, u64, u64)` | `0x474d011096e72156d3af4b8d15000000` |
| `Lifecycle` · 查询 | `()` | `(u8, u32, ActorId, ActorId, Vec<(u8, u32, u32, String)>, Option<(ActorId, [u8; 32], [u8; 32], u32, u32, u32)>, Option<(u32, [u8; 32])>)` | `0x474d011096e72156d3af4b8d16000000` |
| `Manifest` · 查询 | `()` | `(([u8; 32], ActorId), u16, (u16, u32, u64, u16, u16), (u64, u64), (u16, u32))` | `0x474d011096e72156d3af4b8d17000000` |
| `Modules` · 查询 | `()` | `Vec<(u8, ActorId, [u8; 32], u16, u16, u8, u32, Option<ActorId>, Option<ActorId>)>` | `0x474d011096e72156d3af4b8d18000000` |
| `Money` · 查询 | `()` | `(u128, u128, u128, u128, u128, u128, u128)` | `0x474d011096e72156d3af4b8d19000000` |
| `ObjectId` · 查询 | `kind: u8, id: u64` | `Option<([u8; 32], ActorId, u8, u64)>` | `0x474d011096e72156d3af4b8d1a000000` |
| `OfferTerms` · 查询 | `token: u64` | `Option<(u64, u32, u128)>` | `0x474d011096e72156d3af4b8d1b000000` |
| `Order` · 查询 | `who: ActorId, nonce: u128` | `Option<(MessageId, u32, u128, Option<(MessageId, u32)>, u128, Vec<(u8, ActorId, u128, u32, Option<(MessageId, u32)>)>)>` | `0x474d011096e72156d3af4b8d1c000000` |
| `OrderTerms` · 查询 | `who: ActorId, nonce: u128` | `Option<(u32, u32, u64, u128, Vec<u64>, u32, u32, ActorId, u8)>` | `0x474d011096e72156d3af4b8d1d000000` |
| `OwnerOf` · 查询 | `token: u64` | `ActorId` | `0x474d011096e72156d3af4b8d1e000000` |
| `Page` · 查询 | `start: Id` | `Vec<(Id, (ActorId, TokenId), (ActorId, TokenId), bool, i8, u32, u32, u32, u32, bool, [u32; 2], u8)>` | `0x474d011096e72156d3af4b8d1f000000` |
| `Pause` · 普通构建禁用 | `module: u8, blocks: u32, reason: String` | `bool` | `0x474d011096e72156d3af4b8d20000000` |
| `PrepareLand` · 居民操作 | `nonce: u128, token: u64, id: Id, revision: u64, expected: (u64, u32), scope: (u32, u32)` | `CommandReply<bool>` | `0x474d011096e72156d3af4b8d21000000` |
| `Protect` · 依保护动作核权 | `nonce: u128, action: u8, token: u64, expected: (u64, u64), target: ActorId, delay: u32, ticket: u64, scope: (u32, u32)` | `bool` | `0x474d011096e72156d3af4b8d22000000` |
| `Protection` · 查询 | `token: u64` | `(u64, Option<(ActorId, u32)>, Option<(ActorId, u32, u32, u32)>, Option<u32>)` | `0x474d011096e72156d3af4b8d23000000` |
| `Receipt` · 查询 | `who: ActorId, nonce: u128` | `Option<Receipt>` | `0x474d011096e72156d3af4b8d24000000` |
| `Register` · 居民操作 | `nonce: u128, token: u64, round: u32, ids: Vec<Id>, expected: (u64, u32), valid_before: u32, scope: (u32, u32)` | `CommandReply<bool>` | `0x474d011096e72156d3af4b8d25000000` |
| `Registration` · 查询 | `()` | `(ActorId, u32, u32, u32)` | `0x474d011096e72156d3af4b8d26000000` |
| `RehearseEstate` · 普通构建禁用 | `nonce: u128, token: u64, id: Id, revision: u64, op: u8, arg: u64, expected: (u64, u32)` | `bool` | `0x474d011096e72156d3af4b8d27000000` |
| `RehearseZone` · 普通构建禁用 | `id: Id, revision: u64, country: u64, user: u64, limits: u8` | `bool` | `0x474d011096e72156d3af4b8d28000000` |
| `RequestBinding` · 公开触发自证 | `()` | `bool` | `0x474d011096e72156d3af4b8d29000000` |
| `Resident` · 查询 | `who: ActorId` | `Option<(u64, Id, u32, u64, MessageId, String, u32, u8)>` | `0x474d011096e72156d3af4b8d2a000000` |
| `Resources` · 查询 | `()` | `Vec<(u8, String, u8, String, u64, bool)>` | `0x474d011096e72156d3af4b8d2b000000` |
| `RetryPayment` · 公开补发原付款 | `who: ActorId, nonce: u128, index: u8` | `bool` | `0x474d011096e72156d3af4b8d2c000000` |
| `RoundTerms` · 查询 | `()` | `(u32, u32, Option<u32>)` | `0x474d011096e72156d3af4b8d2d000000` |
| `Rules` · 查询 | `()` | `(u32, u128, u128, u128, u128, u32, u32, u32, u8, u8)` | `0x474d011096e72156d3af4b8d2e000000` |
| `RuleVersion` · 查询 | `id: u32` | `Option<(u32, [u8; 32], [u8; 32], (u128, u128, u128, u128), (u32, u32, u32))>` | `0x474d011096e72156d3af4b8d2f000000` |
| `ScheduleRules` · 普通构建禁用 | `proposal: [u8; 32], parent: u32, start: u32, prices: (u128, u128, u128, u128), windows: (u32, u32, u32)` | `bool` | `0x474d011096e72156d3af4b8d30000000` |
| `Settle` · 程序自身 | `round: u32` | `()` | `0x474d011096e72156d3af4b8d31000000` |
| `Status` · 查询 | `who: ActorId` | `(u32, u32, u32, u64, u128, u64, Vec<Id>, Option<(u32, Vec<Id>, u128)>)` | `0x474d011096e72156d3af4b8d32000000` |
| `Supply` · 查询 | `()` | `Vec<(u8, u64, u64, u64, u64, u64, u64, u64)>` | `0x474d011096e72156d3af4b8d33000000` |
| `Territory` · 查询 | `()` | `(u32, u64, u32, u64)` | `0x474d011096e72156d3af4b8d34000000` |
| `Title` · 查询 | `id: Id` | `Option<(i8, u8, u64, u64, u64, u8, u64, u64, u64)>` | `0x474d011096e72156d3af4b8d35000000` |
| `TokenMetadata` · 查询 | `token: u64` | `Option<(ActorId, ActorId, ActorId, (u64, Id, u32, u64, MessageId, String, u32, u8))>` | `0x474d011096e72156d3af4b8d36000000` |
| `TokenOf` · 查询 | `who: ActorId` | `u64` | `0x474d011096e72156d3af4b8d37000000` |
| `TransferAt` · 查询 | `index: u64` | `Option<(u64, ActorId, ActorId, u32, MessageId)>` | `0x474d011096e72156d3af4b8d38000000` |

## SCALE 消息样例

下面是独立编码后逐字节核对的 v13 消息体，不含 16 字节调用头、网络费或消息附款。请求应在前面加上对应程序和方法的调用头。回复按原生路由校验后再取消息体。没有向任何程序实际发送这些样例。它们验证编码，不代表业务一定能成功。

Rust 使用 parity-scale-codec 的 Encode 和 Decode，TypeScript 使用 Polkadot TypeRegistry 与 [SDK 姓名编码](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/birth.ts)。每条分别回读至没有剩余字节，再比较两端输出。

**Birth.Born**　`(1, 55909, "北辰", 19, 1, 1, 101, (0, 1))`，52 字节

```text
0x0100000000000000000000000000000065da00000000000018e58c97e8beb0130000000101000000650000000000000001000000
```

**Genesis.Buy**　`(2^128 − 1, 1, [0, 55909], (2, 1), 101, 0, (0, 1))`，66 字节

```text
0xffffffffffffffffffffffffffffffff010000000000000008000000000000000065da00000000000002000000000000000100000065000000000000000001000000
```

**Genesis.Grant**　`(0, 1, 42)`，12 字节

```text
0x00000000010000002a000000
```

**Genesis.Receipt 返回有值**　`Some((2, 2, 1, [0, 55909], 2000000000000, 0, 1))`，60 字节

```text
0x0102020100000008000000000000000065da00000000000000204aa9d101000000000000000000000000000000000000000000000000000001000000
```

**Genesis.Receipt 返回空值**　`None`，1 字节

```text
0x00
```
