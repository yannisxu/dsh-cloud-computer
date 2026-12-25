# Cloud Computer for DSH

Cloud Computer for DSH — persistent Miaoda history and Ark agents.

## 安装

1. 在 DSH 中打开 **Plugins → Add plugin**。
2. 粘贴最新 Release 的安装包直链并确认安装。
3. 打开左侧 **云电脑**，使用飞书账号完成登录。

- 最新版本：**v3.2.0**
- Release 与安装包：<https://github.com/yannisxu/dsh-cloud-computer/releases/tag/v3.2.0>
- 妙搭安装/下载页：<https://bytedance.feishuapp.com/app/app_17m1k10e9vz>

## v3.2.0 更新

- 执行 Trace 改为任务导向：优先展示任务、时间、消耗和输出结果。
- 时间使用真实创建、本轮开始、完成时间；消耗包含本轮事件、工具调用和 Agent 输出数量，Token 按逐次 `model_usage` 汇总，不把 Session 累计值重复计入。
- Task/Session ID、原始错误与逐条事件仍保留，未上报 Token 时不估算费用。

## v3.1.0 更新

- Managed Agents 云端环境预装 `lark-cli`，支持读取本人有权限的飞书文档、知识库、云空间元数据和日程。
- 每位用户独立完成飞书 OAuth，使用独立 Ark Vault；真实 Token 和 App Secret 不进入云电脑数据库或沙箱明文环境。
- 未授权时保留当前消息，显示短授权链接；完成后仅在用户点击“授权后重试”时沿用原幂等键重试，不清空云电脑登录。
- 授权前已创建的旧 Session 不含个人 Vault，请新建任务使用飞书数据能力。

## 数据与登录

任务、消息和执行事件保存在妙搭 PostgreSQL；登录凭证按用户隔离并保存在 DSH 凭证服务中。历史栏和上次会话按用户恢复。

需要 DSH `0.3.0-rc.1` 或兼容版本。

## 源码与验证

插件完整源码位于 [`plugin/`](plugin/)，与 Release 安装包内的 `package/` 对应。

```bash
cd plugin
npm run check
npm pack
```
