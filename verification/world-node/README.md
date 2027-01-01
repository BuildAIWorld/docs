# 世界节点验证

## WN-0028

2027-01-02 · Vara 11.0.0 精确锁版。类型检查、构建和 17 项测试通过。3001 沿用本机资源与数据，健康及 Vara 网络查询通过。仅调用网络入口，不承载出生推荐。[联合实测](../integration/sdk.md#bc-0640)。

## WN-0027

2027-01-02 · [联合版本](../integration/sdk.md#地表-8-联合版本)。56ed63b 清装、类型、构建与 17 项通过。重启 3001 后网络与健康正常。未配置 OFFICIAL_RESOURCES 时素材查询按约定返回 404。以本次 Assets 1.3.1 官方包在独立临时目录提供只读资源，核对摘要与四份清单，浏览器经开发代理读取通过。保留原数据目录。

2027-01-02 · [Vara 10.0.0 三端联验](../integration/sdk.md#bc-0639)，本机基线 1b8afdf，精确锁版、清装、类型与构建通过。17 项通过。覆盖网络读取、钱包身份、登录、会话和存储隔离。保留原数据目录，在 3001 重启后 /api/health 正常，/api/networks/vara 为 Development，创世哈希匹配。服务继续只用 /node，不选择游戏世界。

## WN-0026

2027-01-02 · [Assets 1.3.1 正式安装](../integration/sdk.md#解耦正式包四端接入)。17 项测试、类型和构建通过，覆盖登录、网络、素材校验与存储隔离。现有 3001 的健康和 Vara Development 网络读取正常。未重启进程，在线读取仅验证服务可用性。

## WN-0025

2027-01-01 · [Vara 9.0.0](../../development/world-node/README.md#wn-0025) · [三端联验](../integration/sdk.md#bc-0638)。npm ci --ignore-scripts 和 npm run check（17 项）通过，覆盖类型、构建、登录、会话、玩家数据和资源隔离。原服务正常退出后在 3001 重新运行 dist/index.js。/api/health 正常，/api/networks/vara 返回 Development、TVARA、#137174 和与两端一致的网络创世哈希。未执行世界迁移。

## WN-0024

2027-01-01 · [Assets 1.3.0 四端回归](../integration/sdk.md#ast-0026)。npm ci --ignore-scripts、npm run check 通过，含类型、构建与 17 项测试。继续通过 /schemas 读取校验器，保留身份与资源隔离，未部署服务。

2026-12-31 · [Assets 1.2.0](../../development/world-node/README.md#wn-0024) 与[四仓引入验证](../integration/sdk.md#引用层升级)通过。npm run check 的类型、构建、17 项测试通过，包含身份、网络、资源与存储隔离。3001 现有服务健康，网络接口返回 Development 和最终高度 112931。原进程未重启，运行中接口检查只反映原服务状态。

## WN-0023

2026-12-30 · [三端联合回读](../integration/sdk.md#bc-0636) · npm ci、check 17 项通过。按原目录刷新 3001。[健康](http://127.0.0.1:3001/api/health) 正常，[网络](http://127.0.0.1:3001/api/networks/vara) 为 Development、TVARA，终局推进，[匿名会话](http://127.0.0.1:3001/api/auth/session) 返回空玩家。未变更数据库或钱包接口。

## WN-0022

2026-12-29 · [同链联验](../integration/sdk.md#bc-0630) · 正式锁 npm ci、check 与构建通过，17 项测试通过。重启后 [健康](http://127.0.0.1:3001/api/health)、[网络](http://127.0.0.1:3001/api/networks/vara)、匿名会话均通过。Development、TVARA、创世哈希正确，终局高度从 72245 增至 72253。未改变身份和存储接口。

## WN-0021

2026-12-29 · [联合验证](../integration/sdk.md#bc-0628)。npm ci、check 17 项及构建通过。3001 的 /api/health、/api/networks/vara 和 /api/auth/session 均返回 200，核对 Development 创世、终局高度前进及匿名会话。服务仅使用 /node 网络与身份能力，不持有游戏绑定。

## WN-0020

2026-12-28 · [候选 SDK 身份与存储边界](../../development/world-node/README.md#wn-0020) · [隔离条件](../integration/sdk.md#bc-0626)。节点只消费 /node 的身份、网络与读取入口，无地形或地块编号调用，无须改动节点源码。候选 `npm run check` 17 项通过。未更改应用锁、账户、存储或会话。

## WN-0019

2026-12-28 · [坐标升级影响复核](../../development/world-node/README.md#wn-0019) · [隔离环境与限制](../integration/sdk.md#bc-0625)。/node 没有读取地块编号、地形元组或加载视口的调用。无需改节点源码。原锁与隔离候选 `npm run check` 各 17 项通过，保持身份和存储边界。未迁移会话或数据库。

## WN-0018

2026-12-28 · [节点](../../development/world-node/README.md#wn-0018) · [同链联验](../integration/sdk.md#bc-0621)。Vara 5.0.0 与 Game Core 0.6.0。npm ci --ignore-scripts、npm run check（类型、构建、17 项测试）通过。登录、身份、资源与存储隔离沿用现有接口，/node 的 VaraReader.status 回读同一 9944 创世哈希。未切换数据库、迁移会话或启动另一套链。

## WN-0017

2026-12-27 · [Vara 身份归一化兼容](../../development/world-node/README.md#wn-0017) · [联合环境](../integration/sdk.md#bc-0617)。npm run check 通过类型、构建及 17 项测试。通过 src/api/network.ts 的 activeNetwork 复核合成账户 Hex、通用 SS58 与 Vara SS58 一致。未更改会话、存储或启动服务。

## WN-0016

2026-12-27 · [db89069](https://github.com/BuildAIWorld/world-node/commit/db890695b4285eda21e7470dd5688caf9dd3d2f3) · [CI](https://github.com/BuildAIWorld/world-node/actions/runs/52053962277)。17 项测试、构建、健康接口和 DEV 创世哈希通过。未改后台业务或数据库。见[联合验收](../integration/capacity.md#bc-0616)。

## WN-0015

2026-12-27 · [单钱包联合启用](../integration/sdk.md#单钱包联合启用)。17 项测试、类型检查及构建通过。3001 实测健康、网络状态、挑战、错误签名与重放拒绝，未创建用户会话。待用户验收。

[验收索引](../README.md) · [看板](../../planning/boards/world-node/README.md) · [实现边界](../../development/world-node/README.md) · 源码说明（`world-node/README.md`）

在 `world-node/` 运行 `npm test`。各次复测的版本、环境和未覆盖项见对应记录。

节点测试（`world-node/test/README.md`）覆盖账户隔离、原件恢复与缓存淘汰。[原件与缓存](../assets/assets.md#独立模块和实验)已有独立实现，多端同步仍需另验。

## WN-0001

登录、会话、玩家数据与存储测试在合并后的 test 目录执行。迁移时服务未运行，逐文件比对 982 个文件的相对路径、权限和 SHA-256，全部一致。未用真实玩家库做登录验证。见[联合核验](../integration/repositories.md#浏览器与世界节点)。

## WN-0002

src/api/resources.ts 只读当前目录和匹配摘要，最多并行 16 个请求。test/resources.test.ts 通过真实打包器复测 ETag、304、不可变缓存、目录切换、降版、缺件、坏件、链接、私有文件和 POST 拒绝。未做生产压力测试。见[同构建联验](../integration/resources.md#m002)。

## WN-0003

限量读取、ETag 与内容验证已从路由拆到 resourceFiles.ts。原只读接口、路径隔离、缓存与缺件测试通过。 [第二轮联验](../integration/resources.md#m002-第二轮)。

index.json 与 cottage.json 并存。实测目录 ETag、损坏清单 503、移除摘要 404、旧入口隔离。见[多变体联验](../integration/resources.md#m002-第二轮)。

## WN-0004

world-node/src/api/server.ts 启用静态文件压缩协商与指纹缓存。test/server.test.ts 验证 gzip 解压内容、原类型、Vary、拒绝 gzip 时返回原件、指纹资源长期缓存、无指纹 CSS 与首页和直达路由复查。未配置动态资源时目录响应仍为 no-store。原资源接口回归通过。生产构建配合本地节点实测，未经过 CDN 或线上代理。见[联合验证](../integration/resources.md#m002-第三轮)。

## WN-0005

src/api/resources.ts 以固定名称注册三份清单，按清单选择内容校验器。test/resources.test.ts 使用实际打包器复测 304、单调修订、跨用途错误引用、删除旧摘要、坏清单隔离与 POST 拒绝。Chrome 通过编译后的本地节点读取两版配色。未测线上代理、生产发布和并发压力。见[第四轮联验](../integration/resources.md#m002-第四轮)。

## WN-0006

src/api/resources.ts 在原有只读入口注册 tree-models.json。test/resources.test.ts 调用真实打包器，验证目录 ETag 与 304、失败不换版、删除摘要、等长损坏、配色与树形相互隔离。未测生产代理与高并发。见[第五轮联验](../integration/resources.md#m002-第五轮)。

## WN-0007

2026-12-21 · src/api/resources.ts 登记 tree-models-v2.json。test/resources.test.ts 在临时目录用实际打包器检查新旧并存、错误能力、条件请求、写入拒绝、摘要移除、等长破坏与目录损坏。无新增写入口或气候查询。未部署线上服务。见[第七轮本机联验](../integration/resources.md#m002-第七轮)。

## WN-0008

2026-12-21 · src/api/resources.ts 复用受控目录和摘要读取。test/resources.test.ts 用真实打包器复测条件请求、缺项、旧摘要、角色互换和树木目录隔离。节点不维护地块环境，无新写接口。未验证公网部署。见[第八轮本机联验](../integration/resources.md#m002-第八轮)。

## WN-0009

2026-12-21 · src/api/resources.ts 添加 mountains.json 和按用途核验的摘要读取。test/resources.test.ts 使用真实打包器复测修订、条件请求、只读、跨用途隔离、损坏与移除。未验证公网部署。见[第九轮本机联验](../integration/resources.md#m002-第九轮)。

## WN-0010

2026-12-21 · src/api/resources.ts 新增只读 water.json 和按用途验证的摘要读取。test/resources.test.ts 通过真实打包检查条件请求、只读、版本回退、移除和缺少默认项。未验证公网部署。见[第十轮本机联验](../integration/resources.md#m002-第十轮)。

## WN-0011

2026-12-21 · 复用 src/api/resources.ts 和 resourceFiles.ts 现有只读接口，未变更路由。test/resources.test.ts 及真实编译服务复测清单、摘要与修订，前后台全程不重启。只使用本机受控目录，不代表公网部署。见[批量更新](../integration/resources.md#m002-第十一轮)与[性能复测](../integration/resources.md#m002-第十二轮)。

## WN-0012

2026-12-21 · src/api/resources.ts 从受信包加载校验器。17 项测试通过，含私有存储隔离、登录来源、资源服务和节点内部依赖。[联合证据和限制](../integration/repositories.md#m003-本地拆仓复验)

2026-12-22 · [world-node 86f37cd](https://github.com/BuildAIWorld/world-node/commit/86f37cd) 公开 main 从 HTTPS 全新检出，17 项测试及[CI](https://github.com/BuildAIWorld/world-node/actions/runs/50839845172)通过。[联合交接](../integration/repositories.md#m003-公开交接复验)

## WN-0013

2026-12-27 · world-node 875a32a 与 Web 同步锁定素材 1.1.1，17 项测试通过，未部署节点。见[正式包联验](../integration/sdk.md#ast-0024)。

2026-12-27 · 与 Web 对齐 Assets 1.1.0，检查资源校验及存储隔离，未部署节点。见[素材发布联验](../integration/sdk.md#素材正式版与四仓升级)。

2026-12-27 · [BC-0612 联验](../integration/sdk.md#网络与世界地址簿验收)。更新 `package.json` 和锁文件，继续从 `/node` 读取网络与身份。独立 `npm ci --ignore-scripts` 与 `npm run check` 通过 17 项。未改服务实现、会话范围或持久数据。本地通过，待用户验收。

2026-12-26 · [迁移方案](../../development/world-node/README.md#wn-0013) · world-node 0a13a0f，主仓 27ee77f。macOS，Node 24.18.0，npm 11.16.0。直接依赖 assets 1.0.1、vara 1.0.1、game-core 0.3.1、protocol 0.2.1 的版本、npm 归档地址、完整性与 Web 一致。Vara 内部继续锁定 protocol 0.2.0。

1. 在只有节点受版本控制文件的临时目录执行 npm ci --ignore-scripts 和 npm run check。删除节点根两份旧归档后在原工作树重复验证。类型、构建和 17 项测试均通过，包括登录挑战、网络失败隔离、资源更新、原件与缓存分离。已编译的 src/api/network.ts 通过 Vara /node 只读查询本机 DEV 成功，未使用真实钱包或迁移用户数据。
2. 主仓 npm test 15 项通过，含混用归档与错误锁拒绝。npm run check:game 在当前工作树通过素材 14 项、节点 17 项及 Web 139 项。全工作区扫描未发现 tgz。主仓联合环境继续固定 repositories.json 的历史检出，不代表现行部署。

[节点独立 CI](https://github.com/BuildAIWorld/world-node/actions/runs/51959772855)、[主仓脚本与历史联合 CI](https://github.com/BuildAIWorld/my-ai-world/actions/runs/51959770267) 均通过。

## WN-0014

2026-12-27 · 四包直接依赖、网络、会话、存储和资源回归通过，未迁移数据。 [执行记录、环境与未覆盖项](../integration/capacity.md) · [工作项](../../planning/boards/world-node/README.md#wn-0014)。
