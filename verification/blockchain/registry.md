# Vara 世界注册与初代授权

[规则分级](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/README.md#规则变更分级) · [Vara 落地清单](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/README.md#创世规则分级) · [需求](../../requirements/technical/world-registry.md) · [接口与流程](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/README.md#初代授权流程)

## P4.3 已验证的范围

隔离 DEV v13 仅支持全域第 1 代。世界身份仍是网络创世哈希和初代账本地址。注册中心负责初次授权，世界账本保留产权、资金、订单和规则历史，出生入口只能转发登记。网页原有的 DEV v8 部署保持原状。

| 验证位置 | 通过的检查 |
| --- | --- |
| [注册中心](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/world-registry/src/lib.rs) | 两份确认顺序可交换。缺少确认、登记调用头不匹配、试图覆盖已有确认时不能取得新授权 |
| [账本与出生入口共用的校验](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/binding.rs) | 拒绝非注册中心、错误范围或代次、未来高度和冲突授权。相同授权可重放 |
| [SDK 测试](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/test/world-registry.test.ts) | 核对创世配置、注册中心和两个模块的记录，保留旧版调用头 |
| [本机 Gear 回归](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs) | 单方确认、钱包冒充模块或直接授权、激活前购地均不能建立有效业务。双向绑定后验证代码与权限。重复激活保持初始高度。错误代次的出生、错误范围或代次的购地无效，正常出生及一次首售成功，项目收款增量与订单相符 |

## 与规则账本一起验证

隔离 v13 演练构建通过了 `npm run vara:rules:test` 对应的链上用例。应急账户改价被拒，治理演练账户公告的新费率在第 31234 块生效。已受理的居民转移保留旧价和旧窗口，迟到的旧出生报价退回签名钱包，新报价仅登记一次。首售截止高度、优先期和探索结算均按预期执行。

这次演练的[资金账本](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/README.md#付款与到账)累计入账 10.52 TVARA，其中项目款 2.75、退款 5、锁存 2.77。待结算、应付未发与已验证原生销毁均为 0。锁存部分没有提取入口，不能计作已销毁。

## v14 人物目录上链演练

本机 Gear 使用独立盐创建三个程序，网页默认部署仍为 DEV v8。[演练脚本](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs)通过以下检查，接口见 [v14 快照](../../development/blockchain/vara/vara-v14-abi.md)。

- 先用原入口登记人物 19。治理授予人物目录和新类别 10 的发布权限。应急账户授权、其他钱包发布、保留类别 2、错误代次、越号和覆盖旧版本均未生效。
- 追加人物 25、更新 19，独立查询类别 10 的首条发布者、授权代次和高度。原始 19 保留版本 0。用 25 第 1 版出生，更新至第 2 版后，出生存证仍返回第 1 版和原摘要。
- 撤销权限后无法追加 26。迟到的第 1 版出生请求退回 1 TVARA，已核对原付款人的到账证据。最终只有两名居民，项目账户增加 1 TVARA。演练未产生真实模型文件或原生销毁证明。
- [Rust 回归](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/catalog.rs)还覆盖撤销后向同一地址重新授权、过期授权重放、历史缺失拒绝归档与目录纳入检查点。

普通构建在另一隔离世界拒绝授予发布权。注册、激活前拒绝写入、重复激活、旧代次拒绝、原入口出生和首售回归通过。两组测试都按同一最终高度重新核对注册中心、账本和出生入口代码，均匹配本机构建。网页默认 DEV v8 仍为 1 名居民、108 个已揭晓地块。下表仅用于本次本机复核，不能作为正式部署配置。

| 构建 | 初次授权高度 | 账本代码摘要 |
| --- | --- | --- |
| 普通 | 33452 | `0x0f5250af79f588a546e1f2aeba06f370b06f93bc0cdb940c09426cbd9cb175c8` |
| 演练 | 33383 | `0xfdfdcb6e2c5a07c2dda132bb8c7fe5a5086c8c1539deb786e400f95ee76ec4d0` |

## 目录扩展的离线验证

[P4 目录模型](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/tests/p4/catalog.rs)按[目录需求](../../requirements/technical/world-registry.md#类型素材与实例)验证了三组场景。从 `blockchain/vara/contracts/genesis` 执行 `cargo test --locked --test p4 catalog::` 可复测。

- 地形类型从 10 种追加到 20 种，保留旧摘要和物理类别，拒绝跳号、覆盖、越权和未知类别。
- 人物 19 更新外观后保留原存证。追加人物 25 不增加居民人数。素材发布者不能签发实例，新请求不能使用未知或过时的版本。
- 一种护照封面可签发 100 本证件。跨国独立计数，换封面不清空领证记录，重复领证和序号溢出均拒绝。

模型假设调用者与居民身份已经验证，未模拟钱包签名和真实存储节点。**v13 的 Wasm 与 SDK 仍固定 24 种人物**。v14 已在演练中追加素材，但尚未实现业务合约的独立发行授权、在线素材取回与核验、护照接入新大陆或跨代目录交接。现有素材发布进度另见[素材实现清单](../assets/assets.md)。

## 复测

本机 Vara DEV 节点运行时，从仓库根目录依次执行 `npm run registry:test -w @myaiworld/vara`、`npm run catalog:test -w @myaiworld/vara` 和 `npm run vara:rules:test`。脚本构建三个程序，用随机盐新建测试世界。不要与其他链上测试并行使用同一批签名人和收款账户。运行 `npm run check` 另测 SDK 和应用兼容性。

## 还没有的保证

- 初始清单和构建来源需要可信。SDK 在同一最终区块核对三个程序的实际代码和初始化状态。部署地址本身不证明构造参数，也不能替代正式创世配置审核。
- 授权消息异步送达。注册中心已发布授权，不保证两个程序都已收到。未收到的程序拒绝新单，SDK 在三方记录一致前拒绝接入。可重发同一授权。
- 普通构建未启用正式治理或应急账户。没有通用改地址接口。P4.4 的独立工坊范围见下，主账本与跨分区承载仍待评估。当前没有升级或迁移现有世界。

## 第三轮治理与产出继任

[第三轮 DEV 验收记录](round-3.md)已归档。当前实现差距见[第四轮验收基线](foundations.md#第四轮验收基线)。
