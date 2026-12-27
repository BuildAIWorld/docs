# 直连游戏与消息核验

## Vara 账户标识

[账户展示与复制](../functional/client.md#vara-钱包地址)只适用于明确标为账户的字段。统一由 [Vara SDK](../../development/blockchain/README.md#bc-0617) 校验 SS58 校验和及 AccountId32 长度，接受完整 SS58 或 0x 加 64 位十六进制。比较以 32 字节标识为准。输出 Vara 前缀 137 或带 0x 的小写 Hex。缩写不可用作输入、签名或权限依据。全零值在治理中表示空位，不能据此匹配岗位。

应用不按外形猜测字段类别，不自行编解码。保留扩展原始签名地址及已有链、会话、账户归属与交易校验。网络绑定和权限不能从 SS58 前缀推断。

[返回技术需求](README.md) · [居民互动](../functional/client.md) · [静态游戏架构](../../architecture/overview.md#静态游戏)

## 游戏直连

静态游戏只需公共文件和受信链 RPC，禁止依赖 World Node 的身份、业务 API、会话或连接数。使用独立来源、相对资源路径、可刷新路由和按摘要校验的公开目录，禁入凭据和私人素材。原 Pages 共源展示限制不变。Web 只使用链 SDK，游戏签名不依赖服务器令牌，密钥留在钱包。DEV 仅回环，公共网络仅 WSS，按构建绑定网络、创世哈希、账本、代码、注册关系、模块及版本。没有已核验部署或数据过期则禁写，不将 DEV 地址套入公网。主网仍遵守[冻结评审](../../verification/blockchain/round-4.md#bc-0408-冻结评审)。

## 同格发言的核验顺序

Message 独立部署并固定世界。只接受钱包直接提交的发言，发言人地址取自交易来源。前端通过链 SDK 核实构建所绑定的程序、代码与世界，禁止代签或由客户端填写时间。部署配置的维护与校验见[地址簿方案](../../development/blockchain/deployments.md)。

```text
钱包提交 → Message 检查序号、时限和冷却
                ↓ 请求在场证明
           World 核对地块与位置版本
                ↓ 调用 Resident 核实钱包与控制版本
           World 再查地块与位置版本
                ↓ 返回证明块高与链上时间
           Message 复查时限、序号和冷却 → 记入原地块
```

异步回复必须对应原请求。任一核验失败、超时或并发重放都不得写入。等待身份证明时若已移动，即使后来回到同一格，旧位置版本也不能通过。展示以核验块为准。

旧 Genesis 版本在一次只读请求中同时验证身份、授权与位置。上图对应拆分后的 [Message](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/message/src/lib.rs) 和 [World](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/world/src/social.rs)。另见[独立 Message 联验](../../verification/integration/world.md#独立-message-联验)。

## 读取与断线恢复

订阅最终块、同哈希读状态、合并积压、断线重建和按需补读。禁止每块逐人全表查询。公开文本需限制字节、频率、留存及读取批次，禁止解释为脚本或链接。展示确认以链上业务记录为准。测试网与本机证据分别记录。
