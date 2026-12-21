# 公共素材发布与建国登记技术方案

2026-12-21 · 系统素材与样例已迁入公共目录（`assets/README.md`），组织投稿与链上登记尚未实现 · [归属要求](../../requirements/functional/community-assets.md) · [建国流程](../../notes/founding.md) · [实现现状](../../verification/assets/assets.md)

## 目标

社区可以使用 AI Agent 创作、预览和提交素材，无需项目方为每个国家改动 DApp。GitHub 仅保存获授权的公共素材源文件、评审和版本历史。链上保存提案、授权、素材版本摘要和生效记录。建国首版同时满足社区联署等链上条件与素材发布条件才生效。本需求独立于本轮无主之地探索开发。

## 素材与程序分离

遵循[资源包技术要求](../../requirements/technical/resource-packs.md)与[官方低代码接口](resource-packs.md)。开发团队随应用发布受信代码。官方与社区动态包都只接受数据，模板仅使用受限的布局和构件字段，禁止 CSS、HTML、JS、TS 和其他可执行内容。

核心程序维护可信渲染器、模板、字段规范和通用占位样式。所有者通过版本化清单声明各用途使用的资源。公共素材按维护权限区分开发团队与玩家组织，组织内部再分国家、城市和社区。人物与建筑仅收公共模型和模板。私人住宅、家具、定制形象及其外景走[链外分发](../../notes/world-services.md)。当前在工作区分目录管理，计划按[共享资源仓边界](../../architecture/repositories.md#素材独立仓规划)独立交付。

## 已接入的目录与依赖

- system（`assets/system/README.md`） 保存开发团队维护的具体造型、绘图程序、特效、模板和站点标志。应用显式导入所需文件。模型通过图元接口输出，前端管理相机、网格、交互与生命周期。实际地貌、储量与归属由游戏规则和链上数据决定。
- organizations（`assets/organizations/README.md`） 仅预留国家、城市和社区入口。Vite 只挂载 `assets/system/static`，开发服务器拒绝直接访问组织目录。现有示例护照仍按旧版签发记录匹配。
- schemas（`assets/schemas/README.md`） 预留开发团队维护的格式规则。当前目录划分不提供 GitHub 写入授权或合并保护。私人内容没有项目仓库路径。

## 待开发的组织版本包

下列路径仅用于规划，政府素材由所属国家授权。首个正式组织包须在授权和审核流程就绪后发布。

```text
assets/organizations/
  communities/<world-id>/<community-id>/v1/
  cities/<world-id>/<city-id>/v1/
  countries/<world-id>/<reserved-id>/v1/
    manifest.json
    symbols/flag.png
    symbols/emblem.png
    passport/cover.webp
    passport/layout.json
    models/monument.building.json
```

- 建国提案先预留不可复用的编号，成立时沿用或映射到正式国家编号。国名、简称、别名写清单供检索。改名不搬目录。私域指发布权限，公开仓库中的文件仍然公开。
- 清单列明世界、预留编号、版本、规范版本、资源用途、相对路径、文件摘要、渲染器版本、作者和许可。国旗和护照外观先作必需项候选，其他槽位可选。护照编号、持有人、有效性等由 DApp 读取链上数据后绘制，素材不能覆盖可信字段。
- 首版使用[格式准入表](../../requirements/technical/resource-packs.md#a11-格式准入)中的基础数据。受限 SVG 等通过专项校验后才能启用。二维数据只引用官方图形字段，不能指定 Canvas 方法或直接访问宿主。作者可用 AI 生成创作代码，导出为可校验的描述文件。生成器由作者在投稿包外另存供复现，钱包页面不导入社区脚本。确需自定义渲染能力时单独评审通用渲染器。现有 `assets/system/buildings/house.ts` 是内置预览样例。正式组织提交的建筑只含[蓝图数据](resource-packs.md#单室小屋示例)。
- 从护照素材表（`assets/system/templates/passport/artwork.ts`）和样式映射（`web/src/features/passport/catalog.ts`）开始，将手写国家分支替换为按世界、主体、版本和用途查找资源。旧证件保留原签发版本，缺失时显示占位与链上验证信息。无需每次新增国家都重新打包 DApp。

## 待开发的投稿与生效流程

1. **预留。** 发起人取得链上提案编号和专属目录。模板工具生成素材包、预览与检查报告。任何社区成员都可在 fork 中协作。链上提案指定的代表批准发布内容，不能单凭 GitHub 用户名代表国家。
2. **绑定。** 先按[发布流程](resource-lifecycle.md#从原稿到生效版本)完成格式转换和最终预览，再按固定路径排序和规范化清单生成包摘要。摘要覆盖最终素材字节及依赖，排除自引用签名。代表签名绑定世界、提案、目录、版本、摘要和有效期。居民联署绑定章程及同一素材摘要。修改素材后重新授权和联署，避免居民签署的图案被替换。
3. **审核。** 受保护主分支要求可信检查通过。只允许 PR 变更该提案的单个新版本目录，拒绝跨目录移动、删除历史版本、符号链接、子模块及未声明文件。核验公共归属和授权，递归排除私人依赖、原稿、预览和用户记录。验证签名、格式、尺寸、外链限制、渲染预算和预览。AI 辅助内容审核，争议转人工。检查绑定实际待合并版本，更新提交后重新检查。高权限任务不执行投稿代码。
4. **发布。** 满足审核要求后由机器人合并，复核合并结果的包摘要，生成只读版本、预览和独立镜像。记录仓库、合并提交、目录和摘要。合并本身不能激活国家。
5. **登记。** 首版建议由链上认可的发布签署方对已发布版本出具凭证，任何人可提交。合约核对签署方、世界、提案、摘要、版本、有效期及防重放编号，并与联署、公示等条件一起检查。GitHub 与链上无法原子提交，凭证延迟时保持待发布，可重试；提案过期按建国规则退出，已归档的素材不能自动生效。
6. **更新。** 成立后按该国治理授权追加新版本，旧版本保留。客户端只加载与链上生效摘要匹配的包。仓库不可用时从镜像取回并复核，校验失败回退占位。链上摘要证明内容一致性，长期可用性依靠归档和多处保存。

## 验收与未决项

- 新增示例国家不改前端源文件。跨国目录、伪造授权、联署后换图和提交中夹带程序变更均不能发布。
- 仅合并、仅联署、凭证不匹配都不能成立。重复提交不重复建国。允许渲染时可还原旧护照的历史外观。遇到[安全停用](resource-lifecycle.md#安全停用与恢复)时仍能核对历史记录。
- 发布签署方暂为信任依赖，需另定多人授权、轮换、审核时限、申诉和服务不可用时的替代流程。尺寸、颜色、文件大小、三维预算、许可和审核标准另行制定。

GitHub 机制参考：[CODEOWNERS](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) · [自动合并](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/automatically-merging-a-pull-request) · [隔离不可信投稿](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)。
