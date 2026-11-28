# TF-WEBSITE-01 素材清单（Asset Inventory）

> **已废弃（2026-11-28）**：官网已移除「截图」模块，本清单仅作历史记录保留，不再适用。
> 页面不再包含截图槽位、占位框或 `public/screenshots/` 目录。

- 更新日期：2026-11-28
- 目标：列出官网已使用资产与全部截图槽位，用户按文件名放入即可生效
- 截图目录：`public/screenshots/`
- 构建规则：`src/components/Screenshot.astro` 在构建时检测 `public/screenshots/<file>` 是否存在；存在则渲染图片，不存在则渲染同比例占位框。无需改代码。

---

## 1. 已使用的真实品牌资产

| 资产 | 源文件 | 站点路径 | 尺寸 | 说明 |
| --- | --- | --- | --- | --- |
| 应用图标 | `TermFlow/Scripts/AppIcon.png` | `public/app-icon.png` | 1024×1024 | 官方应用图标，用于 Logo 与来源图 |
| Favicon 32 | 由应用图标派生 | `public/favicon-32.png` | 32×32 | 浏览器标签图标 |
| Apple Touch Icon | 由应用图标派生 | `public/apple-touch-icon.png` | 180×180 | iOS/iPadOS 主屏图标 |
| PWA 图标 192 | 由应用图标派生 | `public/icon-192.png` | 192×192 | 通用图标 |
| PWA 图标 512 | 由应用图标派生 | `public/icon-512.png` | 512×512 | 通用图标 |
| OG 分享图 | 站点自制 | `public/og-image.png` | 1200×630 | 品牌字标 + 标题，非产品界面截图 |

说明：

- 未使用雁信（Anser）的任何图片、Logo 或品牌资产。
- 未使用第三方 AI 厂商 Logo，避免商标风险。
- OG 图是品牌卡片，不是产品界面，不作为“真实截图”使用。

---

## 2. 截图统一规格（必须遵守）

| 项目 | 要求 |
| --- | --- |
| 文件格式 | PNG（无透明背景） |
| 像素尺寸 | **2940 × 1674 px**（Retina 2×） |
| 逻辑尺寸 | 1470 × 837 pt，TermFlow 主窗口默认尺寸 |
| 宽高比 | **1.756 : 1**（1470 / 837） |
| 最小尺寸 | 不低于 1470 × 837 px；推荐 2940 × 1674 px |
| 外观 | 深色模式（与官网一致） |
| 内容 | 只保留 TermFlow 窗口，不含桌面、菜单栏、Dock、其他应用 |
| 隐私 | 虚构主机/账号/IP/文件；不得出现真实内网 IP、真实用户名、主机名、邮箱、Token、密钥、指纹 |
| 真实性 | 必须是实际运行界面；禁止 Figma 概念稿、渲染图、拼接图、改界面后的截图 |
| 命名 | 使用下表 `文件名` 精确命名，放入 `public/screenshots/` |

> RDP / VNC 槽位必须在真实设备验收通过后再拍；未验收时保持空槽，占位框会显示 “Capture after acceptance”。

---

## 3. 全部截图槽位

### 3.1 首页 Hero

| 槽位 ID | 文件名 | 路径 | 用于 | 尺寸要求 | 建议内容 | 状态 |
| --- | --- | --- | --- | --- | --- | --- |
| `hero-main-window` | `hero-main-window.png` | `public/screenshots/hero-main-window.png` | Home 首屏主视觉 | 2940×1674，1.756:1 | 深色主窗口，左侧 3–4 个虚构 SSH 会话，右侧服务器列表可见；突出“一个窗口管理多台服务器” | 可直接拍摄 |

拍摄注意：

- 会话名建议：`Production Web`、`Staging API`、`Edge Gateway`；主机统一用虚构域名（如 `demo.localtest.me`）。
- 不要出现真实公司名、项目名、客户名。
- 窗口保持默认三栏结构，不要为了构图隐藏侧边栏。

### 3.2 首页模块卡片

