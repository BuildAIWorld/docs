# 游戏素材开发指南

[技术方案](../README.md) · 源码说明（`assets/README.md`） · [看板](../../planning/boards/assets/README.md) · [验证](../../verification/assets/README.md)

仅发布获准公开的素材。场景渲染归前端，玩家原件由世界节点隔离。不得执行投稿脚本。

## 按任务阅读

- 创作者先读[哪些内容能独立更新](../../requirements/functional/community-assets.md#哪些内容能独立更新)，再看[小屋蓝图](resource-packs.md#单室小屋示例)和[装饰、模型、动画与特效示例](resource-packs.md#外观状态和动画示例)。
- 维护者以[技术要求](../../requirements/technical/resource-packs.md)为准。组织授权与建国规则见[发布方案](community-assets.md)。跨仓归属见[模块分工](../../architecture/repositories.md#素材独立仓规划)。字段示例和具体选型以实施评审为准。
- 测试前对照[当前实现](../../verification/assets/assets.md)，逐项保存[验收证据](../../verification/assets/resource-packs.md)。看板中的设计完成仅覆盖文档。

| 设计项 | 约束 | 实施入口 | 验收用例 |
| --- | --- | --- | --- |
| A1.1 | [格式准入](../../requirements/technical/resource-packs.md#a11-格式准入) | [容器与解码](resource-lifecycle.md#从字节到场景) | A1.1-01 至 04 |
| A1.2 | [声明式能力](../../requirements/technical/resource-packs.md#a12-声明式能力) | [构件与表现](resource-packs.md#官方提供的接口) | A1.2-01 至 03 |
| A1.3 | [版本与安全停用](../../requirements/technical/resource-packs.md#a13-版本与安全停用) | [停用与恢复](resource-lifecycle.md#安全停用与恢复) | A1.3-01 至 04 |
| A1.4 | [性能预算](../../requirements/technical/resource-packs.md#a14-性能预算) | [设备实测](../../verification/assets/resource-packs.md#设备实测) | A1.4-01 至 02 |
| A1.5 | [下载与缓存](../../requirements/technical/resource-packs.md#a15-下载与缓存) | [增量加载](resource-lifecycle.md#版本选择与增量加载) | A1.5-01 至 03 |
| A1.6 | [投稿与自动化权限](../../requirements/technical/resource-packs.md#a16-投稿与自动化权限) | [审核与隔离](resource-lifecycle.md#投稿预览与自动化隔离) | A1.6-01 至 04 |

## 实现与依赖

官方首页小屋、库存树木、平原地表、矿石、山体和水域可按清单独立更新。见[离线预览与批量更新](resource-lifecycle.md#m002-第十一至十二轮)、[本地联验](../../verification/integration/README.md#m002-第十一轮)和[逐项边界](../../verification/assets/resource-packs.md#m002-最终验收)。季节和覆盖使用公开快照，未接实际气候。

[资源包与小屋示例](resource-packs.md) · [组织发布](community-assets.md) · [技术约束](../../requirements/technical/resource-packs.md) · 系统索引（`assets/system/README.md`） · 组织边界（`assets/organizations/README.md`）

## 对接前核对

[素材实现与迁移](../../verification/assets/assets.md) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。
