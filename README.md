# Genkiplay工位小游戏 · Genki Web Demo

面向电脑前疲倦打工人的 4 个 30 秒前置互动小游戏 Demo（纯前端、零上传、本地摄像头体感识别 + 键鼠兜底）。

- **暴揍老板 PK**（第一人称视角出拳 + 老板面具/本地传图）
- **甩锅大作战**（偏头/挥手顶飞飞锅）
- **红灯绿灯：偷摸伸懒腰**（举手攒分 & 静止防抓包）
- **对线降压**（4-2-4 呼吸稳态挑战）

## 3D 工位首页 Demo

游戏源自 [Genki-life/genki-mini-games](https://github.com/Genki-life/genki-mini-games/tree/0bbc86b21de1aad6c5c34e5c323aa592fdb4d111) 的 main 分支。线上首页和 app.js 已与该版本比对。app.js、camera.js、audio.js、pixel-sprites.js、office-lobby.js 和 styles.css 保持原样。

可直接用支持 WebGL 2 的 Chrome 打开 index.html，或执行 npm start 后打开 http://localhost:4871/。没有 WebGL 2 时使用原版像素办公室。桌面和竖屏截图见 preview.jpg 和 mobile.jpg。

- index.html 额外引入 desk.css、logo.svg 和 workspace.js。desk.js 在原 app.js 启动前添加首页按钮，通过原 data-start-game 监听进入模拟匹配。工位渲染随 OfficeLobby.start / stop 启停。原匹配、键鼠或摄像头准备、游戏、结果和 Genki 放松页面保持像素风。
- 主页沿用上版 GenkiPlay 视觉原型的 Logo、角色和字体。crew.js 为封面角色绘制，desk.js 为工位和入口，工作区内执行 npm ci 后可用 npm run build 重新打包。CSS 可直接修改。
- 暴揍老板 PK 为固定的本周推荐示意，没有新加周榜逻辑。文件夹、便签、咖啡杯分别进入甩锅大作战、偷摸伸懒腰和对线降压。

![3D 工位首页](preview.jpg)
