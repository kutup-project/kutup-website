// The Kutup apps in the order the site lists them. Names and one-line
// descriptions are translated (t.apps[id]); `shot` names a screenshot pair in
// /screenshots (<shot>-light.webp, <shot>-dark.webp), when there is one.

export const APPS = [
  { id: 'drive', shot: 'k-drive' },
  { id: 'office', shot: 'k-sheet' },
  { id: 'chat', shot: 'k-chat' },
  { id: 'meetings', shot: null },
  { id: 'mail', shot: 'k-mail' },
  { id: 'calendar', shot: 'k-calendar' },
  { id: 'contacts', shot: 'k-contacts' },
  { id: 'photos', shot: 'k-photos' },
  { id: 'maps', shot: null },
  { id: 'pass', shot: 'k-pass' },
] as const

export type AppId = (typeof APPS)[number]['id']

/** 24×24 line icons (stroke, no fill), one per app. */
export const APP_ICONS: Record<AppId | 'account', string> = {
  drive: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  office: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12Z"/>',
  meetings: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  contacts: '<circle cx="12" cy="9" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  photos: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',
  maps: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  pass: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M15 8l2 2"/>',
  account: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18a6.5 6.5 0 0 1 11 0"/>',
}

/** Kutup Home apps on /home-apps, in the order of t.homeApps.apps. */
export const HOME_SHOTS: Record<string, { shot: string | null; width?: number; height?: number }> = {
  account: { shot: 'h-account', width: 1600, height: 844 },
  drive: { shot: 'h-drive' },
  'ai-chat': { shot: 'h-ai-chat' },
  'ai-gateway': { shot: 'h-ai-gateway' },
  books: { shot: 'h-books' },
  crawl: { shot: null },
}

/** The GitHub repository (kutup-project/…) of each released Kutup Home app; null: not released yet. */
export const HOME_REPOS: Record<string, string | null> = {
  account: 'kutup-home-account',
  drive: null,
  'ai-chat': 'kutup-home-ai-chat',
  'ai-gateway': 'kutup-home-ai-gateway',
  books: 'kutup-home-books',
  crawl: 'kutup-home-crawl',
}
