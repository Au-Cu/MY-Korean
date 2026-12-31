# MY 한국어

**写给 aespa 粉丝 MY 的韩语学习网站。** 想听懂演唱会上成员说的话，可以从现场片段练听力。想从零开始学，也可以从韩文字母学起，逐步弄懂单词怎样变形、怎样连成句子。

[开始学习](https://au-cu.github.io/MY-Korean/) · [登录并同步进度](https://yuniverse-my-korean.pages.dev/) · [下载离线版](https://github.com/Au-Cu/MY-Korean/releases/latest/download/MY-Korean.html) · [版本记录](https://github.com/Au-Cu/MY-Korean/releases)

手机和电脑都可以用浏览器学习。本项目由粉丝独立制作，与 aespa 及 SM Entertainment 无官方关联。

## 选一条学习路线

### 演唱会速成

适合想在演出前集中练听力的 MY。从问候、观众互动到安可，按场景学习常用词汇和句尾。

1. 打开「现场原声」，先听一遍，试着抓住熟悉的词。
2. 对照中文释义和语法拆解，听合成朗读，弄清每个词的发音。
3. 回到现场片段再听一次，练习在自然语速下辨认整句话。

### 系统学习

适合零基础入门和长期学习。可以按顺序学，也可以从课程目录跳到想复习的章节。

- **字母与发音**　学习音节拼写、收音和音变，对照拼写与实际读音做听辨练习。
- **词汇与语法**　先看规则适用的条件，再跟着例词推导词尾变化，通过造句和听力练习巩固。
- **TOPIK 备考**　按目标级别练习听力、阅读和写作，结合错题复习。备考区也提供官方真题入口。

## 遇到听不懂的句子

- **查词**　点击例句中的韩语词，查看原形、词性、读音、释义和常用变形。部分词卡还标有汉字或英语来源。
- **看变化**　展开罗马音，分步查看词尾选择、缩合和音变。点击带下划线的解析可跳到对应课程，再返回原句。
- **留到下次复习**　登录后可单独收藏词卡、规则和练习，在「我的学习集」里搜索、筛选或按日期查看。
- **接着学**　用「继续学习」回到上次的位置。点击顶部计时器，按月查看每天的前台学习时长。

## 选择使用方式

| 入口 | 学习记录 | 发音与听力 |
| --- | --- | --- |
| [免登录版](https://au-cu.github.io/MY-Korean/) | 保存在当前浏览器 | 合成朗读和现场原声 |
| [账号同步版](https://yuniverse-my-korean.pages.dev/) | 同一账号跨设备同步进度、个人学习集和学习时长 | 合成朗读和现场原声 |
| [单文件离线版](https://github.com/Au-Cu/MY-Korean/releases/latest/download/MY-Korean.html) | 保存在当前浏览器 | 内嵌合成朗读 |

下载离线版后，用浏览器打开 `MY-Korean.html` 即可学习。访问外部真题和视频来源仍需联网。清除浏览器数据可能丢失本机记录，换设备学习建议使用账号同步版。

### 现场原声与例句来源

课程优先选用符合学习目标的 aespa 现场讲话。缺少合适片段时，使用 AI 编写的演唱会或日常例句，配合合成朗读。部分现场文字来自机器转写，可能有误。收录范围和核查情况见[资料与音频说明](SOURCES.md)。

## 本地运行与部署

使用 Node.js 24，在仓库根目录运行以下命令。

```sh
node preview.cjs
```

打开 [本地预览](http://127.0.0.1:4173/)。预览使用浏览器存储，不连接云端账号。运行 `node offline.cjs` 可生成单文件离线版。

已打包的课程可独立运行。重新筛选现场录音需要相邻的 `aespa-audio-research` 工作目录。原始媒体、模型、转写库和私人审核记录未纳入本仓库。

### 部署账号版

1. 在自己的 Cloudflare 账号中创建 D1 数据库，更新 [wrangler.jsonc](wrangler.jsonc) 中的服务名和数据库绑定。
2. 向数据库应用 [schema.sql](schema.sql)，运行 `node cloud-build.cjs` 生成 `cloud-dist`。
3. 使用 Wrangler 部署。服务入口见 [worker.mjs](worker.mjs)，账号界面见 [account.js](account.js)。

请勿将生产数据、登录令牌或本地扫码页提交到仓库。

### 运行测试

以下命令分别检查课程与发音、TOPIK 练习、练习模式和账号隔离。

```sh
node test_system_lessons.cjs
node test_topik.cjs
node test_practice_modes.cjs
node test_accounts.mjs
```
