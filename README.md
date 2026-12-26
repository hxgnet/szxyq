# 三中校园墙

这是三中校园墙的独立前端项目，功能基础来自校园墙前端代码。生产 API 固定代理到三中自己的服务：

- API：`https://ssszxyq-api.hxgnet.workers.dev`
- 前端：Cloudflare Pages 项目 `szxyq`（目标域名 `szxyq.pages.dev`）
- 数据库与 Supabase：继续使用三中现有项目，不在此仓库保存任何密钥。

## 开发与构建

```bash
cd client
npm ci
npm run build
```

## 自动部署

GitHub Actions 需要在仓库 Secrets 中配置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`，随后推送 main 会构建并部署到 Cloudflare Pages 项目 `szxyq`。

WebView 套壳 APK 使用网页线上地址和构建版本号检测机制。网页部署后，已配置为远程加载该地址的 APK 会自动获取新网页；这不等于自动生成新的 APK 安装包。

## 数据隔离

本仓库不包含鹏山后端、数据库密钥、鹏山收款码或鹏山校徽文件。不要把三中生产密钥提交到 Git。

## 本地优先聊天记录

- 私聊与群聊消息会先保存到当前设备独立的 IndexedDB 聊天库，再向服务器提交逐条保存回执。
- 私聊双方、群聊成员完成保存确认后，服务器清除消息正文并保留必要元数据；超过 30 天的正文会在聊天请求触发时清理。
- 设备设置页可导出 / 导入 JSON 聊天记录备份。备份文件目前未加密，请妥善保管。
- 换机恢复后重新打开对应会话，会将本地记录与服务器记录合并；需要其他参与者在线时才能通过服务器临时中转恢复已清理的正文。
