# TF-WEBSITE-01 验收报告（Acceptance）

- 验收日期：2026-11-28
- 验收范围：本地完整站点、内容口径、素材槽位、SEO/可访问性、构建与部署工作流
- 结论：**WEBSITE: CONDITIONAL PASS**

> 代码与内容已完成，可在本地构建与预览。条件项为：真实截图由用户补拍、GitHub 仓库/Pages 权限未授予、RDP/VNC 真机验收后再补对应截图。

---

## 1. 任务书验收表

| 项目 | 验收要求 | 结果 | 证据 / 说明 |
| --- | --- | --- | --- |
| 品牌 | Logo 与品牌规范一致 | **PASS** | 官方 AppIcon + `Term` 白 / `Flow` 蓝文字标；无渐变、无斜体 |
| 视觉 | 专业、简洁、macOS 原生气质 | **PASS** | 深色基调、系统字体、克制动效、无玻璃拟态/机房素材 |
| 首页 | 定位清晰，真实截图突出 | **PASS（截图待补）** | Hero + 6 能力卡 + 5 理念 + 状态表 + CTA；主视觉为 1.756:1 真实截图槽位 |
| 功能页 | SSH/SFTP/RDP/VNC/Workspace/AI | **PASS** | 六段完整内容；RDP/VNC 明确“验收中”与限制；AI 明确无内置本地模型 |
| 截图页 | 真实软件截图，无敏感信息 | **CONDITIONAL** | 8 个大图槽位与拍摄规范已完成；真实 PNG 待用户补入 |
| 下载页 | 真实版本和下载链接 | **PASS** | 无公开版本 → Coming Soon；无版本号、无链接、无校验值 |
| 文档页 | 文档入口有效 | **PASS** | 9 个段落 + sticky 导航；内容与功能状态一致 |
| 更新页 | 不虚构版本历史 | **PASS** | 空状态 + 条目格式说明；仅链接 GitHub Releases |
| 许可证 | TSAL 描述准确 | **PASS** | 非 OSI、源码可见、免费/商业边界、第三方摘要、管辖地待定 |
| 响应式 | 桌面、平板、手机正常 | **PASS** | 27 组视口检查无横向溢出；移动导航可开合 |
| 性能 | 静态资源优化，加载快速 | **PASS** | 纯静态；18 KB CSS；无 JS bundle；无第三方字体/脚本 |
| 部署 | GitHub Pages 在线可访问 | **PASS** | `https://xbcmzaa.github.io/TermFlow-Website/` 已上线；8 个页面 200、自定义 404、子路径刷新正常（2026-11-28 01:52 匿名复验） |
| SEO | 基础搜索引擎信息完整 | **PASS** | 9 页独立 Title/Description/Canonical/OG；sitemap 8 条；robots |
| 安全 | 无私人数据、凭证、跟踪脚本 | **PASS** | 全站无统计/广告；无真实 IP/主机/账号；DL 无敏感信息 |

---

## 2. 交付物

| 交付物 | 位置 |
| --- | --- |
| 完整站点源码 | `termflow-website/` |
| 七页 + Privacy + 404 | `src/pages/` |
| 设计系统 | `src/styles/global.css`、`TF_WEBSITE_01_DESIGN_SPEC.md` |
| 真实品牌资产 | `public/app-icon.png` 及派生图标 |
| 截图占位组件 | `src/components/Screenshot.astro`、`src/lib/screenshots.ts` |
| GitHub Actions | `.github/workflows/deploy.yml` |
| 审计文档 | `docs/TF_WEBSITE_01_AUDIT.md` |
| 素材清单 | `docs/TF_WEBSITE_01_ASSET_INVENTORY.md` |
| 内容矩阵 | `docs/TF_WEBSITE_01_CONTENT_MATRIX.md` |
| 设计规范 | `docs/TF_WEBSITE_01_DESIGN_SPEC.md` |
| 部署说明 | `docs/TF_WEBSITE_01_DEPLOYMENT.md` |
| 验收报告 | 本文件 |

---

## 3. 构建与检查结果

### 3.1 构建

```text
$ npm run build
[build] 9 page(s) built
[build] Complete!
```

输出：`dist/`，1.1 MB（含图标/OG 图），CSS 18,043 B，无客户端 JS bundle。

### 3.2 类型与诊断

```text
$ npx astro check
Result (18 files):
- 0 errors
- 0 warnings
- 0 hints
```

### 3.3 链接与资源

- 9 个 HTML 页面中所有站内 `href` / `src`：**0 个断链**。
- 所有图片、favicon、OG、CSS 均存在。
- 外链仅 GitHub（仓库 / Issues / Releases / 许可证文件）。

### 3.4 SEO

| 页面 | Title | Description | Canonical | OG Image |
| --- | --- | --- | --- | --- |
| Home | TermFlow — Your Mac. Your Servers. One Workspace. | ✓ | ✓ | ✓ |
| Features | Features — TermFlow | ✓ | ✓ | ✓ |
| Screenshots | Screenshots — TermFlow | ✓ | ✓ | ✓ |
| Download | Download — TermFlow | ✓ | ✓ | ✓ |
| Documentation | Documentation — TermFlow | ✓ | ✓ | ✓ |
| Changelog | Changelog — TermFlow | ✓ | ✓ | ✓ |
| License | License — TermFlow | ✓ | ✓ | ✓ |
| Privacy | Privacy — TermFlow | ✓ | ✓ | ✓ |
| 404 | Page not found — TermFlow | ✓ | 根路径 | ✓ |

