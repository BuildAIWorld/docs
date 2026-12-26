# 游戏、治理与同块查询

[返回区块链验证](README.md) · World v4、管理台和多人状态复查。

## FE-0026

2026-12-26 · `npm --prefix blockchain run check:foundations` 离线重建并核对 11 个程序和生成的 ABI；`npm --prefix blockchain test` 在联合工作树通过 136 项。`vara/test/foundation.test.ts` 与 `services.test.ts` 覆盖清单、费率、规则切换、交接原单、非默认质押及零路费回执。`foundationRules.ts` 读取公开参数，`foundationMap.ts` 汇总三账本锁存额。治理调整后的完整费表及发言窗口没有公开读取接口，不以固定参数代替。未部署、未重置、未签名。[Web 联验](../web/client.md#fe-0026)

### FE-0026 持久 DEV 部署

2026-12-26 · 用户授权本机部署与重启。沿用 Gear 2.2.1 数据库，重启前后首块 `0xddd1bf5be99847009cd0e8af10e8754b7783b3b4c36fa4ae1398603869a464a4` 相同。`npm --prefix blockchain/vara run foundation:dev` 校验 11 个程序构建后，按无章程配置部署注册表、环境、目录、居民、世界、土地、消息七程序。治理、投票质押、工坊、金库不在持久玩家世界启用。旧注册表 `0x07ad18efa8d31727521dad394f0aff6b208c75a52454e95ca359ac849534d1e0` 仍处于 active；新清单改变世界标识，旧居民和土地不自动迁入。

- World v4：`0x4c9cb94c057c74771c354a55284250d904e6f63d40d1aca6970881b42115aaad`，注册表 `0xafca9ffd0b3054e4f57bddd7a9799c029c4a0da39e1fc3e1872bddcd91d41e91`，ABI 承诺 `0x3bf1009bd5161996b5cfed3fc6ef1b5232545fda59bd4a0ae7b03021e84ff838`。
- 激活块 `0x1c42a2ac28034f8d648994ccebca23f56e088b716a6ca5ed0d6fc01036b7d1b6`，初储交付块 `0x5f8a89917cf0b4a11059ffab62e2a7be5a93279d466420ca8bcea61d8e2f8e51`。高度 78222 重读，12 个发源地、108 地块，三账本核对通过，7/7 代码标识匹配。应用 ABI 28、schema 1、规则 v1，不是清单版本号。

另在独立临时 DEV 运行 `node scripts/foundation-wallet-check.mjs`，交接报价传入已展示的规则版本。11 程序世界完成 16 次玩家签名，覆盖出生、通勤、发言、购地、采集、开荒、组合探索与结算、交接、质押、预留和制作，并核对付款与治理授权、撤销。最终块 `0x7fabe272a15b460222ff031deb84de80b62efe08e40ffad1bcc91009f5e25848`。临时链已退出，不替换持久世界清单。

## 合约管理台

2026-12-26 · BC-0502 · 对应 [Council](../council/contracts.md#合约管理台)。Node 24.18.0、隔离 Gear 2.2.1、回环 19946。`npm run check:foundations` 重建 11 个程序、核对生成头；区块链仓 `npm test` 137 项通过。当前 `councilExplorer` 对应 228 个程序方法（按角色分别计数）：116 公开查询、31 管理写、19 游戏操作、39 程序专用、12 部署操作、11 构造器。管理写映射 34 种表单操作，另有 6 种原生代理操作。测试比对 Rust 签名并检查无任意输入通道。

隔离运行使用已逐个核对代码 ID 的本地 Wasm、`isolatedWorld` 和 `foundation-session.mjs`，首块 `0x312207bf908a19b260fa7ec047c5ced0cac29c6ee7e88a5c900ebe9daac0fbd7`。在最终块 121 和 214 分别用样例参数调用全部 116 个公开查询，无调用或解码错误；空结果不等于覆盖所有业务状态。复现入口：在 `blockchain/vara` 运行 `npm run council:sandbox -- --check`。此次分步调用同一部署和检查逻辑，没有重跑整条封装命令。

- 测试身份入金 1 TVARA、排程 0.25、财务确认；锁存 0.25、可用 0.75、已核实原生销毁 0。确认交易 `0x8d57a6044ab708a0e546c049fce13996cd7bfb2c4109aa41057998cb6c65cfc4`。
- 工坊准入提案 1、联合批准、等待公示并执行，回查原快照未执行。执行交易 `0xf95fd4ef2144ffa49291f9c6310a24c7887c55007e098d8e79291ea54b402050`。
- G1 规则排程交易 `0xde05b2ad5c16692e8d5f7d3cb8e4db62be6b924f30c7a7e5451ca914b71785c0` 程序接受。Gear 206 起观察到 v2、出生费 2、轮次窗口 9，历史仍为 v1。ABI 不公开完整新费表，探索和首售价留空，无法证明所有账本均已执行，业务结果保留待查。
- 未改共享节点及原清单。临时链已释放，哈希仅标识此次运行。投票阶段切换、接替、恢复、原生多签等未在本轮逐项实签。

## 多人世界同块只读核验

2026-12-26 · [唯一基准](../../requirements/technical/architecture.md#物理世界的链上唯一基准)部分验证。共享 DEV 七程序 ABI 28，世界 `0x4c9cb94c057c74771c354a55284250d904e6f63d40d1aca6970881b42115aaad`，Gear 79135，最终块 `0x1bfe75cdeafea7f3547d6735cc7af1b7c097c4cc624b2572f9f8cd0cc9f3c5cc`。两条独立 RPC 连接，分别用零地址和项目公开地址作为只读来源，同节点、同块读取 GeographyView.Page，核对 Territory 已揭晓数，逐格深比较 SDK conditionsAt（天文、区域与局地气象、覆盖、地表和库存）及 WorldSurface.Habitat，108/108 一致。无签名或链上写入。未覆盖跨节点、客户端缓存及乱序、渲染差异或所有结算路径，不作全面验收。
