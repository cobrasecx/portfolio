// src/data/news.js — datos de las novedades, compartidos entre News y el script de traducción
export const NEWS = [
  {
    date: '2026-11-29',
    emoji: '🚀',
    tag: 'updates',
    title: 'Modernizing this portfolio',
    text: 'Migrated deployment to GitHub Actions and keep shipping improvements: dark mode, i18n (EN/ES), and more.',
  },
  {
    date: '2026-12-07',
    emoji: '💡',
    tag: 'idea',
    title: 'Improving game section',
    text: 'Enhancing playground, adding more cool games, improving UX.',
  },
  {
    date: '2026-12-08',
    emoji: '🔨',
    tag: 'program',
    title: 'Participating in VDP Program',
    text: 'Gaining real experience in https://vdp.decathlon.net/p/Policy',
  },
  {
    date: '2026-12-05',
    emoji: '📚',
    tag: 'study',
    title: 'Learning OAuth Grant Types in PortSwigger',
    text: 'Adding skills in https://portswigger.net/web-security/oauth/grant-types',
  },
  {
    date: '2026-12-19',
    emoji: '🚀',
    tag: 'updates',
    title: 'Blog & News now available in Spanish',
    text: 'Translated all blog posts & news to Spanish using a pre-generated translation pipeline (DeepL + custom script).',
  },
  {
    date: '2026-12-14',
    emoji: '🚀',
    tag: 'updates',
    title: 'Background music added to the portfolio',
    text: 'Added ambient background music with a toggle in the navbar, using Web Audio API and CC0 tracks.',
  },
  {
    date: '2026-12-21',
    emoji: '🚀',
    tag: 'updates',
    title: 'Copy PGN Button added to chess',
    text: 'You can now download the game moves to clipboard.',
  },
]

// 🔽 De la más nueva a la más vieja
export const sortedNews = [...NEWS].sort((a, b) => b.date.localeCompare(a.date))
