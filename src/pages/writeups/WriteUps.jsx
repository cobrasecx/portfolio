// WriteUps.jsx — tabla de writeups (enlaces a GitHub) ✍️
import { useTranslation } from 'react-i18next'
import '../../styles/WriteUps.css'

// 📝 TUS WRITEUPS: una línea de datos por máquina. Para agregar una, copiá un bloque.
// 📅 date: formato AAAA-MM-DD (así el orden automático funciona)
// 🎮 platform / machine / link: contenido real, no se traducen
// 🆔 difficulty: ahora es un id fijo ('easy' | 'medium' | 'hard'), ya no texto suelto,
//    así se traduce con t() igual que hicimos con los tags en News
const WRITEUPS = [
  {
    date: '2026-11-01',
    platform: 'DockerLabs',
    machine: 'Elevator',
    difficulty: 'easy',
    link: 'https://github.com/cobrasecx/docker-labs-writeups/blob/main/elevator.md',
  },
  {
    date: '2025-12-14',
    platform: 'TryHackMe',
    machine: 'Brute It',
    difficulty: 'easy',
    link: 'https://github.com/cobrasecx/tryhackme-writeups/blob/main/brute-it.md',
  },
  {
    date: '2025-11-13',
    platform: 'DockerLabs',
    machine: 'Candy',
    difficulty: 'easy',
    link: 'https://github.com/cobrasecx/docker-labs-writeups/blob/main/candy.md',
  },
  {
    date: '2025-11-25',
    platform: 'DockerLabs',
    machine: 'File',
    difficulty: 'easy',
    link: 'https://github.com/cobrasecx/docker-labs-writeups/blob/main/file.md',
  },
  {
    date: '2025-11-19',
    platform: 'DockerLabs',
    machine: 'Psycho',
    difficulty: 'easy',
    link: 'https://github.com/cobrasecx/docker-labs-writeups/blob/main/psycho.md',
  },
  {
    date: '2025-12-18',
    platform: 'DockerLabs',
    machine: 'Walking Dead',
    difficulty: 'easy',
    link: 'https://github.com/cobrasecx/docker-labs-writeups/blob/main/walking-dead.md',
  },
  {
    date: '2025-12-03',
    platform: 'DockerLabs',
    machine: 'Who I Am',
    difficulty: 'easy',
    link: 'https://github.com/cobrasecx/docker-labs-writeups/blob/main/whoiam.md',
  },  
]

// 🔽 De la más nueva a la más vieja, igual que en News
const sortedWriteUps = [...WRITEUPS].sort((a, b) =>
  b.date.localeCompare(a.date),
)

// 🔄 Pasó de cuerpo implícito a explícito (con return) para poder usar el hook antes del JSX,
//    mismo cambio que ya hicimos en Home y News
export const WriteUps = () => {
  const { t } = useTranslation()

  return (
    <section className="writeups container py-3">
      <h2 className="writeups__title text-center">{t('writeups.title')}</h2>
      <p className="writeups__intro text-center">{t('writeups.intro')}</p>

      <table className="writeups__table">
        {/* 👁️ visually-hidden (Bootstrap): lo leen los lectores de pantalla, no se ve */}
        <caption className="visually-hidden">
          {t('writeups.tableCaption')}
        </caption>
        <thead>
          <tr>
            <th scope="col">{t('writeups.columns.date')}</th>
            <th scope="col">{t('writeups.columns.platform')}</th>
            <th scope="col">{t('writeups.columns.machine')}</th>
            <th scope="col">{t('writeups.columns.difficulty')}</th>
            <th scope="col">{t('writeups.columns.writeup')}</th>
          </tr>
        </thead>
        <tbody>
          {sortedWriteUps.map(
            ({ date, platform, machine, difficulty, link }) => (
              <tr key={`${platform}-${machine}`}>
                {/* 🏷️ data-label: el CSS lo usa en pantallas chicas como título de cada dato;
                  ahora queda traducido también, de regalo 🎁 */}
                <td data-label={t('writeups.columns.date')}>{date}</td>
                <td data-label={t('writeups.columns.platform')}>{platform}</td>
                <td
                  data-label={t('writeups.columns.machine')}
                  className="writeups__machine"
                >
                  {machine}
                </td>
                <td data-label={t('writeups.columns.difficulty')}>
                  {t(`writeups.difficulties.${difficulty}`)}
                </td>
                <td data-label={t('writeups.columns.writeup')}>
                  <a
                    href={link}
                    className="writeups__link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-github me-2" aria-hidden="true"></i>
                    {t('writeups.read')}
                  </a>
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </section>
  )
}
