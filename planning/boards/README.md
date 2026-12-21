# 模块看板规则

[项目看板](../README.md) · [里程碑](../milestones/README.md) · [工作项模板](../../templates/README.md)

[区块链](blockchain/README.md) · [世界议事厅](council/README.md) · [Web 前端](frontend/README.md) · [服务端](backend/README.md) · [世界节点](world-node/README.md) · [游戏素材](assets/README.md) · [共享包](packages/README.md) · [实验](experiments/README.md) · [工程运维](devops/README.md) · [文档](docs/README.md)

## 从需求到交付

1. 未确认的构想留在草稿。已明确的候选按职责进入模块待办池，暂时无法归属的进入项目待办池。一个候选只保留一份。
2. 纳入计划时移出待办池。按[模块代号](../../architecture/repositories.md)和模块内递增序号分配永久编号，作为看板的独立标题。跨模块工作按交付责任拆分，里程碑串联编号和前后置依赖。
3. 迭代页链接看板和验证页。已交付事项保留原编号，按轮次索引完成范围。历史轮次沿用原名称，旧编号可与新编号并列。
4. 后续拆仓保留编号和文档相对路径。提交、PR、构建和发布引用同一编号，仓库名或负责人变化无需改号。

## 状态与条件

| 状态 | 进入条件 |
| --- | --- |
| Backlog | 已编号，仍待明确范围或排期 |
| Ready | 需求、方案和验收范围已确认，依赖就绪 |
| In Progress | 用户已授权实施且已开工，新增目录另核对授权 |
| In Review | 已完成实现与自检，待评审 |
| Testing | 已进入验证或待用户验收，记录未通过项 |
| Done | 约定范围验收通过并链接证据，需用户验收的已获确认 |

阻塞时标注 Blocked、原因与解除条件。延期或取消用 Deferred 或 Cancelled 并保留原因。回归时标明 Reopened，链接历史证据后回到适当阶段。版本弃用单独标记 Deprecated。交付环境单列本地、隔离 DEV、测试网、主网，完成开发不代表已发布。
