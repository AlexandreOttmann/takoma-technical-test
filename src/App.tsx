import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Skills from './components/Skills'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'


function App() {
  return (
    <>
    <Header />
    <div className="min-h-screen mt-10" >
      <Hero />
      <Categories />
      <Skills />
      <Testimonials />
      <Footer />
    </div>
    </>
  )
}

export default App
