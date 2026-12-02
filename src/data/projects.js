// projects.js — datos de los proyectos destacados del Home
// 🖼️ image: captura automática vía thum.io (sin API key, sin backend)
//    - width/800: ancho de la captura
//    - crop/600: recorta a 600px de alto para mantener proporción uniforme
//    - wait/5: espera 5s a que el sitio cargue antes de capturar (útil en SPAs)
export const FEATURED_PROJECTS = [
  {
    id: 'supercar-workshop',
    title: 'SuperCar Workshop',
    description:
      'Workshop management app for a car repair shop: clients, vehicles and service orders.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/5/https://cobrasecx.github.io/car-workshop-frontend/',
    liveUrl: 'https://cobrasecx.github.io/car-workshop-frontend/',
    repoUrl: 'https://github.com/cobrasecx/car-workshop-frontend',
    tech: ['React', 'Bootstrap', 'Node.js'],
  },
  {
    id: 'music-band',
    title: 'Music Band',
    description:
      'Landing page for a music band with discography, tour dates and media gallery.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/music-band/',
    liveUrl: 'https://cobrasecx.github.io/music-band/',
    repoUrl: 'https://github.com/cobrasecx/music-band',
    tech: ['React', 'CSS', 'Vite'],
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    description:
      'Streaming UI clone with TMDB API integration, categories and detail views.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/5/https://cobrasecx.github.io/netflix-clone/',
    liveUrl: 'https://cobrasecx.github.io/netflix-clone/',
    repoUrl: 'https://github.com/cobrasecx/netflix-clone',
    tech: ['React', 'Axios', 'TMDB API'],
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description:
      'Real-time weather forecast with geolocation and city search.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/5/https://cobrasecx.github.io/weather-app/',
    liveUrl: 'https://cobrasecx.github.io/weather-app/',
    repoUrl: 'https://github.com/cobrasecx/weather-app',
    tech: ['React', 'OpenWeather API', 'Bootstrap'],
  },
  {
    id: 'pokedex',
    title: 'Pokedex ES',
    description:
      'Pokédex in Spanish with search, filters and detail pages powered by PokéAPI.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/pokedex/',
    liveUrl: 'https://cobrasecx.github.io/pokedex/',
    repoUrl: 'https://github.com/cobrasecx/pokedex',
    tech: ['React', 'PokéAPI', 'CSS'],
  },
]
