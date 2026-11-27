# TF-WEBSITE-01 部署说明（Deployment）

- 更新日期：2026-11-28
- 目标仓库：`xbcmzaa/TermFlow-Website`（public）
- 目标地址：`https://xbcmzaa.github.io/TermFlow-Website/`
- 平台：GitHub Pages（Actions 构建与部署）
- 运行时：纯静态，无服务端、无数据库、无环境变量

---

## 1. 当前部署状态

| 项目 | 状态 |
| --- | --- |
| 本地生产构建 | **通过**（`npm run build`） |
| 构建产物 | `dist/`，9 个 HTML 输出（含 404） |
| GitHub Actions 工作流 | **已就绪**（`.github/workflows/deploy.yml`） |
| 目标仓库 | **不存在** |
| 创建仓库 | **HTTP 403**：`repository_creation` 权限缺失 |
| Pages 开启 | **未执行**（依赖仓库） |
| 在线地址 | **未生成，未宣称可用** |

### 1.1 本机 GitHub 能力核查（2026-11-28）

| 能力 | 状态 | 结论 |
| --- | --- | --- |
| `gh` CLI | 未安装；`~/.config/gh` 不存在 | 无 gh 会话，`gh auth status` 不可用 |
| 环境变量 Token | `GH_TOKEN` / `GITHUB_TOKEN` 均未设置 | 无可用 token |
| git 凭据（osxkeychain） | 用户名 `xbcmzaa`，**fine-grained PAT**（`github_pat_`） | 可读/可写 `xbcmzaa/TermFlow`（admin/push=true），但无账号级建仓权限 |
| 创建仓库 API | `POST /user/repos` → 403 `Resource not accessible by personal access token` | 缺 `repository_creation: write`（响应头 `x-accepted-github-permissions: administration=write; repository_creation=write`） |
| GitHub 插件 | 已安装 `trae-remote-official:github 0.1.2` | 连接器 MCP 状态 `stopped`、`hasTools=false`，日志报 `Unauthorized`；无 GitHub MCP 工具暴露 |
| GitHub connector Token | 仅日志中为掩码 `ghu_...` | 不可用，不能导出或复用 |
| 本机到 GitHub 的网络出口 | `api.github.com` → TCP `Connection refused`；`github.com` → 15s 超时 | 当前 shell 无法直连 GitHub（检测到 aTrust 零信任客户端在运行） |

> 阻断原因：现有 fine-grained PAT 仅对 `xbcmzaa/TermFlow` 有仓库级权限，缺少账号级
> “Repository creation” 权限；GitHub 插件连接器 OAuth 已失效（Unauthorized），MCP 未启动。
> 没有任何一条本机凭据可以在不改变权限的情况下创建 `xbcmzaa/TermFlow-Website`。

#### 1.1b 重新授权后的复查（2026-11-28 01:35–01:38）

用户在 Trae 中重新授权 GitHub 插件后，复查结果**仍未恢复**：

| 检查项 | 结果 |
| --- | --- |
| OAuth 流程 | 日志出现 `connector/oauth/start`（01:35:45），随后 `ListConnectorConnections` 多次 `status=success` |
| 插件 MCP 重启 | `[MarketplacePluginMcp] restart plugin MCP skipped: no matched plugin MCP`（01:35:51.978，`reason:"connect"`） |
| 扩展状态 | `[getAllAgentExtensions] filtered out: ...github.github, hasTools=false, status=stopped`（01:37:58，为当前最新记录） |
| `get_me` 调用 | `6002 ... Tool get_me not found in mcp server mcp.config.plugin.global.trae-remote-official:github.github` |
| `create_repository` 调用 | `6002 ... Tool create_repository not found in mcp server ...` |
| 历史 MCP 启动失败 | 2026-11-26 15:34:27 `MCPClient#onError streamable Unauthorized`；同刻 `McpService resolve plugin connector config failed` |

结论：OAuth 授权动作已发生，但插件 MCP 没有重新注册/启动，工具仍为空；且本机当前无法直连
`api.github.com`，即使拿到 token 也无法从 shell 完成建仓。

#### 1.1c 完全重启 Trae CN 后的复查（2026-11-28 01:42）

用户完全退出并重启 Trae CN 后，MCP 于 01:42:30 首次真正尝试启动，结果仍失败：

