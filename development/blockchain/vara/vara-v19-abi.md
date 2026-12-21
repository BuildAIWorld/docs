# Vara DEV v19 · 空间与原始地表

## WorldRegistry · WorldGrid

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `GridManifest` · 查询 | `()` | `(([u8;32],ActorId),u16,i32,i32,u16,u16,u32)` | `0x474d0110bf6538c13994cdba00000000` |
| `Locate` · 查询 | `plot: u64` | `Option<((i32,i32),(i32,i32),(u8,u8),u32)>` | `0x474d0110bf6538c13994cdba01000000` |

## Genesis · WorldSurface

| 入口 | 参数 | Rust 返回 | 调用头 |
| --- | --- | --- | --- |
| `SurfaceAt` · 查询 | `plot: u64` | `Option<([i32;4],i32,u16,u8,bool,i8,i16,i16)>` | `0x474d0110d897809aae05312200000000` |

## 解释与兼容

[空间需求](../../../requirements/functional/land/land-grid.md) · [确认的物理边界](../../../requirements/technical/protocol-foundations.md#地表原件与自然储量) · [测试证据](../../../verification/blockchain/foundations.md#v19-空间与原始地表)

部署 19，账本 schema 13、出生入口 schema 4，坐标编码 1、地表算法 2、[时钟 3](vara-v18-clock.md)。沿用原 90 个入口，三个新增只读入口由[构建脚本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/scripts/abi.mjs)逐项核对。旧世界使用各自的清单和程序。禁止将旧海拔档位换算为物理高度。

### 分区

[注册中心](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/world-registry/src/spatial.rs)的第 3 个服务，回复路由 3。GridManifest 依次返回世界（网络哈希、账本起源）、分区算法版本 1、坐标下上界（两端包含）、Chunk 边长 64 格、Region 边长 1024 格、当前全域写入范围 0。账本 Manifest 另含格宽 16 米、首期边长 256 格和容量 39,765,626,880 格，含可探索水面。

Locate 按[规范格号](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/coordinates.rs)反解，越界与首期的外围别名返回空。结果依次为坐标、Chunk 坐标、局部偏移和非零 Region 编号。以整数向下取整和欧几里得余数处理负坐标。

```text
chunk  = (floor(x/64), floor(z/64))
offset = (x mod 64, z mod 64)
region = 1 + (floor(z/1024)+512) × 1024 + floor(x/1024)+512
```

例如 (-1,-1) 在 Chunk (-1,-1) 的 (63,63)，Region 523776。每区 16 × 16 个 Chunk。公开定位只说明地址有效，不证明格子已开放、已揭晓或可交易。全域仍由同一账本写入，唯一有效授权为 (0,1)。客户端不能把分区编号当写权限。物理分片与跨合约提交留待独立验证。

### 地表

[账本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/terrain.rs)第 4 个服务，回复路由 4。SurfaceAt 仅在已揭晓格返回地表。未揭晓、非法格号及没有真实高程的早期 DEV 导入原格返回空。由 [Vara 适配器](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/surface.ts)按同一最终块与 Page、Title 联查。

| 返回字段 | 含义 |
| --- | --- |
| cornersDm | 西北、东北、西南、东南的原始床面高度，分米，海平面为零。相邻格的共同边使用同一对顶点 |
| heightDm，reliefDm | 四角均值向下取整，四角最大高差，均为分米 |
| water，mixed | 中心水体 0 干地、1 海、2 湖、3 河。混合标志从四角、中心及横穿格子的河道范围得出 |
| terrain | Page 和 Title 中的兼容分类。海 0、湖 −1、河 −2。干燥平坦低地 1、高原 2。中心在陆地的混合格及坡地 3、陡坡 4 |
| forest，vein | 两个独立的连续场采样值，范围 −1024 至 1023。指示林木与矿带倾向，不能当作当前库存 |

DEV 使用整数双线性采样。大地形、局部起伏、隆起分别以 512、64、256 格为尺度，近海衰减隆起。湖盆与河道分别用 64、128 格尺度的场划分。相同世界的永久地表只依赖固定种子、版本和坐标。四角定义一格内可复算的基础面，临时积雪、冻融和后续工程均不回写。这里的水系是粗略分类，未实现流域汇流、水动力和季节水位。

DEV 把 16 米格内高差不超过 12 分米且全干的陆地认作平坦。平均高度达到 1000 分米时标为高原。高差超过 40 分米标为陡坡。以上是本地试验参数。出生只接受 1、2，产权变动不改变资格。整备沿用自身条件，不提供改变地表的权限。

### 选址与储量

- 12 个发源地按 4 列 3 行分布，切比雪夫距离至少 52 格。世界创建时最多筛选 128 个整图种子，先排除不适合的候选，再逐格验收。每处 3 × 3 范围全为干燥可售陆地，中心、四邻及至少一个角可出生。超出预算则创世失败，禁止局部抬高海床或保留半成品。
- 创世 108 格保留起步物资下限，每格木材 4、矿石 1，全部从总预算扣除。其余格允许零产量。地表决定适宜度，轮次输入调节局部丰度。水面无天然木材，部分水域允许矿带。按揭晓顺序分配有限储量，同轮按格号升序扣减，容量尾轮先按既有随机排名选出格子。木材上限为 636,250,030,080 单位，矿石 318,125,015,040 单位。历史初始量与剩余量分开，天然矿石无刷新入口。
- [竞探结算](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/exploration.rs)仍按原受理条件执行。首笔受理后 8 个 Gear 块（约 24 秒）封单，每轮最多 8 人各 4 格。地形不会随参与人、邻居或轮次变化，实际储量、首售抽签和赢家允许随轮次变化。
- **公开网络限制**　DEV 的 Territory 仍公开种子，玩家可以离线预估地势与矿带。只读接口不返回未揭晓结果。正式世界须另验隐藏输入与揭晓证明、随机来源、创世最坏燃料和大规模存储成本。本版不承诺隐藏地形或不可预测性。
