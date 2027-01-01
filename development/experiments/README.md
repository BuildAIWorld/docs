# 实验模块开发指南

## EXP-0009

[地表 8 对照](../../experiments/simulation/activity.md#地表-8-对照)复用 PW43 输入，使用隔离安装的 Game Core 0.10.0，按批校验累计初储。论文实验包直接读取 A0 的 ABI 43 观测记录绘图。用[验证记录](../../verification/experiments/README.md#地表-8-对照)核对模拟输入与输出。

PW43 沿用九中心和中央 64 × 64 统计窗口。独立 DEV 的 diffusion43-run.mjs 从同块分区核对数据，diffusion43-audit.mjs 在隔离套件内验证历史。第四块观察结束后再结算。论文的时间参数 w、ℓ、g 对应合约 r、k、d。复算步骤与限制见[验证](../../verification/experiments/README.md#exp-0009)。

[ABI 43 复测](../../experiments/simulation/activity.md#abi-43-自主揭晓复测)在 simulation 的 parallel-worlds.mjs、parallel-stats.py、parallel-plots.py 中使用新时间域，统计口径延续原研究。链上签名和独立取证归 blockchain/vara/scripts 的 diffusion43 工具。paper-stdiff 仅同步受影响的正文、图、复现实验和补充说明。部署演练不混入正式 A0。

ABI 42 使用九中心全量初始化和中央窗口统计。按 PW42 固定组号，在隔离依赖下依次生成组、种子交叉、替代未来、统计和中位组单笔分支。按条件编号读取，跳过历史 W22。图 5–9 和图册由实测输出重绘。用[复核记录](../../verification/experiments/README.md#exp-0009)检查两次运行和 Rust 检查点。

[平行世界](../../experiments/simulation/activity.md#exp-0009)按编号分层，固定未来向量对比活动，用相同抽样消融空间步骤，按共同历史留组评估。链仓负责[独立世界与验签](../blockchain/README.md#bc-0631)。离线结果不能替代链上证据。

## EXP-0008

[五人扩散](../../experiments/simulation/activity.md#exp-0008)复用链仓部署、实验签名与证据采集工具。仅通过隔离 SDK 的真实交易入口取得轨迹。用 Game Core 逐格复核后按首个创世区重绘，时间轴对齐指定信标的计划时间。见[数据与复现边界](../../verification/experiments/README.md#exp-0008)。

## EXP-0007

[ABI 37](../blockchain/frontier.md#bc-0626) · 用本地固定输入对照地形，按 EXP-0007 保存可重绘数据与消融结果。 仅本地隔离测试。

[实验索引](../../experiments/README.md) · 源码与命令（`experiments/README.md`） · [看板](../../planning/boards/experiments/README.md) · [复测](../../verification/experiments/README.md)

## 运行和依赖

[独立仓](https://github.com/BuildAIWorld/experiments)负责实验运行、测试和构建。原父工程的 experiments:* 命令只转发到本仓。正式应用的开发、构建、测试和部署不依赖实验运行结果，正式模块不得导入实验代码。实验可通过稳定公开接口使用共享算法、协议和获准发布的系统素材。

大陆推演使用独立 Vite 配置，监听本机 5174，根目录限于该实验。绘图文件与标志均在沙盘内固定，不从仓库加载环境文件，不配置 API 或链节点代理。构建产物留在实验目录。正式前端开发服务禁止通过工作区文件路径访问实验源码。邻里和蓝图仅使用 Node.js 内置模块与内存样本。

## 迁移和验收

保留原模拟算法、固定输入及离线断言，调整文件位置、资源路径与启动命令。复核沙盘运行、资源加载、开发服务器边界、离线结果、独立构建及正式应用回归。正式项目不沿用沙盘旧地址。素材更新须复核授权版本、独立检出和资源解析。

采纳后由接收模块实现正式能力。离线计算归 game-core，数据契约归 protocol，共识执行归区块链，正式交互归前端。保留实验版本与输入，避免正式构建引用原型。

## 独立仓交付

依照[仓库交接](../../architecture/repositories.md#拆分交接)固定原仓 3b4ab64 的官方 sandbox.js、sandboxRelief.js 与 logo.svg，记录来源路径和逐文件 SHA-256，测试时核对。仅供复现实验，正式素材继续由 assets 维护。禁止引入 M002 的工作树、组织资源或私人输入。沙盘仅服务本仓模拟目录。独立检出用 Node.js 24 运行 npm ci、npm test 和 npm run build，复核资源解析、文件访问隔离与原始断言。正式分发接入另行评审。
