import Header from './components/Header'
import Hero from './components/Hero'
import Focus from './components/Focus'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Contacts from './components/Contacts'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Focus />
        <Portfolio />
        <About />
      </main>
      <Contacts />
    </div>
  )
}

export default App
