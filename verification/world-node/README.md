# 世界节点验证

[验收索引](../README.md) · [看板](../../planning/boards/world-node/README.md) · [实现边界](../../development/world-node/README.md) · [源码说明](../../../world-node/README.md)

从工作区根运行 `npm test` 作为基础检查。专项复测按具体记录执行，标明环境、版本、结果和未验证项。

[节点测试](../../../world-node/test/README.md)覆盖账户隔离、原件恢复与缓存淘汰。[原件与缓存](../assets/assets.md#独立模块和实验)已有独立实现，多端同步仍需另验。

## WN-0001

登录、会话、玩家数据与存储测试在合并后的 test 目录执行。迁移时服务未运行，逐文件比对 982 个文件的相对路径、权限和 SHA-256，全部一致。未用真实玩家库做登录验证。见[联合核验](../integration/README.md#浏览器与世界节点)。