| 检查项 | 结果 |
| --- | --- |
| MCP 启动 | `startExtension ... {"type":"http","url":"https://api.githubcopilot.com/mcp"}`，`headers:{}` |
| OAuth 取 token | `MCPOauthService Getting tokens for serverId: ...github.github` |
| 启动错误 | `MCPClient#onError streamable fetch failed` → `startFailed`（由 `Unauthorized` 变为网络层 `fetch failed`） |
| 扩展状态 | `hasTools=false, status=stopped`（01:42:49 为最新记录） |
| 连接器配置 | `McpService resolve plugin connector config failed: Cannot convert undefined or null to object` |

网络诊断（同一时刻）：

| 路径 | 结果 |
| --- | --- |
| 系统代理 | `127.0.0.1:7892`（HTTP/HTTPS/SOCKS 均启用，`scutil --proxy`） |
| curl 经代理访问 `api.github.com` | **200** |
| curl 经代理访问 `api.githubcopilot.com/mcp/` | **401**（说明端点可达，仅缺 Authorization） |
| Node 直连 `api.githubcopilot.com` | `UND_ERR_CONNECT_TIMEOUT`（DNS 被解析到非 GitHub 地址，如 `104.244.46.165`、`199.59.148.9`） |
| Node + `NODE_USE_ENV_PROXY=1` + `HTTPS_PROXY` | **401**，即 Node 走代理时正常 |
| git 经代理 | `git ls-remote https://github.com/xbcmzaa/TermFlow.git` **成功** |
| PAT 经代理 | `GET /user` → 200（`xbcmzaa`）；`GET /repos/xbcmzaa/TermFlow-Website` → 404；`POST /user/repos` → **403** |

结论：阻断已从“授权失效”变为两点——① Trae 的 MCP 客户端**没有使用系统代理**，直连被劫持的
DNS 后超时（`fetch failed`）；② 现有 fine-grained PAT 仍**没有建仓权限**。网络本身经代理是通的。

### 1.2 解除阻断所需的最小授权

**方案 A（最简单）：新建 classic PAT**

- Scopes：`repo` + `workflow`
- 用途：创建仓库、推送源码（含 `.github/workflows`）、开启 Pages。

**方案 B：扩展现有 fine-grained PAT**

- Account permissions：`Repository creation: Read and write`
- Repository permissions：`Contents: Read and write`、`Workflows: Read and write`、`Pages: Read and write`、`Metadata: Read`
- Repository access：`All repositories`（或创建后把 `TermFlow-Website` 加入 token 范围）
- 注意：现有 token 仅覆盖 `TermFlow`，需同时扩展仓库范围，否则建仓后仍无法 push。

**方案 C：修复 GitHub 插件连接器**

- 在 Trae 的 GitHub 插件/连接器中重新授权，确保 connector token 未过期且具备仓库读写权限；
- 仅重连插件不会重启 MCP（日志 `restart plugin MCP skipped`），需**完全退出并重启 Trae CN**，让插件 MCP 重新注册；
- 同时确认网络可访问 `api.githubcopilot.com` / `api.github.com`（当前本机被拒绝）；
- 若连接器恢复，可使用其 `create_repository` / `push_files` 工具；Pages 仍需在仓库 Settings 中开启。

> 以上任一方案完成后，无需修改站点代码：按第 4 节推送并开启 Pages 即可。

**方案 D（当前最确定）：手动建仓 + 扩展现有 PAT，shell 走系统代理**

1. 浏览器打开 `https://github.com/new`，创建 **空仓库** `xbcmzaa/TermFlow-Website`（public，不勾 README / .gitignore / license）。
2. 编辑现有 fine-grained PAT：Repository access 增加 `TermFlow-Website`；权限 `Contents: RW`、`Workflows: RW`、`Pages: RW`（若需用 API 开启 Pages，再加 `Administration: RW`）。
3. 本机执行 git 操作时显式走代理：`https_proxy=http://127.0.0.1:7892 git push ...`（已验证该代理可用）。

**方案 E：让 Trae 的 MCP 走代理（修复插件连接器）**

- 在 Trae 设置中加入 `"http.proxy": "http://127.0.0.1:7892"`，或对 GUI 进程设置 `HTTPS_PROXY` + `NODE_USE_ENV_PROXY=1` 后完全重启；
- 重启后确认 `MCPClient#start` 不再报 `fetch failed`，再检查 `get_me` 是否可用。

---

## 2. 本地构建与预览（已验证）

环境：macOS，Node.js 24.x，npm 11.x（本地验证环境），Astro 7.4.13。

```bash
cd termflow-website
npm install
npm run build
npm run preview
```

构建输出：

```
dist/
├── index.html
├── features/index.html
├── screenshots/index.html
├── download/index.html
├── documentation/index.html
├── changelog/index.html
├── license/index.html
├── privacy/index.html
├── 404.html
├── sitemap-index.xml
├── sitemap-0.xml
├── robots.txt
├── favicon-32.png
├── apple-touch-icon.png
├── app-icon.png
├── og-image.png
╰── _astro/*.css
```

