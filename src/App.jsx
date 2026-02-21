import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import AuroraBackground from './components/AuroraBackground'

function App() {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
