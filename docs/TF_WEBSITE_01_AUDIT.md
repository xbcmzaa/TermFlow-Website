# TF-WEBSITE-01 现状审计（Phase 0）

- 项目：TermFlow Website
- 审计日期：2026-11-28
- 审计范围：`/Users/xbcmz/projects/TermFlow`（只读）、GitHub 发布状态、品牌素材、截图素材、许可证与文档
- 审计方式：仓库文件阅读 + 既有审计文档复核 + GitHub API / git ls-remote 查询 + 本地构建产物检查
- 约束：未修改 TermFlow 应用源码，未改动其 Git 历史，未参与旧对象清理

---

## 1. 结论摘要

| 项目 | 结论 |
| --- | --- |
| 应用当前版本 | `0.40.1`（`build/TermFlow-0.40.1-macOS.dmg` 为本地构建产物，不是公开发布） |
| GitHub Releases | **0 条**（API 返回空数组），没有正式发布记录 |
| 公开安装包 | **不存在**，Download 只能显示 Coming Soon |
| GitHub 应用仓库 | `xbcmzaa/TermFlow` 可访问（public） |
| 官网仓库 | `xbcmzaa/TermFlow-Website` **不存在**；创建仓库返回 403（token 权限不足） |
| 品牌图标 | 存在：`Scripts/AppIcon.png`（1024×1024） |
| 真实截图素材 | **不存在**（`docs/screenshots/` 与 `docs/ai-assistant/screenshots/` 均为空） |
| 许可证 | TSAL 1.1 候选文本，非 OSI 开源，管辖地待定 |
| 官网可本地构建 | 是（Astro 静态构建通过） |
| 在线部署 | **阻断**：无建仓/Pages 权限 |

> 因此本轮交付完整可本地构建的站点与部署工作流；截图按用户调整改为占位槽位；在线地址不虚构。

---

## 2. 应用版本与发布状态

### 2.1 仓库状态

- 当前 HEAD：`52536c0 chore(release): 版本号升至 0.40.1`
- 工作区存在未提交变更（约 33 个修改、7 个删除、若干未跟踪文件），属于 TermFlow 自身的发布准备工作；官网项目未触碰这些文件。
- 应用 bundle 版本：`CFBundleShortVersionString = 0.40.1`
- 本地 DMG：`build/TermFlow-0.40.1-macOS.dmg`，约 44 MB，仅本地验证用途。

### 2.2 发布判定

- GitHub Releases API：`GET /repos/xbcmzaa/TermFlow/releases` 返回 `[]`。
- 没有正式版本号、发布日期、发布说明或安装包下载地址。
- 因此：
  - Download 页只显示 **Coming Soon**；
  - 不展示版本号、SHA-256 或安装包链接；
  - Changelog 不编写任何版本历史；
  - 开发构建 `0.40.1` 不作为公开版本宣传。

### 2.3 二进制状态

- 本地 DMG 内应用为 `arm64`、ad-hoc 签名，未经过公证，不能作为正式分发件。
- 公开分发还涉及捆绑 FreeRDP 运行时的第三方许可证复核（见 `docs/audit/PUBLIC_RELEASE_BLOCKERS.md` A-1），本轮不对外展开。

---

## 3. 功能真实状态（用于官网口径）

数据来源：`docs/audit/TERMFlow_FEATURE_STATUS.md`（只读复核），并结合本轮源码结构确认。

| 模块 | 状态 | 可用于官网的表述 |
| --- | --- | --- |
| SSH | 已完成且本地验证 | 密码/公钥认证、多会话、多视图、多 Shell 广播、命令建议；真实生产服务器验收持续进行 |
| SFTP | 已完成且本地验证 | 双栏浏览、上传/下载/删除/重命名、传输中心、断点续传、冲突解决、目录缓存；弱网未验证 |
| RDP | 已实现，真实设备验收中 | 原生 Metal 渲染、认证、键盘映射、文本剪贴板、Local→Remote 文件传输；Remote→Local 进度/取消、多显示器、Gateway、音频、自动重连不支持 |
| VNC | 已实现，真实服务端验收中 | RFB 连接/认证、帧缓冲、动态分辨率、多显示器、文件传输；依赖服务端实现 |
| Workspace | 已完成且本地验证 | 多会话组织、多终端视图、广播按 Workspace 隔离 |
| AI | 逻辑层已完成且本地验证 | OpenAI / OpenAI 兼容 / Anthropic / Gemini / Ollama 外部提供方；只读、手动批准、完全访问三种模式；无内置本地模型；真实厂商 API 需自备 Key |
| 命令块 / Shell Integration | 开发中，已从工作区撤下 | **不对外展示** |
| 运维中心（Ops） | 已从主产品撤下 | **不对外展示** |
| Telnet / 串口 | 已实现，未真机验证 | 官网不宣传 |
| 会话监控 | 本地验证 / 远端采集未真机验证 | 官网不单独宣传 |

### 3.1 官网宣传红线

不得出现：

- “RDP 已全面通过 Windows 真机验收”
- “RDP 支持双向文件传输（含 Remote→Local 进度/取消）”
- “支持多显示器 / Gateway / 音频重定向 / 自动重连”
- “内置本地 AI 模型”
- “生产级稳定 / 高性能”等无真实基准的结论
- 运维中心、命令块作为可用功能
- 任何虚构的版本号、发布日期、下载链接、SHA-256
- 任何“OSI 开源”表述

