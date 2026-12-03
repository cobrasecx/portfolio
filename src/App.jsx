import { Routes, Route, useLocation } from 'react-router-dom'
import * as Components from './index/indexComponents'
import { NavBar } from './components/container/NavBar'
import { Footer } from './components/container/Footer'

function App() {
  const location = useLocation() // 📍 nos da la ruta actual (ej. "/about", "/contact")

  return (
    <div className="App min-vh-100 d-flex flex-column">
      <NavBar />
      {/* 🔑 key={location.pathname}: al cambiar de ruta, React ve un elemento "nuevo" */}
      {/* y lo vuelve a montar desde cero, lo que dispara la animación de nuevo */}
      <div className="flex-grow-1 fade-in" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Components.Home />} />

          <Route path="/contact" element={<Components.Contact />} />

          <Route path="/about" element={<Components.About />} />

          <Route
            path="/certifications"
            element={<Components.Certifications />}
          />

          <Route path="/donations" element={<Components.Donations />} />

          <Route path="/news" element={<Components.News />} />

          <Route path="/writeups" element={<Components.WriteUps />} />

          <Route path="/blog" element={<Components.Blog />} />

          <Route path="/blog/:slug" element={<Components.BlogPost />} />

          <Route path="/games" element={<Components.Games />} />
          
          <Route path="/projects" element={<Components.Projects />} />

          <Route path="*" element={<Components.Error404 />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
