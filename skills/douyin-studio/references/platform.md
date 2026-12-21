# 安装与正式开发

## 先诊断

从本技能根目录执行 `node scripts/studio.mjs doctor`。不读取登录凭据，不修改系统。Node.js 18+ 只用于本仓库助手。没有 Node 时直接按官方指南使用 CLI，创意和设计文档仍可用。

1. 缺失或版本不匹配时，访问 [抖音官方安装指南](https://creator.douyin.com/doubridge/interact_bridge_cli/install.md)，根据当前系统下载官方脚本，检查来源后执行。正式环境不加 --lane。不要从聊天、第三方镜像获取安装包。
2. 执行 `douyin-interact-bridge-cli version --json`，核对 ok、release 和 skills。重开终端仍找不到命令时检查 Windows 的 %LOCALAPPDATA%/Programs/douyin-interact-bridge-cli 或 macOS/Linux 的 ~/.local/bin。
3. 执行 `douyin-interact-bridge-cli auth status --require-access --json`。未登录时沿用有效授权页，没有时运行 `douyin-interact-bridge-cli login --json`。请本人扫码并确认授权。需要邀请码时由本人向官方获取并填在页面。不要接收邀请码、密码或 Cookie。授权链接只私下发给当前用户，不放入截图或日志。用户明确反馈链接过期才使用 login --force --json。确认后按官方指南执行 auth wait --json 并再次核验资格。已登录但未开通时只引导官方开通，等待期间可继续做独立网页练习。
4. 仅在资格检查退出码为 0 且 access_granted 为 true 后，打开 version 返回的 skills[].dir 中匹配的官方 SKILL.md，按当前规则检查更新及已有作品。以安装版的指令和帮助为准，不把示例参数当成长期约定。

## 三条工程路线

| 起点 | 操作 | 第一件要验证的事 |
|---|---|---|
| 新建 2D | 确认玩法后运行 douyin-interact-bridge-cli template ./my-card --engine canvas --json | 首次触摸立即产生反馈 |
| 新建 3D | 同上，改用 --engine threejs | 模型出画、触点映射、切场景释放资源 |
| 已有项目 | 先读官方 references/conversion-intake.md，记录原版截图和首次 check，再按准入结果处理 | 保留原版；不要直接把网页压缩包提交 |

H5 用 `douyin-interact-bridge-cli check ./my-card --json`，编辑器源工程按官方规则 pack。检查失败时读 errors，缩小到一个问题，修改后重跑。先查 preview --help 并依官方 references/preview-selftest.md 启动当前版本模拟器。覆盖两档像素密度、信息流进入详情再返回、详情独立冷启动。真机调试走官方独立路线。没有设备就写“真机未测”。

上传前核实同一版本的证据、标题与封面。超时先查状态，避免重复传包。上传成功只说明进入平台，投稿须另有用户明确指令，并由用户在官方页面确认。不要承诺过审或曝光。