本站在 Features、Home 状态表、Documentation 与 License 中均按上表限制措辞。

---

## 4. 品牌与视觉资产

| 资产 | 位置 | 用途 | 状态 |
| --- | --- | --- | --- |
| 应用图标 | `Scripts/AppIcon.png`（1024×1024） | 站点 Logo、favicon、Apple Touch Icon、OG 卡片 | 已复制并派生 32/180/192/512 尺寸 |
| 品牌名 | `TermFlow` | Header/Footer 文字标 | 文字标按 `Term` 白 + `Flow` 蓝实现，不使用斜体/渐变 |
| 品牌蓝 | `TermFlowPalette.accent` | 强调色 | 浅色 `#2563EB`，深色 `#3B82F6`；站点使用 `#3B82F6` / `#2563EB` |
| 深色背景 | `TermFlowPalette` | 视觉基调 | `#0F1115` 系；站点使用 `#090A0C`–`#1E222A` 层次 |
| 第三方 AI 厂商 Logo | `Sources/TermFlow/Resources/ProviderLogos/*.png` | **未使用** | 商标风险，官网不使用 |

未复制雁信（Anser）的任何源码、图片、Logo、文案或品牌资产。

---

## 5. 截图现状

- `docs/screenshots/`：空。
- `docs/ai-assistant/screenshots/`：空。
- 应用内没有可直接导出的官网截图素材。
- 本轮曾搭建隔离的虚构 SSH/SFTP 演示环境验证截图可行性，但按用户 2026-11-28 调整，**不再由代理采集截图**。
- 站点改为固定比例占位槽位，由用户后续补真实运行截图；RDP/VNC 槽位必须在真机验收后补拍。

截图规格与逐项清单见 `TF_WEBSITE_01_ASSET_INVENTORY.md`。

---

## 6. 文档与许可证现状

可用于官网的既有文档：

- `README.md`：产品定位、功能表、系统要求、构建、第三方依赖、许可证、商业授权、安全联系。
- `LICENSE`：TSAL 1.1 候选文本（明确非 OSI，开源；管辖地待定）。
- `COMMERCIAL-LICENSING.md`：免费范围、商业授权范围、联系入口、第三方组件边界。
- `THIRD_PARTY_NOTICES.md`：第三方组件清单与许可证。
- `docs/licensing/`：面向公开仓库的许可证说明。

官网 License 页仅做摘要，并明确：

- TSAL 是自定义源码可见许可；
- 不是 OSI-approved 开源；
- 不编造法律主体、适用法律或管辖地；
- 商业授权通过仓库联系入口，不使用虚构邮箱。

---

## 7. GitHub 与部署状态

| 检查 | 结果 |
| --- | --- |
| `git ls-remote https://github.com/xbcmzaa/TermFlow` | 成功，仓库存在 |
| `git ls-remote https://github.com/xbcmzaa/TermFlow-Website` | `Repository not found`，仓库不存在 |
| `POST /user/repos` 创建 `TermFlow-Website` | HTTP 403 `Resource not accessible by personal access token` |
| `gh` CLI | 未安装 |
| 本机 GitHub 凭据 | 存在可用的 git 凭据，但 token 不含建仓权限 |
| Pages 配置 | 无法进行（仓库尚不存在） |

**阻断点：** 当前凭据只能访问既有仓库，不能创建 `xbcmzaa/TermFlow-Website`，因此无法推送、无法开启 Pages、无法生成在线地址。按任务书要求，交付本地可构建站点并如实报告阻断，不伪造在线地址。

解除方式（需所有者操作）：

1. 在 GitHub 上创建 public 仓库 `xbcmzaa/TermFlow-Website`；或
2. 提供具备 `repo`（或 fine-grained `Administration: write`）权限的凭据；或
3. 手动创建空仓库后，用现有凭据推送本地提交。

---

## 8. 风险与限制

| ID | 风险 | 影响 | 处理 |
| --- | --- | --- | --- |
| W-1 | 无建仓权限 | 无法在线部署 | 已记录阻断；本地构建与 Actions 工作流已就绪 |
| W-2 | 无真实截图 | Screenshots 页为占位 | 按用户要求保留槽位，列出文件名/尺寸/拍摄说明 |
| W-3 | RDP/VNC 真机验收未完成 | 不能补拍对应截图 | 槽位标注 after-acceptance，不制作替代图 |
| W-4 | 无公开 Release | Download/Changelog 不能展示版本 | 统一 Coming Soon / 空状态 |
| W-5 | TSAL 管辖地未定 | License 页不能写管辖地 | 明确“待法律审查确认” |
| W-6 | 本地 DMG 未签名公证 | 不可作为公开下载 | 不提供下载 |

---

## 9. 审计结论

Phase 0 完成。官网的内容边界、素材边界与部署边界均已确认：

- 功能口径可落地，且已写入 Content Matrix；
- 品牌资产可用，截图需用户补拍；
- 发布状态为“无公开版本”，Download/Changelog 采用诚实的空状态；
- 在线部署被 GitHub 凭据权限阻断，本地站点完整可构建。

详见：

- `TF_WEBSITE_01_ASSET_INVENTORY.md`
- `TF_WEBSITE_01_CONTENT_MATRIX.md`
