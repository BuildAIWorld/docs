# 文档开发指南

[技术方案](../README.md) · [文档首页](../../README.md) · [看板](../../planning/boards/docs/README.md) · [验证](../../verification/docs/README.md)

功能按业务领域归档，执行按模块跟踪。任务只有一处可写状态，其他页面通过相对链接引用。

## 实现与依赖

文档仓独立维护，GitHub Actions 核对内部链接。

协作约定（`AGENTS.md`） · [文档模板](../../templates/README.md) · [仓库映射](../../architecture/repositories.md)

## 对接前核对

[文档检查证据](../../verification/docs/README.md#模块化整理) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

独立仓以本仓为相对路径根，工作区本地路径从共同父目录起算。每次推送和拉取请求检查内部链接、标题锚点与目录说明。见[联合方案](../devops/README.md#两仓独立检出)。

未拆出的代码模块在文中按共同工作区相对路径标注。两仓互链使用 BuildAIWorld 下的地址，私有仓需有组织访问权限。
