# 通勤与探索实现进度

2026-12-20 · [文档导航](../../README.md) · [产品规则](../../requirements/functional/land/frontier.md) · [技术方案](../../development/blockchain/frontier.md)

## 已有合约行为

[网格](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/grid.rs)限制首期全部 65,536 格揭晓后才能向外围扩散。[竞探](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/exploration.rs)按共边判断可探索性，容量末轮按随机输入分配剩余名额。外框只用于定位，不会自动补齐。[v23 到场规则](../../development/blockchain/vara/vara-v23-abi.md)要求全批目标与居民当前位置或本次抵达格组成四邻连通图。见[最新回归](rounds-1-2.md)和[接口](../../development/blockchain/vara/vara-v24-abi.md)。旧客户端入口在新实例拒绝并退附款。

## 已完成的独立算法

[链外规划模块](https://github.com/BuildAIWorld/packages/blob/b1b2e0d4f0c242f9ec171713cbe8e8ea7d9c50a4/game-core/src/frontier.ts)按已知格进入费用和链上开放前沿求最低路费，支持指定终点、同批共同出发格、手选路线复算。[路径协议](https://github.com/BuildAIWorld/packages/blob/b1b2e0d4f0c242f9ec171713cbe8e8ea7d9c50a4/protocol/src/route.ts)负责最终路径的两位方向编码与回放。第一版统一使用 Dijkstra，旧海拔试验费表仅用于离线验证。金额拆分用于预测回执，不产生扣款或链级销毁。

[单测](https://github.com/BuildAIWorld/packages/blob/b1b2e0d4f0c242f9ec171713cbe8e8ea7d9c50a4/game-core/test/frontier.test.ts)覆盖 512 种小图权重组合、绕行、重复进入、断开区域、首期接缝、登记被拒和超时。[协议测试](https://github.com/BuildAIWorld/packages/blob/b1b2e0d4f0c242f9ec171713cbe8e8ea7d9c50a4/protocol/test/route.test.ts)覆盖字节顺序、越界和非法编码。链上回归用同一方向编码和回放，不将离线估价当作合约承诺。

## 地表与气候

**[DEV v18 已实现加速时钟与日照](../../development/blockchain/vara/vara-v18-clock.md)。** 注册中心可由公开坐标与区块高度重算昼夜、当地季节和日长。[DEV v19 原始地表](../../development/blockchain/vara/vara-v19-abi.md)使用共享角点、海平面和高差判定，旧字段 1、2 代表干燥平坦的低地和高原。[DEV v22](../../development/blockchain/vara/vara-v22-abi.md) 可读公开区域天气和已揭晓格的局地气温、雨雪、积雪、湿润、地冻和水面结冰。现有[坐标编码](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/coordinates.rs)保留首期格号，允许扩展到有符号外围坐标。

[P6 需求](../../requirements/functional/world/climate.md)及[合约草案](../../development/blockchain/climate.md)已列出分层、时钟和验收条件。[空间测试](foundations.md#v19-空间与原始地表)覆盖共边、起点筛选和天然资源预算。[气候验收](foundations.md#v22-气候与覆盖)记录模拟与临时链验证范围。起点经济公平性和正式链成本尚未验证。文档算例不构成经济授权。

## v23 合约验收

下列计量与抽样是增加连续选格、小湖和历史回放之前的版本记录。

| 范围 | 证据 |
| --- | --- |
| B0 状态归属 | [服务与权限](../../development/blockchain/vara/vara-v23-abi.md#状态归属和程序边界)把受理、移动、竞探、环境与资金分开。世界内位置和登记由同一程序在一条消息内处理 |
| B1 位置 | 出生时版本 0。130 次往返跨三个索引页，重放旧付款键始终只记一次。交接不重置位置，检查点拒绝被篡改的行程和控制版本 |
| B2 逐步验路 | [单测](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/travel_tests.rs)覆盖首期接缝、256 次不重复进入、重复往返、未知中转、边缘越界、非零尾位、步数和金额错误。[费表阈值](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/contracts/genesis/src/mobility.rs)独立验证水陆、岸带和森林优先次序 |
| B3 组合登记 | 受理时冻结出发地和版本。争抢、轮次过期、目标重复、暂停、超时、改价测试分别核对行程与资金。测试在第 2 块安排第 14 块改价，相隔 12 块（约 36 秒），已受理订单保留旧价。旧报价在生效高度拒绝 |
| B4 隔离回归 | [原生签名脚本](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/travel-check.mjs)覆盖旧 Register 失效、历史快照、并发旧位置、重复 nonce、组合退款到账和满轮延迟结算。脚本仅用 DEV 密钥，未接浏览器钱包 |

首轮 8 人竞争 4 格，探索预付 0.08 TVARA，实收及退回各 0.04 TVARA。登记后再移动，原轮仍按抵达快照结算。第二轮 8 个不同边界各揭晓 1 格，第三轮从新位置各揭晓 3 格。已知格数 108 → 112 → 120 → 144。每轮默认登记期 8 块（约 24 秒），超时可清退的边界为开轮后 16 块（约 48 秒）。通勤没有另计等待时间。

### 临时链计量

[注册回归](https://github.com/BuildAIWorld/blockchain/blob/2b7656bae2c8806648fd4f8346d9cef78b0cb9df/vara/scripts/genesis.mjs)使用[核对过代码哈希的 v23 账本](foundations.md#v23-位置与边界探索)。世界程序 `0x292294e1a7a3cccd3d05883f0cf4de6e028ecf9c92c93c24e1aec24221315bbd` 只用于临时链。以下为 Gear 在各次提交前给出的单条消息 min_limit，开轮包含预约延迟结算。每个用例均有随后真实提交的终态核对。

| 输入 | 预估最低 gas |
| --- | ---: |
| 256 步返回原地，两个目标不共用同一边界，拒绝登记并退款 | 7,206,324,273 |
| 256 步返回原地，登记 1 格并开轮 | 29,953,285,255 |
| 通勤 1 步，登记 3 格并开轮，随后共 8 人登记 24 个不同目标 | 24,284,101,182 |

用户消息预算 48,000,000,000 gas，自消息预算 22,000,000,000 gas。三轮均自动结算，未调用清退。满轮数值只测首笔开轮消息，不代表整轮总成本。最长路径链测使用往返路径，256 个不同落点通过 Rust 测试，未验证大规模历史状态下的最坏访问成本。

高度 721（距世界起点 639 共 82 块，约 4 分 6 秒）回查资金总账。业务附款共 17.4852 TVARA，项目收款 8.5、退款 0.06、锁定 8.9252，未结算与待付款均为 0。锁定含出生与首售 8.5、成功揭晓 36 格的探索费 0.36、通勤费 0.0652。已证明销毁为 0。此例中居民 1 抵达格 11299 时版本为 3，登记格 11300 后移动到 11298，版本为 4。原目标落选，退 0.01，保留已发生的路费 0.0001 TVARA。

### 换钱包回归

独立临时世界 `0xa8133d6c4b255e7d1554d14a83cb3a91ffe3c7e17eaf3cc2eb04a01b865a4dee` 的程序哈希与注册回归一致。两名居民从格 12066 移动至格 12322 并竞探。居民 2 购买、采集、整备并持有出生格，第三位居民可在这块私人地出生且不获得产权。随后居民 2 更换控制钱包。旧钱包无法继续移动或采集，新钱包能从格 12322 回到格 12066。两段行程控制版本分别为 1、2，位置版本连续。原始出生存证、持有土地、整备状态与库存核对通过，资金未结项为零。

### 原貌抽样

在 contracts/genesis 运行 `cargo test --release --locked --lib survey_spread_and_resources -- --ignored --nocapture`。按 32 个种子各取 16 个分散的 256 × 256 窗口，包括首期窗口。共 33,554,432 格。32 次创世均成功。每个首期窗口按共边计算，最大连续可出生区域为 24,172 至 64,380 格。这里测量的是自然地表，实际开局只有 108 格已揭晓。

| 地表 v2 现有分类 | 样本比例 |
| --- | ---: |
| 平坦低地 | 56.56% |
| 平坦高原 | 4.02% |
| 岸带或中等坡度 | 8.24% |
| 高差超过 40 分米 | 4.05% |
| 海洋 | 24.51% |
| 河湖 | 2.61% |

天然森林值达到 250 的陆地平均木材 16.38，其他陆地 7.58。高差超过 40 分米的陆地平均矿石 5.91，平坦低地 4.29。水域木材全部为零，536,931 个海格有矿，19,684,668 格林矿共生，12,470,994 格无矿。使用固定测试扰动，未扣总池或套用发源地最低储量。真实揭晓另核对全局资源守恒。

旧版抽样可出生地形约 60.58%。[目标分布](../../development/blockchain/frontier.md#3-连续地形生成)中的平原、高原、河谷及盆地合计 45%，二者口径不同。现有分类合并岸带和缓坡，无法把河谷从平地中精确拆出。模拟提示平坦用地偏多，正式创世前须单独校准。最新筛选与结果见[前两轮复核](rounds-1-2.md)。

## 剩余边界

[第四轮复测](round-4.md#bc-0406-物理规则)覆盖单账本跨区末轮顺序、超时退款义务与大样本地形。未验证多账本容量、真实到账或正式选种。

- 路费全额隔离，链级销毁凭证仍为零。流域与水位、正式费表、隐藏揭晓与抗操控随机源尚未冻结。
- 默认网页为旧部署。后续再做位置恢复、分段签名、地图路线、3D 渲染与历史回放。同批可登记连通的未知格，不能将未知格当作通勤路径。
- 第三轮核对治理权限和真实程序继任，包括未结探索、历史路径、旧钱包失权和锁定资金。
