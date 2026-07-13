import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import ModulesSection from '../components/ModulesSection'
import ManualSection from '../components/ManualSection'
import ResourcesSection from '../components/ResourcesSection'
import AboutSection from '../components/AboutSection'
import usePageTitle from '../hooks/usePageTitle'

export default function Home() {
  const location = useLocation()
  usePageTitle('DigiFin – Platformë për Edukim Financiar dhe Digjital')

  // Handle "scroll to section" requests coming from other pages (Header/Footer nav)
  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return
    window.history.replaceState({}, '')
    requestAnimationFrame(() => {
      const el = document.getElementById(target)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    })
  }, [location.state])

  return (
    <>
      <Hero />
      <ModulesSection />
      <ManualSection />
      <ResourcesSection />
      <AboutSection />
    </>
  )
}
