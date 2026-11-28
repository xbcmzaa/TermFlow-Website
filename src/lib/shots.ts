export const SHOT_SIZE = '2940 × 1674 px';
export const SHOT_RATIO = '1.756:1';

export interface ShotSlot {
  file: string;
  title: string;
  alt: string;
  content: string;
}

export const SHOTS: Record<string, ShotSlot> = {
  'hero-workbench': {
    file: '/screenshots/hero-workbench.png',
    title: '主工作台',
    alt: 'TermFlow 主工作台：左侧分组会话列表，中间 SSH 终端',
    content: '左侧是分组后的会话列表，SSH、RDP、VNC、Telnet 与串口都在这里；中间打开一个 SSH 终端。深色外观。',
  },
  'session-list': {
    file: '/screenshots/session-list.png',
    title: '会话列表与新建会话',
    alt: 'TermFlow 会话列表与新建会话面板',
    content: '左侧是分组后的会话；新建会话时先选连接类型，SSH、Telnet、串口、RDP、VNC 各自显示需要的字段。',
  },
  'file-panel': {
    file: '/screenshots/file-panel.png',
    title: '会话内文件面板',
    alt: 'TermFlow 双栏文件窗口，左右各连一台主机',
    content: '独立的双栏文件窗口，左右各连一台主机；下方是传输队列。',
  },
  'workspace-split': {
    file: '/screenshots/workspace-split.png',
    title: '多终端工作区',
    alt: 'TermFlow 工作区中的两个并排终端',
    content: '同一工作区内两个并排的终端窗格，连接不同会话。',
  },
  'commands-input': {
    file: '/screenshots/commands-input.png',
    title: '快捷命令与输入建议',
    alt: 'TermFlow 快捷命令面板：输入 tail 后列出匹配的快捷命令',
    content: '输入关键词即可筛选快捷命令，选中后只填入终端，是否回车由你决定。',
  },
  'ai-assistant': {
    file: '/screenshots/ai-assistant.png',
    title: 'AI 助手面板',
    alt: 'TermFlow 右侧 AI 助手面板，权限模式菜单展开为只读、手动批准、完全访问',
    content: '右侧 AI 面板，权限模式分只读、手动批准、完全访问三档，默认只读。',
  },
};