| 槽位 ID | 文件名 | 用于 | 建议内容 | 状态 |
| --- | --- | --- | --- | --- |
| `feature-ssh` | `feature-ssh.png` | Home SSH 卡片 / Features SSH 段 | 单会话 SSH 终端，含标签与侧栏；命令输出用 `hostname`、`uptime`、`df -h` 等通用内容 | 可直接拍摄 |
| `feature-sftp` | `feature-sftp.png` | Home SFTP 卡片 / Features SFTP 段 | SFTP 双栏窗口，左侧本地虚构目录，右侧远端虚构项目目录 | 可直接拍摄 |
| `feature-rdp` | `feature-rdp.png` | Home RDP 卡片 / Features RDP 段 | 真实 Windows 测试机远程桌面 + TermFlow 会话框架 | **真机验收后** |
| `feature-vnc` | `feature-vnc.png` | Home VNC 卡片 / Features VNC 段 | 真实 VNC 测试桌面 + TermFlow 会话框架 | **真机验收后** |
| `feature-workspace` | `feature-workspace.png` | Home Workspace 卡片 / Features Workspace 段 | 同一 Workspace 内 2–3 个终端分屏，标签清晰 | 可直接拍摄 |
| `feature-ai` | `feature-ai.png` | Home AI 卡片 / Features AI 段 | AI 助手面板或 Provider 设置；权限模式可见；API Key 留空或明显假值 | 可直接拍摄 |

### 3.3 Screenshots 页（大图）

| 序号 | 槽位 ID | 文件名 | 建议内容 | 状态 |
| --- | --- | --- | --- | --- |
| 01 | `shot-workbench` | `shot-workbench.png` | 主窗口 + 全局侧栏 + 会话分组 + 服务器列表 | 可直接拍摄 |
| 02 | `shot-ssh-terminal` | `shot-ssh-terminal.png` | SSH 终端近景，短命令记录，虚构主机 | 可直接拍摄 |
| 03 | `shot-multi-terminal` | `shot-multi-terminal.png` | 双终端分屏，两个不同虚构会话名 | 可直接拍摄 |
| 04 | `shot-sftp-dual-pane` | `shot-sftp-dual-pane.png` | SFTP 双栏，含排序列、目录导航、选中文件 | 可直接拍摄 |
| 05 | `shot-transfer-center` | `shot-transfer-center.png` | 传输中心：1 个进行中 + 1 个已完成任务，小文件 | 可直接拍摄 |
| 06 | `shot-rdp-desktop` | `shot-rdp-desktop.png` | 真实 Windows 测试桌面 | **真机验收后** |
| 07 | `shot-vnc-desktop` | `shot-vnc-desktop.png` | 真实 VNC 测试桌面 | **真机验收后** |
| 08 | `shot-settings-ai` | `shot-settings-ai.png` | 设置窗口：AI Provider 列表 + 权限模式；Key 全部隐藏 | 可直接拍摄 |

---

## 4. 建议的虚构演示环境

用于让截图之间保持一致、且不泄露真实信息：

| 项目 | 建议值 |
| --- | --- |
| 主机名 | `demo.localtest.me`（解析到 127.0.0.1，不会暴露内网） |
| 账号 | `demo` |
| 密码 | 仅本地演示，不出现在画面 |
| 会话名 | `Production Web` / `Staging API` / `Edge Gateway` |
| 项目目录 | `projects/api-gateway`、`projects/web-console`、`logs/`、`backups/` |
| 文件 | `README.md`、`deploy.sh`、`nginx-access.log`、`db-2026-11-20.sql.gz` |
| 终端提示符 | `demo@web-prod-01:~$` |

注意：

- `127.0.0.1` 不出现在画面；画面显示虚构域名。
- 若使用本地 mock 服务器，截图前确认窗口内没有 `localhost`、真实用户名或真实路径。
- 不要为了截图修改应用功能、文案或布局。

---

## 5. 放入与验证流程

1. 按上表文件名把 PNG 放入 `public/screenshots/`。
2. 运行 `npm run build`。
3. 打开构建产物或本地预览，确认：
   - 占位框被图片替换；
   - 图片不拉伸（容器固定 1.756:1，图片 `object-fit: cover`，请保证原图比例正确）；
   - 页面无横向滚动；
   - 图片中没有敏感信息。
4. 若替换后布局异常，优先检查图片实际像素比例是否为 1.756:1。

当前构建中，`public/screenshots/` 仅有 `.gitkeep`，所有槽位均为占位状态。

---

## 6. 禁止使用的素材

- 雁信官网或客户端的截图、Logo、文案、页面结构截图。
- Figma / Sketch 概念稿、AI 生成界面、3D 渲染图。
- 用真实生产环境截图后仅打码一部分的图片。
- 含真实 IP、域名、用户名、邮箱、密钥、证书指纹、客户数据的图片。
- 用图片编辑软件合成的“功能界面”。
