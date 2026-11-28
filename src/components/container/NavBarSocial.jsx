// NavBarSocial.jsx — iconos de redes sociales 🌐

// 📝 Los datos en un array: agregar una red = agregar UNA línea.
const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/cobrasecx', icon: 'bi-github' },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/albertoayza',
    icon: 'bi-linkedin',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@emprendertotal',
    icon: 'bi-youtube',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@emprendertotal',
    icon: 'bi-tiktok', // 🎵 ícono de Bootstrap Icons
  },
  {
    name: 'OpenSea',
    href: 'https://opensea.io/es/emprendertotal',
    icon: 'bi-wallet2', // 👛 genérico: Bootstrap Icons no trae el logo de OpenSea
  },
  {
    name: 'freeCodeCamp',
    href: 'https://www.freecodecamp.org/betoayza',
    icon: 'bi-code-square', // 💻 genérico: Bootstrap Icons no trae el logo de freeCodeCamp
  },
  {
    name: 'TryHackMe',
    href: 'https://tryhackme.com/p/cobrasec',
    icon: 'bi-flag-fill', // 🚩 genérico: Bootstrap Icons no trae el logo de THM
  },
  {
    name: 'HackTheBox',
    href: 'https://profile.hackthebox.com/profile/019c8bcc-8689-72b8-9bc0-96f94f625b4d',
    icon: 'bi-hexagon-fill', // 🔷 genérico, pero hexágono = guiño al isotipo real de HTB
  },
]

export const NavBarSocial = () => (
  <ul className="nav justify-content-center">
    {SOCIALS.map(({ name, href, icon }) => (
      // key: React necesita un identificador único por elemento de la lista 🔑
      <li className="nav-item" key={name}>
        <a
          href={href}
          className="nav-link text-white fs-1"
          target="_blank" // abre en pestaña nueva
          rel="noopener noreferrer" // 🛡️ evita que la pestaña nueva controle a la tuya (tabnabbing)
          aria-label={name} // 🔊 un link con solo ícono no tiene texto: esto le da nombre al lector de pantalla
        >
          <i className={icon} aria-hidden="true"></i>
        </a>
      </li>
    ))}
  </ul>
)
