# GenkiPlay · Pixel Art

[下载可试玩的单文件预览](https://github.com/Genki-life/genki-mini-games/raw/refs/heads/pixel-art/pixel-art.html) · [查看首页源码](index.html)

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

