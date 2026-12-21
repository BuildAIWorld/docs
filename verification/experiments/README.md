# 实验验证

[验证索引](../README.md) · [看板](../../planning/boards/experiments/README.md) · [复现指南](../../../experiments/README.md) · [变更](../../changes/README.md#第四轮准备--独立实验工作区)

## 独立工作区迁移

在本地 Node.js 24.18.0、Vite 8.4.4 环境执行。迁移前先运行原沙盘测试和两个示例。迁移后从根目录运行 `npm run experiments:test`，共 4 项通过，含下列三个样本和[服务边界测试](../../../experiments/isolation.test.js)。`npm run experiments:build` 单独打包成功。

正式工作区执行 `npm run check` 通过构建和 137 项测试，含[前端目录访问检查](../../../frontend/test/asset-boundaries.test.ts)。另在 frontend 执行一次 Vite 内存构建，通过 generateBundle 中的 getModuleIds 查看 3,548 个模块，未发现实验目录或沙盘专用绘图模块。独立仓库检出与线上发布未验证。

## EXP-0001

[大陆推演输入](../../experiments/simulation/world-evolution.md) · [原有用例](../../../experiments/simulation/world-evolution/world.test.js)

创世 108 格，初始前沿 144 格。创世区域满后前沿 1,024 格。向东引导 2,048 格，最终填至 131,072 格，余下前沿为零。通过本地独立端口在无头 Chrome 打开页面，默认显示 107,000 格、81.63%，画布和标志已加载。未逐项复测触控和视觉效果。

## EXP-0002

[邻里样本](../../experiments/infrastructure/neighborhood.md)在房主离线时命中邻居缓存。旧副本和错误内容不能替代新版本，重新同步后恢复。未验证真实传输和跨进程恢复。

## EXP-0003

[蓝图样本](../../experiments/infrastructure/blueprint.md)迁移前后均为 214 字节、18 个长方体，输出摘要一致。位置校验和错误输入断言通过。未验证用户作品、合约接入或大型场景。