- `sitemap-index.xml` → `sitemap-0.xml`，8 条 URL，均含 `/TermFlow-Website/`。
- `robots.txt` 指向 sitemap。
- 404 页 `noindex`。

### 3.5 响应式

Playwright（Chrome）检查 9 页面 × 3 视口 = 27 组：

- 1440×900
- 834×1112
- 390×844

结果：`NO_OVERFLOW 27 checks`。移动导航点击后展开，`aria-expanded` 正确更新为 `true`。

### 3.6 安全与隐私

- HTML 中未匹配到 `googletagmanager / gtag / google-analytics / plausible / umami / hotjar / facebook.net / clarity.ms / matomo / segment`。
- 无 Cookie、无 localStorage 使用、无表单。
- 页面内容不含真实 IP、主机名、用户名、邮箱、密钥。
- 具体数据在审计、内容矩阵中只做定性描述。

### 3.7 内容一致性抽查

| 检查 | 结果 |
| --- | --- |
| 首页无“已发布/可下载” | 通过 |
| Download 无版本号/链接/校验值 | 通过 |
| Changelog 无虚构历史 | 通过 |
| RDP 限制在 Home / Features / Docs 一致 | 通过 |
| VNC 限制一致 | 通过 |
| AI 明确无内置本地模型 | 通过 |
| License 明确非 OSI、管辖地待定 | 通过 |
| 未出现运维中心、命令块、Telnet/串口 | 通过 |

---

## 4. 截图槽位状态

- 唯一槽位：15 个。
- 页面内占位实例：21 个（Home 7、Features 6、Screenshots 8）。
- 文件路径：`public/screenshots/<name>.png`。
- 规格：2940×1674 px，1.756:1，深色，PNG。
- 已实现自动替换：文件存在即渲染图片，不存在则占位，无需改代码。
- RDP / VNC 槽位标记 `Capture after acceptance`，未验收前不得补拍替代图。

完整清单见 `TF_WEBSITE_01_ASSET_INVENTORY.md`。

---

## 5. 条件项与阻断项

### 5.1 条件项（不阻断本地交付）

| ID | 条件 | 影响 | 解除方式 |
| --- | --- | --- | --- |
| C-1 | 真实截图未提供 | Screenshots 页与卡片显示占位 | 用户按清单补 PNG 并重新构建 |
| C-2 | RDP/VNC 真机验收未完成 | 对应槽位不能补拍 | 验收通过后补拍 |
| C-3 | TSAL 最终法律审查未完成 | License 页不写管辖地 | 法务确认后更新 |

### 5.2 阻断项（已在 2026-11-28 01:52 解除）

| ID | 原阻断 | 当前状态 |
| --- | --- | --- |
| B-1 | 无法创建 `xbcmzaa/TermFlow-Website` | **已解除**：用户手动创建空仓库并调整 fine-grained PAT 范围 |
| B-1b | GitHub 插件连接器不可用 | **不再阻断**：改用 PAT + 系统代理 从 shell 推送与部署 |
| B-1c | Trae MCP 直连被 DNS 劫持/阻断 | **不影响交付**：所有 GitHub 操作显式走 `https_proxy=http://127.0.0.1:7892` |
| B-2 | 无法开启 Pages | **已解除**：Pages 已启用，Source = `gh-pages` /，构建 `status=built` |
| B-3 | 无在线地址 | **已解除**：`https://xbcmzaa.github.io/TermFlow-Website/` |

遗留限制：PAT 缺 `Workflows: write`，`.github/workflows/` 下的文件无法 push；工作流暂存为
`.github/deploy.yml.disabled`，当前用 `gh-pages` 分支发布。补齐该权限后可切回 Actions。

---

## 6. 本地预览方式

```bash
cd termflow-website
npm install
npm run dev
# http://localhost:4321/TermFlow-Website/
```

或构建预览：

```bash
npm run build
npm run preview
```

本地预览地址不是公开地址，不作为交付的在线链接。

---

## 7. 最终结论

**WEBSITE: CONDITIONAL PASS**

- 站点源码、七页内容、响应式、SEO、无障碍基础均已完成并通过本地验证。
- **在线部署已完成**：`https://xbcmzaa.github.io/TermFlow-Website/` 于 2026-11-28 01:52 上线，
  8 个页面、自定义 404、子路径刷新、静态资源、sitemap 均通过匿名访问复验。
- 仍待满足的是内容条件，而非页面开发：
  1. 用户补拍真实截图（当前为同尺寸占位框）；
  2. RDP/VNC 真机验收后的对应截图；
  3. TSAL 最终法律审查。
- 截图补入后按 `TF_WEBSITE_01_DEPLOYMENT.md` 重新构建并推送 `gh-pages` 即可生效。
