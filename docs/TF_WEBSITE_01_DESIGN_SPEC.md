# TF-WEBSITE-01 设计规范（Design Spec）

- 更新日期：2026-11-28
- 方向：macOS 原生气质 + 专业工具产品官网 + 克制的现代排版
- 实现：Astro + 原生 CSS，无 UI 框架、无第三方字体、无跟踪脚本

---

## 1. 信息架构

### 1.1 页面

| 路径 | 页面 | 作用 |
| --- | --- | --- |
| `/` | Home | 定位、核心能力、产品理念、发布状态、CTA |
| `/features/` | Features | SSH / SFTP / RDP / VNC / Workspace / AI 详情与边界 |
| `/screenshots/` | Screenshots | 8 个大图槽位 + 拍摄规范 |
| `/download/` | Download | Coming Soon、系统要求、安装流程 |
| `/documentation/` | Documentation | 9 个文档段落 + 侧边导航 |
| `/changelog/` | Changelog | 无公开版本的空状态与条目格式 |
| `/license/` | License | TSAL、免费/商业边界、第三方、管辖地说明 |
| `/privacy/` | Privacy | 无统计、无 Cookie、静态托管说明 |
| `/404.html` | 404 | 自定义错误页 |

### 1.2 导航

- 顶部固定：Home / Features / Screenshots / Download / Documentation / Changelog / GitHub
- 页脚四组：Product / Resources / Project / 版权与许可证提示
- 所有站内链接经 `withBase()` 拼接 `/TermFlow-Website` 子路径
- 移动端：`<900px` 折叠为汉堡菜单，点击链接自动收起

### 1.3 首页层级

1. Hero：标题、定位、Download 状态、GitHub、真实截图槽位
2. 核心能力：6 张卡片（每张含截图槽位与状态徽章）
3. 产品理念：5 个横向原则
4. 发布状态：6 行状态表（Verified locally / Acceptance ongoing / External provider）
5. CTA：Download / Documentation / GitHub
6. Footer

---

## 2. 品牌

### 2.1 字标

- 文字：`Term` 白色 + `Flow` 品牌蓝
- 字体：系统无衬线，650 字重
- 图标：官方 `AppIcon.png`，28×28 圆角 7px
- 禁止：渐变文字、斜体、描边、阴影字、全大写变形

### 2.2 色彩

| Token | 值 | 用途 |
| --- | --- | --- |
| `--bg` | `#090A0C` | 页面底色 |
| `--bg-elevated` | `#0F1115` | 次级底色 |
| `--panel` | `#14171C` | 卡片 |
| `--panel-2` | `#181B21` | 内层卡片 |
| `--panel-3` | `#1E222A` | 控件/悬停 |
| `--border` | `#262B33` | 常规边框 |
| `--border-strong` | `#353B45` | 按钮/强调边框 |
| `--text` | `#E7EAF0` | 正文 |
| `--text-strong` | `#FFFFFF` | 标题 |
| `--muted` | `#9AA3B2` | 次级正文 |
| `--muted-2` | `#75808F` | 说明文字 |
| `--blue` | `#3B82F6` | 品牌蓝（深色） |
| `--blue-strong` | `#2563EB` | 主按钮 |
| `--green` | `#34C77B` | 已验证状态 |
| `--amber` | `#F0B35B` | 验收中/待拍 |
| `--red` | `#F07171` | 不支持 |

使用规则：

- 蓝色只用于强调、链接、主按钮、状态点；不做大面积背景。
- 渐变仅用于 Hero 后方极淡的径向光晕，不作为主体视觉。
- 浅色背景未用于本版；深色为主视觉方向。

### 2.3 字体

| 层级 | 字体 | 字号 | 行高 | 字距 |
| --- | --- | --- | --- | --- |
| H1 | 系统无衬线 | `clamp(2.6rem, 5.4vw, 4.4rem)` | 1.15 | -0.035em |
| H2 | 系统无衬线 | `clamp(1.9rem, 3.4vw, 2.75rem)` | 1.15 | -0.02em |
| H3 | 系统无衬线 | `1.28rem` | 1.35 | -0.01em |
| 正文 | 系统无衬线 | `17px`（移动 16px） | 1.65 | 0 |
| 小字 | 系统无衬线 | `0.86rem` | 1.5 | 0 |
| 代码 | SF Mono / ui-monospace | `0.88em` | 1.6 | 0 |

- 字体栈：`-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", "Segoe UI", Arial, sans-serif`
- 不使用第三方 Web Font，避免外部请求与 FOUT。
- 不使用斜体。

### 2.4 间距与网格

- 基准：8px
- 内容宽：`1160px`；宽版：`1320px`；移动左右留白：16px，桌面 24px
- Section 垂直：`clamp(64px, 9vw, 112px)`
- 卡片内边距：`24px`；大卡片：`clamp(28px, 4vw, 44px)`
- 栅格：桌面 3 列 / 平板 2 列 / 手机 1 列
- 断点：`1080px`、`940px`、`900px`（导航）、`860px`、`820px`、`760px`、`640px`、`520px`

