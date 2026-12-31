// The site's one icon set. Every icon is drawn on a 24 x 24 grid as open line
// work with round ends, so any two sit together. Icon.astro draws them; the
// arrows and plus/minus also exist as CSS masks in styles/redesign.css for
// links and accordions whose mark comes from ::after.
//
// One drawing means one thing: give a new subject its own icon instead of
// borrowing one, and never repeat an icon within a list.
export const icons = {
  // Direction and controls
  arrow: '<path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5"/>',
  out: '<path d="M7 17 17 7M8.5 7H17v8.5"/>',
  'chevron-down': '<path d="m6 9.25 6 6 6-6"/>',
  'chevron-end': '<path d="m9.25 6 6 6-6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  close: '<path d="m5.5 5.5 13 13M18.5 5.5l-13 13"/>',
  menu: '<path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.75"/><path d="m15.5 15.5 5 5"/>',
  globe: '<circle cx="12" cy="12" r="8.75"/><ellipse cx="12" cy="12" rx="3.75" ry="8.75"/><path d="M3.25 12h17.5"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.75 7 8.25 6.25L20.25 7"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="1.5"/><path d="M15.5 8.5V5A1.5 1.5 0 0 0 14 3.5H5A1.5 1.5 0 0 0 3.5 5v9A1.5 1.5 0 0 0 5 15.5h3.5"/>',

  // Publishing
  journal: '<rect x="5" y="3.5" width="14" height="17" rx="1.25"/><path d="M8.5 3.5v17M11.75 8h4M11.75 11.5h4"/>',
  imprints: '<path d="m12 3.5 9 4.5-9 4.5L3 8zM3 12l9 4.5 9-4.5M3 16l9 4.5 9-4.5"/>',

  // Infrastructure and platforms
  link: '<path d="M10 14a4 4 0 0 0 5.66 0l3.2-3.2a4 4 0 0 0-5.66-5.66L12 6.34M14 10a4 4 0 0 0-5.66 0l-3.2 3.2a4 4 0 0 0 5.66 5.66l1.2-1.2"/>',
  compass: '<circle cx="12" cy="12" r="8.75"/><path d="m15.75 8.25-2.25 5.25-5.25 2.25 2.25-5.25z"/>',
  archive: '<rect x="3.5" y="4.5" width="17" height="4.5" rx=".75"/><path d="M5 9v10.5h14V9M10 13h4"/>',
  tag: '<path d="M3.5 3.5H11l9.5 9.5-7.5 7.5L3.5 11z"/><circle cx="7.75" cy="7.75" r="1.25"/>',
  chart: '<path d="M4 20.5h16M7 20.5v-7M12 20.5V4.5M17 20.5v-11"/>',
  person: '<circle cx="12" cy="8" r="3.75"/><path d="M4.5 20.5c0-3.75 3.35-6 7.5-6s7.5 2.25 7.5 6"/>',
  certificate: '<circle cx="12" cy="9" r="5.5"/><path d="m8.75 13.5-1.25 7 4.5-2.5 4.5 2.5-1.25-7M9.75 9.1l1.6 1.6 2.9-3.2"/>',

  // Standards
  edit: '<path d="M11.5 20.5h-6v-17h9l4 4v2.25M8.75 8.75h4.5M8.75 12.5h3"/><path d="m19.25 12.5 1.75 1.75-5.5 5.5-2.25.5.5-2.25z"/>',
  scales: '<path d="M12 4v16.5M8 20.5h8M5 6.75h14M5 6.75 2.25 13.5a2.9 2.9 0 0 0 5.5 0zM19 6.75l-2.75 6.75a2.9 2.9 0 0 0 5.5 0z"/>',
  unlock: '<rect x="5.5" y="10.5" width="13" height="10" rx="1.25"/><path d="M8.5 10.5V7a3.5 3.5 0 0 1 6.85-1M12 14.25v2.5"/>',
  assessment: '<path d="M9 5H6.25C5.56 5 5 5.56 5 6.25v13c0 .69.56 1.25 1.25 1.25h11.5c.69 0 1.25-.56 1.25-1.25v-13C19 5.56 18.44 5 17.75 5H15"/><rect x="9" y="3.25" width="6" height="3.5" rx=".75"/><path d="m8.75 13.25 2.25 2.25 4.25-4.5"/>',
  accessibility: '<circle cx="12" cy="12" r="8.75"/><circle cx="12" cy="7.5" r=".75"/><path d="m7.5 10.25 4.5 1 4.5-1M12 11.25v3M9.5 17.75l2.5-3.5 2.5 3.5"/>',

  number: '<path d="M9.25 4 7.25 20M16.75 4l-2 16M4.5 9h15.5M4 15h15.5"/>',
  nib: '<path d="M12 3.5 6.5 12 9 18h6l2.5-6zM12 3.5v7.75M8.5 20.75h7"/><circle cx="12" cy="13" r="1.5"/>',
  shield: '<path d="m12 3.25 7.5 2.75v5.5c0 4.75-3 7.75-7.5 9.25-4.5-1.5-7.5-4.5-7.5-9.25V6zM8.75 12l2.25 2.25 4.25-4.5"/>',
  eye: '<path d="M2.5 12S6 5.75 12 5.75 21.5 12 21.5 12 18 18.25 12 18.25 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.75"/>',
  history: '<path d="M4 12a8 8 0 1 0 2.35-5.65L4 8.5M4 4v4.5h4.5M12 7.75V12l3 2"/>',

  // The Group
  institution: '<path d="M3.5 9 12 4l8.5 5zM5.5 9v8.25M9.75 9v8.25M14.25 9v8.25M18.5 9v8.25M3.5 20.5h17M4.5 17.25h15"/>',
  partners: '<circle cx="8.75" cy="12" r="5.5"/><circle cx="15.25" cy="12" r="5.5"/>',
  mark: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="3.75"/>',

  // Readers and research fields
  pen: '<path d="m16.5 4 3.5 3.5L8.5 19 4 20l1-4.5zM14 6.5l3.5 3.5"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 4.75v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.75V4.75C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
  shelf: '<path d="M4 4.5h3.5v16H4zM7.5 7.5H11v13H7.5zM13.25 6.1l3.4-.85 3.6 14.4-3.4.85zM2.75 20.5h9"/>',
  papers: '<path d="M8.5 7.5H19v13H8.5zM5 17V3.5h10.5M11.5 12H16M11.5 15.75H16"/>',
  ranking: '<path d="M4 6h1.5M4 12h1.5M4 18h1.5M9.5 6H20M9.5 12H17M9.5 18h4"/>',
  gavel: '<path d="m10.5 7 4-4L21 9.5l-4 4zM13.5 10.5 4 20M12.5 20.5h8"/>',
  overlap: '<circle cx="12" cy="8.5" r="5"/><circle cx="8.25" cy="15" r="5"/><circle cx="15.75" cy="15" r="5"/>',
  flask: '<path d="M9.5 3.5h5M10.5 3.5v6L5 18.25a1.5 1.5 0 0 0 1.3 2.25h11.4a1.5 1.5 0 0 0 1.3-2.25L13.5 9.5v-6M7.75 14.25h8.5"/>',
  network: '<circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="5.5" r="1.75"/><circle cx="19" cy="5.5" r="1.75"/><circle cx="5" cy="18.5" r="1.75"/><circle cx="19" cy="18.5" r="1.75"/><path d="m6.3 6.7 3.9 3.6M17.7 6.7l-3.9 3.6M6.3 17.3l3.9-3.6M17.7 17.3l-3.9-3.6"/>',
  chip: '<rect x="6.5" y="6.5" width="11" height="11" rx="1.25"/><rect x="10" y="10" width="4" height="4"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"/>',
  learning: '<path d="m12 5-9.5 4.5L12 14l9.5-4.5zM6.5 11.5V16c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-4.5M21.5 9.5V15"/>',
  arts: '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.4 0 2-1 1.6-2.1-.5-1.4.3-2.4 1.7-2.4h2c2 0 3.2-1.6 3.2-3.7 0-4.9-3.8-8.8-8.5-8.8z"/><circle cx="7.75" cy="12" r=".9"/><circle cx="10" cy="7.9" r=".9"/><circle cx="14.6" cy="7.9" r=".9"/>',
  health: '<path d="M12 20.25s-8.5-4.75-8.5-10.9A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.5 2.45c0 6.15-8.5 10.9-8.5 10.9z"/><path d="M7 12h2.5l1.5-2.5 2 4.5 1.25-2H17"/>',
} as const;

export type IconName = keyof typeof icons;
