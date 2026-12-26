# 工程边界与玩家流程

[架构目录](README.md) · [模块职责](boundaries.md) · [协议与版本](protocols.md) · [仓库映射](repositories.md)

## 静态游戏

从玩家选地到付款，浏览器先读取已确认的地图，离线规划行程，再让玩家核对路线和费用。签名后由链上各账本验证，客户端按回执更新位置、地权和余额。

```text
已确认快照 → Web 选格 → game-core 离线规划
                           ↓ 路径与估价
钱包确认 ← Web 展示 ← SDK 复核网络、程序与报价
   ↓ 签名
SDK 提交 → Land 接单 → Resident 核对控制权
               ↓ 获准
           World 验路并记录行程
               ↓ 单次结果
           Land 逐格交割 → SDK 读回 → Web 更新
```

[直连边界](../requirements/technical/client.md)限定了可用输入。地图焦点和漫游位置只影响画面。购买资格取决于本次链上行程，详见[到场与部分成交](../requirements/functional/land/exploration.md#到场购地与部分成交)。同格发言由独立 Message 程序核对在场证明，保存公开发言和频率控制状态。

## 入口与信任边界

| 入口 | 读取和操作 | 对照 |
| --- | --- | --- |
| 公开 Pages | 同源静态预览，只提供公开展示与导航，关闭钱包和链调用 | [临时来源](../requirements/technical/sites.md#pages-临时来源) |
| 独立游戏 | Web 经 `/game` 直连已核验的世界。公开浏览无需服务端会话，交易由钱包确认 | [玩家入口](../development/web/integration.md#玩家入口迁移) |
| 议事厅直连 | `/council` 与 Web 使用[同一 DEV](../requirements/technical/README.md#本地只运行一套-dev)。[ABI 30 十一程序](../development/blockchain/capacity.md)按岗开放，治理操作须核验同链部署、岗位与任期 | [治理入口](../development/council/README.md#治理入口迁移) |
| 世界节点 | 旧版会话、私人原件和公共缓存独立隔离。保留原归档，`/node` 迁移另验 | [节点边界](../development/world-node/README.md#节点-sdk-迁移边界) |

主仓编排构建、公开配置和经审核资源。应用从素材 SDK 的公开入口取用模型，动态数据在运行时复验。私钥、私人原件和登录库不进入静态产物。见[资源切换与停用](../development/assets/resource-lifecycle.md)。

## 可独立迁出的工作区

各模块现已分仓。[仓库映射](repositories.md)给出交付责任和版本组合。[协议](protocols.md)定义调用方和失败处理。新增链在 `blockchain/<网络名>` 实现相同公开接口并补齐网络文案，共用游戏界面。协议类型和稳定编码归 protocol，离线算法归 game-core。

## 历史流程

<a name="按玩家流程交付"></a><a name="数据隔离"></a><a name="登录验收"></a><a name="世界导航验收"></a><a name="旧版国别地图回归"></a><a name="旧版国家与护照验收"></a><a name="扩展头像与护照"></a><a name="旧版国别土地探索的数据流"></a><a name="地块经营阶段目标"></a><a name="第一阶段验收"></a>

**[早期 DEV 与国别地图](legacy.md)**　原有服务端登录、护照、国别探索与地块回归，仅供历史对照。
