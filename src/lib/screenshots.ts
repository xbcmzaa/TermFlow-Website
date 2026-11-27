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
    title: 'Workbench with sessions',
    alt: 'TermFlow main workbench window with session sidebar and server list',
    content:
      'Main workbench, dark appearance, session sidebar with 3–4 fictional SSH sessions and the server list visible.',
    status: 'verified',
    caption: 'The TermFlow workbench: sessions, servers and the active workspace in one window.',
  },
  'feature-ssh': {
    id: 'feature-ssh',
    file: '/screenshots/feature-ssh.png',
    title: 'SSH terminal',
    alt: 'TermFlow SSH terminal session connected to a fictional demo server',
    content:
      'One SSH session with a readable command transcript, session tabs and the sidebar visible. Use a fictional host and a generic prompt.',
    status: 'verified',
    caption: 'SSH sessions with tabs, split views and a persistent session list.',
  },
  'feature-sftp': {
    id: 'feature-sftp',
    file: '/screenshots/feature-sftp.png',
    title: 'SFTP dual pane',
    alt: 'TermFlow SFTP dual-pane file manager with fictional folders',
    content:
      'SFTP dual-pane window: local pane on the left, remote pane on the right, fictional project folders and files.',
    status: 'verified',
    caption: 'Dual-pane SFTP with local and remote directories side by side.',
  },
  'feature-rdp': {
    id: 'feature-rdp',
    file: '/screenshots/feature-rdp.png',
    title: 'RDP remote desktop',
    alt: 'TermFlow RDP session showing a Windows remote desktop',
    content:
      'An RDP desktop connected to a real Windows test machine, with the TermFlow session chrome visible. Only capture after the real Windows acceptance pass.',
    status: 'after-acceptance',
    caption: 'RDP sessions render the remote Windows desktop in a native macOS window.',
  },
  'feature-vnc': {
    id: 'feature-vnc',
    file: '/screenshots/feature-vnc.png',
    title: 'VNC remote desktop',
    alt: 'TermFlow VNC session showing a remote desktop',
    content:
      'A VNC desktop connected to a real test server, with TermFlow session chrome visible. Only capture after the real server acceptance pass.',
    status: 'after-acceptance',
    caption: 'VNC sessions connect to supported RFB servers with dynamic resolution.',
  },
  'feature-workspace': {
    id: 'feature-workspace',
    file: '/screenshots/feature-workspace.png',
    title: 'Multi-terminal workspace',
    alt: 'TermFlow workspace with multiple terminal panes arranged together',
    content:
      'Workspace with two or three terminal views visible at once, using fictional sessions. Keep the pane labels readable.',
    status: 'verified',
    caption: 'A workspace keeps related sessions and terminal views together.',
  },
  'feature-ai': {
    id: 'feature-ai',
    file: '/screenshots/feature-ai.png',
    title: 'AI assistant settings',
    alt: 'TermFlow AI assistant configuration with an external provider and permission mode',
    content:
      'AI assistant panel or provider settings showing an external provider and the permission mode selector. Do not show real API keys — use a blank or clearly fake key field.',
    status: 'verified',
    caption: 'AI assistance connects to external providers, with explicit permission modes.',
  },
  'shot-workbench': {
    id: 'shot-workbench',
    file: '/screenshots/shot-workbench.png',
    title: 'Main window and sidebar',
    alt: 'TermFlow main window with the global sidebar and session groups',
    content:
      'Full workbench with grouped sessions, server list and the right-hand utility rail. Dark appearance.',
    status: 'verified',
    caption: 'Main window and sidebar',
  },
  'shot-ssh-terminal': {
    id: 'shot-ssh-terminal',
    file: '/screenshots/shot-ssh-terminal.png',
    title: 'SSH terminal',
    alt: 'TermFlow SSH terminal with a fictional command transcript',
    content:
      'Close view of an SSH terminal with a short, believable command transcript (hostname, uptime, df -h) on a fictional host.',
    status: 'verified',
    caption: 'SSH terminal',
  },
  'shot-multi-terminal': {
    id: 'shot-multi-terminal',
    file: '/screenshots/shot-multi-terminal.png',
    title: 'Multi-terminal view',
    alt: 'TermFlow multi-terminal view with two panes',
    content:
      'Two terminal panes in one workspace, each connected to a different fictional session name.',
    status: 'verified',
    caption: 'Multi-terminal view',
  },
  'shot-sftp-dual-pane': {
    id: 'shot-sftp-dual-pane',
    file: '/screenshots/shot-sftp-dual-pane.png',
    title: 'SFTP dual-pane file management',
    alt: 'TermFlow SFTP dual-pane window with fictional directories',
    content:
      'SFTP window with local and remote panes, sortable columns and a selected file preview if available.',
    status: 'verified',
    caption: 'SFTP dual-pane file management',
  },
  'shot-transfer-center': {
    id: 'shot-transfer-center',
    file: '/screenshots/shot-transfer-center.png',
    title: 'Transfer center',
    alt: 'TermFlow transfer center showing upload and download tasks',
    content:
      'Transfer center with at least one active upload and one completed transfer, using small fictional files.',
    status: 'verified',
    caption: 'Transfer center',
  },
  'shot-rdp-desktop': {
    id: 'shot-rdp-desktop',
    file: '/screenshots/shot-rdp-desktop.png',
    title: 'RDP remote desktop',
    alt: 'TermFlow RDP session with a Windows desktop',
    content:
      'A real Windows test desktop over RDP. Only capture after the Windows acceptance pass; do not substitute a mock or a picture of a desktop.',
    status: 'after-acceptance',
    caption: 'RDP remote desktop',
  },
  'shot-vnc-desktop': {
    id: 'shot-vnc-desktop',
    file: '/screenshots/shot-vnc-desktop.png',
    title: 'VNC remote desktop',
    alt: 'TermFlow VNC session with a remote desktop',
    content:
      'A real VNC test desktop. Only capture after the real-server acceptance pass; do not substitute a mock.',
    status: 'after-acceptance',
    caption: 'VNC remote desktop',
  },
  'shot-settings-ai': {
    id: 'shot-settings-ai',
    file: '/screenshots/shot-settings-ai.png',
    title: 'Settings and AI configuration',
    alt: 'TermFlow settings window with AI provider configuration',
    content:
      'Settings window showing the AI provider list and permission mode. Hide or blank all API keys.',
    status: 'verified',
    caption: 'Settings and AI configuration',
  },
};

export const SHOT_SIZE = '2940 × 1674 px';
export const SHOT_RATIO = '1.756:1 (1470 × 837 pt at 2×)';
