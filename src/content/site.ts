// All landing-page copy and links live here so sections stay presentational.

/**
 * Placeholder destinations. Replace with real URLs before launch:
 * apply form, GitHub org, socials, blog, sponsorship page.
 */
export const links = {
  apply: '#genesis',
  github: '#',
  x: '#',
  linkedin: '#',
  blog: '#',
  sponsor: '#',
  conferenceUpdates: '#conference',
} as const

export const nav = [
  { label: 'Genesis', href: '#genesis' },
  { label: 'Architect v2', href: '#tools' },
  { label: 'Conference', href: '#conference' },
  { label: 'Community', href: '#community' },
  { label: 'Blog', href: links.blog },
] as const

export type TermSeg = { t: string; tone?: 'green' | 'lime' }
export type TermLine = TermSeg[]

export const hero = {
  status: 'Genesis — six-week pathway · applications open',
  statusShort: 'Genesis · 6 weeks · open',
  title: ['Build in', 'the open.'],
  lede: 'Open Source Guild trains, connects and funds open-source contributors. Start with Genesis, our six-week pathway, and Architect v2, the CLI that helps you understand any codebase faster.',
  terminalTitle: 'genesis — zsh',
  terminal: [
    [{ t: '~/osguild', tone: 'green' }, { t: ' architect map osguild/genesis' }],
    [{ t: '✓', tone: 'green' }, { t: ' Codebase mapped — start in src/core' }],
    [{ t: '~/osguild', tone: 'green' }, { t: ' git checkout -b first-commit' }],
    [{ t: '~/osguild', tone: 'green' }, { t: ' gh pr create --fill' }],
    [{ t: '✓', tone: 'lime' }, { t: ' Progress Hub: Spartan @you → Week 4' }],
  ] satisfies TermLine[],
}

export type TickerItem = {
  source: string
  status: string
  tone: 'lime' | 'green'
  text: string
}

export const ticker: TickerItem[] = [
  { source: 'osguild/genesis #0012', status: 'merged', tone: 'lime', text: 'docs: fix typo in setup guide' },
  { source: 'progress-hub', status: 'week 4', tone: 'green', text: 'Spartan @ada started Build week' },
  { source: 'osguild/genesis #0011', status: 'review', tone: 'green', text: 'feat: add dark mode to dashboard' },
  { source: 'osguild/genesis #0010', status: 'merged', tone: 'lime', text: 'test: cover the payment edge cases' },
  { source: 'progress-hub', status: 'week 2', tone: 'green', text: 'Spartan @lin mapped a first codebase' },
]

export const programs = {
  eyebrow: 'Programs',
  title: 'Three ways in.',
  lede: 'Whether you have never opened a pull request or you maintain a project used by thousands, there is a place for you in the guild.',
  genesis: {
    eyebrow: 'Six-week pathway',
    cohort: 'Cohort 01',
    title: 'Genesis',
    body: 'Six weeks that take Spartans from first clone to first merged pull request, with a mentor, Architect v2 and Progress Hub alongside.',
    tags: ['6 weeks', 'Mentored', 'Real projects'],
  },
  cards: [
    {
      id: 'conf',
      eyebrow: 'Annual',
      title: 'OSGuild Conf',
      body: 'Talks, workshops and hack days.',
      href: '#conference',
    },
    {
      id: 'guild',
      eyebrow: 'All year',
      title: 'The Guild',
      body: 'Weekly builds, reviews and office hours.',
      href: '#community',
    },
  ],
} as const

