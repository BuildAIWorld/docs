# World Resource Pack 与低代码建模

[创作需求](../../requirements/functional/community-assets.md) · [强制约束](../../requirements/technical/resource-packs.md) · [组织发布](community-assets.md) · [实施顺序](../../planning/boards/assets/README.md) · [验收](../../verification/assets/assets.md#资源包验收)

**通用包设计稿。** 仅[本地首页预览](resource-lifecycle.md#m002)已接入。 运行代码由项目组交付，创作者只填写数据。下文的 JSON、包名和目录布局用于评审。示例未登记真实国家，没有可安装的素材 npm 包。

## 现有基础与缺口

| 已有实现 | 能复用的能力 | 仍需补充 |
| --- | --- | --- |
| `assets/system/buildings/house.ts` 与 `game-core/src/blueprints/structure.ts` | 官方小屋用 `tiers/1` 七个图元描述主体、屋顶、烟囱、门窗，解释器按预览格的千分之一展开 | 只支持预览图元，缺少基础构件语义、版本绑定、开口附着及整包校验 |
| [庄园样例](../packages/estate-example.md)与[模块化蓝图实验](../../experiments/infrastructure/blueprint.md) | `build/1` 演示整数米定位，实验演示重复部件复用 | 两者都不能直接作为投稿协议。旧输入按明确单位转换，禁止猜测比例或直接把预览格当作米 |
| `assets/system/geometry.ts` 与 `web/src/engine` | 官方程序描述几何，Babylon.js 适配器管理网格与场景 | 要增加由数据生成构件的受信解释器。绝不把图元回调或引擎对象交给投稿者 |
| `web/src/features/passport/catalog.ts`、`assets/system/templates/passport/artwork.ts` | 两套旧护照样例 | 要把硬编码映射改为按发行主体、证件版本和用途解析。未知国家不能套用其他国家的证件 |
| [Vara 目录](../../verification/blockchain/registry.md) | 人物类型和素材修订已有隔离演练 | 原始人物摘要针对描述行，不能声称已校验整个模型包。正式国家协议、真实包取回和客户端核验尚未接通 |

## 官方提供的接口

创作者看到的是构件目录、模板、表单和可下载的结构化文档。无需编写脚本。首版使用 JSON。若以后支持 XML，须由官方转换器映射到完全相同的数据模型，再走相同校验，禁止外部实体和外部资源解析。

| 接口 | 项目提供 | 创作者填写 |
| --- | --- | --- |
| 构件目录 | 稳定 ID、部件版本、可调参数、单位、边界、兼容材质与连接点 | 选择可用构件和材质 |
| 组合蓝图 | 原点、轴向、旋转、附着、开口、实例化与展开上限 | 声明位置、尺寸、父件、子件与模块引用 |
| 外观与动作 | 允许的骨架、动作、材质槽、贴图通道、缩略和远景规格 | 提交受限模型或引用构件，为已有槽位指定数据 |
| 证件版式 | 可装饰区域、层序、色板、可信字段保留区 | 提交封面、背景、徽章及装饰坐标 |
| 校验与预览 | 同版本的字段规范、可选项、校验报告、预览与导出工具 | 修改数据后重新预览，核对最终提交摘要 |

有三类改动。给现有屋顶换瓦或组合出另一座房子，只改数据。增加一种现有图元能表达的屋顶，可分享可复用的组合定义。需要全新曲面算法、运动行为或物理能力时，先提议扩展协议，由项目组发布转换器或引擎；涉及玩法和资产时另走业务与链上流程。旧客户端只能使用明确声明的兼容表现或占位。

## 单室小屋示例

以下为完整的单室外观示意。候选格式 `building/1` 使用整数毫米，局部原点在西北下角，X 东、Y 上、Z 南。这里约定 `size` 依次为宽、高、深。目录别名 `core/1` 由外层清单锁定，示例中的尺寸和材料仅用于展示。

```json
{
  "format": "building/1",
  "catalog": "core/1",
  "unit": "mm",
  "parts": [
    {"id":"base","kind":"foundation","at":[0,0,0],"size":[6000,300,4000],"material":"stone"},
    {"id":"floor","kind":"slab","on":"base.top","thickness":100,"material":"oak"},
    {"id":"room","kind":"wall-ring","on":"floor.top","height":2800,"thickness":180,"material":"brick"},
    {"id":"entrance","kind":"door","on":"room.south","offset":2500,"sill":0,"width":1000,"height":2100,"material":"oak"},
    {"id":"pane","kind":"window","on":"room.east","offset":1400,"sill":900,"width":1200,"height":1100,"material":"glass"},
    {"id":"roof","kind":"gable","on":"room.top","rise":1200,"ridge":"east-west","material":"tile"}
  ]
}
```

1. 官方建模器按地基确定占地，楼板继承顶面轮廓。墙环沿楼板边缘向内生成四面墙，墙顶高度为 3,200 毫米。屋顶继承墙顶轮廓，屋脊高度为 4,400 毫米。
2. 南墙开口从西向东量，东墙从北向南量，窗台从墙底量。门窗声明同时指定洞口和填充件，宿主先扣除洞口，再绘制门框、窗框及面板。移动门只改偏移量；换平屋顶选择另一种已登记构件及其合法字段。
3. 作者可将这组构件存为模块，在更大的蓝图里按局部坐标多次摆放。模块 ID 只在当前清单及其锁定依赖中解析，实例有独立路径。先检查依赖无环及累积展开开销，再生成实例。重复引用不复制资产。
4. 例如门偏移改成 5,500 毫米时，右边界达到 6,500 毫米。预览器指向 `parts[3].offset`，标出越界 500 毫米并阻止导出。缺少父件、重复 ID、开口重叠、屋面悬空、无效材质同样给出具体定位。
5. 通过外观检查后可以预览。实际建造仍需[阶段 B](../../requirements/functional/land/phase-b-building.md)核对地块、净空、通行、用料和授权。商业模板、私人摆放与链上实例分别记录。

## 外观、状态和动画示例

[能力边界](../../requirements/technical/resource-packs.md#a12-声明式能力)约束以下示意字段。每段是独立的局部描述，不是完整发布清单。具体字段名和取值范围待 A3 冻结。宿主先查清单声明的用途，再选对应解析器，不从文档加载工具或函数。

### 护照装饰

```json
{
  "slot": "passport.cover.decoration",
  "palette": { "paper": "#F6F0DF", "ink": "#183B56" },
  "fontId": "core:serif-01",
  "border": { "width": 2, "radius": 8 },
  "patternId": "national-pattern-01",
  "align": "center"
}
```

由宿主把颜色转换成色值，按固定版式裁剪图案。图案 ID 只指向同版本清单中的已验证图像。字体 ID 来自批准目录。禁止把任意字段整体传给 DOM、React 样式、CSS 变量或样式表。钱包地址、发行主体、金额和所有确认控件放在独立受信区域。预览中保持“样稿”标识。

### 图元和季节外观

```json
{
  "slot": "vegetation.tree",
  "unit": "mm",
  "parts": [
    { "id": "trunk", "shape": "cylinder", "base": [0,0,0], "radius": 200, "height": 2000, "material": "core:oak" },
    { "id": "crown", "shape": "sphere", "center": [0,2500,0], "radius": 1100, "material": "core:leaves" }
  ],
  "variants": [
    { "state": "snow-cover", "target": "crown", "material": "core:snowy-leaves" }
  ]
}
```

默认画树冠，宿主收到可见地块的积雪状态后更换已声明的材质。状态是固定枚举，不能写表达式、查询未探索地块或推算木材数量。无对应状态时保留默认外观。增加材质可以更新资源，增加新的气候判定需要单独评审规则。

### 门的开启动画

```json
{
  "slot": "building.door.motion",
  "state": "opened",
  "target": "entrance",
  "channel": "hingeAngleDeg",
  "durationMs": 800,
  "easing": "ease-in-out",
  "keys": [[0,0],[800,90]]
}
```

目标是[小屋](#单室小屋示例)内已声明的门。通道仅能驱动铰链表现。时间按毫秒递增，角度在构件限制内。支持声音后，可在同一状态引用已批准的短音效。拒绝相机、跨对象目标、任意属性路径、回调和支付请求。禁用动画时直接显示对应姿势，不改变门的真实状态。

### 火焰特效

```json
{
  "slot": "building.hearth",
  "preset": "core:fire",
  "color": "#FF8833",
  "intensity": 0.8,
  "heightMm": 1200,
  "particleLimit": 30
}
```

服务于已声明的壁炉挂接点。官方预设控制着色程序、生命周期和可见距离。用户上限、设备余量和协议上限同时生效，取最严格者。强度、粒子数和播放时间只影响外观，不能产生热量、伤害或燃料收益。

## 清单与资源更新

各阶段的输入、权限和失败处理见[发布与加载流程](resource-lifecycle.md)。

建议清单 `manifest.json` 绑定以下信息。单个包只提交需要的用途，例如国家包可同时提供国旗、护照和议会建筑，无需提交人物模型。

| 字段组 | 含义 |
| --- | --- |
| schema、world、issuer、revision | 清单格式、目标世界、主体类别与稳定编号、不可覆盖的作品修订 |
| requires、dependencies | 要求的官方能力版本，依赖的目录、组件或其他公共包的精确版本和摘要 |
| assets | 用途、逻辑 ID、格式、包内相对路径、字节数、摘要及允许的缩略或远景变体 |
| authors、license | 署名、许可、来源与公开授权依据，授权签名在清单外绑定摘要 |

例如国家包的 `country.flag` 指向受限图像，`passport.cover` 指向封面，`passport.layout` 指向版式数据，`building.parliament` 指向建筑蓝图。用途由宿主注册，不能用文件路径指定渲染函数。签发时锁定证件版本，持有人、编号、有效性从可信记录读取。国家更新封面后，先前签发的护照仍按原版本展示。

**发布路径**　作者在本地编辑、预览并导出。获授权的代表按[组织发布流程](community-assets.md#待开发的投稿与生效流程)提交单一新版本，完成审核、治理授权、归档和登记。构建产物独立于源码分发，网页不执行 PR 文件。协议冻结前须确定规范化字节、摘要算法、依赖排序与跨实现测试向量。

**加载路径**　启动时先用内置资源呈现，再同步有效目录。按所在区域、可见模型、打开的证件及精度需求选择依赖，按摘要去重，仅下载本地没有的内容。先验证必需资源的完整集合，再切换可见版本。切换失败时不显示混合版本。已签名的指定版本不得自动升级。可选高清资源缺失时使用同一清单指定的低精度版本。

**分发与降级**　静态服务可以直接提供公共包，后续可接世界节点或其他镜像。浏览器可用 Cache Storage 和 IndexedDB，本地应用可使用文件缓存。下载源不可用时重试其他来源并复核摘要。缓存可以淘汰，历史资源另行归档。未取得指定版本时展示占位、对象标识与可用的权威状态，避免将缺图误认为物品不存在。

## 拆仓与程序交付

目标保留一个 assets 仓库，先按维护权分 `system`、`organizations`，官方维护 `schemas`。系统内部按品牌、UI、模型、材质、动画、特效、模板、场景和大陆分类。组织继续按主体类别、世界、稳定编号、版本隔离。工具、示例及 CI 是待规划职责，本方案不创建目录。

- 官方品牌和界面美术、基础模型和占位资源可分成两个构建入口，候选名为 `@myaiworld/assets-ui` 与 `@myaiworld/assets-core`。保持依赖独立，三维数据不依赖 React。应用布局、交互、钱包及通用建模程序由官方应用维护。现有受信绘图代码随程序版本审核，不能混入动态资源包。
- 先为现有美术建立稳定导出和测试，在干净检出中替换 Web、实验、测试和 Vite 静态目录的跨仓源码依赖。比较 24 款人物、地貌、建筑、护照及图标效果，确认历史 ID、路径和许可后再拆仓。独立 Git 仓、npm 发布及目录创建分别授权。
- 已支持的资源用途可以独立更新。运行时不安装 npm 依赖、不下载执行程序。首版基础格式和后续专项格式按[格式准入](../../requirements/technical/resource-packs.md#a11-格式准入)区分。个人本地主题仍是候选，不能借此覆盖正式身份、交易信息或改变他人视图。
