# 文档开发指南

[技术方案](../README.md) · [文档首页](../../README.md) · [看板](../../planning/boards/docs/README.md) · [验证](../../verification/docs/README.md)

功能按业务领域归档，执行按模块跟踪。任务只有一处可写状态，其他页面通过相对链接引用。

## 实现与依赖

文档仓独立维护，GitHub Actions 核对内部链接。

协作约定（`AGENTS.md`） · [文档模板](../../templates/README.md) · [仓库映射](../../architecture/repositories.md)

## 仓库首页与自动化说明

各独立仓用根目录的 `README.md` 展示项目。GitHub 优先显示 `.github/` 下的 README，自动化说明因此使用可选的 `.github/AUTOMATION.md`。工作流目录可保留自己的说明。目录检查对仓库根下的 `.github/` 及其子目录免除 README 要求，仍检查文档链接和项目目录。文档仓与编排仓各自检查首页冲突，联合检查允许检出历史版本。

推送后核对默认分支、根 README 的文件摘要及 GitHub 首页实际展示的标题。

## 对接前核对

[文档检查证据](../../verification/docs/README.md#模块化整理) · [模块边界](../../architecture/boundaries.md)。改动对外接口时记录生产方、消费方、版本和兼容范围，并在对应工作项链接验收结果。

独立仓以本仓为相对路径根，工作区本地路径从共同父目录起算。每次推送和拉取请求检查内部链接、标题锚点与目录说明。见[联合方案](../devops/workspace.md#两仓独立检出)。

链接到源码时按[仓库映射](../../architecture/repositories.md)选择 BuildAIWorld 下的地址。历史证据使用固定提交，当前用法指向维护分支。

## 目录与专题页

目录 README 说明本层职责、阅读入口和相邻模块。规则、方案与实验记录各自保留适用条件，验收按版本和环境归档。工作项的状态只改主责看板。专题拆分时同步改写相对链接，在原页保留旧章节锚点和新入口。

GitHub 和 Pages 共用同一份 Markdown。流程图可用 `text` 代码块表示分支，在正文写明前置条件、异常结果和证据。站点没有 Mermaid 渲染插件。发布前对照[构建说明](../../site/README.md)，确认新文件进入 Git 清单，旧章节链接仍能定位。

## DOC-0004

[功能](../../requirements/functional/sites.md#在线文档站) · [技术](../../requirements/technical/sites.md#在线文档发布) · [验证](../../verification/docs/README.md#doc-0004)

在 site/ 用 Astro Starlight 与 Pagefind 构建中文站。从 Git 文件清单生成临时 Markdown、标题、导航和源码映射，根索引保留在 reference，子目录 README 转为目录首页。按 Markdown 语法树处理链接、锚点和配图，限制原始 HTML。复用 assets 中的品牌和横幅。先检查源码，再验证构建结果的页面、链接和片段，桌面及手机实测搜索、主题和跳转。Pages 工作流仅发布 dist，异常时重新部署已验证版本。官网 src/ 添加常驻五语链接，test/ 覆盖各语言及窄屏。站点先上线，再发布官网。
