# Cloud Computer for DSH

Cloud Computer for DSH — persistent Miaoda history and Ark agents.

## 安装

1. 在 DSH 中打开 **Plugins → Add plugin**。
2. 粘贴最新 Release 的安装包直链并确认安装。
3. 打开左侧 **云电脑**，使用飞书账号完成登录。

- 最新版本：**v3.0.1**
- Release 与安装包：<https://github.com/yannisxu/dsh-cloud-computer/releases/tag/v3.0.1>
- 妙搭安装/下载页：<https://bytedance.feishuapp.com/app/app_17m1k10e9vz>

## v3.0.1 更新

- 历史对话栏展开时，移除顶栏重复的“历史对话”入口；折叠后可从顶栏恢复。
- 点击“云电脑”标题可回到新对话，历史会话仍保留在左侧。
- 将头像、用户名称和连接状态合并为同一账号信息区域。
- 优化桌面、窄屏和手机宽度下的顶栏布局。

## 数据与登录

任务、消息和执行事件保存在妙搭 PostgreSQL；登录凭证按用户隔离并保存在 DSH 凭证服务中。历史栏和上次会话按用户恢复。

需要 DSH `0.3.0-rc.1` 或兼容版本。
