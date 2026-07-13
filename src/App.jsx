import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import ModuleDetail from './pages/ModuleDetail'
import NotFound from './pages/NotFound'
import { ProgressProvider } from './context/ProgressContext'
import useReveal from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <ProgressProvider>
      <a href="#main-content" className="skip-link">
        Kalo te përmbajtja
      </a>
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modules/:slug" element={<ModuleDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </ProgressProvider>
  )
}
