# MY 한국어

**面向 aespa 粉丝 MY 的韩语学习网站。** 从演唱会上的问候、互动和安可学起，练习把单词和语法连成能听懂、会使用的句子。

[免登录备用站](https://au-cu.github.io/MY-Korean/) · [账号同步版](https://yuniverse-my-korean.pages.dev/) · [下载离线版](https://github.com/Au-Cu/MY-Korean/releases/latest/download/MY-Korean.html) · [版本记录](https://github.com/Au-Cu/MY-Korean/releases)

本项目由粉丝独立制作，未经 aespa 或 SM Entertainment 官方授权或背书。

## v1.1.0 · 59 节课

第 19、24 课可练习 아요 / 어요 与过去式的选择。第 2–18 课为独立音变单元，含口盖音化、连音、鼻音化、流音化、紧音化和送气化等。点例句中的韩语可查词卡。备用站使用浏览器本地存储，在共享设备上请勿录入私人内容。

## 从哪里开始

- **准备看演唱会**　选「演唱会速成」，先听韩语，再看中文释义和语法拆解。部分例句来自 aespa 现场录像的机器转写，可能有误。
- **从零系统学**　选「系统学习」，从韩文字母开始，逐步练习造句和 TOPIK 听力、阅读与写作。
- **在手机和电脑间切换**　在线版可用同一账号同步个人学习集、进度和错题。不同账号的数据相互独立。
- **离线使用**　下载 `MY-Korean.html`，用浏览器打开即可学习。朗读已内嵌，进度保存在当前浏览器，外部真题和视频链接仍需联网。

## 本地学习

使用 Node.js 24，在仓库根目录运行 `node preview.cjs`，浏览器打开 http://127.0.0.1:4173/ 。本地预览使用浏览器存储，不连接云端账号。运行 `node offline.cjs` 可生成离线学习页 `MY-Korean.html`。

## 云端版本

运行 `node cloud-build.cjs` 生成 cloud-dist。Worker 入口是 worker.mjs，账号前端在 account.js，数据库结构见 schema.sql。独立部署时请在自己的 Cloudflare 账号中创建 D1 数据库，修改 wrangler.jsonc 的服务名和数据库绑定，应用 schema.sql 后再部署。请勿将生产数据、登录令牌或本地扫码页提交到仓库。

## 测试

运行 `node test_accounts.mjs` 验证账号隔离，运行 `node test_system_lessons.cjs`、`node test_topik.cjs`、`node test_practice_modes.cjs` 检查学习功能。

## 音频

免登录版可直接播放 17 段现场讲话及合成对照。进入演唱会速成首页，选择「现场原声」即可收听。单文件离线包只包含合成朗读。来源和识别限制见 [SOURCES.md](SOURCES.md)。重新筛选现场录音需要相邻的 aespa-audio-research 工作目录，原始媒体、模型、转写库与私人审核记录未纳入本仓库。运行已打包的课程不依赖该目录。
