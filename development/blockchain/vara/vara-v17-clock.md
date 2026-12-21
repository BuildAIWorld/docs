# Vara DEV v17 加速世界时钟

本文保留 v17 历史公式。新世界使用 [v18 纯区块时钟](vara-v18-clock.md)，下方交易期限对照仍适用。

[环境协议](../climate.md) · [v16 消息格式](vara-v16-abi.md) · [合约](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/world-registry/src/sky.rs) · [回归记录](../../../verification/blockchain/foundations.md)

## 玩家节奏

新世界每 560 个 Gear 区块完成一次昼夜。按 DEV 每块 3 秒的目标间隔，玩家可在 28 分钟内看到一个完整周期。参考[《我的世界》官方生存指南](https://www.minecraft.net/en-us/article/how-survive-your-first-night-minecraft)约 10 分钟的白天和[《泰拉瑞亚》官方百科](https://terraria.wiki.gg/wiki/Dawn)的 24 分钟昼夜、15 分钟白天。Vara 保留纬度与季节造成的日长变化。北侧原点在至日附近白天约 11 至 17 分钟，赤道昼夜各约 14 分钟，极昼极夜仍成立。

选 28 分钟还有一个原因。按稳定出块估算，一天后同一时间上线，已经过 51 个完整周期和 12 分钟。玩家即便每天固定时段上线，也会遇到不同天色。多人共享同一高度下的世界时间，个人休息、离线和改动设备时间都不能跳过夜晚。

| 模拟量 | 区块 | 按目标出块速度折合现实时间 |
| --- | --- | --- |
| 一个游戏小时 | 平均 23⅓ 块 | 70 秒 |
| 一个游戏日 | 560 块 | 28 分钟 |
| 北半球春季、南半球秋季 | 约 51931 块 | 约 43 小时 17 分钟 |
| 北半球夏季、南半球冬季 | 约 52446 块 | 约 43 小时 42 分钟 |
| 北半球秋季、南半球春季 | 约 50324 块 | 约 41 小时 56 分钟 |
| 北半球冬季、南半球夏季 | 约 49834 块 | 约 41 小时 32 分钟 |
| 一个回归年 | 平均 204535.632 块 | 约 7 天 2 小时 27 分钟 |

## 版本与计算

保留原 90 个入口的签名、调用头和 SCALE 格式。账本状态版本 12、出生入口状态版本 4 沿用旧值。世界时钟版本通过 EnvironmentManifest 返回，受注册程序代码与世界身份约束。接入时先核对部署版本、时钟版本、起源和激活高度。任何组合不符都应拒绝读取。

| 部署 | 时钟版本 | 一个游戏日 | 每块 3000 毫秒字段的含义 |
| --- | --- | --- | --- |
| v16 | 1 | 28800 块 | 链的目标间隔，世界按等速推进 |
| v17 | 2 | 560 块 | 链的目标间隔，世界时间由高度差按比例换算 |

使用首次授权高度 H0 和其链上毫秒时间 T0。v17 在高度 H 的 SkyAt 世界毫秒为

```text
T = T0 + floor((H − H0) × 86400000 / 560)
```

先拒绝早于 H0 或超过当前高度的输入。高度差转 u64 后乘以一日毫秒数，从起点做一次整数除法，最后检查加法溢出。每块跨越 154285 或 154286 游戏毫秒。经过 7 块（约 21 秒）恰好推进 18 游戏分钟，经过 560 块（约 28 分钟）日内时间回到起点，年内相位推进一天。全年保留 365.2422 游戏日，四季、昼夜和日长使用同一个 T。不要先把每块或每年取整再累加。

## 时间边界

- 加速只作用于环境。SkyAt 返回的世界时间仅用于日照与季节。出生记录保留受理高度和所在块的链上时间戳。交易与审计按原链上证据回查。报价截止、竞探窗口、优先购买期、交接、治理和安全延迟继续按原区块数执行。
- 停块期间不推进，恢复后按高度继续。显示可在相邻确定状态间平滑插值。交易不能把客户端插值当作链上时间。日后农业、天气、生产等业务须明确采用哪套时间。
- 时钟属于 L0。没有管理员调速、跳时或重新锚定接口。v16 保留原速。v17 仅用于新建独立世界，不把旧世界历史重新解释为加速时间。

## 链上期限对照

[Vara DEV 实测](../../../verification/blockchain/foundations.md#时间口径核对)的目标间隔为每块 3 秒。下列数值是当前默认规则或注明的演练参数。显示时按所在世界对应版本取值，不能把表中的默认值硬编码为受理条件。除原生代理外，表中高度均为 Gear 合约高度。

| 用途 | 区块数 | 预计现实用时 | 起算和截止 |
| --- | ---: | ---: | --- |
| [竞探登记](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/rules.rs) | 8 | 24 秒 | 首笔受理开轮。到截止高度不再登记 |
| [竞探结算与超时](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/lib.rs) | 再 8，合计 16 | 再 24 秒，合计 48 秒 | 后一窗口内可结算。到第二窗口终点仍未结算才可请求超时退款 |
| [探索者优先购买](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/exploration.rs) | 200 | 10 分钟 | 实际揭晓时起算。到期解除优先限制 |
| [付费报价](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/genesis.ts) | 默认 120 | 6 分钟 | SDK 生成报价时计算截止高度，合约受理时复核。规则切换等条件可提前使报价失效 |
| [一次性控制证明](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/identity.rs) | 1–120 | 3 秒至 6 分钟 | 批准时检查剩余期限，到期禁止消费 |
| [居民交接](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/transfers.rs) | 600 | 30 分钟 | 提案受理后开始。若有保护等待，签收等待包含在有效期内 |
| [保护设置](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/security.rs) | 启用时 1–300，变更确认窗口 600 | 3 秒至 15 分钟，确认窗口 30 分钟 | 变更先等旧配置的延迟，再进入确认窗口。未设保护时无需等待 |
| [工程与挂牌交割演练](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/assets.rs) | 100 | 5 分钟 | 订单有效期，到期可清理 |
| [规则与继任公告演练](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/lifecycle.rs) | 公告 12，继任停写窗口 1200 | 36 秒，停写窗口 1 小时 | 规则至少提前公告，继任另有停写核对窗口 |
| 应急暂停演练 | 1–120，结束后冷却 120 | 3 秒至 6 分钟，冷却 6 分钟 | 同一模块冷却期内不能再次暂停 |
| [项目财务 Pure Proxy](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/project-control.mjs) | 30 个原生链块 | 1 分 30 秒 | 从原生链公告高度计算，按原生运行时核对 |

演练治理的范围为竞探 4–32 块（约 12–96 秒）、优先购买 50–1000 块（约 2 分 30 秒至 50 分钟）、交接 600–2400 块（约 30 分钟至 2 小时）。已受理订单按原规则。到期意味着满足相应条件，实际执行、退款到账与最终确认还需等待消息处理。

### 历史、未来与游戏日历

- **历史**保留执行高度、消息与可核实的区块证据。按同一最终块读取 Gear 高度与原生链高度。发生时间取所在块的[链上毫秒时间戳](https://docs.rs/gstd/2.2.1/gstd/exec/fn.block_timestamp.html)，由链上[时间戳机制](https://docs.rs/pallet-timestamp/latest/pallet_timestamp/)约束。跨程序消息的发起块、受理块及到账块可能不同。区块数据不可用时不能用平均间隔反推精确日期。
- **未来**用同类高度计算剩余块数，再乘以该网络的目标间隔估算。示例为“截止 Gear #34200 · 还剩 200 块 · 约 10 分钟”。到期按合约受理高度判断，链上状态未更新时不可根据设备时间提前显示成功。
- **环境**使用首次授权块的时间戳确定初始昼夜与季节，之后只按 Gear 高度差推进。SkyAt 返回的毫秒数不能当作现实日期。现实时间可用于登录挑战、会话、缓存与动画，这些链外计时独立于合约。
- **历史兼容**旧[护照程序](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/src/lib.rs)仅保存签发时间戳，[回执查询](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/passportReceipt.ts)据此定位原生块。新证件必须另存受理高度和消息标识，出生事实只从居民账本读取。
