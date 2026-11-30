// projects.js — selección de los 5 proyectos destacados para el carrousel de Home
// 🖼️ getScreenshotUrl: arma la URL de thum.io, que genera una captura automática
// de cualquier sitio público. No hace falta subir imágenes a mano.
const getScreenshotUrl = (url) =>
  `https://image.thum.io/get/width/600/crop/400/noanimate/${url}`

// Reusamos el mismo dominio base que ya tenés en NavBar.jsx
const PROJECTS_BASE_URL = 'https://cobrasecx.github.io'

// 📝 Completá acá tus 5 elegidos (slug = el nombre de la carpeta/repo en GitHub Pages)
const SELECTED_PROJECTS = [
  {
    slug: 'shopping-cart-siete-oro-frontend',
    name: 'Siete de Oro: E-commerce',
  },
  { slug: 'car-workshop-frontend', name: 'SuperCar Workshop' },
  { slug: 'netflix-clone', name: 'Netflix Clone' },
  { slug: 'tasks-manager', name: 'Tasks Manager' },
  { slug: 'weather-app', name: 'Weather App' },
]

// Armamos la lista final agregando la URL completa y la captura automática
export const PROJECTS = SELECTED_PROJECTS.map(({ slug, name }) => {
  const url = `${PROJECTS_BASE_URL}/${slug}/`
  return { slug, name, url, image: getScreenshotUrl(url) }
})
