# 实验验证

[验证索引](../README.md) · [看板](../../planning/boards/experiments/README.md) · 复现指南（`experiments/README.md`） · [变更](../../changes/foundations.md#第四轮准备--独立实验工作区)

## EXP-0004

2026-12-27 · [批量购地实验](../../experiments/infrastructure/purchase.md) · macOS arm64、Node 24.18.0、Chrome 159.0.8154.113 无头模式。计时受同机负载影响。实验仓原有五项测试及 Vite 构建通过，寻路以下列独立实验为准。

| 分散目标 | 浏览器样本数 | 中位耗时 | P95 | 最慢 |
| ---: | ---: | ---: | ---: | ---: |
| 12 | 20 | 264 ms | 346 ms | 388 ms |
| 14 | 20 | 1037 ms | 1529 ms | 1597 ms |
| 16 | 20 | 4130 ms | 6135 ms | 6550 ms |

固定费用样本中，Chrome 三次计算 16 个集中目标的中位耗时为 160 ms，分散时为 2576 ms。Node 工作线程的老生代堆限制设为 512 MiB，集中目标 17 格通过、18 格触及保护，分散目标 15 格通过、16 格触及保护。该实验不代表浏览器的硬性内存上限。原算法为每个目标子集建立状态，并使用 32 位移位，不能直接放开到 32 格。没有移动设备或万人并发实测。

## 独立工作区迁移

在本地 Node.js 24.18.0、Vite 8.4.4 环境执行。迁移前先运行原沙盘测试和两个示例。迁移后从根目录运行 `npm run experiments:test`，共 4 项通过，含下列三个样本和服务边界测试（`experiments/isolation.test.js`）。`npm run experiments:build` 单独打包成功。

正式工作区执行 `npm run check` 通过构建和 137 项测试，含前端目录访问检查（`web/test/asset-boundaries.test.ts`）。另在 web 执行一次 Vite 内存构建，通过 generateBundle 中的 getModuleIds 查看 3,548 个模块，未发现实验目录或沙盘专用绘图模块。独立仓库检出与线上发布未验证。

## EXP-0001

[大陆推演输入](../../experiments/simulation/world-evolution.md) · 原有用例（`experiments/simulation/world-evolution/world.test.js`）

创世 108 格，初始前沿 144 格。创世区域满后前沿 1,024 格。向东引导 2,048 格，最终填至 131,072 格，余下前沿为零。通过本地独立端口在无头 Chrome 打开页面，默认显示 107,000 格、81.63%，画布和标志已加载。未逐项复测触控和视觉效果。

## EXP-0002

[邻里样本](../../experiments/infrastructure/neighborhood.md)在房主离线时命中邻居缓存。旧副本和错误内容不能替代新版本，重新同步后恢复。未验证真实传输和跨进程恢复。

## EXP-0003

[蓝图样本](../../experiments/infrastructure/blueprint.md)迁移前后均为 214 字节、18 个长方体，输出摘要一致。位置校验和错误输入断言通过。未验证用户作品、合约接入或大型场景。

## OPS-0002

2026-12-21 · [experiments 独立提交](https://github.com/BuildAIWorld/experiments/commit/07f87dd2bd1e3cdef23cb1068e9e9ce87dc9217a)。六次历史变更包含原沙盘与两个演示路径，适配前 17 个文件的树与 3b4ab64 的 experiments 子树一致。两份绘图脚本与 logo.svg 来自该提交，来源与 SHA-256 见[固定清单](https://github.com/BuildAIWorld/experiments/blob/07f87dd2bd1e3cdef23cb1068e9e9ce87dc9217a/art.json)。

从 GitHub 重新检出，以 Node.js 24.18.0、Vite 8.4.4 执行 npm ci --ignore-scripts、npm test 和 npm run build。五项通过，覆盖三个原有实验、输入校验、Vite 服务边界。原父工程命令转发通过。[远端 CI](https://github.com/BuildAIWorld/experiments/actions/runs/50792760505)成功。无视觉复验或正式游戏素材分发验收。