### 2.5 圆角与阴影

| 元素 | 圆角 |
| --- | --- |
| 按钮 | 10px |
| 卡片 | 12px |
| 截图框 | 18px |
| 大容器 | 24px |
| 徽章 | 999px |

- 阴影只用于截图框与主按钮：`0 24px 60px rgba(0,0,0,.42)`。
- 不使用玻璃拟态、厚边框、发光描边。

---

## 3. 组件规范

### 3.1 按钮

| 类型 | 背景 | 文字 | 边框 | 高度 |
| --- | --- | --- | --- | --- |
| Primary | `#2563EB` | 白 | 无 | 46px |
| Secondary | 透明 | `--text` | `--border-strong` | 46px |
| Ghost | 透明 | `--muted` | 无 | 40px |

- 悬停：上浮 1px + 背景加深/变亮
- 焦点：2px 蓝色 outline，offset 3px
- 移动端：按钮占满整行

### 3.2 卡片

- 背景 `--panel`，1px `--border`，12px 圆角
- 图标容器 38×38，蓝色 14% 透明背景
- 功能卡顶部直接嵌入 1.756:1 截图槽位，不额外加内边距

### 3.3 状态徽章

| 类型 | 颜色 | 语义 |
| --- | --- | --- |
| `badge--verified` | 绿 | 已完成且本地验证 |
| `badge--pending` | 琥珀 | 已实现，真机/真实服务端验收中 |
| `badge--planned` | 灰 | 计划中/需外部条件 |
| `badge--no` | 红 | 明确不支持 |

徽章文字必须与 Content Matrix 一致。

### 3.4 截图框 / 占位槽

- 容器：`aspect-ratio: 1470 / 837`，宽度 100%，`overflow: hidden`
- 图片：`object-fit: cover`，`width/height=100%`
- 占位：深色网格背景 + 居中说明
  - `SCREENSHOT SLOT`
  - 槽位标题
  - 拍摄内容说明
  - 精确文件路径
  - `2940 × 1674 px · 1.756:1`
  - 状态：`Ready to capture` / `Capture after acceptance`
- 图注：标题 + 说明 + 状态胶囊
- 槽位实现：`src/components/Screenshot.astro`，构建时检测文件是否存在

### 3.5 文档布局

- 左侧 240px sticky 导航，右侧正文
- `<860px` 时导航变为顶部横向胶囊列表
- 正文使用 0.96rem、`--muted`；表格 1px 边框
- 段落 `scroll-margin-top` 避开固定 Header

---

## 4. 响应式与可访问性

### 4.1 响应式

| 视口 | 行为 |
| --- | --- |
| ≥ 1100px | 3 列卡片、完整导航、两栏功能段 |
| 900–1099px | 3 列卡片、完整导航 |
| 640–899px | 2 列卡片、汉堡导航、功能段单列 |
| < 640px | 单列、按钮全宽、字号 16px |

已用 Playwright 在 1440×900、834×1112、390×844 验证：所有页面 `scrollWidth <= innerWidth`，无横向溢出。

### 4.2 可访问性

- 语义化：`header / nav / main / section / article / footer`
- 每页唯一 H1；标题层级连续
- 跳转链接 “Skip to content”
- 所有交互元素可键盘访问，`:focus-visible` 明确
- 图片 Alt；占位框 `role="img"` + `aria-label`
- 颜色对比：正文 `#E7EAF0` on `#090A0C` ≈ 16:1；次级 `#9AA3B2` ≈ 7:1
- 支持 `prefers-reduced-motion`
- 无自动播放、无闪烁、无动画阻塞内容

---

## 5. 动效

- 仅保留：按钮悬停 1px 上浮、链接颜色过渡、Header 背景模糊
- 不使用时序动画、视差、滚动劫持
- 内容默认可见，不依赖 JS 显示

---

## 6. SEO

- 每页独立 `<title>`、`meta description`、canonical
- Open Graph + Twitter Card，`og-image.png` 1200×630
- `sitemap-index.xml`（`@astrojs/sitemap`）
- `robots.txt` 指向 sitemap
- `SoftwareApplication` JSON-LD（名称、系统、许可证）
- 语义化 HTML、图片尺寸属性、无 CLS 大幅抖动
- 无第三方统计、广告、像素

---

## 7. 内容语气

- 短句、直接、专业；不堆形容词
- 功能描述先写“能做什么”，再写“边界是什么”
- 状态徽章与正文必须一致
- 不写“革命性”“颠覆”“最强”等无依据词
- 不写未验证的性能数字

---

## 8. 明确禁止

- 大面积炫目渐变、玻璃拟态、彩色光斑
- 服务器机柜、机房、网线等通用素材
- 雁信源码/图片/文案/品牌元素
- 概念稿或渲染图冒充真实截图
- 未完成功能写成已支持
- 虚构版本、下载链接、校验值
- 统计/广告/跟踪脚本
