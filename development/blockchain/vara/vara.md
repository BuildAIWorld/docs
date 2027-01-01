# Vara 开发与切网步骤

> 本页保留早期 Genesis 与双国 DEV 的命令和测试参数。当前部署先查[版本索引](README.md#vara-版本快照)与[独立游戏入口](https://github.com/BuildAIWorld/my-ai-world/blob/main/scripts/README.md#standalone-game)。旧版整批成交和扩区条件只用于旧世界回归。

[合约重构与交付顺序](vara-contracts.md) · [无主之地接口](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)

返回项目首页（`README.md`） · 配置示例（`.env.example`） · [网络与创世哈希](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/config.ts)

日常开发使用 dev。功能在本机验证通过后，用 test 执行公共网络联调。完成测试后才进入 main 发布阶段。三个环境的账户余额、合约地址、区块和交易记录分别管理。相同的钱包地址可以出现在不同网络，切换环境不会迁移资产。

## 本地单节点操作

[本地只运行一套 DEV](../../../requirements/technical/README.md#本地只运行一套-dev)。以下步骤优先于本页及历史演练中的节点启动说明。

1. 在共同工作目录检查 `pgrep -x gear` 与 `lsof -nP -iTCP:9944 -sTCP:LISTEN`，按进程核对实际数据目录和 RPC。一个进程同时监听 IPv4、IPv6 仍是一套节点。已运行时直接复用，不重复启动。端口占用或身份不符时先查明原因。
2. 现有节点监听 9944，三端本机使用 SDK 8.0.0，直连构建指向 [BC-0636 九中心世界](../deployments.md#bc-0636)，7.0.0 直连使用 [BC-0630 单钱包世界](../deployments.md#bc-0630)。旧部署按地址区分并保留历史状态。重启应使用原数据目录，勿按目录名猜端口或切换到空数据库。原独立治理节点已停，原数据库保留，不作为备用 RPC。Web 与 [Council 直连构建](../../council/README.md#co-0013)使用 [Vara 7.0.0](../deployments.md#bc-0630) 内置的同一绑定，world-node 使用 `VARA_NETWORK=dev`。
3. 仅需验证调用方时，使用现有部署或离线记录。旧双节点工具不可用于单节点联调。已审的 `contract-release.mjs` 用于同链新世界发布，日常预览不执行部署、治理调参或容量压测。需要部署新合约时先核对脚本的端点、签名和作用范围，在获授权后按同链发布流程执行。
4. 合约换版时保留旧地址和区块证据，核验新绑定后再切换。只有用户明确要求重置时才停止并备份当前库、重建唯一节点和重验部署。停服、重启、重新发布合约均不自动清库。

新世界探索依赖公开信标。[BC-0637](../deployments.md#bc-0637) 后只保留正式 ABI 42 转发器。在链仓 `vara/` 检查 `pgrep -fl 'scripts/relay.mjs --solo'` 并核对日志中 DEV relay 的 World 程序地址。已运行则复用。仅在授权启动且 SDK 已构建时使用 `node scripts/relay.mjs --solo`，须保留已验证的本机部署记录和已充值的隔离 DEV 转发账户。复用 9944，无开机自启。无证明到期后按超时流程退款，不能改抽其他轮。现行只读检查用 `node scripts/partition-dev.mjs --inspect-solo`。历史审计只在显式选择旧世界时使用 `node scripts/round-audit.mjs --historical-solo-38` 或 `--historical-check-37`。见[核验记录](../../../verification/blockchain/releases.md#bc-0637)。

## 1. 首次准备

在仓库根目录用 Node.js 24 和 npm 运行 `npm ci`。macOS 和 Linux 的 arm64、x64 可自动安装 [Gear 2.2.1](https://github.com/gear-tech/gear/releases/tag/v2.2.1)，需要 curl 和能解压 xz 的 tar。无需全局安装 Gear、Rust 或 Docker。

- 默认无需创建 `.env`。旧版配置请移除 `VARA_RPC_URL` 和 `VARA_GENESIS_HASH`，改用 `VARA_NETWORK=dev`，保留其他自定义配置。
- 可选执行 `npm run vara:install` 提前安装。已有对应平台的官方压缩包时可用 `npm run vara:install -- /path/to/gear.tar.xz`。安装器先比对固定 SHA-256，再解压到 `blockchain/vara/.local/bin/gear`。后续复用已有程序并核对版本。
- 已安装且版本不符时，停止节点，备份数据并移走旧二进制后再安装。升级 Gear 前应一起核对发布包摘要、本地创世哈希和数据格式。

## 2. 日常开发

```sh
npm run dev
```

1. 启动脚本先检查 `127.0.0.1:9944`。端口空闲时启动单个 Gear 开发验证节点。已有节点时核对开发链创世哈希、链名、币种和精度后复用。端口被其他程序占用且校验失败时，脚本停止启动，不结束其他进程。
2. 进入 [Vara 大陆](http://127.0.0.1:5173/vara) 后确认顶部显示 Vara DEV。打开[链状态](http://127.0.0.1:5173/api/networks/vara)，检查 `Development`、`TVARA`、12 位精度和最终确认高度。API 默认监听 3001，状态查询缓存 12 秒。首次部署创世合约后直接进入无主之地，未提交的选格在刷新后清空。
3. 修改代码后运行 `npm run check`。该命令和 `npm test` 保持离线，便于 CI 运行。需要验证真实本地签名和出块时，执行下一节的测试。
4. 按 Ctrl+C 停止。脚本只关闭自己启动的节点。要让节点跨多次前后端重启持续出块，可先在独立终端执行 `npm run vara:node`，再从另一个终端启动项目。最后在节点终端按 Ctrl+C。

[节点脚本](https://github.com/BuildAIWorld/blockchain/blob/main/vara/node/gear.mjs)把 Gear 的数据目录固定为 `blockchain/vara/.local/data/`，使用回环地址、安全 RPC 方法、禁用遥测和自动发现。HTTP 和 WebSocket 共用 9944 端口。节点数据库和密钥与应用源码隔离，整个 `blockchain/vara/.local/` 不进入 Git 或前端构建。若需备份，先停止节点再复制数据目录。需要全新链时先移走数据目录并妥善保存，下次启动会重新创世。开发节点使用公开开发账户，仅供本机测试。

## 无主之地创世测试

当前 `/vara` 使用配对部署的[创世合约](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/src/lib.rs)与[出生合约](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/birth/src/lib.rs)。旧版国家、护照和采集程序继续保留在原地址，后文旧版操作可从 `/vara/aurora` 和 `/vara/solara` 进入。两个版本的产权和库存互不导入。

在本机 DEV 节点运行期间，首次部署使用以下命令。需要 Rust 和 wasm32v1-none，准备方式见下文。已有同一程序时直接复用。修改 Wasm 后地址会变化，切换地址前先保留原部署记录。

```sh
npm run vara:genesis
```

**网页联调范围**　以下地图和操作说明涉及旧客户端。默认地址以 SDK 的 genesisDeployment.ts 为准。普通部署可重开开发世界并切换清单。当前网页尚未对齐 v23 的签名通勤和到场探索，合约验收使用隔离脚本。

1. 打开 [无主之地](http://127.0.0.1:5173/vara)。Vara 大陆容量 39,765,626,880 格，首期 256 × 256。每个实例按 4 列 × 3 行分区，每区一个随机中心，每处揭晓 3 × 3 格。108 格全部待售。中心编号只用于定位，购地后仍保留。全屏平面地图按真实坐标显示，拖动平移，双指或滚轮缩放，松开越界拖动会回弹。选编号或从区域列表定位，右侧总览键复位。点击已探索格打开右上角可旋转的 3D 预览，以选中格为中心采样 dx² + dz² ≤ 20 的已探索邻域，最多 69 格。连续点选会更新内容，点迷雾关闭。进入地块可查看详细场景。
2. 选取已探索的平地后点击「在此出生」。可以先预览再连接钱包。登录后选择出生地、角色、姓名和性别，核对坐标、一次性出生费 1 TVARA 和网络预留，勾选确认出生后无法更改出生地，再签名登记。出生费由项目账户和无提现入口的合约各收一半。公共、待售、他人私有平地均可出生，产权变动不影响资格。山地和水域不可用。动画显示已确认区块高度，最终区块出现居民记录后才展示出生凭证。每个钱包在同一大陆只能出生一次，不买地，不授予产权，也无需国家和护照。确认后进入漫游，用 WASD 移动，按住 Shift 奔跑。居民档案可查看原始记录并返回出生地。可执行 `npm run vara:fund -- <钱包公开地址>` 领取 50 TVARA。浏览无需签名。所有交易均须预留链上执行费及最低余额。
3. 居民拉近后可选择一到四个加号登记探索。首期 65,536 格全部揭晓后才允许向区外扩张，最终轮廓由玩家决定。同一轮按已揭晓格四邻校验，不能跳格。DEV 最多八个账户，首单后八个 Gear 块（约 24 秒）进入结算窗口。每格赢家支付 0.01 TVARA，竞争失败退探索费。再过八个 Gear 块（约 24 秒）还未结算可触发退款。当前批次包含重复或无效选格则整单拒绝，网络费另计。
4. 可售新地优先期为揭晓高度起 200 个 Gear 块（约 10 分钟）。关闭结果面板可到“我的土地”找回。到期后开放，按合约受理高度判断。初始待售地可直接买。试验单价 1 TVARA，最多四格，整单成交或退回。付款一半转项目 Pure Proxy，另一半与探索费留存合约，无提取接口。界面只标示待销毁，当前未实现减少原生币发行量。
5. 在公共地或自己已购土地点击采集，每次取一单位木材或矿石。签名绑定余量，同一资源的旧请求不能重放。未售地不允许提前采集。在自有地表类别 1 至 3 的地块点击开荒，确认后消耗 2 木材和 1 矿石。成功后显示整备地表。信息菜单显示最近一笔交易回执。当前库存独立于旧版，没有开放分成、交易或建国。
6. 单独运行 `npm run vara:genesis:test` 在同一开发链创建随机盐的隔离实例，验证私有平地出生、山地拒绝、同地出生、重复登记、未出生购地拦截、探索、购买、分账、采集和越权拒绝，不覆盖前端部署地址。测试期间避免并发使用 Alice、Bob、Charlie、Dave。离线单测用 `npm run vara:contract -- --genesis`。
7. 右上角居民档案内展开「转移角色与资产」。使用两个独立的 DEV 测试钱包，两边预留网络费。原钱包发起并暂付 1 TVARA，目标钱包在同一大陆核对后签收。签收时项目方与黑洞锁存各分 0.5 TVARA，撤销、拒收或到期退回 1 TVARA，网络费另计。刷新两端，核对当前钱包、出生签名人、地块和库存。隔离回归也会测试过户、锁定、错签与新旧持有人权限。

在根目录运行 `npm run vara:protocol:test` 构建合约并在本地链用随机盐创建独立 v23 实例，验证分账、转移、更换控制人后的版本检查、采集、整备和探索结算。不会改写当前部署地址。测试使用公开 DEV 签名人，测试分成会进入同链项目账户，期间避免并行收支。

运行 `npm run vara:lifecycle:test` 可单独构建并验证 [v20 生命周期与转移保护](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md#合约生命周期与玩家保护)。使用本机 DEV 节点、公开开发账户和测试币，给专用安全钱包补足两笔操作的 gas 预留和手续费。该命令与其他创世回归共用签名人及收款账户，请按顺序运行，避免影响交易序号和余额断言。

运行 `npm run vara:assets:test` 在隔离演练实例核对首售到账、防重复发送、产权版本、工程托管、房地交割、拆除返料及停写后的守恒快照。构建使用锁定版本的 Binaryen 生成 `world_genesis.opt.wasm`，部署和代码哈希均使用该文件。

运行 `npm run vara:rules:test` 验证 v20 隔离演练世界的生效边界、在途托管与退款。详见[规则账本与订单快照](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md#规则账本与订单快照)。

在仓库根目录运行 `npm run registry:test -w @myaiworld/vara` 验证 [初代授权](../../../verification/blockchain/registry.md)和 [v18 区块时钟](vara-v18-clock.md)。会检查未授权、历史与未来高度、赤道两侧和重复授权后的时钟，并按最终块核对出生受理高度与现实时间戳。此测试共用 DEV 签名人和项目收款地址，需与以上链上回归串行执行。失败时先核对三个程序的部署清单、代码与初始化状态。仅允许补发既定的确认和授权，不得改写地址绕过校验。

运行 `npm run catalog:test -w @myaiworld/vara` 单独验证 [v14 人物目录与出生](vara-v14-abi.md)，同样使用隔离世界。普通构建禁用发布授权。Genesis 采用 Rust 体积优化和 wasm-opt，构建时先比对原服务和新增服务，再写出 SDK 调用头。

运行 `npm run identity:test -w @myaiworld/vara` 串行验证 [v15 身份和交接](vara-v15-abi.md)。使用随机盐创建独立普通构建世界，使用 DEV 测试币，不写默认清单。脚本在新建注册中心前对账本做上传预检，遇到代码过大或初始化模拟失败应停止。所有现行构建都由合约生成初态，不接受旧钱包、位置或库存快照。

常规新创世使用 [DEV v23](vara-v23-abi.md) 和账本 schema 15，沿用[只读气候服务](vara-v22-abi.md)，追加位置、通勤和到场登记。普通部署仅在 v23、世界起源与注册中心、账本、出生入口的代码摘要匹配时尝试复用。复用前再核验实际模块与项目收款权限，核验异常中止。旧版或不同构建新开 DEV 世界，验证后改写本地 SDK 部署清单，不继承居民和资产。新建 Pure Proxy 的延迟为 30 个原生链块（约 90 秒），见[项目收款与密钥轮换](vara-project-control.md)。

已移除旧 DEV 快照导入和对应构建。网页仍有旧部署调用方，切换清单前需对齐位置和到场登记。仅验证合约请用隔离测试，测试独立创世，不修改网页清单。历史证据见[前两轮复核](../../../verification/blockchain/rounds-1-2.md)。

运行 `npm run workshop:test -w @myaiworld/vara` 在独立演练世界完成[准入、预留、工坊回执和居民换钥](vara-v20-abi.md)。程序使用公开本地账户，拒绝迁移和覆盖默认部署。

v23 沿用[固定格号与分批开放](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)。SDK 按同一最终高度分页读取全部已揭晓格，大规模视口加载仍待实现。[v19 原始地表](vara-v19-abi.md)由绝对坐标和固定种子决定。注册回归还会验证分区、跨格边界、四格揭晓和储量。DEV 未实现隐藏种子或正式抗操控随机源。

## 3. 可选的本地签名验证

将独立测试账户的 12 词助记词放在 `blockchain/vara/.local/mnemonic-seed.txt`，只用于开发链。执行以下命令。

```sh
chmod 600 blockchain/vara/.local/mnemonic-seed.txt
npm run vara:local
```

脚本会启动或复用开发链，使用默认 sr25519 账户本地验签。确认本机创世哈希、运行时和币种后，若余额低于 2 TVARA，由本机开发账户 Alice 发放 10 TVARA。测试账户签署 `system.remarkWithEvent`，终端输出已最终确认的区块哈希、交易哈希和扣费后余额。重启后可按区块哈希核对记录。

只有这个独立的签名脚本读取助记词。前端、API、普通启动、离线测试与 CI 均无需助记词。不要使用真实资产账户或把助记词写入环境变量、命令参数和 Git。该命令始终只连接本机，配置为 test 或 main 时直接拒绝运行。

## 4. 公共测试网与主网

先停止当前应用，再按需选择一条命令。临时参数只影响本次启动。配置优先级从高到低为命令参数、终端环境变量、根目录 `.env`、默认 dev。

| 环境 | 开发服务器 | 已构建应用 | 显示与用途 |
| --- | --- | --- | --- |
| dev | `npm run dev -- dev` | `npm start -- dev` | DEV · TVARA，本机私有链 |
| test | `npm run dev -- test` | `npm start -- test` | TEST · TVARA，公共测试网联调 |
| main | `npm run dev -- main` | `npm start -- main` | MAIN · VARA，正式发布时只读核验 |

构建产物首次运行前执行 `npm run build`。频繁使用同一环境时，可设置 `.env` 中的 `VARA_NETWORK` 后重新启动。切回日常开发时恢复 `dev`。test 和 main 均不会安装或启动本机节点，也不会读取本地签名文件。切网只改变读取和校验的链，登录使用链下消息签名，当前没有公开网络交易签名或部署命令。

公共网络使用 HTTPS JSON-RPC，须支持批量查询。2026-12-18 实测原测试网域名 `testnet.vara.network` 无法解析。如果获得可用且可信的同链节点，可在 `.env` 设置 `VARA_TEST_RPC_URL`。主网对应 `VARA_MAIN_RPC_URL`。切换服务商仍校验该环境固定的创世哈希、币种和精度。遇到 DNS 故障、错误创世哈希或不匹配的币种时，启动失败且不会自动切到其他网络。运行期间断线时，状态接口返回 503，国家地图提示重试，世界入口仍可返回。

## 5. 本机护照合约

日常运行已有部署只需要 Node 和本机链。新建链或修改合约时，准备稳定版 Rust、Cargo 与 `wasm32v1-none` 目标。本机验证使用 Rust 1.100.1。通过 rustup 安装时可执行 `rustup target add wasm32v1-none`。构建脚本优先使用项目内可选的 `blockchain/vara/.local/cargo` 和 `.local/rustup`，也支持系统 PATH 中的 Cargo。依赖版本由 [Cargo.lock](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/Cargo.lock) 锁定。

在仓库根目录运行 `npm run dev`，保持节点在线。另开一个终端执行以下命令，确认该终端使用默认 dev 配置。

```sh
npm run vara:deploy
npm run vara:passport
```

第一条命令执行 Rust 测试，编译合约，部署或校验已有程序，并更新开发 SDK。第二条使用临时密钥向 Alice 领取开发币，实际签发两国护照并核对三个收款账户的余额变化。测试还提交重复购买、错误金额、无效国家和无效角色姓名，检查拒绝后仅产生网络费。测试期间请勿并行向这三个账户转账。整组交易需等待多个区块最终确认。

前端使用 [本机开发地址](http://127.0.0.1:5173/) 和支持消息及交易签名的 Vara 钱包。账户不足时，运行 `npm run vara:fund -- <钱包公开地址>`，把占位符替换成地址。每次增加 50 TVARA。部署、回归与补款均使用内置开发账户，均不读取个人助记词，也不支持公共网络。

在“国家护照”中先确认资料公开，再核对每本 10 TVARA、8 与 2 的分成和预计网络费。余额还要覆盖燃料预留及最低保留余额。拒签不发交易。已广播的交易不会因关闭页面而取消，返回后应先重新查验。若未读到合约，检查浏览器地址、节点、本机部署和 [SDK 程序地址](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/deployment.ts) 是否一致。更多细节见[合约说明](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/README.md)。

### 核对护照和兼容性

选择橘猫（代号 16），填写一个角色姓名和一句公开留言。付款前检查预览没有正式编号、确认标记和凭证入口，签发后检查资料页、个人中心和重新登录后的头像一致。确认新护照自动翻开，留言与署名显示在证件下方。关闭后再次查看应先看到封面。点击或左右滑动合上、翻开，检查旋转与翻开同步、上下内页接缝对齐、地址与哈希没有重叠。检查“链上已确认”状态，点击“查看链上凭证”，再点击“查看护照”，确认翻开状态保留。核对签发区块与可查到的交易，验证所有复制按钮和地址完整性。再签发另一国的护照，核对两本的签发国和封面不同，出生地和生日一致。

已有初代 DEV 合约时，部署脚本保留原签发地址，避免切断土地和库存关系。该版本通过 [SDK 兼容编码](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/passportCodes.ts)支持新头像，页面留言上限为 150 字符。全新开发链部署的合约直接记录头像代号，留言上限为 160 字符。无需为了更新美术资源重置节点。

## 6. 本机土地探索

运行 `npm run dev`，另开终端执行 `npm run vara:deploy`。该命令依次核对护照、土地和采集程序，保留相同版本的部署。持照玩家在大陆页点击“进入国家”后，顶部标记切换为“链上探索”。选格后核对预付款、公共地差额及网络预留，签名登记。确认后查看封单高度、剩余区块和逐格结算。刷新页面后应保留当前国家。钱包拒签或节点断线时先核对原登记，避免重复操作。

`npm run vara:land` 用两名临时开发玩家实测跨国拒绝、同格竞争、确权、分账和退款。需要 Aurora 空闲，至少有三个可选格。**每次成功会在持久化的本机地图永久揭晓三格**，并留下临时账户的记录。请勿在回归期间同时向三个收款账户转账或提交其他探索申请。该命令不属于日常离线测试。

若延迟任务未执行，超过封单高度 12 个区块后可用 `npm run vara:expire -- aurora <轮次>` 触发全额退款。Solara 使用 `solara`。工具和合约都会检查轮次及截止高度，已结算轮次不可重放。详见[本机地图参数和验证边界](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/land/README.md)。

## 7. 本机资源采集

执行 `npm run vara:deploy` 后在大陆页点击“进入国家”，打开“链上探索” → “资源采集”。地块列表和地图卡片显示采集合约返回的余量。陆地上的树木和矿石随余量更新，耗尽后对应模型消失。水域只在卡片和列表显示数值。探索回执保留初始储量。若采集合约不可用，界面提示库存不可用，探索仍可继续。

1. 在公共格选择木材或矿石，输入 1–10 的整数，不超过余量。核对双方所得与燃料预留，签名后等待最终确认。采集不附带付款，仍需网络费。刷新后用原钱包查看同一国家，检查个人库存增加和地块余量减少。
2. 私地默认仅地主可采。地主可以开放并设置 0–99% 的分成，也可随时关闭。用另一个账户采 10 单位，20% 分成应给地主 2、采集者 8。分成不足一单位的部分按地块和资源种类累积到下次外人采集，预览显示本次实际所得。地主自己采集全部入库。
3. 两个账户同时核对最后一单位，先结算者取得资源。每次成功采集或修改权限都会增加地块版本，旧请求失效。拒签、超时或竞争失败后先核对库存和余量，再重新报价。
4. Aurora 有含资源的公共地块后，可执行 `npm run vara:gather`。脚本使用开发账户 Alice 和独立的新采集实例，实际执行一次采集、重放同一请求并检查 Solara 库存。每次运行会在本机链上保留一个测试实例，不改应用绑定的库存，也不揭晓新地。

[采集合约](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/gather/src/lib.rs)绑定指定土地程序，异步查询已揭晓地块后，在同一次执行中核对版本和权限、扣减余量并分配库存。[SDK](https://github.com/BuildAIWorld/blockchain/blob/main/vara/sdk/gather.ts)在同一最终区块读取两个合约，按地块、版本、动作和数量核对当前账户最近的成功记录。每个国家独立记账。游客可以进入国家浏览地图，页面内发起采集需要持有本国护照，合约本身允许任意账户采公共地及获准开放的私地。

这些是本机开发参数。当前土地不可转让，私地发现者即地主。启用过户前需同步更新权属校验。更换采集合约字节码会产生新地址和独立库存，尚无迁移功能。公开网络前还需评估采集动作凭证、频率限制、整张地图查询开销与库存迁移。
