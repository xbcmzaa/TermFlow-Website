export const SITE = {
  name: 'TermFlow',
  title: 'TermFlow — Your Mac. Your Servers. One Workspace.',
  description:
    'A native macOS workspace for SSH, SFTP, RDP and VNC remote management. Organize sessions, move files and manage remote desktops without leaving your Mac.',
  url: 'https://xbcmzaa.github.io/TermFlow-Website/',
  github: 'https://github.com/xbcmzaa/TermFlow',
  issues: 'https://github.com/xbcmzaa/TermFlow/issues',
  releases: 'https://github.com/xbcmzaa/TermFlow/releases',
  license: 'https://github.com/xbcmzaa/TermFlow/blob/main/LICENSE',
  commercial: 'https://github.com/xbcmzaa/TermFlow/blob/main/COMMERCIAL-LICENSING.md',
  thirdParty: 'https://github.com/xbcmzaa/TermFlow/blob/main/THIRD_PARTY_NOTICES.md',
} as const;

export const NAV = [
  { label: 'Home', path: '/' },
  { label: 'Features', path: '/features/' },
  { label: 'Screenshots', path: '/screenshots/' },
  { label: 'Download', path: '/download/' },
  { label: 'Documentation', path: '/documentation/' },
  { label: 'Changelog', path: '/changelog/' },
] as const;

export function withBase(path: string, base: string): string {
  const b = base.endsWith('/') ? base.slice(0, -1) : base;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${b}${p}` || '/';
}