本地预览使用项目子路径：

```text
http://localhost:4321/TermFlow-Website/
```

已用 Playwright（Chrome）在 1440×900、834×1112、390×844 三个视口检查全部页面：

- `document.documentElement.scrollWidth <= window.innerWidth` 全部为真；
- 页面标题、H1、资源加载正常；
- 无控制台错误（构建产物静态资源均 200）。

---

## 3. GitHub Pages 配置

### 3.1 `astro.config.mjs`

```js
export default defineConfig({
  site: 'https://xbcmzaa.github.io',
  base: '/TermFlow-Website',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
```

- `base` 确保所有内部链接与静态资源位于 `/TermFlow-Website/` 下。
- `build.format: 'directory'` 生成 `features/index.html`，刷新子页面不会 404。
- 自定义 `404.html` 由 GitHub Pages 自动用于项目站点。

### 3.2 工作流

`.github/workflows/deploy.yml`：

- 触发：`push` 到 `main`、手动 `workflow_dispatch`
- 权限：`contents: read`、`pages: write`、`id-token: write`
- 并发组：`pages`，新构建取消旧构建
- 构建：Node 22、`npm ci`、`npm run build`
- 部署：`actions/configure-pages@v5` → `upload-pages-artifact@v3` → `deploy-pages@v4`
- 环境：`github-pages`

### 3.3 子路径与静态资源

- 组件内链接统一使用 `withBase()`（`src/lib/site.ts`）。
- 图片与 favicon 使用 `import.meta.env.BASE_URL`。
- `public/.nojekyll` 保证 `_astro` 目录不被 Jekyll 处理。
- 无绝对根路径 `/assets/...` 写法。

### 3.4 HTTPS 与 404

- GitHub Pages 默认提供 HTTPS。
- 刷新 `/features/` 等目录路径会命中 `features/index.html`，不会路径错误。
- 未知路径返回自定义 `404.html`，页面内提供 Home / Documentation / Screenshots 入口。

---

## 4. 解除阻断的操作步骤

### 方案 A：所有者在 GitHub 网页创建空仓库

1. 打开 `https://github.com/new`。
2. Owner 选 `xbcmzaa`，Repository name 填 `TermFlow-Website`。
3. 选择 **Public**，不要勾选 README / .gitignore / license。
4. 创建后，在本地执行：

```bash
cd termflow-website
git init -b main
git add .
git commit -m "feat: initial TermFlow website"
git remote add origin https://github.com/xbcmzaa/TermFlow-Website.git
git push -u origin main
```

5. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
6. 打开 **Actions → Deploy to GitHub Pages → Run workflow**，或再次 push。
7. 首次部署完成后访问：

```text
https://xbcmzaa.github.io/TermFlow-Website/
```

### 方案 B：提供具备建仓权限的凭据

需要以下任一权限：

- classic PAT：`repo` + `workflow`
- fine-grained PAT：目标账号 `Administration: write`、`Contents: write`、`Pages: write`、`Workflows: write`

授权后可执行：

```bash
curl -X POST https://api.github.com/user/repos \
  -H "Authorization: Bearer $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -d '{"name":"TermFlow-Website","private":false,"has_issues":true,"auto_init":false}'
```

随后按方案 A 的第 4–7 步推送并开启 Pages。

---

## 5. 部署后验收

- [ ] `https://xbcmzaa.github.io/TermFlow-Website/` 返回 200
- [ ] `/features/`、`/screenshots/`、`/download/`、`/documentation/`、`/changelog/`、`/license/`、`/privacy/` 均可直接打开
- [ ] 子页面刷新不出现 404
- [ ] 未知路径显示自定义 404
- [ ] `_astro/*.css`、`app-icon.png`、`og-image.png` 加载成功
- [ ] `sitemap-index.xml` 与 `robots.txt` 可访问，URL 含 `/TermFlow-Website/`
- [ ] HTTPS 生效
- [ ] 页面源码中无统计、广告、跟踪脚本
- [ ] 手机与桌面布局正常

---

## 6. 维护

- 内容修改：编辑 `src/pages/*` 或 `src/lib/*`，push 到 `main` 自动部署。
- 截图替换：按 `TF_WEBSITE_01_ASSET_INVENTORY.md` 命名放入 `public/screenshots/`，push 即可。
- 回滚：在 Actions 中重新运行历史成功构建，或 revert 提交后重新触发。
- 不在仓库中存放任何密钥、Token 或真实服务器信息。
