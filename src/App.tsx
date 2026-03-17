import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useAppStore } from './store/useAppStore'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { ImageMarquee } from './components/sections/ImageMarquee'
import { Packages } from './components/sections/Packages'
import { Faq } from './components/sections/Faq'
import { Guides } from './components/sections/Guides'

import { InstagramFeed } from './components/sections/InstagramFeed'
import { VideoReels } from './components/sections/VideoReels'

import { ToursPage } from './pages/ToursPage'
import { GalleryPage } from './pages/GalleryPage'
import { StorePage } from './pages/StorePage'
import { TourDetailsPage } from './pages/TourDetailsPage'
import { FaqPage } from './pages/FaqPage'

function HomePage() {
  return (
    <>
      <Hero />
      <ImageMarquee />
      <Packages />
      <VideoReels />
      <InstagramFeed />
      <Faq />
      <Guides />
    </>
  )
}

function App() {
  const { theme } = useAppStore()

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-500 bg-background text-text-main">
      <Navbar />

      <main className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tours" element={<ToursPage />} />
          <Route path="/tours/:id" element={<TourDetailsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/faq" element={<FaqPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
