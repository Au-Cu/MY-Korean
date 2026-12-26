# MY 한국어

[在线学习](https://my-concert-korean-study.my-concert-korean.workers.dev/) · [GitHub](https://github.com/Au-Cu/MY-korean)

手机和电脑均可使用的韩语学习应用，提供演唱会速成、系统课程、TOPIK 练习和个人学习集。

## 本地学习

使用 Node.js 24，在仓库根目录运行 `node preview.cjs`，浏览器打开 http://127.0.0.1:4173/ 。本地预览使用浏览器存储，不连接云端账号。运行 `node offline.cjs` 可生成离线学习页 `MY-korean.html`。

## 云端版本

运行 `node cloud-build.cjs` 生成 cloud-dist。Worker 入口是 worker.mjs，账号前端在 account.js，数据库结构见 schema.sql。独立部署时请在自己的 Cloudflare 账号中创建 D1 数据库，修改 wrangler.jsonc 的服务名和数据库绑定，应用 schema.sql 后再部署。请勿将生产数据、登录令牌或本地扫码页提交到仓库。

## 测试

运行 `node test_accounts.mjs` 验证账号隔离，运行 `node test_system_lessons.cjs`、`node test_topik.cjs`、`node test_practice_modes.cjs` 检查学习功能。

## 音频

dist 中包含课程所需的合成发音和候选例句文本，公开版不包含现场 WAV 文件。来源和识别限制见 [SOURCES.md](SOURCES.md)。重新筛选现场录音需要相邻的 aespa-audio-research 工作目录，原始媒体、模型、转写库与私人审核记录未纳入本仓库。运行已打包的课程不依赖该目录。
