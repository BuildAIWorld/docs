# 批量限额联合验收

## BC-0616

2026-12-27 · [确认范围](../../development/blockchain/capacity.md#abi-31-发布与应用切换) · [候选实单与原生边界](../blockchain/README.md#bc-0616) · [正式单钱包与发布](../blockchain/releases.md#bc-0616)。一条本机 DEV，回环 9944。两包先分别完成演练、受保护标签、Actions OIDC 发布、SHA-512 回读和独立安装，再升级应用。

| 范围 | 版本与证据 |
| --- | --- |
| [PKG-0006](../packages/README.md#pkg-0006) | Game Core 0.5.0。12 格以内精确寻路，较大订单复算指定路径。 |
| [FE-0035](../web/README.md#fe-0035) | Web 锁定 Vara 4.0.0 与 Game Core 0.5.0，游戏直连 4177。 |
| [CO-0015](../council/README.md#co-0015) | Council 锁定 Vara 4.0.0，治理直连 4178。 |
| [WN-0016](../world-node/README.md#wn-0016) | 节点 3001 使用与 Web 相同的四包，身份接口保持独立。 |
| [OPS-0023](../devops/builds.md#ops-0023) | 主仓核对联合版本、依赖一致性、预览与节点状态。 |

在链仓 vara 运行 `node scripts/foundation-clients.mjs --running`。浏览器读到 DEV v31、108 格、初始 0 居民，Gear 27303。每人 20 格、每轮 64 格次、8 人、单笔 12 格、通勤 256 步。Council 对应硬上限为 20、64、8、1024、4096。核对断线、重连、未注册余额、出生预览目标和金额，签名请求模拟拒绝。Council 查看历史只读块后回到实时章程。再用已安装的正式包模拟本机注入钱包，仅签署限时登录消息。Gear 27422 核对 G1 把购地和通勤调至 1024 格、4096 步的预览，交易签名处拒绝，再读版本不变且没有待生效记录。两项预览均未发送交易。旧账本未迁移，新世界需重新出生。

1024 格走满 4096 步覆盖原生单测和离线路线复算。合约候选在 DEV 实单验证 12 格、拒绝 13 格、提额后 13 格走满 4096 步及部分退款。未在正式新世界重复下单，未用公网或真实浏览器钱包确认交易。两项 Pages 部署与节点 CI 已通过，公开构建不含本机世界。待用户本地体验验收。

## ABI 30 历史记录

[六阶段方案](../../development/blockchain/capacity.md) · 2026-12-27 开工，六阶段已按下表范围完成。详见[实施记录](#实施记录)与[三端与主仓](#三端与主仓)。

| 阶段 | 通过条件 |
| --- | --- |
| 需求 | 用户已授权六阶段。明确按登记先后，不保障八人同时报满个人上限 |
| 合约 | 20 与 21、64 与 65、8 与 9 边界，多人竞争、部分落选和到场后拒绝登记。满轮全揭晓分两批到达、重复交付和退款守恒。8 格全位图、分散目标、256 步、超限、重复回执。实测本地 Gear Gas、资源及消息，列明离线和上链范围 |
| 治理 | 越权、过期、任期变化、越界、重复调度拒绝，G1 公示生效与历史，G2/G3 复核表决到执行，跨轮及在途订单仍按原版。确认治理账本无越权副作用 |
| 发布 | 同一 9944，十一程序绑定、GitHub 提交、标签、Release、原件摘要与 npm 回读。两个 npm 包分别演练、发布、回验精确版本和 SHA-512。拒绝不兼容 ABI 和错误地址 |
| 算法 | 按小图穷举交叉检查最优解，高位编码、连通性、拆账、八目标分散、不可达、步数边界及延迟 |
| 应用 | 独立安装、类型、构建与测试，五语、无钱包公开构建、登录与只读、额度变化、交易确认、治理动作、断网重连，主仓单节点联验和目录文档核对 |

## 实施记录

2026-12-27 · 单一 9944 DEV。合约与治理、正式发布和 SDK 独立验证见[BC-0613](../blockchain/releases.md#bc-0613)。没有清库或迁移旧世界。只使用本地开发账户。

[PKG-0005 提交 f53bc26](https://github.com/BuildAIWorld/packages/commit/f53bc267164abf4d0608f2ecc1dc947befbdb282) · Node 24.18.0，npm 11.16.0。23 项及 ESM 和类型入口验证通过。48 组小图逐步穷举核对费用、步数或无解，含零价、重访、起点目标，另测高位坐标、八目标分叉、256 步和差一步不可达。安装候选归档后取 Gear 15210 的 178 格地表，以 9500 为起点、9755 至 9750 及 9748、9736 为目标，100 次规划均可达，21 步、6100000000 基础单位，中位 0.40 ms、P95 1.13 ms。128 × 128 合成已知图每格费用为 x 乘 17 与 z 乘 31 异或再模 8 加一。从 (33,33) 访问坐标 1、33、65 组成的外围八点，256 步、1152 单位，10 次中位 71.10 ms、P95 76.14 ms。只计本机 Node 寻路，不含网络、渲染及设备差异。

[基础库 CI](https://github.com/BuildAIWorld/packages/actions/runs/51985842526)、[演练](https://github.com/BuildAIWorld/packages/actions/runs/51985843335)与 [game-core-v0.4.0 发布及回读](https://github.com/BuildAIWorld/packages/actions/runs/51985947593)通过。npm `@myaiworld/game-core@0.4.0` 独立安装版本、来源证明与 SHA-512 `sha512-nfwlrKRf5hYrFTAf1Ph3p3qo5HmbpCW7R2vUAKmuQBIIXNEGMOpWQH49d2CHGA1P0ZUVHYVKzZwDc0CqsELVYw==` 对照通过。基础协议沿用 0.2.1。

## 三端与主仓

2026-12-27 · Node 24.18.0、npm 11.16.0，各应用通过 `npm ci --ignore-scripts` 安装。显式依赖与锁文件的精确版本、注册表 URL 及 SHA-512 均核对。三端直接使用 Vara 3.0.0、Assets 1.1.0。Web 和 world-node 另用 game-core 0.4.0、Protocol 0.2.1。已发布的 Assets 仍锁 0.3.1 作内部计算用途，应用没有覆盖该传递依赖。

- [Web 55ba1e4](https://github.com/BuildAIWorld/web/commit/55ba1e4d05596d66062871bf1c3037b36cec1ce3) · [构建和 Pages](https://github.com/BuildAIWorld/web/actions/runs/51988311340)通过。145 项、类型、普通、直连和公开预览构建通过。Chrome 本地界面套件 569 项。单独用五语夹具在桌面和 375 像素宽屏幕核对 60/64 余 4、参与 3/8、选择提示。报价未返回时将购地上限 8 降到 1，保留已选两格、禁止签名，迟到回复未恢复确认。模拟购地核对路径、路费、地价、预留、确认和逐格回执。此处模拟不发送订单。128 × 128 样例浏览器工作线程首次往返约 97 ms，主线程 10 ms 定时器触发 9 次，复算 256 步及 1152 单位一致。
- [Council 2bedad9](https://github.com/BuildAIWorld/council/commit/2bedad9ed67437dd5351902f744419ac31bf5c0e) · [构建和 Pages](https://github.com/BuildAIWorld/council/actions/runs/51988312231)通过。26 项、类型、普通和本地构建通过。公开站五语十尺寸、导航、加载失败及无 WebGL 降级通过。直连六页、五语、历史版 1、固定块禁写、断网重连通过。本地 Chrome 以测试扩展和公开 Alice 开发账户签登录文本，预览 G1 第 3 版个人上限 20 改 19、其余不变，改为 18 后原签名按钮消失。再次预览后拒签一次，没有提交或自动重发。G2/G3 分角色表单、投票差异、派发与账本匹配由离线测试覆盖。
- [World Node fe3cc25](https://github.com/BuildAIWorld/world-node/commit/fe3cc259f40101811fa5361735dfc85ea8cb2589) · [CI](https://github.com/BuildAIWorld/world-node/actions/runs/51988309605)通过。17 项、类型与编译通过。内存服务注入请求，健康接口与网络接口均为 200，最终高度 15583 和 SDK 的 DEV 创世哈希一致。没有打开持久玩家数据库。
- [主仓 CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/51988598004) 从头安装及联合测试通过。[主仓 3d13533](https://github.com/BuildAIWorld/my-ai-world/commit/3d135339b1ecf1617433303cae407417269dc3ad) 核验六仓主分支及固定版本，保留未参与的历史文档和实验提交。15 项脚本测试和联合检查通过，Assets、节点、Web 分别为 17、17、145 项。两笔旧归档仍是 game.json 历史输入，现行消费端均用 npm。4177 被既有素材预览占用，测试进程临时使用允许的 Web 5173、Council 4178，仓内默认端口不变。主仓按锁构建并加入五组目录，预检 Gear 15612。联合浏览器检查读到 15619 的 178 格、8 居民、第 3 版限额。错误网络、首块、世界及旧目录拒绝，Web 断线和恢复、余额核对与出生拒签、Council 固定块与实时权限切换通过。
- 已打开已部署的 [Web](https://buildaiworld.github.io/web/) 与 [Council](https://buildaiworld.github.io/council/)，入口返回 200，Chrome 未调用测试钱包或建立 WebSocket。公开构建不提供本机 DEV 签名。只有本机单链和桌面 Chrome 含移动视口得到验证，未操作公网链、真机钱包或推进共享治理阶段。构建仍有大分块警告。