export const tools = {
  eyebrow: 'Tools',
  title: 'Built by the guild.',
  lede: 'Open-source tools we build in the open and use every day in Genesis. Spartans learn with them; anyone can use them.',
  architect: {
    eyebrow: 'CLI harness',
    version: 'v2',
    title: 'Architect v2',
    body: 'Map, search and explain any open-source codebase from your terminal, so you find where to start in minutes, not days.',
    terminal: [
      [{ t: '$', tone: 'green' }, { t: ' architect map osguild/genesis' }],
      [{ t: '  src/core   domain logic ' }, { t: '← start here', tone: 'lime' }],
      [{ t: '  src/api    HTTP handlers, auth' }],
      [{ t: '  src/ui     views and components' }],
      [{ t: '$', tone: 'green' }, { t: ' architect explain src/core/ledger.ts' }],
      [{ t: '  ' }, { t: '→', tone: 'green' }, { t: ' Records each contribution event' }],
    ] satisfies TermLine[],
    note: 'Commands shown are illustrative',
  },
  progressHub: {
    eyebrow: 'Pathway bot',
    title: 'Progress Hub',
    body: 'Tracks every Spartan through the six weeks, nudges anyone who is stuck and celebrates every merge.',
    handle: '@yourname',
    message: 'finished Week 3 — first issue claimed. Next up: write the change and push your branch.',
    currentWeek: 4,
  },
} as const

export const pathway = {
  eyebrow: 'Genesis · six-week pathway',
  title: ['Six weeks.', 'One merged PR.'],
  lede: 'Every cohort of Spartans moves through the same six weeks, with a mentor at their side, Architect v2 in the terminal and Progress Hub keeping score.',
  branch: 'spartan/first-commit',
  merged: 'Merged · Week 6',
  next: 'Next cohort: dates TBA',
  weeks: [
    { title: 'Set up', body: 'Tools, Git and your first look at Architect v2.' },
    { title: 'Read', body: 'Map a real codebase and learn where things live.' },
    { title: 'Claim', body: 'Pick a good first issue with your mentor.' },
    { title: 'Build', body: 'Write the change, test it, push your branch.' },
    { title: 'Review', body: 'Open the PR, answer review, iterate.' },
    { title: 'Merge', body: 'Ship it, demo it, join a project team.' },
  ],
} as const

/**
 * Illustrative contribution graph: 22 weeks × 7 days, one string per column,
 * levels 0–4. Lime (4) is held to ~5% of cells per the identity rules.
 */
export const contributionColumns = [
  '2000223', '0100100', '2101303', '2103000', '3232141', '1323120',
  '0000002', '1100422', '0201421', '2320000', '0330213', '1001013',
  '1041000', '2210141', '3302210', '2011430', '1033022', '0212100',
  '0333003', '3010220', '1103101', '2004211',
]

export const community = {
  eyebrow: 'Community',
  title: ['Every dot is a', 'contribution.'],
  body: 'Members review each other’s code, pair on issues and ship together. This is what a year in the guild could look like.',
  months: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
  member: { initials: 'YN', handle: '@yourname', status: 'Spartan · first PR merged · Week 6' },
} as const

export const conference = {
  eyebrow: 'Annual conference',
  title: 'Conf 2027',
  body: 'Talks, workshops and hack days for the people who build, maintain and fund open source. Date and venue to be announced.',
} as const

export const closing = {
  title: ['Code is a commons.', 'Come take care of it.'],
  body: 'Maintainers, first-timers and everyone in between.',
} as const

export const footer = {
  blurb: 'Open Source Guild trains, connects and funds open-source contributors.',
  columns: [
    {
      title: 'Programs',
      links: [
        { label: 'Genesis', href: '#genesis' },
        { label: 'Conference', href: '#conference' },
        { label: 'Community', href: '#community' },
      ],
    },
    {
      title: 'Tools',
      links: [
        { label: 'Architect v2', href: '#tools' },
        { label: 'Progress Hub', href: '#tools' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'GitHub', href: links.github },
        { label: 'X', href: links.x },
        { label: 'LinkedIn', href: links.linkedin },
        { label: 'Blog', href: links.blog },
      ],
    },
  ],
  newsletter: {
    title: 'Newsletter',
    body: 'One email a month. Projects, events, open calls.',
  },
  copyright: '© 2026 Open Source Guild',
  source: 'Built in the open — view source on GitHub',
} as const
