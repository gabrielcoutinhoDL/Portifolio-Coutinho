import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'
import { Reputation } from './components/Reputation'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Stack />
        <Reputation />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
