![抖音小站创作工坊，海岛与帆船插画](docs/cover.svg)

# 抖音小站创作工坊 · Douyin Studio

把「想做一个海边主题的小站」变成一份能玩的竖屏原型，再用抖音官方工具做平台适配。

**[安装](#安装) · [先试玩](#先试玩) · [创意手册](skills/douyin-studio/references/design.md) · [正式开发](#正式开发) · [MIT](LICENSE)**

这是社区维护的中文 Agent Skill，提供创意选择、离线练习、环境诊断和开发验收流程。正式开发需要另装抖音官方 CLI 和配套技能。本仓库不附带官方软件，也不提供邀请码。

## 先试玩

[下载 ZIP](https://github.com/ybli-code/douyin-studio-skill/archive/refs/heads/main.zip)，解压后双击 [timing.html](skills/douyin-studio/assets/timing.html)。不用登录，不需要联网。

等红珠进入金色区域，按 **定格**。五次机会，每轮换位置、加速度。你能连中五次吗？

| ① 看准金带 | ② 根据偏差调整 | ③ 五轮后重试 |
|:---:|:---:|:---:|
| ![首屏帆船与移动红珠](docs/start.png) | ![第一轮偏左反馈](docs/tap.png) | ![五轮得分与重试入口](docs/finish.png) |

以上为本地浏览器截图。试着把目标宽度改窄，再玩一局。这个小改动能让你直接感受难度的变化。

## 安装

**Codex 用户**在终端执行以下命令。需要 Git 和 Node.js 18+，无需 npm install。

```sh
git clone https://github.com/ybli-code/douyin-studio-skill.git
cd douyin-studio-skill
node install.mjs
```

安装器只复制技能目录到 CODEX_HOME 下的 skills，默认位置为 ~/.codex/skills/douyin-studio。已有同名目录时会停止。更新前请先把自己修改过的旧版移到技能目录外。卸载只需移走这一目录。

**手动安装**也可以直接复制 [douyin-studio](skills/douyin-studio) 整个文件夹到助手的技能目录，保留 SKILL.md、assets、scripts、references 和 agents。重启助手，在新对话粘贴下面这句话。

> $douyin-studio 我想做海边主题的单人竖屏互动。先给三个操作方式不同的点子，比较哪一个最适合新人，再把我选中的方案做成离线试玩版。

## 从创意到第一次点击

| 想做什么 | 可以直接对助手说 |
|---|---|
| 还没灵感 | $douyin-studio 以夜市为题，分别设计一个点按、拖动和记忆玩法。说清第一秒看到什么，失败后怎么重试。 |
| 想做得更精致 | $douyin-studio 把海岛练习改成投漂流瓶。按住蓄力，松开抛出。画出预计落点，投偏后留下上一轮的标记。 |
| 手上有旧网页 | $douyin-studio 检查这个 Three.js 项目能否转成抖音小站。先保留原版，记录触控与首屏，再做准入检查。 |
| 想准备审核资料 | $douyin-studio 用本次实测的操作前、变化中和结算截图，写一段作品介绍。列明未验证项目，不上传。 |

### 不打开助手也能用

在仓库根目录运行。以下工具只依赖 Node.js 标准库。

```sh
node skills/douyin-studio/scripts/studio.mjs ideas "夏日海岛"
node skills/douyin-studio/scripts/studio.mjs start my-island "夏日海岛"
node skills/douyin-studio/scripts/studio.mjs doctor
```

- **ideas** 输出三种玩法框架，方便继续向助手描述偏好。
- **start** 在新目录生成 index.html 和 brief.md。它使用固定的定格玩法，主题参数只修改标题和草案。再次指定已有目录会被拒绝。
- **doctor** 查询官方工具版本、配套技能及账号资格。资格检查可能联网，不打印原始授权响应，不自动投稿。

## 正式开发

```mermaid
flowchart LR
  A[选玩法] --> B[本地试玩]
  B --> C{已开通创作资格？}
  C -->|暂未开通| D[打磨原型和申请材料]
  C -->|已开通| E[官方模板或存量转换]
  E --> F[工程检查与模拟器]
  F --> G[复测与交付]
```

1. 按 [抖音官方安装指南](https://creator.douyin.com/doubridge/interact_bridge_cli/install.md) 选择系统，安装 CLI 及配套技能。登录、填写邀请码和确认授权都在官方页面完成。
2. 运行 doctor。未登录时完成官方授权，已登录但未获资格时按页面申请。**不要在 Issue 里粘贴登录链接、邀请码或凭据。**
3. 告诉助手「$douyin-studio 用正式 Canvas 模板实现已选玩法，完成检查和模拟器预览，先不要上传。」已有项目先走 [转换路线](skills/douyin-studio/references/platform.md)。
4. 检查信息流首屏、详情往返、详情独立启动和两档屏幕像素密度。真机另测。上传和投稿是独立步骤，分别确认。

### 如何判断这版值得继续做？

- 朋友第一次看到画面，不听讲解能否做出第一步？
- 操作失败后，能否看出下一次要往哪个方向调整？
- 连玩三局，改变的是玩家的选择，还是只有背景颜色？
- 在窄屏点按、静音、切后台返回后，结果还能正常结算吗？

## 参与改进

运行 `node --test tests/studio.test.mjs`。提交新玩法时，请附首屏、关键操作和结果图，写明测试尺寸与复现步骤。欢迎补充不同系统的安装体验和真实设备测试记录。

[技能入口](skills/douyin-studio/SKILL.md) · [设计与验收](skills/douyin-studio/references/design.md) · [问题反馈](https://github.com/ybli-code/douyin-studio-skill/issues)

本仓库原创代码、插画和文档采用 MIT 许可证。第三方工具及平台服务适用各自条款。
