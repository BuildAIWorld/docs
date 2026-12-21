# 基础世界第三轮 DEV 验收

[完成归档](../README.md) · [当前阻断项](foundations.md#第四轮验收基线)

## 第三轮治理与产出继任

[创世与治理原则](../../requirements/technical/world-registry.md) · [v25 接口及联调清单](../../development/blockchain/vara/vara-v25-abi.md) · [合约分级](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/README.md)

### 本轮边界

第三轮在临时 DEV 链创建有章程的独立世界。世界主账本固定在第 1 代。工坊产出的第 1 代和第 2 代使用两个不同地址、同一受审代码。交接只包含已签发工具的衍生产出，没有复制任何地权、天然资源、投票质押或原生锁存余额。普通世界只有创世清单。原网页部署未更新。

| 验收场景 | 已核对的行为 |
| --- | --- |
| G1 启动 | 创世显式指定兼任。非创始人不能代签，公示前不可执行，执行重放不多发。根只接受已承诺的工坊程序自证 |
| 技术换签 | 原审核人提名、接收人签收。技术代次递增，旧提案执行失效，世界阶段保持 G1。时间、钱包数和换签都不能自动推进世界阶段 |
| 居民独立交接 | 两位居民分别质押和登记，提前取回失败。居民直接发起并完成 G1 → G2 → G3，重复投票不重复计数。G2 不认旧创始人代签。G3 的技术批准和居民表决指向同一项执行内容 |
| 撤销与退出 | 采集 4 木材，工坊制作消耗 2。剩余 2 进入第二笔预留。委员会通过撤销，失效授权不能再消耗，原工具保留，任意人可触发按原居民退料 |
| 第一次交接 | 有未清订单，旧端拒绝封存。到达截止块后公开触发取消，旧端恢复写入，新端无权写。退料后库存 2、托管 0、已消耗 2 |
| 第二次交接 | 新决议产生另一候选地址。逐项核对领取期次和余额，旧端不可逆封存，注册中心登记后启用新端。重发封存和重复领取都不重记。旧端历史余额 1，新端继承后只新增 1，合计可用 2 |
| 保留主账本 | 交接前创建含实际路费的往返行程与探索。交接前后核对位置版本、行程、登记与订单原文、路费分账、资金总账。主账本的原签发序号与控制权仍是唯一依据 |

### 构建与回归

- 普通构建通过创世账本 83 项、P4 模型 11 项、注册中心 13 项、工坊 5 项、出生 2 项。rehearsal 和 workshop 两种隔离构建各通过账本 66 项和 P4 模型 11 项。原貌大样本测试在优化构建中单独通过。仓库 `npm run check` 通过 135 项测试。
- 使用 [Gear 上传预检](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/check-world-wasm.mjs)核对普通、rehearsal、workshop 三份创世程序。优化后分别为 303383、305759、304964 字节，构造调用均通过节点模拟。后续扩展优先使用独立程序，发布评审需重新测量最终构建的大小和执行成本。

### 本次隔离实测

两次演练使用独立世界和相同的质押程序代码。以下高度为临时链的 Gear 块号，按每块约 3 秒估算。节点已关闭，复跑时以当次地址与高度为准。

- 第二个世界逐案按序号查询并独立重建 5 份提案的签署原文。第 4 案在第 501 块执行，因订单尚未清算不能封存。第 541 块到达截止点，经过 40 块（约 2 分钟），随后公开取消并退料。
- 第 5 案在第 565 块执行。第 571 块起停写，相隔 6 块（约 18 秒）。普通钱包提交真实提案编号仍不能冒充旧端封存或直接启用新端。注册中心记录第 579 块封存，距执行 14 块（约 42 秒）。复查 Writer 代次为 2，两端状态、余额、历史及主账本对照均通过。
- 第一个世界的两笔 1 TVARA 质押均已锁满 300 块（约 15 分钟）。两个原付款地址分别连续请求两次取回，最终两者原生余额均增加，质押程序余额合计只减少 2 TVARA，两份锁定记录均清空。

### 复测与发布前检查

本地节点上按顺序执行 `npm run governance:test -w @myaiworld/vara`。它会构建新实例，并通过[准入](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/governance-check.mjs)和[继任](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/succession-check.mjs)脚本核对状态。演练路径使用本地公开测试密钥，只允许 Development 网络。可另在 blockchain/vara 运行 `node scripts/genesis.mjs --smoke --governance --withdraw`，等待两份质押到期并检查[原付款账户余额](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/bond-check.mjs)。时间按本机每块约 3 秒估算，300 块约 15 分钟，锁定期与交接演练重叠。

- [注册中心单测](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/world-registry/src/governance.rs)覆盖摘要变更、过期、签收、预签堆积、零参与、控制版错误、同一居民重复、跨轮失效和旧阶段权限。技术签名不能替代居民票。没有人提交代码时，需求只能留在待实现列表。
- [工坊单测](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/workshop/src/succession.rs)覆盖相同总量下的余额互换、重复或改写领取历史、截止块、迟到确认、激活乱序、重复和旧程序不可恢复。未模拟公共网络长时间分区、永久数据损毁或任意代码之间的数据转换。
- **发布阻断。** 两席、两票、公开测试钱包及固定锁期仅用于验证流程。仍需确定创世公示的资格、独立性、活跃度、参与率、质押、失联恢复和多签轮换规则。尚未实现通用治理提案、任意新程序准入、跨 Region 多写入方、主账本继任和大规模分批核对。封存后目标永久失效尚无恢复机制。不可把工坊样例用于迁移原生资金。
