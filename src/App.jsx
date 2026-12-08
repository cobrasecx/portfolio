import { Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { NavBar } from './components/container/NavBar'
import { Footer } from './components/container/Footer'

const Home = lazy(() =>
  import('./pages/home/Home').then((m) => ({ default: m.Home })),
)
const Contact = lazy(() =>
  import('./pages/contact/Contact').then((m) => ({ default: m.Contact })),
)
const About = lazy(() =>
  import('./pages/about/About').then((m) => ({ default: m.About })),
)
const Certifications = lazy(() =>
  import('./pages/certifications/Certifications').then((m) => ({
    default: m.Certifications,
  })),
)
const Donations = lazy(() =>
  import('./pages/donations/Donations').then((m) => ({ default: m.Donations })),
)
const News = lazy(() =>
  import('./pages/news/News').then((m) => ({ default: m.News })),
)
const WriteUps = lazy(() =>
  import('./pages/writeups/WriteUps').then((m) => ({ default: m.WriteUps })),
)
const Blog = lazy(() =>
  import('./pages/blog/Blog').then((m) => ({ default: m.Blog })),
)
const BlogPost = lazy(() =>
  import('./pages/blog/BlogPost').then((m) => ({ default: m.BlogPost })),
)
const Games = lazy(() =>
  import('./pages/games/Games').then((m) => ({ default: m.Games })),
)
const Projects = lazy(() =>
  import('./pages/projects/Projects').then((m) => ({ default: m.Projects })),
)
const Error404 = lazy(() =>
  import('./pages/404/Error404').then((m) => ({ default: m.Error404 })),
)

function PageLoader() {
  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  )
}

function App() {
  const location = useLocation() // 📍 nos da la ruta actual (ej. "/about", "/contact")

  return (
    <div className="App min-vh-100 d-flex flex-column">
      <NavBar />
      {/* 🔑 key={location.pathname}: al cambiar de ruta, React ve un elemento "nuevo" */}
      {/* y lo vuelve a montar desde cero, lo que dispara la animación de nuevo */}
      <div className="flex-grow-1 fade-in" key={location.pathname}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/about" element={<About />} />

            <Route path="/certifications" element={<Certifications />} />

            <Route path="/donations" element={<Donations />} />

            <Route path="/news" element={<News />} />

            <Route path="/writeups" element={<WriteUps />} />

            <Route path="/blog" element={<Blog />} />

            <Route path="/blog/:slug" element={<BlogPost />} />

            <Route path="/games" element={<Games />} />

            <Route path="/projects" element={<Projects />} />

            <Route path="*" element={<Error404 />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  )
}

export default App
