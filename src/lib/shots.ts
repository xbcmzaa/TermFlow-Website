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
    alt: 'TermFlow 会话列表和新建会话菜单',
    content: '侧边栏显示分组后的会话，并打开新建会话的类型选择菜单。',
  },
  'file-panel': {
    file: '/screenshots/file-panel.png',
    title: '会话内文件面板',
    alt: 'TermFlow 在 SSH 会话中展开的双栏文件面板',
    content: '一个 SSH 会话旁边的双栏文件面板，本地与远端目录并排，下方有传输队列。',
  },
  'workspace-split': {
    file: '/screenshots/workspace-split.png',
    title: '多终端工作区',
    alt: 'TermFlow 工作区中的两个并排终端',
    content: '同一工作区内两个并排的终端窗格，连接不同会话。',
  },
};
