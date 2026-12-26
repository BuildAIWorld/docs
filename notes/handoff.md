# M003 三仓交接草案

[返回历史评审清单](open-questions.md) · 实际交接范围见[独立部署复验](../verification/integration/repositories.md)。

## M003 游戏三仓与原仓交接

主仓更名已确认。用户明确本轮只处理主仓，三仓拆分留给新会话。以下是[拆分交接](../architecture/repositories.md#拆分交接)的后续范围，尚待对齐建仓、发布权限及可见性。原大仓结束维护的通知仍需最后单独确认。

- 将 assets、world-node、web 分别整理为同级 Git 仓。保留原仓完整备份和未提交内容，逐仓核对历史与导出文件清单，排除钱包、原件、环境、依赖目录、生成物和运行数据。默认建议先在本地隔离验证，远端先私有。不发布 npm、不改合约、链 SDK 或共享算法。公开仓需要另行核对可披露范围。
- assets 独立校验与构建受信素材入口，动态 JSON 按现有协议更新。保留能在本机解析的固定版本依赖。web 和 world-node 消费已构建资源与 SDK，独立安装、类型检查、测试与构建。my-ai-world 管理联调、跨仓验证和版本清单。单仓检查不依赖父工程 node_modules。复跑 M002 五项、导航和钱包边界。
- 三仓通过干净检出和联合运行后，再将父工程编排交给主仓，迁移原多语言说明与公共配置。保留可恢复旧仓、本地环境与运行数据。更新原仓 README、归档或删除旧工作区均不在主仓更名授权范围内。

### M003 本地实施草案与授权范围

2026-12-21 只读盘点，待确认。沿用[交接顺序](../architecture/repositories.md#拆分交接)、[素材交付](../development/assets/resource-packs.md#拆仓与程序交付)和[主仓边界](../development/devops/workspace.md#ops-0005-组织主仓更名)。[A4](../planning/boards/assets/README.md)本次仅提请解除本地拆仓限制。确认后同步现行方案和各模块看板，未通过的步骤不切换入口。

个人仓 main 3b4ab64 比本地 origin/main 29d02a3 多 7 个提交。暂存删除仅 experiments 17 项、council 1 项。另有根部与脚本 14 项修改。组织主仓 1364a2b 干净，清单仍为五仓。docs 94dbfd3 有并行改动，单独保留。以下数量按父仓索引和非忽略文件计算，执行前重新比对。

| 顺序 | 跟踪 / 其中修改 / 未跟踪 | 26 个提交内候选历史路径数 | 历史处理 |
| --- | --- | --- | --- |
| assets | 79 / 21 / 55 | 79 | 去前缀，另查迁入前的美术来源与许可 |
| world-node | 19 / 6 / 3 | 39 | 合并 apps/api、backend 与 world-node |
| web | 142 / 44 / 18 | 326 | 合并 apps/web、frontend 与 web，排除已迁实验的 frontend/atlas |

直接去前缀会在 d5c73d5、ee2241e 各冲突三次。拟仅在并存历史快照中把 backend 的根、src、test 下 README.md 映射为同层 README.backend.md，保留节点原名，81632d0 起按合并后原树。逐提交核对路径、模式、对象和新旧提交映射，记录排除原因。过滤仅在副本生成历史，不提交工作树改动。

**建议授权的本地范围**

- 新建父工程外同级的 `../my-ai-world-m003/`，仅本人可读写访问，根 README 说明恢复与隔离。原目录被联调占用，父级依赖会掩盖缺包。其下 `backup/` 保存私有恢复材料，`work/{assets,world-node,web,my-ai-world}/` 放候选仓，`verify/{assets,world-node,web,my-ai-world}/` 做独立复验，`artifacts/` 放本地依赖包、复测输入和证据。含 work、verify 两级容器、各仓原有子树、Git 元数据、三模块的 `.github/workflows/` 和安装构建所需临时目录。各仓 README 说明模块，容器由根 README 覆盖，工作流由仓根说明。无需新增正式源码目录。
- 先核对历史及文件清单，排除敏感数据。私有备份保留父仓全部引用的 Git bundle、暂存与工作区两层二进制补丁、未跟踪白名单归档及路径、模式、摘要。独立还原后比对引用、索引树、状态与内容，发现漂移停止重取。忽略项、私钥、钱包数据、私人原件、真实环境与运行数据均留原地，不复制。备份不进候选仓。回退沿用原检出和原启动方式。
- assets 新增私有包，在仓根配置导出，将模型、岛屿、地图、界面、样式与静态图标构建为受信入口，校验与打包工具独立可用，节点仅引用校验子路径。动态交付限现行纯数据。world-node 移除对 assets/schemas 源码的导入，显式配置资源和站点路径。web 替换源码、测试、tsconfig 和 Vite publicDir 的越仓引用。各自声明直接依赖。
- 两端现声明私有 @myaiworld/vara 0.2.0。清单 87484da 和本机 d38025c 同版但 vara 下有 35 个文件差异。拟以干净 d38025c 为候选，在仓外按白名单封装所需构建输出、类型及运行依赖，记录提交和包摘要。与素材包一样由安装前显式提供，锁文件校验完整性。禁止指向兄弟源码或自动替换版本。共享包固定 0.2.0，未验证前不更新正式清单。
- 组织主仓副本合并五语 README、scripts 启动与检出、目录检查、联合 CI、repositories.json 和脱敏 .env.example。保留工具包名。各仓独立维护适用 AGENTS、LICENSE 与来源声明、忽略与格式规则、tsconfig、package.json、锁文件和模块 CI。父锁仅供对照。主仓按验证后的组合编排，不要求单仓读取父配置。旧快速开始保留至切换。
- 各仓在无父依赖下用 Node 24 单独安装、类型检查、测试、构建，再联调。按 [M002-01 至 05](../verification/assets/resource-packs.md#m002-最终验收)及[十一轮](../verification/integration/resources.md#m002-第十一轮)、[十二轮](../verification/integration/resources.md#m002-第十二轮)记录固定应用指纹、仅换素材、五视图与降级、季节覆盖、缓存与坏件、逐类负载。另查地图导航、命中、钱包入口与取消，不接真实钱包。证据回填各模块与集成验证，未跑项单列。

**另行决定**　BuildAIWorld/assets、world-node、web 建议验证后先私有。建远端、推送、公开、npm 发布、正式工作区切换均不随本地授权生效。原仓首页移交通知必须交接完成后单独确认，保留个人仓和全部本地状态。

2026-12-21 用户已确认以上本地实施及所列目录。[执行方案](../development/devops/workspace.md#ops-0006)生效，远端与正式交接仍待确认。

2026-12-21 用户确认按交接顺序推进，三个新仓直接公开。原先建议私有及待授权状态由[公开交接方案](../development/devops/workspace.md#m003-公开交接)取代。个人仓首页仍需单独确认。
