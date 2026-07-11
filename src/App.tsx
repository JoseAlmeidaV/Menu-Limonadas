import Header from './components/Header'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import AboutSection from './components/AboutSection'
// import Footer from './components/Footer'
import FloatingElements from './components/FloatingElements'
import ScrollProgress from './components/ScrollProgress'
import CursorGlow from './components/CursorGlow'
import SectionDivider from './components/SectionDivider'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <CursorGlow />
      <FloatingElements />
      <Header />
      <main className="relative z-10">
        <Hero />
        <SectionDivider />
        <MenuSection />
        <SectionDivider flip color="#52B788" />
        <AboutSection />
        {/* Sección de contacto — desactivada por el momento
        <SectionDivider color="#2B9FE8" />
        <Footer />
        */}
      </main>
    </div>
  )
}

export default App
