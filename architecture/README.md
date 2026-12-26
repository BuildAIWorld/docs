# 系统架构

[文档首页](../README.md) · [技术约束](../requirements/technical/README.md) · [模块方案](../development/README.md)

先从[玩家操作与数据流](overview.md)看一次请求经过哪些模块。修改接口时，分别确认事实由谁写入、由谁验证、旧版本还能否安全工作。

| 需要判断的问题 | 权威说明 |
| --- | --- |
| 哪些模块可依赖彼此，算法、签名和存储各归哪里 | [职责边界](boundaries.md) |
| 哪个合约有权写入世界状态，治理能改变什么 | [世界与业务合约](world-contracts.md) |
| 生产方和消费方要核验哪些版本，升级失败如何处理 | [跨模块协议](protocols.md) |
| 如何找到源码、模块代号与主责看板 | [仓库映射](repositories.md) |
| 如何复查早期钱包登录、双国地图和护照流程 | [旧版 DEV 回归](legacy.md) |
