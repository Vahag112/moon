import './App.css'
import About from './components/about/About'
import FarmingCompany from './components/farmingCompany/FarmingCompany'
import Footer from './components/footer/Footer'
import Header from './components/header/Header'
import InTouch from './components/inTouch/InTouch'
import Offers from './components/offers/Offers'
import Products from './components/products/Products'
import Section from './components/section/Section'
import Testimonial from './components/testimonial/Testimonial'

function App() {
  return (
    <>
      <Header />
      <main>
        <FarmingCompany />
        <About />
        <Section />
        <Offers />
        <Products />
        <Testimonial />
        <InTouch />
      </main>
      <Footer />
    </>
  )
}

export default App
