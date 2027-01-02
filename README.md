# GenkiPlay · Pixel Art

[下载可试玩的单文件预览](https://github.com/Genki-life/genki-play/raw/refs/heads/pixel-art/pixel-art.html) · [查看首页源码](index.html)

下载后用 Chrome 打开 `pixel-art.html`。点击 PLAY NOW 进入本周游戏，也可以从 Archive 选择 Practice 试玩往期游戏。排行榜和连续打卡使用演示数据。

![Calendar Boxer 五秒循环分镜](calendar-boxer-preview.gif)

## 本地开发

打开 `index.html` 或执行 `npm start` 后访问 http://localhost:4871/ 。首页布局和动画由 `pixel-lobby.css` 与 `pixel-lobby.js` 控制。修改后运行 `node build-preview.cjs` 重新生成单文件预览。原 3D 工位入口保留在 `workstation.html`。

## 原版游戏

四款游戏在本地识别动作，联网时提交分数和计分事件。原始摄像头画面和照片留在设备上。

- **暴揍老板 PK**（第一人称视角出拳 + 老板面具/本地传图）
- **甩锅大作战**（偏头/挥手顶飞飞锅）
- **红灯绿灯：偷摸伸懒腰**（举手攒分 & 静止防抓包）
- **对线降压**（4-2-4 呼吸稳态挑战）


## Staging 大厅接口联调

测试分支使用同源 /api/v1，入口为 index.html。先按[飞书前端接入包](https://ycnur6yhjfgw.feishu.cn/wiki/GAfLwLygQigPapkSjGucThyTnse)配置本地 HTTPS，在接入包目录完成 npm run login。将 frontend-kit 放在工程根目录或通过 GP_KIT 指定绝对路径。Node 22.14+ 执行 `npm run dev:staging`，访问 https://genkiplay.localhost:5173/ 。代理仅监听回环地址，Access 凭据和联调包不进入 dist。

验收时检查游客昵称及头像、主推及历史目录、四款游戏详情、当期周榜与个人最佳。Refresh 会重新拉取数据，Full Board 按服务端游标翻页。游客未上榜显示 Unranked，接口失败显示 Unavailable。测试 ID 仅用于选择已安装的四个本地游戏，榜期 ID 和结束时间从接口读取。服务可用时，游戏使用服务端开局，键鼠练习会保存成绩但不写入周榜。目录断网明确提示本地练习，维护状态禁用游戏，历史榜不展示模拟数据。

Vercel 构建命令为 `npm run build:staging`，输出 dist。完整站需由测试网关将网页请求转发至此部署，保留 /api/v1 和 /assets/avatars 的既有同源路由。直接访问纯静态预览不会获得测试 API。

### 对局和挑战

在测试网关上使用键鼠开始一局，等待 35 秒（对线降压 36 秒）后核对不计榜结果。只有全程摄像头局具备竞榜资格，最终状态以服务端结算为准。开局重试复用同一请求键；结算响应丢失先查本人单局，仍在进行时才允许重交原结果。待核对的单局 ID 与事件仅保留在当前标签页的 sessionStorage，完成后清除。中途退出不生成分数，服务端的未完成对局等待过期。

结果确认后可复制挑战链接。目标接口决定可用性、规则兼容性与计榜资格。分享链接使用当前站点地址，localhost 仅限本机，跨设备联调请使用同源测试站。不要将链接或会话信息写入公开日志。Google 登录不属于本次十条游客接口。

运行 `node --test tests/*.test.cjs` 检查计分、会话和请求格式。测试均在本机运行，不会写入测试库。

### HTTP 2.2.0 游戏累计榜

联调包使用 v1.4.0。榜单与个人名次优先用游戏的 `board_period_id` 查询。同一游戏跨期累计，`period_id` 仍用于运营周期、开局资格和换期检查，切换时清空分页。旧版 2.1 响应缺少榜单标识时，只有主推游戏回退到当期 ID，往期保留练习入口，不猜测历史榜单。

Archive 每款游戏读前三条，保留服务端并列排名。打开 Full Board 后查询本人名次与个人最佳，使用游标加载更多。未上榜、空榜和服务异常分别展示。往期游戏只能练习，不新增榜单成绩。测试环境的历史榜可能为空，界面不会补入模拟成绩。
