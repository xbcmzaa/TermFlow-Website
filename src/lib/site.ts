export const SITE = {
  name: 'TermFlow',
  title: 'TermFlow — 你的 Mac，你的服务器，一个工作台。',
  description:
    '一款原生 macOS 远程管理工作台，支持 SSH、SFTP、RDP 与 VNC。在 Mac 上整理会话、传输文件、管理远程桌面，无需切换浏览器或其他应用。',
  url: 'https://xbcmzaa.github.io/TermFlow-Website/',
  github: 'https://github.com/xbcmzaa/TermFlow',
  issues: 'https://github.com/xbcmzaa/TermFlow/issues',
  releases: 'https://github.com/xbcmzaa/TermFlow/releases',
  license: 'https://github.com/xbcmzaa/TermFlow/blob/main/LICENSE',
  commercial: 'https://github.com/xbcmzaa/TermFlow/blob/main/COMMERCIAL-LICENSING.md',
  thirdParty: 'https://github.com/xbcmzaa/TermFlow/blob/main/THIRD_PARTY_NOTICES.md',
} as const;

export const NAV = [
  { label: '首页', path: '/' },
  { label: '功能', path: '/features/' },
  { label: '截图', path: '/screenshots/' },
  { label: '下载', path: '/download/' },
  { label: '文档', path: '/documentation/' },
  { label: '更新日志', path: '/changelog/' },
] as const;

export function withBase(path: string, base: string): string {
  const b = base.endsWith('/') ? base.slice(0, -1) : base;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${b}${p}` || '/';
}
