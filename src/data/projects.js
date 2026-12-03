// projects.js — datos de los proyectos destacados del Home
// 🖼️ image: captura automática vía thum.io (sin API key, sin backend)
//    - width/800: ancho de la captura
//    - crop/600: recorta a 600px de alto para mantener proporción uniforme
//    - wait/5: espera 5s a que el sitio cargue antes de capturar (útil en SPAs)
export const ALL_PROJECTS = [
  {
    id: 'supercar-workshop',
    title: 'SuperCar Workshop',
    description:
      'Workshop management app for a car repair shop: clients, vehicles and service orders.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/5/https://cobrasecx.github.io/car-workshop-frontend/',
    liveUrl: 'https://cobrasecx.github.io/car-workshop-frontend/',
    repoUrl: 'https://github.com/cobrasecx/car-workshop-frontend',
    tech: ['React', 'Bootstrap', 'Node.js', 'Axios'],
    featured: true,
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
    tech: ['React', 'CSS', 'Vite', 'Bootstrap'],
    featured: true,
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
    tech: ['React', 'Axios', 'TMDB API', 'Bootstrap'],
    featured: true,
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description: 'Real-time weather forecast with geolocation and city search.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/5/https://cobrasecx.github.io/weather-app/',
    liveUrl: 'https://cobrasecx.github.io/weather-app/',
    repoUrl: 'https://github.com/cobrasecx/weather-app',
    tech: ['React', 'OpenWeather API', 'Bootstrap'],
    featured: true,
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
    tech: ['React', 'PokéAPI', 'CSS', 'JS'],
    featured: true,
  },
  {
    id: 'countries-cities',
    title: 'Countries Cities',
    description:
      'A city finder.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/countries-cities/',
    liveUrl: 'https://cobrasecx.github.io/countries-cities/',
    repoUrl: 'https://github.com/cobrasecx/countries-cities',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'drum-machine',
    title: 'Drum Machine',
    description:
      'Drum machiche.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/drum-machine/',
    liveUrl: 'https://cobrasecx.github.io/drum-machine/',
    repoUrl: 'https://github.com/cobrasecx/drum-machine',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'song-finder',
    title: 'Song Finder',
    description:
      'Search a song.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/song-finder/',
    liveUrl: 'https://cobrasecx.github.io/song-finder/',
    repoUrl: 'https://github.com/cobrasecx/song-finder',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'markdown-previewer',
    title: 'Markdown Previewer',
    description:
      'Convert to markdown mode.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/markdown-previewer/',
    liveUrl: 'https://cobrasecx.github.io/markdown-previewer/',
    repoUrl: 'https://github.com/cobrasecx/markdown-previewer',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'random-quote-machine',
    title: 'Random Quote Machine',
    description:
      'Obtain quotes randomly.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/random-quote-machine/',
    liveUrl: 'https://cobrasecx.github.io/random-quote-machine/',
    repoUrl: 'https://github.com/cobrasecx/random-quote-machine',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'dog-finder-2',
    title: 'Dog Finder 2',
    description:
      'Search for doggies.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/dog-finder-2/',
    liveUrl: 'https://cobrasecx.github.io/dog-finder-2/',
    repoUrl: 'https://github.com/cobrasecx/dog-finder-2',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'js-calculator',
    title: 'JS Calculator',
    description:
      'Cool calculator in JS.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/js-calculator/',
    liveUrl: 'https://cobrasecx.github.io/js-calculator/',
    repoUrl: 'https://github.com/cobrasecx/js-calculator',
    tech: ['React', 'JS', 'CSS'],
  },
  {
    id: 'to-do-list',
    title: 'To-Do List',
    description:
      'Keep hold your pendients.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/to-do-list/',
    liveUrl: 'https://cobrasecx.github.io/to-do-list/',
    repoUrl: 'https://github.com/cobrasecx/to-do-list',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'notes',
    title: 'Notes',
    description:
      'Write your notes.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/notes/',
    liveUrl: 'https://cobrasecx.github.io/notes/',
    repoUrl: 'https://github.com/cobrasecx/notes',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'contacts-list',
    title: 'Contact List',
    description:
      'Add your contacts.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/contacts-list/',
    liveUrl: 'https://cobrasecx.github.io/contacts-list/',
    repoUrl: 'https://github.com/cobrasecx/contacts-list',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'tasks-manager',
    title: 'Task Manager',
    description:
      'Manage your tasks.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/tasks-manager/',
    liveUrl: 'https://cobrasecx.github.io/tasks-manager/',
    repoUrl: 'https://github.com/cobrasecx/tasks-manager',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: '25-5-clock',
    title: 'Pomodore Clock',
    description:
      'Organize your activity.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/25-5-clock/',
    liveUrl: 'https://cobrasecx.github.io/25-5-clock/',
    repoUrl: 'https://github.com/cobrasecx/25-5-clock',
    tech: ['React', 'CSS', 'JS'],
  },
  {
    id: 'shopping-cart-siete-oro-frontend',
    title: 'Siete de Oro: E-commerce',
    description:
      'Simple E-Commerce.',
    image:
      'https://image.thum.io/get/auth/79170-cobrasec/width/800/crop/600/wait/3/https://cobrasecx.github.io/shopping-cart-siete-oro-frontend/',
    liveUrl: 'https://cobrasecx.github.io/shopping-cart-siete-oro-frontend/',
    repoUrl: 'https://github.com/cobrasecx/shopping-cart-siete-oro-frontend',
    tech: ['React', 'CSS', 'Bootstrap'],
  },
]
