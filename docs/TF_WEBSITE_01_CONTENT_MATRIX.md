# TF-WEBSITE-01 内容矩阵（Content Matrix）

- 更新日期：2026-11-28
- 用途：约束官网每一句功能表述，避免把未完成能力写成已支持
- 依据：`docs/audit/TERMFlow_FEATURE_STATUS.md`、`README.md`、`LICENSE`、`COMMERCIAL-LICENSING.md`、`THIRD_PARTY_NOTICES.md`、`docs/licensing/*`
- 分类：
  - **A. 已完成且验证**：可写“已支持”，可配真实截图
  - **B. 已实现但仍在验收**：只能写“已实现 / 验收中”，必须带边界
  - **C. 计划中**：只能写“计划 / 尚未提供”，不得用将来时冒充现在时
  - **D. 不对外展示**：官网完全不出现

---

## 1. 总览

| 能力 | 分类 | 官网主表述 | 出现页面 |
| --- | --- | --- | --- |
| SSH 连接 / 认证 / 多会话 / 多视图 / 广播 | A | Verified locally | Home、Features、Docs |
| SFTP 双栏 / 文件操作 / 传输中心 / 续传 / 冲突 | A | Verified locally | Home、Features、Docs |
| Workspace 多会话 / 多终端视图 / 广播隔离 | A | Verified locally | Home、Features、Docs |
| AI Provider 接入与三种权限模式（逻辑层） | A（逻辑）/ B（真实 API） | External provider required | Home、Features、Docs |
| RDP 原生渲染 / 认证 / 键盘映射 / 文本剪贴板 / Local→Remote | B | 已实现，真机验收中 | Home、Features、Docs |
| VNC RFB / 认证 / 帧缓冲 / 动态分辨率 / 多显示器 / 文件传输 | B | 已实现，真机验收中 | Home、Features、Docs |
| RDP Remote→Local 进度/取消、多显示器、Gateway、音频、自动重连 | C | Not supported yet | Features、Docs |
| Intel（x86_64）构建 | A | 0.41.0 起提供专用 x86_64 DMG | Download、Features、FAQ |
| 公开安装包 / 版本号 / SHA-256 | A | 0.41.0（build 293）双架构发布 | Download、Changelog |
| 内置本地 AI 模型 | C（不存在） | No built-in local model | Features、Docs、FAQ |
| 命令块 / Shell Integration | D | 不出现 | — |
| 运维中心（Ops） | D | 不出现 | — |
| Telnet / 串口 | D | 不出现 | — |
| 会话监控（远端采集） | D | 不出现 | — |
| 官方微信/QQ群、销售邮箱、法务主体 | D | 不出现 | — |

---

## 2. A 类：已完成且验证

### 2.1 SSH

可写：

- 密码与公钥认证
- 主机密钥校验
- 多会话、标签、分屏
- 会话分组、收藏、搜索
- 工作区内广播输入
- 命令建议、快捷命令、本地多行命令编辑

不可写：

- “生产级稳定”“零断线”“支持所有 SSH 服务器”
- 未验证的跳板机/代理链能力
- 任何性能数字

官网落点：

- Home 核心能力卡：`SSH Terminal` + `Verified locally`
- Features：完整列表 + “真实生产服务器验收持续进行”
- Docs：SSH Guide
- Screenshot：`shot-ssh-terminal`、`feature-ssh`

### 2.2 SFTP

可写：

- 双栏本地/远端浏览
- 上传、下载、删除、重命名、新建目录、改权限
- 排序、列表/视图切换、目录缓存与预取
- Quick Look 预览、拖出到 Finder
- 传输中心、进度、续传、冲突解决

不可写：

- 弱网/高延迟已优化
- 任意服务器权限模型都兼容
- 未验证的并发/限速参数

官网落点：

- Home 卡片：`SFTP File Management`
- Features 列表 + 弱网未基准说明
- Docs：SFTP Guide
- Screenshot：`shot-sftp-dual-pane`、`shot-transfer-center`

### 2.3 Workspace

可写：

- 多会话/多终端视图组织
- 广播按 Workspace 隔离
- 布局恢复

不可写：

- 云同步工作区
- 跨设备同步

官网落点：Home、Features、Docs Workspace Guide。

### 2.4 AI（逻辑层）

可写：

- 外部 Provider：OpenAI、OpenAI 兼容、Anthropic、Gemini、Ollama
- 只读 / 手动批准 / 完全访问
- 上下文管理、压缩、附件
- 敏感信息遮蔽、AI 审计记录

必须同时写：

- 无内置本地模型
- 真实厂商 API 需自备 Key，未纳入本地验证
- Ollama 是用户自行运行的外部服务

