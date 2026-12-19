// src/data/news.js — datos de las novedades, compartidos entre News y el script de traducción
export const NEWS = [
  {
    date: '2026-11-29',
    emoji: '🚀',
    tag: 'project',
    title: 'Modernizing this portfolio',
    text: 'Migrated deployment to GitHub Actions and keep shipping improvements: dark mode, i18n (EN/ES), and more.',
  },
  {
    date: '2026-12-07',
    emoji: '💡',
    tag: 'idea',
    title: 'Improving game section',
    text: 'Enhancing playground, adding more cool games, improving UX',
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
]

// 🔽 De la más nueva a la más vieja
export const sortedNews = [...NEWS].sort((a, b) => b.date.localeCompare(a.date))
