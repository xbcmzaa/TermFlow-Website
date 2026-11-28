export type ShotStatus = 'verified' | 'pending-acceptance' | 'after-acceptance';

export interface ShotSlot {
  /** Stable slot id, also the file name without extension. */
  id: string;
  /** Path under public/. Keep this exact path when dropping in a capture. */
  file: string;
  /** Short title used by the placeholder and the asset inventory. */
  title: string;
  /** Alt text for the final image. */
  alt: string;
  /** What the capture must show. */
  content: string;
  /** Whether this slot can be captured now or only after real-device acceptance. */
  status: ShotStatus;
  /** Caption shown under the figure after the image is supplied. */
  caption: string;
}

/**
 * All screenshot slots used by the site.
 * Capture standard: a TermFlow window at 1470 × 837 pt (Retina 2× → 2940 × 1674 px).
 * Never stage a fake UI, and never show real IPs, usernames, hostnames or credentials.
 */
export const SHOTS: Record<string, ShotSlot> = {
  'hero-main-window': {
    id: 'hero-main-window',
    file: '/screenshots/hero-main-window.png',
    title: '会话工作台',
    alt: 'TermFlow 主工作台窗口，包含会话侧边栏与服务器列表',
    content:
      '主工作台，深色外观，侧边栏显示 3–4 个虚构 SSH 会话，服务器列表可见。',
    status: 'verified',
    caption: 'TermFlow 工作台：会话、服务器与当前工作区集中在一个窗口。',
  },
  'feature-ssh': {
    id: 'feature-ssh',
    file: '/screenshots/feature-ssh.png',
    title: 'SSH 终端',
    alt: 'TermFlow SSH 终端会话，连接到虚构的演示服务器',
    content:
      '一个 SSH 会话，命令记录清晰可读，显示会话标签与侧边栏。使用虚构主机与通用提示符。',
    status: 'verified',
    caption: 'SSH 会话支持标签页、分屏视图与常驻会话列表。',
  },
  'feature-sftp': {
    id: 'feature-sftp',
    file: '/screenshots/feature-sftp.png',
    title: 'SFTP 双栏',
    alt: 'TermFlow SFTP 双栏文件管理器，显示虚构的文件夹',
    content:
      'SFTP 双栏窗口：左侧本地栏、右侧远程栏，使用虚构的项目目录与文件。',
    status: 'verified',
    caption: '双栏 SFTP，本地与远程目录并排显示。',
  },
  'feature-rdp': {
    id: 'feature-rdp',
    file: '/screenshots/feature-rdp.png',
    title: 'RDP 远程桌面',
    alt: 'TermFlow RDP 会话，显示 Windows 远程桌面',
    content:
      '连接真实 Windows 测试机的 RDP 桌面，可见 TermFlow 会话窗口边框。仅在真实 Windows 验收通过后拍摄。',
    status: 'after-acceptance',
    caption: 'RDP 会话在原生 macOS 窗口中呈现远程 Windows 桌面。',
  },
  'feature-vnc': {
    id: 'feature-vnc',
    file: '/screenshots/feature-vnc.png',
    title: 'VNC 远程桌面',
    alt: 'TermFlow VNC 会话，显示远程桌面',
    content:
      '连接真实测试服务器的 VNC 桌面，可见 TermFlow 会话窗口边框。仅在真实服务器验收通过后拍摄。',
    status: 'after-acceptance',
    caption: 'VNC 会话可连接受支持的 RFB 服务器，并支持动态分辨率。',
  },
  'feature-workspace': {
    id: 'feature-workspace',
    file: '/screenshots/feature-workspace.png',
    title: '多终端工作区',
    alt: 'TermFlow 工作区，多个终端窗格组合显示',
    content:
      '工作区中同时显示两到三个终端视图，使用虚构会话，窗格标签保持可读。',
    status: 'verified',
    caption: '工作区把相关会话与终端视图组织在一起。',
  },
  'feature-ai': {
    id: 'feature-ai',
    file: '/screenshots/feature-ai.png',
    title: 'AI 助手设置',
    alt: 'TermFlow AI 助手配置，含外部服务商与权限模式',
    content:
      'AI 助手面板或服务商设置，显示外部服务商与权限模式选择器。不要展示真实 API 密钥，使用空白或明显虚构的密钥字段。',
    status: 'verified',
    caption: 'AI 助手连接外部服务商，并提供明确的权限模式。',
  },
  'shot-workbench': {
    id: 'shot-workbench',
    file: '/screenshots/shot-workbench.png',
    title: '主窗口与侧边栏',
    alt: 'TermFlow 主窗口，含全局侧边栏与会话分组',
    content:
      '完整工作台，包含分组会话、服务器列表与右侧工具栏。深色外观。',
    status: 'verified',
    caption: '主窗口与侧边栏',
  },
  'shot-ssh-terminal': {
    id: 'shot-ssh-terminal',
    file: '/screenshots/shot-ssh-terminal.png',
    title: 'SSH 终端',
    alt: 'TermFlow SSH 终端，显示虚构的命令记录',
    content:
      'SSH 终端近景，在虚构主机上展示简短可信的命令记录（hostname、uptime、df -h）。',
    status: 'verified',
    caption: 'SSH 终端',
  },
  'shot-multi-terminal': {
    id: 'shot-multi-terminal',
    file: '/screenshots/shot-multi-terminal.png',
    title: '多终端视图',
    alt: 'TermFlow 多终端视图，含两个窗格',
    content:
      '同一工作区内的两个终端窗格，分别连接不同名称的虚构会话。',
    status: 'verified',
    caption: '多终端视图',
  },
  'shot-sftp-dual-pane': {
    id: 'shot-sftp-dual-pane',
    file: '/screenshots/shot-sftp-dual-pane.png',
    title: 'SFTP 双栏文件管理',
    alt: 'TermFlow SFTP 双栏窗口，显示虚构目录',
    content:
      'SFTP 窗口，含本地与远程栏、可排序列，如可用则展示选中文件的预览。',
    status: 'verified',
    caption: 'SFTP 双栏文件管理',
  },
  'shot-transfer-center': {
    id: 'shot-transfer-center',
    file: '/screenshots/shot-transfer-center.png',
    title: '传输中心',
    alt: 'TermFlow 传输中心，显示上传与下载任务',
    content:
      '传输中心，至少包含一个进行中的上传与一个已完成的传输，使用小型虚构文件。',
    status: 'verified',
    caption: '传输中心',
  },
  'shot-rdp-desktop': {
    id: 'shot-rdp-desktop',
    file: '/screenshots/shot-rdp-desktop.png',
    title: 'RDP 远程桌面',
    alt: 'TermFlow RDP 会话，显示 Windows 桌面',
    content:
      '通过 RDP 连接的真实 Windows 测试桌面。仅在 Windows 验收通过后拍摄；不得用示意图或桌面图片替代。',
    status: 'after-acceptance',
    caption: 'RDP 远程桌面',
  },
  'shot-vnc-desktop': {
    id: 'shot-vnc-desktop',
    file: '/screenshots/shot-vnc-desktop.png',
    title: 'VNC 远程桌面',
    alt: 'TermFlow VNC 会话，显示远程桌面',
    content:
      '真实的 VNC 测试桌面。仅在真实服务器验收通过后拍摄；不得用示意图替代。',
    status: 'after-acceptance',
    caption: 'VNC 远程桌面',
  },
  'shot-settings-ai': {
    id: 'shot-settings-ai',
    file: '/screenshots/shot-settings-ai.png',
    title: '设置与 AI 配置',
    alt: 'TermFlow 设置窗口，含 AI 服务商配置',
    content:
      '设置窗口，显示 AI 服务商列表与权限模式。隐藏或清空所有 API 密钥。',
    status: 'verified',
    caption: '设置与 AI 配置',
  },
};

export const SHOT_SIZE = '2940 × 1674 px';
export const SHOT_RATIO = '1.756:1（1470 × 837 pt，2×）';