不可写：

- “内置本地大模型”
- “离线 AI 开箱即用”
- “已接入所有模型”

官网落点：Home、Features、Docs AI Integration、FAQ。

---

## 3. B 类：已实现但仍在验收

### 3.1 RDP

可写：

- 原生 Metal 渲染
- 认证、证书信任、重新认证
- 键盘映射（⌘ → Win 默认）
- 文本剪贴板双向
- Local→Remote 文件传输
- 自动分辨率

必须写限制：

- Remote→Local 传输进度/取消不支持
- 多显示器、Gateway、音频重定向、自动重连不支持
- 真实 Windows 验收未完成

官网落点：

- Home 状态表：`Acceptance ongoing`
- Features RDP 段：`Real-device acceptance ongoing` + 限制框
- Docs RDP Guide：Known limitations
- Screenshot：`feature-rdp` / `shot-rdp-desktop` 标注 **真机验收后**

### 3.2 VNC

可写：

- RFB 连接与认证
- 帧缓冲解码
- 动态分辨率
- 多显示器映射
- SFTP 通道文件传输

必须写限制：

- 支持取决于 VNC 服务端实现，不承诺全兼容
- 真实服务端验收进行中

官网落点：Home 状态表、Features VNC 段、Docs VNC Guide、Screenshots 槽位标注。

---

## 4. C 类：计划中 / 尚未提供

| 内容 | 官网写法 | 禁止写法 |
| --- | --- | --- |
| 公开安装包 | “No public installer yet.” / Coming Soon | “立即下载”“免费下载” |
| 版本号 | “Current public version: None” | 任何未发布版本号 |
| SHA-256 | “Not available” | 编造校验值 |
| Changelog | “No public releases” + 空状态 | 虚构发布日期/修复项 |
| Intel 构建 | 已交付：0.41.0 起提供 x86_64 专用 DMG（本行仅保留“禁止写法”约束） | “Universal Binary” |
| RDP 高级能力 | “Not supported yet” | “即将支持”“已支持” |
| 内置本地模型 | “No built-in local model is included” | “本地模型”“离线模型” |

---

## 5. D 类：不对外展示

以下内容不出现在任何页面、Meta、OG、Sitemap 或结构化数据中：

- 命令块 / Shell Integration（开发中，已撤下）
- 运维中心 / Ops（已撤下）
- Telnet、串口（未真机验证）
- 会话监控远端采集（未真机验证）
- 内部实施批次号、release 批次、验收清单编号
- 真实私有 IP、真实主机名、真实账号、内部域名
- 内部阻断项编号（如 A-1）与许可证争议细节
- 任何未确认的法律主体、管辖地、销售联系方式

---

## 6. 发布与许可证口径

| 主题 | 官网口径 |
| --- | --- |
| 版本 | 无公开版本；Download 显示 Coming Soon |
| 下载 | 只链接 GitHub Releases 页面，不提供直链 |
| Changelog | 仅有空状态与条目格式说明 |
| 许可证 | TSAL 1.1 候选；自定义源码可见；非 OSI 开源 |
| 免费范围 | 个人非商业；组织内部非商业；非营利组织非商业用途 |
| 商业范围 | 销售、嵌入、托管/SaaS、随硬件分发、OEM、白标、以营收为目的的使用 |
| 商业联系 | 仅 GitHub 仓库入口 |
| 管辖地 | 明确“待法律审查确认”，不写具体法域 |
| 第三方 | 摘要 + 指向 `THIRD_PARTY_NOTICES.md`；说明商业授权不能覆盖第三方义务 |

---

## 7. 截图与文案一致性

| 截图槽位 | 必须与文案一致的点 |
| --- | --- |
| hero / workbench | 只展示会话管理，不暗示未实现功能 |
| SSH / SFTP / Workspace | 可标注 Verified locally |
| RDP | 必须同时可见限制说明；真机验收后才可放图 |
| VNC | 同上；不得暗示全服务端兼容 |
| AI | 外部 Provider + 权限模式；Key 必须为空/假值 |
| Transfer Center | 只展示真实存在的传输能力 |

---

## 8. 核验清单（Phase 4）

- [x] 首页未出现“已发布/可下载”
- [x] Features 六大模块均有状态徽章
- [x] RDP/VNC 限制在 Features 与 Docs 双重出现
- [x] AI 明确无内置本地模型
- [x] Download 无下载链接、无版本号、无校验值
- [x] Changelog 无虚构历史
- [x] License 明确非 OSI、管辖地待定
- [x] 无统计/广告/跟踪脚本
- [x] 未出现 D 类内容
- [ ] 真实截图（待用户补拍）
- [ ] RDP/VNC 截图（待真机验收）
