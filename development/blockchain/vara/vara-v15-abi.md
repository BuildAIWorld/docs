# Vara DEV v15 居民身份协议

[基础协议](../foundations.md) · [合约实现](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/identity.rs) · [调用头](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/genesisHeaders.ts) · [验证与限制](../../../verification/blockchain/foundations.md)

Genesis 追加第 3 个服务，保留 [v13 主服务](vara-v13-abi.md)与 [v14 目录和出生服务](vara-v14-abi.md)。三个程序共 88 个入口。账本状态版本 12，出生入口状态版本 4。Deployment 15 是整套部署版本，身份服务自身协议版本 1。消息仍带 16 字节头，查询回复路由为 3。旧世界不会自动迁入。

- `ResidentRef = (([u8; 32], ActorId), u32, u64, u64)`。依次是世界（网络创世哈希、永久起源）、居民类别 1、全域发行域 0、非零居民编号。即使两个世界的居民编号相同也不能混用。跨合约保存完整引用，钱包只代表某一代的控制人。
- `Proof = (ActorId, [u8; 32], u32, MessageId)`。依次是指定核验者、挑战摘要、排他截止高度、批准消息 ID。ActorId 和 MessageId 各占 32 字节。写入必须零附款，绑定全域第 1 代 `scope = (0, 1)`。金额、签名和资产权限不通过该结构传递。

## Genesis · ResidentIdentity

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `ApproveProof` · 控制人 | `subject: ResidentRef, expected: (u64, u64), audience: ActorId, challenge: [u8; 32], valid_before: u32, scope: (u32, u32)` | `bool` | `0x474d01102320d6834442404a00000000` |
| `BirthOf` · 查询 | `subject: ResidentRef` | `Option<(ActorId, ActorId, ActorId, (u64, u64, u32, u64, MessageId, String, u32, u8), u32, [u8; 32])>` | `0x474d01102320d6834442404a01000000` |
| `ChangeAt` · 查询 | `subject: ResidentRef, version: u64` | `Option<(u64, u64, u128, u64, ActorId, ActorId, u32, MessageId)>` | `0x474d01102320d6834442404a02000000` |
| `ConsumeProof` · 指定核验者 | `subject: ResidentRef, version: u64, grant: MessageId, challenge: [u8; 32], scope: (u32, u32)` | `bool` | `0x474d01102320d6834442404a03000000` |
| `ControlOf` · 查询 | `subject: ResidentRef` | `Option<(ActorId, u64, u64, u8, [u64; 2])>` | `0x474d01102320d6834442404a04000000` |
| `IdentityInfo` · 查询 | `()` | `(([u8; 32], ActorId), u16, u32, u32)` | `0x474d01102320d6834442404a05000000` |
| `ProofOf` · 查询 | `subject: ResidentRef` | `Option<(u64, u64, Option<Proof>)>` | `0x474d01102320d6834442404a06000000` |
| `ResidentOf` · 查询 | `wallet: ActorId` | `(Option<ResidentRef>, Option<ResidentRef>)` | `0x474d01102320d6834442404a07000000` |
| `RevokeProof` · 控制人 | `subject: ResidentRef, version: u64, grant: MessageId, scope: (u32, u32)` | `bool` | `0x474d01102320d6834442404a08000000` |

## 控制权、历史与资产

IdentityInfo 返回世界、协议版本、居民类别和证明最大有效块数。ResidentOf 返回当前持有与原始出生两项独立索引。原钱包转出后仍然用过出生名额，可以再次接收居民。接收者持有期间不能出生，单纯接收不消耗其原始名额。每个钱包同时至多持有一人。居民转移不影响出生事实，不自动获得国籍。

BirthOf 返回原签名人、出生时账本、出生入口、原始记录、模型版本和摘要。原始记录依次为居民编号、地块、区块、毫秒时间、原消息、姓名、模型号、性别。版本 0 的全零摘要保留历史缺失语义。ControlOf 返回当前持有人、控制版本、保护配置版本、交接冲突位、库存（木材、矿石）。冲突位 1 表示竞探或登记未结，2 为工程或产权交割未结，4 为保护变更未结，8 为有效交接提案。位可叠加。零值不代表已经通过权限、暂停或时间检查。

控制版本 1 对应出生。每次成功签收追加一条交接记录。ChangeAt 按新版本查询全局序号、提案号、原付款订单 nonce、交接时保护版本、前后持有人、签收高度和签收消息。版本 1、未知版本和错误引用返回 None。按原付款人和 nonce 联查 Order、Receipt。地块产权与发现者按永久编号核对 Page，付款、退款与历史回执沿用原付款人。归档复核双向索引、出生原版、交接顺序、付款回执和最终持有人。

## 一次性控制证明

1. 核验者给出与本次用途、请求和有效期绑定的唯一非零挑战摘要。控制人核对核验者地址与内容后用当前控制版本、上次批准序号（初始 0）提交 ApproveProof。只允许一条未过期证明，有效期 1–120 个 DEV 块。不能覆盖未到期的证明。
2. ProofOf 返回当前控制版本、累计批准序号和未过期记录。读取到记录不能当成核验成功。指定核验者本人或程序必须发送 ConsumeProof，提交控制版本、原批准消息 ID 与挑战摘要。合约按真实发送者在处理时核验，通过后清空记录。核验者必须检查可信账本的对应成功回复，不能使用模拟查询代替链上消费。
3. 控制人可用 RevokeProof 撤销指定记录。提案期间、相关应急暂停及继任公告期间禁止签发与消费，仍可撤销。撤销交接后，未撤销且未过期的证明可继续使用。签收清空原证明并递增控制版本。已封存账本禁止任何证明写入。批准序号不因撤销、消费或换手而清零。
4. 证明仅说明受理当时的控制关系。异步回复送达时持有人可能已变。它不构成资产处置、通用委托、跨程序原子锁、登录会话或可转让证件。今后的资产写入仍须由权威账本按当前版本和业务权限核验。挑战与消息均公开，禁止包含秘密或隐私原文。

## SCALE 编码回归

下面两组十六进制只含参数。第一组为 84 字节的 ResidentRef，网络填 04，起源填 03，居民编号取 u64 最大值。第二组为 ConsumeProof 的完整参数，控制版本取 u64 最大值，批准消息填 05，挑战填 09，作用域为全域第 1 代。极值仅测试编码，不能凭此认定存在对应居民。

```text
0x04040404040404040404040404040404040404040404040404040404040404040303030303030303030303030303030303030303030303030303030303030303010000000000000000000000ffffffffffffffff
0x04040404040404040404040404040404040404040404040404040404040404040303030303030303030303030303030303030303030303030303030303030303010000000000000000000000ffffffffffffffffffffffffffffffff050505050505050505050505050505050505050505050505050505050505050509090909090909090909090909090909090909090909090909090909090909090000000001000000
```

[Rust](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/identity.rs) 与 [TypeScript](https://github.com/BuildAIWorld/blockchain/blob/main/vara/test/resident-identity.test.ts) 各自编码并比对。调用时在第二组前拼接上表的 ConsumeProof 调用头。
