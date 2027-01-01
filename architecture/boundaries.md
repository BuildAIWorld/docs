# 模块职责与依赖

[架构](README.md) · [仓库映射](repositories.md) · [接口协作](protocols.md)

- [区块链](../development/blockchain/README.md)　校验签名、路径、报价和权限，保留唯一账本与结算证据。路径搜索交给共享包。
- [世界议事厅](../development/council/README.md)　两厅共享独立静态站，访客公开浏览，普通钱包签名建议，项目岗位按授权操作。链模块核验程序与交易，游戏和后台不代签。
- [Web 前端](../development/web/README.md)　核对链版本和可见地块快照后渲染。界面状态不能授予资产或交易权限。系统模型由素材模块维护。
- [世界节点](../development/world-node/README.md)　统一维护链下 API、玩家会话和存储工具。链适配只调用 blockchain 公开接口。私人原件、授权缓存和登录库分别隔离，清缓存不能删除原件，公共接口不能暴露原件。
- [游戏素材](../development/assets/README.md)　仅发布获准公开的素材。场景渲染归前端，玩家原件由世界节点隔离。不得执行投稿脚本。[素材绘制接口](../requirements/technical/resource-packs.md#ast-0027)只接收所需结构，游戏协议与规则由调用方和各自的基础库处理。
- [共享包](../development/packages/README.md)　先构建 protocol，再构建 game-core。协议定义稳定数据和编码，游戏核心负责离线选格、寻路和估价。两者不发起链上操作。
- [实验](../development/experiments/README.md)　隔离模拟数据与正式运行环境。正式模块禁止依赖实验实现。采纳后按职责单独实现。
- [工程运维](../development/devops/README.md)　协调根脚本与 CI，单链部署保留在对应链模块内。构建本身不授权发布。
- [文档](../development/docs/README.md)　功能按业务领域归档，执行按模块跟踪。任务只有一处可写状态，其他页面通过相对链接引用。

## 链实现与文档归属

所有链实现按网络放在 `blockchain/<链>` 内，按[业务和权限](../development/blockchain/contract-domains.md)分工。项目治理、原生财务与玩家业务采用同一目录规则。链模块维护合约源码和构建、接口锁、RPC、钱包适配、签名验证、调用编码、交易与回执、部署及专项测试。业务归属不决定合约位置。

前端和议事厅负责展示、用户确认及调用公开 SDK，服务端负责会话与业务接口。共享包可以定义钱包与网络接口和通用数据格式。工作区脚本只委托链模块执行。判断归属时检查去掉页面、服务端和议事厅后，链模块是否仍能构建、测试及维护协议。

需求、讨论、计划、设计、验收和变更由 [docs](../README.md) 独立维护。源码目录 README 记录当前实现、依赖、目录职责、使用方法、限制与技术规范。测试命令留在模块，某次测试的结果归验收文档。合约与 SDK 依赖模块内的版本化接口锁，文档只参与[单独的一致性核对](../development/blockchain/vara/README.md#四轮-dev-交接校验)。

[系统素材精修](../development/assets/README.md#ast-0020)由素材 SDK 输出可采样表面、运动曲线及可信着色器。Web 处理命中、相机和 GPU 资源。官网与 Council 只通过公开子路径使用对应场景。坡面不进入地形生成和行程结算。

[分段关节与地貌](../development/assets/README.md#ast-0021)由素材定义。[漫游宿主](../development/web/README.md#fe-0030)根据实际位移、可见岸距与跳跃时间驱动姿态和水面，不发送动作交易。

[居民造型与关节](../development/assets/README.md#ast-0022)定义步幅、摆臂与足迹。地块水平速度、实走距离和换挡过渡归[Web 漫游](../development/web/README.md#fe-0031)，不影响链上行程。

[衣装](../development/assets/README.md#ast-0023)提供截面与关节动画。[Web](../development/web/README.md#fe-0032)更新网格并释放显存，保持旧调用兼容。
