# EXP-0003 模块化蓝图

[看板](../../planning/boards/experiments/README.md#exp-0003) · [运行与源码](../../../experiments/infrastructure/blueprint/README.md) · [验证记录](../../verification/experiments/README.md#exp-0003)

**假设**　两张相同的桌子可以复用一份几何定义，并在不依赖模型文件的条件下还原房间。

运行 `npm run experiments:blueprint`。固定 6 × 5 米房间，坐标使用整数毫米。样本采用 2 个模块和 15 条指令，每条 14 字节，包含版本、模块数和各模块指令数后共 214 字节。无随机输入。

预期可还原 18 个长方体并核对桌面位置，拒绝摘要不匹配、自引用和超限展开。使用[蓝图讨论稿](../../notes/blueprints.md)记录的格式。单个样本不能证明任意蓝图都能安全执行或节省空间。

**采纳边界**　保留为离线编码实验。未将该格式定为 Vara 接口、正式资产格式或玩家作品提交规范。
