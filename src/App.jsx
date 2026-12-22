import useReveal from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import BlushShadow from './components/BlushShadow'
import SpecialPayday from './components/SpecialPayday'
import Footer from './components/Footer'

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Stats />
        <BlushShadow />
        <SpecialPayday />
      </main>
      <Footer />
    </>
  )
}
