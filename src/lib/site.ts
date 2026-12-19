export const SITE = {
  name: 'TermFlow',
  title: 'TermFlow — 远程，一个就够了',
  description:
    'TermFlow 是 macOS 上的远程连接工具。SSH、RDP、VNC、Telnet 和串口设备保存在同一份会话列表里，SSH 会话内可直接打开文件面板传输文件。',
  url: 'https://xbcmzaa.github.io/TermFlow-Website/',
  github: 'https://github.com/xbcmzaa/TermFlow',
  issues: 'https://github.com/xbcmzaa/TermFlow/issues',
  releases: 'https://github.com/xbcmzaa/TermFlow/releases',
  license: 'https://github.com/xbcmzaa/TermFlow/blob/main/LICENSE',
  commercial: 'https://github.com/xbcmzaa/TermFlow/blob/main/COMMERCIAL-LICENSING.md',
  thirdParty: 'https://github.com/xbcmzaa/TermFlow/blob/main/THIRD_PARTY_NOTICES.md',
  termx: 'https://termx.cn/',
} as const;

export const NAV = [
  { label: '首页', path: '/' },
  { label: '功能', path: '/features/' },
  { label: '下载', path: '/download/' },
  { label: '文档', path: '/documentation/' },
  { label: '更新日志', path: '/changelog/' },
] as const;

export function withBase(path: string, base: string): string {
  const b = base.endsWith('/') ? base.slice(0, -1) : base;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${b}${p}` || '/';
}
