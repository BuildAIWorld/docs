# 官网与 Pages 验收

[返回工程运维验证](README.md) · 入口、语言、首屏、动画、搜索与分享。

## OPS-0003

2026-12-21 · [工程方案](../../development/devops/website.md#ops-0003-官网独立初始化) · [公开首版 4619cec](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/4619ceccd36df238b310c53ef775fa93faeafcb3)。本地 website 和远端 main 一致，独立历史共 17 个文件。核对父仓忽略、三份官方 SVG 和组织公开群岛配图。无依赖目录、构建输出、个人配置或私有仓历史。

macOS、Node.js 24.18.0、npm 11.16.0、Chrome。npm ci、npm run check（3 项 Node 测试、类型检查、Vite 构建）、npm run test:browser 通过。五语在 1440×900、768×1024、390×844、320×568、667×375 均无溢出。核对偏好保存、恢复自动、无公网地址时禁用双卡。另从本机 5176 实际进入 5175 游戏地图和 5173 Council 首页。静态版未加载 Babylon.js。未测真实移动设备、正式目标、3D 演出或线上发布流程。

GitHub 在组织站首次推送后自动从 main 根目录部署，站点一度返回 200。停止分支自动发布并在 Pages 设置执行 Unpublish site，界面确认 GitHub Pages unpublished。保留 GitHub Actions 来源，仓内没有部署工作流。

## OPS-0004

2026-12-21 · [官网仓](https://github.com/BuildAIWorld/buildaiworld.github.io) · [首次构建发布](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50828652421) · [黑板源码](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/a76612d55deab06e2cc07f2b10b28468c978ec2f) · [自动发布](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50829143543)。

macOS、Node.js 24、Chrome 下 npm run check 和 npm run test:browser 通过。覆盖五语与五种尺寸、输入过程、暂停、自动换句、按键补全与翻页、同主题切换语言、减少动态、入口位置、双站跳转及未配置地址提示。继续采用公开群岛配图。未验收完整 3D 模拟、真实手机或正式目标站。

[公开首页](https://buildaiworld.github.io/)首次工作流和黑板部署均通过。线上 Chrome 实际请求 HTML、CSS、JS、图片均返回 200。检查逐字显示、补全、暂停，五语在 1280×800、375×812、320×568、667×375 下均无滚动，双卡提示暂未开放。复查 1280 宽度发现短尾行，已[均衡换行](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/d0b0a9b53ea3f3cff2bd8f379d6bb3ab03681ec7)，本机复跑通过。[版式部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50829495400)。

最终版自动发布成功，公网样式已生效，Chrome 再次通过上述五语与四种尺寸检查。

## OPS-0007

[部署和域名迁移](../../development/devops/website.md#ops-0007-pages-临时入口与域名迁移) · [游戏地图](../web/resources.md#fe-0015) · [双厅](../council/preview.md#co-0006-临时公开交付) · [入口联合检查](../integration/repositories.md#ops-0007)。

## OPS-0008

2026-12-22 · 本地通过，待验收。官网 src/RiverView.tsx、river.ts、story.ts 与 test/。Node 24.18.0 下 npm run check 通过 5 项测试、类型检查与构建。异步场景包约 262 kB gzip，Vite 提示单包超过 500 kB（未压缩）。默认构建 npm run test:browser 通过。Chrome 复测五语、五种视口、双卡和黑板，模拟延迟、页面隐藏、减少动态、无 WebGL、脚本失败和上下文丢失。用绘制调用计数核对暂停、恢复和反复卸载。场景测试未见外站请求。

1280×800 与 390×844 连续运行超过 45 秒，分段截图检查过桥、交接、建房、灯光和重置。按公开配置构建确认 /web/、/council/ 与地图预览标识。调整近树和取景后补查 667×375、竖屏及桌面关键帧。仅本机 Chrome 视口模拟，未测真机帧率、长时间显存或线上部署。

## OPS-0010

2026-12-22 · 本地通过，待验收。website/index.html、src/main.tsx、RiverView.tsx、GuideBoard.tsx、tips.ts、style.css、planet.ts、river.ts、story.ts 及本地美术副本。Node 24.18.0 下 npm run check 通过 6 项测试、类型检查和 Vite 构建。npm run test:browser 通过，覆盖五语和五种视口、遮挡与焦点前置条件、首帧同步、延迟脚本、双卡、黑板、暂停、可见性、降级及反复挂载。切换语言引起黑板高度变化时允许按新构图重绘暂停帧，复测前后均停止连续绘制。

内联星空 CSS 单独 gzip 为 430 字节，冷加载无群岛图、星空图片或外站业务请求。默认构建入口约 76 kB gzip，独立场景块约 275 kB gzip，Vite 仍报告未压缩块大于 500 kB。模拟延迟至超时，先开放前景，脚本到达后入口保持可用。减少动态时确认未请求场景块。

另用临时公开路径配置检查 /web/ 和 /council/，地图预览标识保留。本地 Chrome WebGL2 的 1152×720 与 390×844 视口各录制约 53 秒，检查首屏、球面到河谷的连续画面、木桥路径、递料、木屋及下一轮仅河谷。另查手机横屏关键帧。两份录屏人为延迟场景请求 750 毫秒以展示加载态。未测实机、其他浏览器、长期 GPU 占用及公网部署。

### 星球展平后的空帧

2026-12-22 · [OPS-0010](../../planning/boards/devops/README.md#ops-0010) 重开。按[开场衔接方案](../../development/devops/website.md#ops-0010-官网星球开场)修复并发布，待验收。保留 [OPS-0012 镜头翻转](#ops-0012)记录。此前只检查桥的投影矩阵，且在约 5.5 秒请求文字模块时停止。空帧不上传矩阵。

- 复现于官网 84a0d97。Chrome 模拟 392×650 和 375×667，约 5.6 秒地球材质释放后，原先预热的地表程序已随网格材质切换失效。地表与阴影重新编译，出现一次无场景绘制的蓝色清屏。新增 test/river.mjs 在旧构建上采样 59 帧，捕获 1 次空帧，相邻帧 RGB 平均绝对差峰值约 82.5（每通道 0 至 255）。
- website/src/planet.ts、river.ts 与 light.ts 共用展平时点。地表和阴影程序随共享材质保留，首帧后按地形顶点格式准备。待两者均就绪才交接，半秒内逐渐引入光影、水面和旗帜摆动。慢编译时保持展平画面，跳过开场直接使用河谷光照。
- Node 24.18.0、Chrome WebGL2。默认构建 npm run test:browser 通过首次打开、刷新、过桥构图、暂停、跳过、降级及五语八视口回归。交接前后读取 48×48 像素缩略图，检查空帧和相邻帧突变，直到河谷时钟达到 1.7 秒。默认及公开入口变量构建 npm run check 均通过 6 项测试、类型检查和构建，node test/search.mjs 及公开配置的 --public 检查通过。node test/sync-art.mjs 通过。Vite 仍有异步场景大块提示，公开配置场景 gzip 约 263.45 kB。
- 公开配置本地预览分别检查 320×568、392×650、844×390 和 1280×800。从星球可见到地面接管后约一秒，逐帧均有场景绘制，地表接管首帧含阴影绘制，交接时没有重新链接 GPU 程序。另分别模拟地表和阴影编译延迟，等待期间保留展平画面，恢复后无空帧。均为本机 Chrome 测试，未测真机或 Safari。

**公开发布。** 2026-12-22 用户授权提交与上线。[官网 604e2e3](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/604e2e326b5d1f8106d484af74bfa063666c8751) 已推送至 main，[Pages 构建与部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/51035428273)成功。公网根页与简中页均加载 river-IZ6VcbFW.js。Chrome 模拟 375×667、DPR 2，首次打开和刷新在交接前后各采样 59 帧，两次均无空帧，相邻帧 RGB 平均绝对差峰值分别约 2.59 和 2.56。另以 392×650 查看简中页，从星球到地表共记录 397 帧，每帧均有场景绘制，地面首帧包含阴影，交接时未重新链接 GPU 程序。两入口仍为 /web/ 和 /council/。未测真机或 Safari。

## OPS-0011

2026-12-22 · 本地验证，待验收。按[两分钟分镜](../../requirements/functional/sites.md#官网实时河谷演示)与[加载方案](../../development/devops/website.md#ops-0011-河谷的一天)检查 website/src/ 和 website/test/。官网自有场景、房型、人物及动作与游戏独立。三块挂牌数字仅为演示，成交不发业务请求。

- Node 24.18.0 下 npm run check 通过 6 项测试、类型检查和构建。路径每 0.1 秒抽样，检查过桥、双方停步、人物间距、三块地的挂牌顺序、单次成交、买家通过开启的门和夜末复位。node test/sync-art.mjs 校验公开副本一致。
- 默认构建 npm run test:browser 通过五语、五种视口、双入口、逐字与翻页、首帧同步、延迟超时、暂停、隐藏、反复卸载、无 WebGL、减少动态和上下文丢失。模拟木屋分块失败，跟踪着色器时钟确认回到河谷起点，无后续成交，双入口仍可操作。
- 公开路径配置的 Vite 产物中，入口 JS 约 76.08 kB gzip、异步 Babylon.js 场景约 263.33 kB gzip，后者未压缩超过 500 kB，仍有构建提示。星空样式单独 gzip 为 430 字节，无独立背景请求。木屋、通用构件、独栋、庄园、挂牌、交易和天气七个后续 JS 块合计约 8.07 kB gzip。首帧前没有加载房型和成交模型。
- 本机 Chrome 159，390×844，禁用缓存各测一次。从导航开始至页头挂载、场景就绪、入口淡入结束，本地约为 57、358、990 毫秒，模拟下行 1 Mbps 和 110 毫秒延迟约为 879、3258、3907 毫秒。超时时间从前景就绪开始计算。两次均试点双卡，不代表公网时延。
- 在浏览器内临时控制时钟，跨三轮按相同时间点采样，单次各取 35 个帧间隔。1200×750 在庄园第 70 秒和雨夜第 115 秒，帧间隔中位数约 16.7 毫秒，每帧 drawElements 峰值 96 和 80。390×844 另抽一轮为 16.7 毫秒、78 和 76。切五语核对已售和收款文字，暂停时切 844×390 复查构图。桌面三轮相同时间点的 WebGL 创建减删除计数均为 165 个缓冲区、1 个纹理、2 个程序。该方法只测帧间隔与对象数量，未测 GPU 执行时间、长期显存或低端真机。
- 另在浏览器拦截交易模块，使其请求失败，确认未出现成交和收款文字，回到河谷并能点击两张卡。首轮录制时重新构建替换了分块，曾出现 404，验收以固定构建重新运行的结果为准。部署更新后浏览器旧页面可能仍请求上一版分块。
- 最终公开路径配置保留 /web/、/council/ 和地图预览标识。固定同一份构建，在 1152×720 和 390×844 各录制约 127 秒，场景请求人为延迟 750 毫秒以显示星空。复查连续过桥、交木料、挂牌、三栋并存、钥匙与钱袋交接、入户、亮灯、桥头旗帜、夜雨和河谷复位。两端均未报告请求失败或页面异常。录制使用本机 Chrome 模拟视口，未测其他浏览器和真机。

**公开发布。** 2026-12-22 用户授权提交与推送。[官网 000574c](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/000574c29f0216d87a373efb1f157354f4260adf) 与 [素材 5fa29cb](https://github.com/BuildAIWorld/assets/commit/5fa29cb) 已推送至 main。[GitHub Pages 构建与部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50868304764)成功。Chrome 实测[公网首页](https://buildaiworld.github.io/)返回 200，星球推进至河谷，木桥可见，切换英文、暂停恢复和两张卡的点击条件正常，目标为 /web/、/council/。开场、木屋构件及挂牌脚本加载无报错。完整两分钟验收依据为本地录制。

## OPS-0012

2026-12-22 · 本地通过，待验收。[加载过场与缩放](../../development/devops/website.md#ops-0012-官网加载与缩放)与 [OPS-0010](#ops-0010) 手机回归。涉及 website/index.html、src/main.tsx、RiverView.tsx、style.css、zoom.ts、camera.ts、river.ts 和 test/river.mjs。

- 375×667、DPR 2 模拟手机下复现。约 4.47 秒，俯视角叠加构图偏移后越过垂直方向，画面翻转，桥中心投影从约 173 像素跳到 495 像素后返回。相机上方向改为随相机旋转。浏览器测试读取发送至 WebGL 的投影矩阵，两次进入均保持桥中心在页头与黑板之间，连续采样纵向位移小于 25 个 CSS 像素。另以 1/15 秒步长检查前 6 秒，320×568、375×667、360×740、390×844、430×932、844×390、1280×800 未再翻转。
- Node 24.18.0 下 npm run check 通过 6 项测试、类型检查和构建，npm run test:browser 通过。阻断入口脚本约 8 秒后点击重新加载，恢复应用。模拟三维下载时跳过、Escape 及 3 秒超时，双入口可用，迟到的模块未创建星球。另在着色器预热时发送 Escape，确认已显示加载和准备两种状态，跳过后直接看到河谷。复查五语、暂停、缩放事件取消、普通输入、页面隐藏、减少动态、无 WebGL 和上下文丢失。
- 公开路径配置本地构建入口 JS 约 77.83 kB gzip、场景约 263.37 kB gzip，Vite 仍提示未压缩大块。内联星空与过场样式合计 1026 字节 gzip。375×667 录制开场至过桥，人工延迟场景请求 1.6 秒，逐帧核对俯视前后。双卡目标仍为 /web/ 与 /council/。仅本机 Chrome 视口、合成手势和键盘事件，未测真机、Safari 或系统辅助缩放。

**公开发布。** 2026-12-22 用户授权提交并推送。[官网 645dcad](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/645dcadf50e20560c4c8bb7d3a43b193a08744ea) 已推送至 main，[Pages 构建与部署](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50920243396)成功。在 Chrome 中以 375×667、DPR 2 模拟手机首次打开并刷新[官网](https://buildaiworld.github.io/)，两次均观测到加载世界与准备场景提示。开场至约 5.65 秒，桥中心纵坐标约 144 至 179 个 CSS 像素，始终在页头下缘 64 与黑板上缘 297 之间。两次均拦截了模拟 Ctrl 滚轮缩放，双入口可点击，目标保持 /web/ 和 /council/，未见页面异常或 HTTP 错误。

## OPS-0014

[官网页头图标](../../development/devops/website.md#ops-0014) · 2026-12-22，本地通过。

官网 dbd6475，website/src/main.tsx、github.svg 和 style.css 实现图标和响应式文字。Node 24.18.0 下 npm run check 通过六项测试、类型检查和构建。npm run test:browser 通过五语六视口与 844 × 390 触屏横屏回归，覆盖 767 和 768 像素断点、键盘焦点、地址及点击区域。320 像素下缩小字标，修复语言选择换行。移动端为 Chrome 模拟，未测真机。

[Pages 发布成功](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50928451475)。[公网](https://buildaiworld.github.io/)复测 1440、768、390、320 和触屏横向 844 像素下五种语言，GitHub 组织与文档地址正确，桌面图文、手机纯图标，页头无重叠。

## OPS-0015

2026-12-22 · [紧凑黑板与手机双入口](../../development/devops/website.md#ops-0015)本地验证通过，待验收。website/src/GuideBoard.tsx、tips.ts、board.css、main.tsx、i18n.ts、style.css 与 test/browser.mjs。保留独立场景暂停、公开入口和原有五语六个主题。

- npm run check 通过 6 项测试、类型检查和构建。Vite 仍提示异步 Babylon.js 分块超过 500 kB。npm run test:browser 通过。验证上一条、下一条、首尾循环、快速连续操作、键盘、点正文不补全、写完停留约 5 秒、语言切换、减少动态、场景加载及相机回归。
- 默认构建覆盖五语和 8 种视口，逐条核对六句可在同一高度显示。两个箭头有 44×44 的操作区，不覆盖文字区域。原页头资源、未配置时的提示及目的站地址均保留。
- 使用公开入口变量在本机复查五语及 10 种视口。模拟用户截图的 392×650 视口，按 main 边界量取，英文由约 364 降到 171 CSS 像素，中文由约 338 降到 152 CSS 像素。320×568 英文由 384 降到 186 CSS 像素。两卡等宽同排，地图预览可见，链接为 /web/ 和 /council/。检查移动端河谷、过桥和建造画面，仅 Chrome 模拟手机尺寸，未测真机内置浏览器。

**公开发布。** 2026-12-22 用户授权上线。[官网 0cfdbcd](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/0cfdbcd528810990c67b25a9a8f022f47ff3c9d7) 已推送至 main，[Pages 发布](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50932731935)成功。公网首页返回 200。Chrome 移动模拟 392×650 下底部区域英文 171、简中 152 CSS 像素，320×568 英文 186 CSS 像素且无横向溢出。入口同排，可点按，目标为 /web/、/council/，地图预览标识可见。触屏前后翻页、写完后停留 4998 毫秒自动换条、切换简中及独立场景控制显示通过，未观察到页面异常或 HTTP 错误。

## OPS-0016

2026-12-22 · [官网分享与五语搜索](../../development/devops/website.md#ops-0016)本地验证通过，待验收。website/index.html、vite.config.ts、src/About.tsx、metadata.ts、search.tsx、main.tsx、style.css、分享 JPEG、构建类型依赖及 test/。macOS，Node.js 24.18.0，Chrome 移动模拟。

- 默认及公开预览变量构建均通过 npm run check 的 6 项 Node 测试、类型检查及构建。异步 Babylon.js 仍有分块大小提示。node test/sync-art.mjs 通过。默认构建 npm run test:browser 通过键盘打开介绍和 Esc 关闭后焦点返回、五语八视口、过场、镜头、场景暂停、资源降级和导航回归。
- 默认执行 node test/search.mjs，配置地图预览、/web/ 和 /council/ 后执行 node test/search.mjs --public，均通过。无脚本请求五个地址均返回 200，标题各异，正文与链接可读。校验 canonical、六个 hreflang 项、Open Graph、X 大图、JSON-LD、robots.txt 和 sitemap.xml。图片指纹地址可在本机构建读取，格式为 JPEG，1200×630，280790 字节。手动分享方图 960×960，未进入构建产物。切换地址和存储偏好通过，首屏无分享图请求。
- 公开配置本地预览以 320×568、392×650、667×375、1280×768 验证五语，开关脚本均无横向溢出，四个介绍链接可定位和点按。抽查简中、英文、日文排版。开发服务器直达根页、简中和日文正常。

**公开发布。** 2026-12-22 用户授权提交与上线。[官网 84a0d97](https://github.com/BuildAIWorld/buildaiworld.github.io/commit/84a0d97291fd402ff66a223e06c9589d4c8a7311) 已推送至 main，[Pages 发布](https://github.com/BuildAIWorld/buildaiworld.github.io/actions/runs/50937463306)成功。以公网地址替代本地预览，使用 Twitterbot 标识禁用脚本复测五语页面，均返回 200。分享元数据、结构化数据、规范链接、导航、站点地图、抓取规则与封面尺寸均通过。Chrome 模拟触屏切换语言、打开介绍和返回自动模式通过。用 MicroMessenger 标识复核根页和简中页，标题及大图标签可读。公网 [JPEG](https://buildaiworld.github.io/assets/my-ai-world-BvTKjE_j.jpg) 与本地文件逐字节相同。

未在 X、微信真机验证卡片或历史缓存，未接微信签名，未向搜索平台提交，未测收录或流量。
