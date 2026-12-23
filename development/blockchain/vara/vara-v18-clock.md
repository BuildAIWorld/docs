# Vara DEV v18 · 区块时钟与现实日期

[时间规则](../../../requirements/technical/protocol-foundations.md#链上时间的统一口径) · [环境公式](../climate.md#3-区块时钟与天气输入) · [交易期限对照](vara-v17-clock.md#链上期限对照) · [验收](../../../verification/blockchain/foundations.md#v18-纯区块时钟)

## 世界日历

[注册中心](https://github.com/BuildAIWorld/blockchain/blob/6852d7b650eb0340dffa4eea5e1b6b6f6217be11/vara/contracts/world-registry/src/lib.rs)首次核验两份证明并成功授权时固定 Gear 高度 H0。时钟版本 3 在 H0 从零开始，北半球春分，南半球秋分。X = 0 的当地游戏时间为 06:00。真实部署日期、所在时区、激活时间戳缺失或补发授权都不会改变初始相位。

```text
世界已过毫秒 T = floor((H − H0) × 86400000 / 560)
年内相位       = T mod 31556926080
```

[SkyAt](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/world-registry/src/sky.rs) 仅接受 H0 至当前执行高度，含两端。以 u64 计算总高度差乘积，最后一次取整。相同坐标、相同高度差在版本 3 中得到相同天色。停块时世界时间暂停，恢复后不补现实经过的时长。

| Gear 高度差 | 游戏进度 | DEV 目标间隔下预计现实用时 |
| --- | --- | --- |
| 1 块 | 约 2 分 34 秒 | 约 3 秒 |
| 7 块 | 18 分钟 | 约 21 秒 |
| 560 块 | 1 游戏日 | 约 28 分钟 |
| 平均 204535.632 块 | 1 回归年，首次跨年在第 204536 块 | 约 7 天 2 小时 27 分钟 |

## 出生与其他事件

- [出生入口](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/birth/src/lib.rs)转发请求。[账本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/lib.rs)实际受理时读取 Gear 高度，校验截止、暂停和规则版本。[出生记录](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/residents.rs)保留这一高度、同块的链上 Unix 毫秒和原始消息 ID。签名、转发、受理和最终确认可以发生在不同块。
- 显示现实生日时读取该记录的链上日期，按选定时区格式化。时间戳缺失时可用同一最终块的链上证据补查，无法核实时仅显示高度。禁止从平均块时推算历史生日。展示出生时的游戏季节可查询出生格与受理高度。没有引入新的年龄或生日奖励规则。
- 期限按对应高度比较。未来剩余时间仅为估计。原生代理使用原生链高度，两套高度按同一最终块核对。合约资格、费用、优先权、交接和治理不读取日期。链下会话、网络超时与动画可使用设备时钟。
- 旧独立护照仅有签发时间戳，保留历史查询。后续签发要保存受理高度和消息标识。护照日期不得用于推断出生或国籍取得顺序。

## 接口与历史

保持 [v16 消息布局](vara-v16-abi.md)、90 个入口、账本 schema 12 和出生入口 schema 4。部署版本、注册代码与时钟版本由 [SDK](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/worldRegistry.ts) 一起核对。

| 部署 | 时钟 | EnvironmentManifest 参考春分 | SkyAt 第二项 |
| --- | --- | --- | --- |
| v16 | 1 | 固定 Unix 毫秒 | 授权时间戳加等速世界用时 |
| [v17](vara-v17-clock.md) | 2 | 固定 Unix 毫秒 | 授权时间戳加加速世界用时 |
| v18 | 3 | 世界毫秒 0 | 从授权块起的游戏用时 T，禁止格式化为现实日期 |

授权元组仍为 (Gear 高度, 链上 Unix 毫秒)。版本 3 仅用高度确定授权与时间，零时间戳表示日期未知。版本 1、2 由各自原程序回放。v18 只用于新世界，不迁移历史资产，也不改写网页默认的 DEV v8 清单。
