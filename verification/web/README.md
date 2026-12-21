# Web 前端验证

[验收索引](../README.md) · [看板](../../planning/boards/web/README.md) · [实现边界](../../development/web/README.md) · [源码说明](../../../web/README.md)

从工作区根运行 `npm run build -w @myaiworld/web` 作为基础检查。专项复测按具体记录执行，标明环境、版本、结果和未验证项。

[自动化测试](../../../web/test/README.md)覆盖会话、地图、导航和角色等场景。[原有素材迁移](../assets/assets.md#本地迁移验证)有本机浏览器检查记录。下一轮须明确桌面、手机和目标链部署环境。

## FE-0002

浏览器端构建通过。开发服务器与实验站的边界测试已覆盖新路径，原网页交互及新版链协议适配另验。见[联合核验](../integration/README.md#浏览器与世界节点)。
