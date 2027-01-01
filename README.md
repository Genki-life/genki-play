# GenkiPlay · Pixel Art

[下载可试玩的单文件预览](https://github.com/Genki-life/genki-play/raw/refs/heads/pixel-art/pixel-art.html) · [查看首页源码](index.html)

下载后用 Chrome 打开 `pixel-art.html`。点击 PLAY NOW 进入本周游戏，也可以从 Archive 选择 Practice 试玩往期游戏。排行榜和连续打卡使用演示数据。

![Calendar Boxer 五秒循环分镜](calendar-boxer-preview.gif)

## 本地开发

打开 `index.html` 或执行 `npm start` 后访问 http://localhost:4871/ 。首页布局和动画由 `pixel-lobby.css` 与 `pixel-lobby.js` 控制。修改后运行 `node build-preview.cjs` 重新生成单文件预览。原 3D 工位入口保留在 `workstation.html`。

## 原版游戏

面向电脑前疲倦打工人的 4 个 30 秒前置互动小游戏 Demo（纯前端、零上传、本地摄像头体感识别 + 键鼠兜底）。

- **暴揍老板 PK**（第一人称视角出拳 + 老板面具/本地传图）
- **甩锅大作战**（偏头/挥手顶飞飞锅）
- **红灯绿灯：偷摸伸懒腰**（举手攒分 & 静止防抓包）
- **对线降压**（4-2-4 呼吸稳态挑战）


## Staging 大厅接口联调

测试分支使用同源 /api/v1，入口为 index.html。先按[飞书前端接入包](https://ycnur6yhjfgw.feishu.cn/wiki/GAfLwLygQigPapkSjGucThyTnse)配置本地 HTTPS，在接入包目录完成 npm run login。将 frontend-kit 放在工程根目录或通过 GP_KIT 指定绝对路径。Node 22.14+ 执行 `npm run dev:staging`，访问 https://genkiplay.localhost:5173/ 。代理仅监听回环地址，Access 凭据和联调包不进入 dist。

验收时检查游客昵称及头像、主推及历史目录、四款游戏详情、当期周榜与个人最佳。Refresh 会重新拉取数据，Full Board 按服务端游标翻页。游客未上榜显示 Unranked，接口失败显示 Unavailable。测试 ID 仅用于选择已安装的四个本地游戏，榜期 ID 和结束时间从接口读取。当前未接入开局和结算，不提交练习成绩。目录断网明确提示本地练习，维护状态禁用游戏，历史榜不展示模拟数据。

Vercel 构建命令为 `npm run build:staging`，输出 dist。完整站需由测试网关将网页请求转发至此部署，保留 /api/v1 和 /assets/avatars 的既有同源路由。直接访问纯静态预览不会获得测试 API。
