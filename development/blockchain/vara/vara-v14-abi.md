# Vara DEV v14 目录与出生接口

[兼容的 69 个原入口](vara-v13-abi.md) · [基础协议](../foundations.md) · [验收记录](../../../verification/blockchain/registry.md)

v14 在 Birth 和 Genesis 上各追加一个服务。查询回复路由为 2，原服务仍为 1。构造和旧服务沿用 v13 调用头及消息体，模块版本为 14，账本状态版本 11，出生入口状态版本 4。旧部署继续使用原代码。新世界需绑定三个程序及代码摘要，禁用只凭版本号切换地址。

[构建检查](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/abi.mjs)按两份快照比对 Rust 参数、返回签名、Sails 调用头和出生转发目标。接口快照兼作测试数据。后续变更须单独保留旧解码与历史语义，评审后新增快照。此检查不证明业务语义兼容。

## Birth · Selection

[签名入口](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/birth/src/lib.rs) · [调用头](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/birthHeaders.ts)

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `BornEdition` · 玩家签名 | `nonce: u128, tile: u64, name: String, model: u32, gender: u8, rules: u32, valid_before: u32, scope: (u32, u32), revision: u32, digest: [u8; 32]` | `CommandReply<bool>` | `0x474d01100f7479f7e67c724400000000` |
| `EditionBinding` · 查询 | `()` | `(ActorId, [u8; 16])` | `0x474d01100f7479f7e67c724401000000` |

## Genesis · WorldCatalog

[账本实现](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/catalog.rs) · [调用头](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/genesisHeaders.ts) · [SDK 查询](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/catalog.ts)

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `AuthorizePublisher` · 仅演练治理 | `category: u32, expected: u32, publisher: ActorId, scope: (u32, u32)` | `bool` | `0x474d01106141a8ab7599424b00000000` |
| `BirthEdition` · 查询 | `token: u64` | `Option<(u32, u32, [u8; 32])>` | `0x474d01106141a8ab7599424b01000000` |
| `CatalogInfo` · 查询 | `()` | `(([u8; 32], ActorId), u16, u32, u32)` | `0x474d01106141a8ab7599424b02000000` |
| `EditionOf` · 查询 | `category: u32, number: u32, revision: u32` | `Option<([u8; 32], ActorId, u32, u32)>` | `0x474d01106141a8ab7599424b03000000` |
| `EnrollEdition` · 已绑定出生程序 | `who: ActorId, message: MessageId, nonce: u128, tile: u64, name: String, model: u32, gender: u8, quoted: u32, valid_before: u32, scope: (u32, u32), revision: u32, digest: [u8; 32]` | `bool` | `0x474d01106141a8ab7599424b04000000` |
| `Namespace` · 查询 | `category: u32` | `Option<(ActorId, u32, u32)>` | `0x474d01106141a8ab7599424b05000000` |
| `Publish` · 持当前授权者 | `category: u32, grant: u32, number: u32, parent: Option<u32>, hash: [u8; 32], scope: (u32, u32)` | `bool` | `0x474d01106141a8ab7599424b06000000` |
| `TypeAt` · 查询 | `category: u32, number: u32` | `Option<(u32, [u8; 32])>` | `0x474d01106141a8ab7599424b07000000` |

## 状态与权限

- CatalogInfo 返回世界、协议版本 1、初始人物数 24、已保留或分配的最大类别。范围固定为全域第 1 代，发行域 0。人物使用类别 1。2–9 保留给既有物理和业务类别。新命名空间从 10 连续分配，初始为空。新命名空间仅能登记素材，不会自动产生可交易实例、地形或新的资产权限。
- Namespace 返回当前发布者、授权代次和类型数。AuthorizePublisher 校验旧代次，更换或撤销立即递增。零地址表示撤销。普通构建无授权人。演练版仅限治理角色，拒绝项目收款人、应急、治理与核心程序作为发布者。公告至交接期间冻结目录变更。
- Publish 的 parent 为空时只允许下一个类型号，首版为 1。指定 parent 时核对当前版本，摘要非零且必须发生变化。按合约处理顺序串行提交。TypeAt 返回现行版本和摘要，EditionOf 返回指定版本的摘要、发布者、授权代次与发布高度。摘要为 32 字节不透明承诺，清单规范和实际文件核验尚待实现。
- 旧人物 1–24 原版本为 0，摘要、发布者与高度均用零值表示缺少历史来源。不存在的类别、类型、版本或居民返回 None。旧 Born 仅在当前仍为版本 0 时可受理。更新后必须用 BornEdition 确认当前非零版本与摘要。账本处理时再次核对，过期请求按原付款人退款并记回执。不要把转发成功视为出生成功。
- BirthEdition 按永久居民编号查询原模型、原版本、原摘要。控制权更换、目录换版和撤销发布者均不修改存证。与 TokenMetadata 联读得到原始签名人和消息。归档摘要纳入整个目录和每个居民的版本。尚未接入跨代交接、国家签发域、实物发行或在线素材加载。
